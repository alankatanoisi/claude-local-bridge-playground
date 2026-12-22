'use strict';

/**
 * system-prompt.js — Assemble final system prompt from builder output and CLI overrides.
 */

const path = require('path');
const { buildSystem } = require('./context-builder');
const { readProjectArtifact } = require('./safety');

const MAX_SYSTEM_PROMPT_BYTES = 256 * 1024;

function userHome() {
  return process.env.HOME || process.env.USERPROFILE || '';
}

function isWithin(root, candidate) {
  const relative = path.relative(path.resolve(root), path.resolve(candidate));
  return relative === '' || (relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative));
}

function conventionalFileRoot(ctx, filePath) {
  const cwd = ctx && (ctx.cwdRealpath || ctx.cwd);
  if (cwd && isWithin(cwd, filePath)) return cwd;
  const home = userHome();
  if (home && isWithin(home, filePath)) return home;
  return path.dirname(filePath);
}

function explicitFileRoot(ctx, filePath) {
  if (!path.isAbsolute(filePath)) return process.cwd();
  const cwd = ctx && (ctx.cwdRealpath || ctx.cwd);
  if (cwd && isWithin(cwd, filePath)) return cwd;
  return path.dirname(filePath);
}

function readPromptFile(filePath, root, required = false) {
  if (!filePath) return '';
  try {
    return readProjectArtifact(root, filePath, { maxBytes: MAX_SYSTEM_PROMPT_BYTES }).trim();
  } catch (error) {
    if (required) throw error;
    return '';
  }
}

function conventionalPromptFiles(ctx) {
  const cwd = ctx && (ctx.cwdRealpath || ctx.cwd);
  const home = userHome();
  const globalDir = home ? path.join(home, '.bridge-runner') : null;
  const projectDir = cwd ? path.join(cwd, '.bridge-runner') : null;

  return {
    systemFiles: [
      globalDir && path.join(globalDir, 'SYSTEM.md'),
      projectDir && path.join(projectDir, 'SYSTEM.md'),
    ].filter(Boolean),
    appendFiles: [
      globalDir && path.join(globalDir, 'APPEND_SYSTEM.md'),
      projectDir && path.join(projectDir, 'APPEND_SYSTEM.md'),
    ].filter(Boolean),
  };
}

/**
 * @param {object} ctx
 * @param {object} options
 * @returns {string}
 */
function resolveSystemPrompt(ctx, options = {}) {
  const contextPolicy = options.contextPolicy;
  const progressive = options.progressive !== false;

  let base = '';
  if (options.systemPromptOverride) {
    base = options.systemPromptOverride;
  } else if (options.systemPromptFile) {
    base = readPromptFile(options.systemPromptFile, explicitFileRoot(ctx, options.systemPromptFile), true);
  } else {
    const files = conventionalPromptFiles(ctx);
    for (const filePath of files.systemFiles) {
      const text = readPromptFile(filePath, conventionalFileRoot(ctx, filePath));
      if (text) base = text;
    }
    if (!base) base = buildSystem(ctx, { progressive, contextPolicy });
  }

  if (!options.systemPromptOverride) {
    const files = conventionalPromptFiles(ctx);
    for (const filePath of files.appendFiles) {
      const extra = readPromptFile(filePath, conventionalFileRoot(ctx, filePath));
      if (extra) base = base ? base + '\n\n' + extra : extra;
    }
  }

  if (options.appendSystemPrompt) {
    base = base ? base + '\n\n' + options.appendSystemPrompt.trim() : options.appendSystemPrompt.trim();
  }
  if (options.appendSystemPromptFile) {
    const extra = readPromptFile(
      options.appendSystemPromptFile,
      explicitFileRoot(ctx, options.appendSystemPromptFile),
      true,
    );
    base = base ? base + '\n\n' + extra : extra;
  }

  return base;
}

module.exports = {
  conventionalPromptFiles,
  resolveSystemPrompt,
};
