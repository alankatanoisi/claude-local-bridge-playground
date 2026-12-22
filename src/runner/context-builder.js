'use strict';

/**
 * context-builder.js — Builds the message payload for the Anthropic API.
 */

const path = require('path');
const { execFileSync } = require('child_process');
const { loadInstructionMemory } = require('./memory/instruction-memory');
const { buildAutoMemorySection, isAutoMemoryEnabled } = require('./memory/auto-memory');
const { buildSkillsIndex } = require('./skills/skills-index');
const {
  buildToolSummarySection,
  buildToolJudgmentSection,
  capSkillListing,
  applyContextBudget,
} = require('./context-budget');
const { isAcceptedImageBlock } = require('./media-read');
const { isToolVisible } = require('./tool-visibility');
const { buildRepoMap } = require('./repo-map');
const { DEFAULT_POLICY } = require('./context-policy');
const { readProjectArtifact } = require('./safety');
const crypto = require('crypto');

const CLAUDE_MD_REPO_CONTEXT_MAX_CHARS = 16_000;
const CLAUDE_MD_REPO_CONTEXT_MAX_BYTES = 256 * 1024;

function boundedRepositoryContext(content) {
  if (content.length <= CLAUDE_MD_REPO_CONTEXT_MAX_CHARS) return content;
  const hash = crypto.createHash('sha256').update(content).digest('hex').slice(0, 16);
  const marker =
    '\n… [CLAUDE.md bounded for repository context; original_chars=' + content.length + '; sha256=' + hash + '] …\n';
  const room = CLAUDE_MD_REPO_CONTEXT_MAX_CHARS - marker.length;
  const head = Math.ceil(room / 2);
  return content.slice(0, head) + marker + content.slice(content.length - (room - head));
}

function toolFlag(ctxOrAllowShell, name) {
  // Legacy boolean signature meant "allowShell?" — map it to a minimal ctx so
  // it now means the honest default surface (core, plus shell when true).
  if (typeof ctxOrAllowShell === 'boolean') return isToolVisible(name, { allowShell: ctxOrAllowShell });
  if (!ctxOrAllowShell) return false;
  // P2-02: defer to the same visibility function the API tools array uses.
  // (The old hand-rolled check reported `--tools bash` as shell-enabled even
  // without --allow-shell, so prompt prose could drift from the offer.)
  return isToolVisible(name, ctxOrAllowShell);
}

// Long-form descriptions for the non-progressive prompt. Only lines whose
// tool is actually visible on this run are emitted (P2-02).
const FULL_TOOL_DESCRIPTIONS = [
  ['list_files', 'List files and directories under a relative path.'],
  ['read_file', 'Read the contents of a file by relative path.'],
  ['search_text', 'Search for a text pattern inside the project (case-insensitive).'],
  ['glob', 'Find files by glob pattern (e.g. **/*.js).'],
  ['git_status', 'Show the current git status (short format).'],
  ['manage_tasks', 'Update the in-session task checklist.'],
  ['ask_user_question', 'Ask the operator a multiple-choice question when a decision genuinely needs their input.'],
  ['edit_file', 'Replace old_string with new_string in a file. The old_string must match exactly once.'],
  ['write_file', 'Create or overwrite a file with full content. A backup is saved.'],
  ['apply_patch', 'Apply a unified diff patch to a file. A backup is saved.'],
  ['undo', 'List available backups or restore a file from a previous backup. Use this to recover from mistakes.'],
  ['undo_edit', 'Undo an edit_file or write_file call from the current run by tool_use_id or path.'],
  ['run_skill', 'Load a skill document body by name (read-only).'],
  [
    'search_history',
    "Keyword-search this session's own full history, including tool results clipped or stubbed out of visible context.",
  ],
  ['expand_history', 'Recover the verbatim text of an earlier history entry by id (paged via offset/max_chars).'],
  ['spawn_agent', 'Delegate a subtask to a child agent (isolated context).'],
  ['enter_worktree', 'Create an isolated git worktree and switch into it.'],
  ['exit_worktree', 'Leave the active worktree and restore the original cwd.'],
  ['list_worktrees', 'List active worktree slots and orphan worktree directories.'],
  ['lsp_query', 'Language-server queries (definition, references, hover, diagnostics).'],
  ['manage_shell_jobs', 'Start/list/poll/kill background shell jobs.'],
  [
    'bash',
    'Run a shell command (starts in project folder; unsandboxed local-account authority, not cwd confinement; timeout + output limits apply).',
  ],
];

function buildFullToolSection(ctxOrAllowShell) {
  let prompt = '## Available tools\n\n';
  for (const [name, description] of FULL_TOOL_DESCRIPTIONS) {
    if (!toolFlag(ctxOrAllowShell, name)) continue;
    prompt += '- ' + name + ': ' + description + '\n';
  }
  return prompt;
}

function buildRulesSection(ctxOrAllowShell) {
  const allowShell = toolFlag(ctxOrAllowShell, 'bash');
  let prompt = '## Rules\n\n';
  prompt += '1. You may only use the tools listed above.\n';
  prompt += '2. File tools may only access paths inside the working directory.\n';
  if (allowShell) {
    prompt +=
      '3. Shell is unsandboxed local-account authority: it starts in the working directory but is NOT confined to it; ' +
      'absolute paths, parent paths, process spawn, and network are possible. Regex scanning and --no-network are defense-in-depth only.\n';
    prompt += '4. Do not access or expose secrets, credentials, private keys, or git config.\n';
    prompt += '5. Answer directly when tools are not needed, and return a FINAL answer when done.\n';
  } else {
    prompt += '3. Do not access or expose secrets, credentials, private keys, or git config.\n';
    prompt += '4. Answer directly when tools are not needed, and return a FINAL answer when done.\n';
  }
  return prompt;
}

