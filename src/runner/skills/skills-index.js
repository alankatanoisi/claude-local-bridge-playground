'use strict';

/**
 * Skills index — lazy metadata discovery from project-local skill files.
 */

const fs = require('fs');
const path = require('path');
const { readProjectArtifact } = require('../safety');

const PER_ENTRY_CAP = 280;
const TOTAL_CAP = 2800;
const MAX_SKILL_FILE_BYTES = 256 * 1024;

function skillsDirs(cwd) {
  const dirs = [path.join(cwd, '.bridge-runner', 'skills')];
  dirs.push(path.join(cwd, '.cursor', 'skills'));
  return dirs;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx <= 0) continue;
    meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return { meta, body: match[2] };
}

function buildSkillsIndex(cwd) {
  const entries = [];
  let total = 0;

  for (const dir of skillsDirs(cwd)) {
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      if (!name.endsWith('.md')) continue;
      const filePath = path.join(dir, name);
      let raw;
      try {
        raw = readProjectArtifact(cwd, filePath, { maxBytes: MAX_SKILL_FILE_BYTES });
      } catch {
        continue;
      }
      const { meta, body } = parseFrontmatter(raw);
      const id = meta.name || name.replace(/\.md$/, '');
      const desc = (meta.description || body.split('\n')[0] || id).slice(0, PER_ENTRY_CAP);
      const line = '- **' + id + '**: ' + desc;
      if (total + line.length > TOTAL_CAP) break;
      entries.push({ id, filePath, root: cwd, line, description: desc });
      total += line.length;
    }
  }

  const listing = entries.length
    ? '## Available skills (metadata only; request activation to load body)\n\n' + entries.map((e) => e.line).join('\n')
    : '';

  return { entries, listing: listing.slice(0, TOTAL_CAP) };
}

function resolveSkillEntry(cwd, nameOrId) {
  const key = String(nameOrId || '').trim();
  if (!key) return null;
  const index = buildSkillsIndex(cwd);
  return index.entries.find((entry) => entry.id === key || path.basename(entry.filePath, '.md') === key) || null;
}

function loadSkillBody(entry) {
  if (!entry || !entry.filePath || !entry.root) return null;
  try {
    const raw = readProjectArtifact(entry.root, entry.filePath, { maxBytes: MAX_SKILL_FILE_BYTES });
    const { body } = parseFrontmatter(raw);
    return body.trim();
  } catch {
    return null;
  }
}

module.exports = {
  PER_ENTRY_CAP,
  TOTAL_CAP,
  buildSkillsIndex,
  loadSkillBody,
  resolveSkillEntry,
  skillsDirs,
};
