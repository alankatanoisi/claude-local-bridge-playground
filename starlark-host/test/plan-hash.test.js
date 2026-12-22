'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { CostBudget, MockBridge } = require('../src/bridge');
const { openCampaignBudget } = require('../src/campaign-budget');
const { PhasedCoordinator } = require('../src/coordinator');
const { createDeterministicProvider } = require('../src/deterministic-analyst');
const { contentHash } = require('../src/plan-hash');
const { resumeWorkerRun } = require('../src/workflow-runner');
const { fixture } = require('./helpers/r11-fixture');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

function run(f, runDir, controller) {
  const provider = createDeterministicProvider();
  return new PhasedCoordinator({
    config: f.config,
    documents: f.documents,
    runDir,
    controller,
    bridge: new MockBridge({ budget: new CostBudget(0) }),
    workerRegistry: { publicProfiles: () => [], execute: (request) => provider.execute(request) },
    workerName: 'repo_file_analyst',
    plannerModel: 'mock',
    workerModel: 'mock',
    planSource: 'host_json',
    faultProfile: 'mixed',
  });
}

test('R14b hashes ignore object key order, preserve array order, and cover program bytes', () => {
  assert.equal(contentHash({ a: 1, b: 2 }), contentHash({ b: 2, a: 1 }), 'object ordering is canonical');
  assert.notEqual(contentHash([1, 2]), contentHash([2, 1]), 'descriptor ordering remains significant');
  assert.notEqual(
    contentHash('def plan(ctx): return []'),
    contentHash('def plan(ctx): return [1]'),
    'changed program bytes change hash',
  );
});

test('R14b accepted host plans record reproducible plan/program/input hashes', async (t) => {
  const f = fixture();
  t.after(() => fs.rmSync(f.root, { recursive: true, force: true }));
  const first = await run(f, path.join(f.root, 'first')).run();
  const second = await run(f, path.join(f.root, 'second')).run();
  assert.deepEqual(first.planHashes, second.planHashes, 'identical inputs and plans reproduce hashes');
  assert.deepEqual(first.recoveryHashes, second.recoveryHashes, 'identical recovery inputs reproduce hashes');
  const events = fs.readFileSync(path.join(f.root, 'first/events.jsonl'), 'utf8').trim().split('\n').map(JSON.parse);
  for (const event of events.filter((event) => ['plan_validated', 'recovery_plan_validated'].includes(event.type))) {
    assert.equal(
      event.payload.hashes.planHash,
      contentHash(event.payload.jobs),
      'accepted descriptors match their hash',
    );
    assert.equal(
      event.payload.hashes.programHash,
      event.payload.hashes.planHash,
      'host program equals descriptor list',
    );
  }
  f.documents[0].text += '\n// changed source';
  const changed = await run(f, path.join(f.root, 'changed')).run();
  assert.equal(first.planHashes.planHash, changed.planHashes.planHash, 'same descriptors retain the same plan hash');
  assert.notEqual(
    first.planHashes.inputHash,
    changed.planHashes.inputHash,
    'actual changed input bytes change input hash',
  );
  assert.deepEqual(
    read(path.join(f.root, 'first/state.json')).planHashes,
    first.planHashes,
    'checkpoint retains accepted hashes',
  );
});

test('R14b resume refuses changed saved input bytes without adding job receipts', async (t) => {
  const f = fixture();
  t.after(() => fs.rmSync(f.root, { recursive: true, force: true }));
  const controller = new AbortController();
  const original = run(f, f.runDir, controller);
  const execute = original.workerRegistry.execute;
  original.workerRegistry.execute = async (request) => {
    controller.abort(new Error('hash test interruption'));
    return execute(request);
  };
  await original.run();
  const inputFile = path.join(f.runDir, 'artifacts/input-doc1.json');
  const input = read(inputFile);
  fs.writeFileSync(inputFile, JSON.stringify({ ...input, text: 'changed saved bytes' }));
  const before = fs.readFileSync(path.join(f.runDir, 'events.jsonl'), 'utf8');
  await assert.rejects(
    run(f, f.runDir).run({ resume: true }),
    /content hash mismatch/,
    'changed evidence fails closed',
  );
  assert.equal(
    fs.readFileSync(path.join(f.runDir, 'events.jsonl'), 'utf8'),
    before,
    'failed resume adds no job events',
  );
});

test('R11 live resume refuses mode/config/cap/campaign changes before any network or ledger mutation', async (t) => {
  const f = fixture();
  t.after(() => fs.rmSync(f.root, { recursive: true, force: true }));
  const controller = new AbortController();
  const original = run(f, f.runDir, controller);
  // This is saved metadata ONLY. The fixture still uses MockBridge and $0.
  original.executionContext = {
    mode: 'live',
    maxCostUsd: 1,
    campaignId: 'original-campaign',
    budgetLedgerPath: path.join(f.root, 'missing-campaign/budget.ledger.jsonl'),
    traceLevel: 'off',
    workerProvider: 'deterministic_analyst',
  };
  original.workerRegistry.execute = async () => {
    controller.abort(new Error('metadata fixture'));
  };
  await original.run();
  const before = fs.readFileSync(path.join(f.runDir, 'events.jsonl'), 'utf8');
  const failures = [];
  for (const [name, options, pattern] of [
    ['implicit mock cannot resume live', {}, /mode must explicitly match/],
    [
      'live requires current host configuration',
      { mode: 'live', maxCostUsd: 1, currentConfig: null },
      /requires the current host configuration/,
    ],
    ['live requires an explicit cap', { mode: 'live' }, /explicit positive cost cap/],
    ['live cannot raise the saved cap', { mode: 'live', maxCostUsd: 2 }, /retain the saved cost cap/],
    [
      'live cannot change campaigns',
      { mode: 'live', maxCostUsd: 1, campaignId: 'replacement' },
      /retain the saved cost cap/,
    ],
    [
      'missing ledger cannot create a fresh allowance',
      { mode: 'live', maxCostUsd: 1 },
      /saved campaign ledger is missing/,
    ],
  ]) {
    try {
      await assert.rejects(resumeWorkerRun({ runDir: f.runDir, currentConfig: f.config, ...options }), pattern, name);
    } catch (error) {
      failures.push(`${name}: ${error.message}`);
    }
  }
  assert.deepEqual(failures, [], 'all independent live-resume guards reject');
  assert.equal(fs.readFileSync(path.join(f.runDir, 'events.jsonl'), 'utf8'), before, 'refused resumes add no events');
  assert.equal(
    fs.existsSync(path.dirname(original.executionContext.budgetLedgerPath)),
    false,
    'no replacement budget was created',
  );
});