function resolveContextPolicy(options = {}) {
  return options.contextPolicy || DEFAULT_POLICY;
}

function buildSystem(ctx, options = {}) {
  const progressive = options.progressive !== false;
  const policy = resolveContextPolicy(options);

  let intro = 'You are a minimal coding agent for the user project folder.\n';
  intro += 'Inspect, edit, or validate only when the user request needs it.\n\n';

  const toolsSection = progressive ? buildToolSummarySection(ctx) : buildFullToolSection(ctx);
  const toolJudgmentSection = buildToolJudgmentSection(ctx);
  const rulesSection = buildRulesSection(ctx);

  let instructionText = '';
  let skillsListing = '';
  if (ctx && ctx.cwd) {
    if (policy.includeInstructionDocs) {
      const memory =
        ctx.instructionMemory || loadInstructionMemory(ctx.cwdRealpath || ctx.cwd, { includeProjectDocs: true });
      if (memory.text) instructionText = memory.text;
    }
    if (isAutoMemoryEnabled(ctx)) {
      const autoSection = buildAutoMemorySection(ctx.cwd);
      if (autoSection) {
        instructionText = instructionText ? instructionText + '\n\n' + autoSection : autoSection;
      }
    }
    if (policy.includeSkills) {
      const skills = buildSkillsIndex(ctx.cwd);
      if (skills.listing) skillsListing = capSkillListing(skills.listing);
    }
  }

  return applyContextBudget([
    { label: 'intro', text: intro },
    { label: 'tools', text: toolsSection },
    { label: 'tool judgment', text: toolJudgmentSection },
    { label: 'rules', text: rulesSection },
    { label: 'instructions', text: instructionText },
    { label: 'skills', text: skillsListing },
  ]);
}

/**
 * Dynamic per-machine context (cwd, git, instruction hash). When
 * excludeDynamicFromSystem is set, callers move this to the first user message.
 */
function buildDynamicEnvironmentBlock(ctx) {
  if (!ctx || !ctx.cwd) return null;
  const fpLines = [];
  fpLines.push('cwd: ' + (ctx.cwdRealpath || ctx.cwd));
  try {
    const head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ctx.cwd, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
    if (head) fpLines.push('git_head: ' + head);
  } catch {
    // not a git repo
  }
  if (ctx.instructionHash) fpLines.push('instruction_hash: ' + ctx.instructionHash);
  return '## Environment\n\n' + fpLines.join('\n');
}

/**
 * Session-stable repository context (optional). No project markdown is injected unless
 * includeClaudeMdInRepoContext is set; repo map requires includeRepoMap.
 */
function buildRepoContextBlock(ctx, contextPolicy = DEFAULT_POLICY) {
  if (!ctx || !ctx.cwd || !contextPolicy.includeRepoContext) return null;
  const parts = [];
  let hasContent = false;

  if (contextPolicy.includeClaudeMdInRepoContext) {
    try {
      const root = ctx.cwdRealpath || ctx.cwd;
      const claudePath = path.join(root, 'CLAUDE.md');
      const content = boundedRepositoryContext(
        readProjectArtifact(root, claudePath, { maxBytes: CLAUDE_MD_REPO_CONTEXT_MAX_BYTES }),
      );
      parts.push('### CLAUDE.md\n' + content.trim());
      hasContent = true;
    } catch {
      // ignore unreadable CLAUDE.md
    }
  }

  if (!contextPolicy.excludeDynamicFromSystem) {
    const dynamic = buildDynamicEnvironmentBlock(ctx);
    if (dynamic) {
      parts.push('### Workspace fingerprint\n' + dynamic.replace('## Environment\n\n', ''));
      hasContent = true;
    }
  }

  if (contextPolicy.includeRepoMap) {
    try {
      const map = buildRepoMap(ctx.cwd);
      if (map) {
        parts.push(map);
        hasContent = true;
      }
    } catch {
      // best-effort
    }
  }

  if (!hasContent) return null;
  return '## Repository context (cached for the session)\n\n' + parts.join('\n\n');
}

function buildUserMessage(text, stdinText, prefixBlocks, attachments) {
  const blocks = [];
  if (prefixBlocks && prefixBlocks.length) {
    for (const block of prefixBlocks) {
      if (block) blocks.push({ type: 'text', text: block });
    }
  }
  // Image attachments (an ACP client such as T3 sends dropped screenshots this
  // way) go in front of the prompt text: Anthropic's guidance is image first,
  // question after, and it keeps the text block last so the prompt reads
  // naturally once the model has "seen" the pictures. The same acceptor that
  // admitted the image upstream decides again here (media type, decoded size,
  // base64 shape) — anything else is a caller bug, and dropping it beats
  // sending the API a block it will reject outright.
  if (Array.isArray(attachments)) {
    for (const block of attachments) {
      if (isAcceptedImageBlock(block)) blocks.push(block);
    }
  }
  let content = text;
  if (stdinText) {
    content = text + '\n\n---\nPasted context:\n' + stdinText;
  }
  blocks.push({ type: 'text', text: content });
  return { role: 'user', content: blocks.length === 1 ? content : blocks };
}

function buildToolResultMessage(toolUseId, resultText) {
  return {
    role: 'user',
    content: [
      {
        type: 'tool_result',
        tool_use_id: toolUseId,
        content: resultText,
      },
    ],
  };
}

module.exports = {
  buildSystem,
  buildUserMessage,
  buildToolResultMessage,
  buildFullToolSection,
  FULL_TOOL_DESCRIPTIONS,
  buildRepoContextBlock,
  buildDynamicEnvironmentBlock,
  boundedRepositoryContext,
  CLAUDE_MD_REPO_CONTEXT_MAX_CHARS,
};
