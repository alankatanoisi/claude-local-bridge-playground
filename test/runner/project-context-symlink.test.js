'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { buildRepoContextBlock } = require('../../src/runner/context-builder');
const delta = require('../../src/runner/instruction-delta');
const { buildAutoMemorySection } = require('../../src/runner/memory/auto-memory');
const { loadInstructionMemory } = require('../../src/runner/memory/instruction-memory');
const registry = require('../../src/runner/prompts/registry');
const { buildRepoMap } = require('../../src/runner/repo-map');
const { isSafeProjectArtifactIdentifier, readProjectArtifact } = require('../../src/runner/safety');
const { buildSkillsIndex, loadSkillBody } = require('../../src/runner/skills/skills-index');
const { resolveSystemPrompt } = require('../../src/runner/system-prompt');

function captureError(fn) {
  try {
    fn();
  } catch (error) {
    return error;
  }
  assert.fail('expected the unsafe artifact read to fail');
}

function fixture() {
  const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'project-context-safety-'));
  const project = path.join(parent, 'project');
  const home = path.join(parent, 'home');
  const outside = path.join(parent, 'outside.md');
  fs.mkdirSync(project);
  fs.mkdirSync(home);
  fs.writeFileSync(outside, 'OUTSIDE_SECRET_MARKER\n');
  return { parent, project, home, outside };
}