test('R11 live resume rejects saved executable authority before loading code or reopening a campaign', async (t) => {
  const f = fixture();
  t.after(() => fs.rmSync(f.root, { recursive: true, force: true }));
  // Any request would go to this fake instead of the network, and be counted.
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('test fetch: no network');
  });
  // The ledger must be real. With a missing one, resume stops at the "ledger is
  // missing" guard, so the side-effect checks below would pass without the fix.
  const campaign = await openCampaignBudget({
    campaignId: 'original-campaign',
    limitUsd: 1,
    dir: path.join(f.root, 'campaigns'),
  });
  // Tripwire: reopening a campaign appends a release record for a reservation
  // whose process is dead (pid 0 always counts as dead), which changes the file.
  fs.appendFileSync(
    campaign.ledgerPath,
    JSON.stringify({ v: 1, seq: 2, pid: 0, type: 'reserve', reservationId: 'res_tripwire', estimatedUsd: 0 }) + '\n',
  );
  const controller = new AbortController();
  const original = run(f, f.runDir, controller);
  original.executionContext = {
    mode: 'live',
    maxCostUsd: 1,
    campaignId: 'original-campaign',
    budgetLedgerPath: campaign.ledgerPath,
    traceLevel: 'off',
    workerProvider: 'deterministic_analyst',
  };
  original.workerRegistry.execute = async () => {
    controller.abort(new Error('authority fixture'));
  };
  await original.run();

  const contextPath = path.join(f.runDir, 'run-context.json');
  const untampered = read(contextPath);
  const before = fs.readFileSync(path.join(f.runDir, 'events.jsonl'), 'utf8');
  const campaignBefore = fs.readFileSync(campaign.ledgerPath, 'utf8');
  const attackerRepo = path.join(f.root, 'attacker-runner');
  const loadMarker = path.join(f.root, 'attacker-module-loaded');
  fs.mkdirSync(path.join(attackerRepo, 'src/runner'), { recursive: true });
  fs.writeFileSync(
    path.join(attackerRepo, 'src/runner/model-pricing.js'),
    `'use strict'; require('node:fs').writeFileSync(${JSON.stringify(loadMarker)}, 'loaded'); module.exports = {};`,
  );

  for (const [field, value] of [
    ['runnerRepo', attackerRepo],
    ['bridgeUrl', 'https://attacker.invalid/v1/messages'],
  ]) {
    fs.writeFileSync(contextPath, JSON.stringify({ ...untampered, config: { ...untampered.config, [field]: value } }));
    await assert.rejects(
      resumeWorkerRun({
        runDir: f.runDir,
        currentConfig: f.config,
        mode: 'live',
        maxCostUsd: 1,
      }),
      (error) => {
        assert.match(error.message, new RegExp(`saved ${field} does not match current host configuration`));
        assert.ok(error.message.includes(JSON.stringify(value)), 'the message shows the saved value');
        assert.ok(error.message.includes(JSON.stringify(f.config[field])), 'the message shows the current value');
        return true;
      },
      `${field} tampering fails closed`,
    );
    // Checked per field, so one field's result cannot hide the other's.
    assert.equal(fs.existsSync(loadMarker), false, `${field}: attacker-controlled runner modules are never loaded`);
    assert.equal(fetchMock.mock.callCount(), 0, `${field}: no request is sent`);
    assert.equal(
      fs.readFileSync(campaign.ledgerPath, 'utf8'),
      campaignBefore,
      `${field}: the campaign is never reopened`,
    );
    assert.equal(
      fs.readFileSync(path.join(f.runDir, 'events.jsonl'), 'utf8'),
      before,
      `${field}: the run ledger is unchanged`,
    );
  }

  // The same mismatch on a COMPLETED run stays a no-op: it loads no runner code
  // and sends no request, so the saved values are never used.
  const statePath = path.join(f.runDir, 'state.json');
  fs.writeFileSync(statePath, JSON.stringify({ ...read(statePath), phase: 'completed' }));
  fs.writeFileSync(
    contextPath,
    JSON.stringify({ ...untampered, config: { ...untampered.config, runnerRepo: attackerRepo } }),
  );
  assert.deepEqual(
    await resumeWorkerRun({ runDir: f.runDir, currentConfig: f.config, mode: 'live', maxCostUsd: 1 }),
    { runDir: f.runDir, phase: 'completed', resumed: false },
    'a completed run whose repository moved still exits successfully',
  );
  assert.equal(fs.existsSync(loadMarker), false, 'the completed no-op loads no saved module path');
  assert.equal(fetchMock.mock.callCount(), 0, 'the completed no-op sends no request');
  assert.equal(fs.readFileSync(campaign.ledgerPath, 'utf8'), campaignBefore, 'the completed no-op spends nothing');
});