describe('project artifact safety boundary', () => {
  it('reads bounded regular files while rejecting links, protected names, and path identifiers', () => {
    const f = fixture();
    try {
      const regular = path.join(f.project, 'notes.md');
      fs.writeFileSync(regular, 'ordinary context\n');
      assert.equal(readProjectArtifact(f.project, regular, { maxBytes: 100 }), 'ordinary context\n');

      const linked = path.join(f.project, 'linked.md');
      fs.symlinkSync(f.outside, linked);
      assert.equal(
        captureError(() => readProjectArtifact(f.project, linked, { maxBytes: 100 })).code,
        'PROJECT_ARTIFACT_SYMLINK',
      );

      const outsideDir = path.join(f.parent, 'outside-dir');
      fs.mkdirSync(outsideDir);
      fs.writeFileSync(path.join(outsideDir, 'nested.md'), 'outside nested context\n');
      fs.symlinkSync(outsideDir, path.join(f.project, 'linked-dir'));
      assert.equal(
        captureError(() =>
          readProjectArtifact(f.project, path.join(f.project, 'linked-dir', 'nested.md'), { maxBytes: 100 }),
        ).code,
        'PROJECT_ARTIFACT_SYMLINK',
      );

      const protectedFile = path.join(f.project, '.env');
      fs.writeFileSync(protectedFile, 'PASSWORD=hidden\n');
      assert.equal(
        captureError(() => readProjectArtifact(f.project, protectedFile, { maxBytes: 100 })).code,
        'PROJECT_ARTIFACT_PROTECTED',
      );

      assert.equal(
        captureError(() => readProjectArtifact(f.project, regular, { maxBytes: 2 })).code,
        'PROJECT_ARTIFACT_TOO_LARGE',
      );
      assert.equal(isSafeProjectArtifactIdentifier('ordinary topic'), true);
      assert.equal(isSafeProjectArtifactIdentifier('../outside'), false);
      assert.equal(isSafeProjectArtifactIdentifier('folder\\outside'), false);
    } finally {
      fs.rmSync(f.parent, { recursive: true, force: true });
    }
  });

  it('keeps symlinked runner context out while preserving ordinary context files', () => {
    const f = fixture();
    const priorHome = process.env.HOME;
    process.env.HOME = f.home;
    try {
      const runnerDir = path.join(f.project, '.bridge-runner');
      const promptsDir = path.join(runnerDir, 'prompts');
      const skillsDir = path.join(runnerDir, 'skills');
      const memoryDir = path.join(runnerDir, 'auto-memory');
      fs.mkdirSync(promptsDir, { recursive: true });
      fs.mkdirSync(skillsDir, { recursive: true });
      fs.mkdirSync(memoryDir, { recursive: true });

      fs.symlinkSync(f.outside, path.join(f.project, 'AGENTS.md'));
      fs.symlinkSync(f.outside, path.join(f.project, 'CLAUDE.md'));
      fs.writeFileSync(path.join(f.project, 'RUNNER.md'), 'ordinary project instructions\n');
      fs.symlinkSync(f.outside, path.join(runnerDir, 'SYSTEM.md'));
      fs.writeFileSync(path.join(runnerDir, 'APPEND_SYSTEM.md'), 'ordinary appended system text\n');
      fs.symlinkSync(f.outside, path.join(promptsDir, 'escape.md'));
      fs.writeFileSync(path.join(promptsDir, 'ordinary.md'), 'ordinary prompt body\n');
      fs.symlinkSync(f.outside, path.join(skillsDir, 'escape.md'));
      fs.writeFileSync(path.join(skillsDir, 'ordinary.md'), 'ordinary skill body\n');
      fs.symlinkSync(f.outside, path.join(f.project, 'package.json'));
      fs.writeFileSync(path.join(f.project, 'pyproject.toml'), '[project]\nname = "ordinary"\n');

      fs.writeFileSync(
        path.join(memoryDir, 'index.json'),
        JSON.stringify({
          entries: [
            { id: 'ordinary', type: 'project', updatedAt: '2026-01-01T00:00:00.000Z' },
            { id: '../../outside', type: 'project', updatedAt: '2026-01-01T00:00:00.000Z' },
            { id: 'linked', type: 'project', updatedAt: '2026-01-01T00:00:00.000Z' },
          ],
          cap: 50,
        }),
      );
      fs.writeFileSync(path.join(memoryDir, 'ordinary.md'), 'ordinary memory body\n');
      fs.symlinkSync(f.outside, path.join(memoryDir, 'linked.md'));

      const memory = loadInstructionMemory(f.project, { includeProjectDocs: true });
      assert.match(memory.text, /ordinary project instructions/);
      assert.doesNotMatch(memory.text, /OUTSIDE_SECRET_MARKER/);

      const system = resolveSystemPrompt(
        { cwd: f.project, cwdRealpath: f.project },
        { contextPolicy: { minimal: true } },
      );
      assert.match(system, /ordinary appended system text/);
      assert.doesNotMatch(system, /OUTSIDE_SECRET_MARKER/);

      assert.equal(registry.loadPrompt(f.project, 'escape'), null);
      assert.equal(registry.loadPrompt(f.project, '../outside'), null);
      assert.equal(registry.loadPrompt(f.project, 'ordinary').body, 'ordinary prompt body');

      const skills = buildSkillsIndex(f.project);
      assert.deepEqual(
        skills.entries.map((entry) => entry.id),
        ['ordinary'],
      );
      assert.equal(loadSkillBody(skills.entries[0]), 'ordinary skill body');

      const repoMap = buildRepoMap(f.project);
      assert.match(repoMap, /pyproject\.toml/);
      assert.doesNotMatch(repoMap, /OUTSIDE_SECRET_MARKER/);

      const autoMemory = buildAutoMemorySection(f.project);
      assert.match(autoMemory, /ordinary memory body/);
      assert.doesNotMatch(autoMemory, /OUTSIDE_SECRET_MARKER/);

      const repoContext = buildRepoContextBlock(
        { cwd: f.project, cwdRealpath: f.project },
        { includeRepoContext: true, includeClaudeMdInRepoContext: true, excludeDynamicFromSystem: true },
      );
      assert.equal(repoContext, null);

      delta.reset();
      delta.snapshot(f.project, ['AGENTS.md']);
      assert.equal(delta.detectChange(f.project), null);
    } finally {
      delta.reset();
      if (priorHome === undefined) delete process.env.HOME;
      else process.env.HOME = priorHome;
      fs.rmSync(f.parent, { recursive: true, force: true });
    }
  });
});
