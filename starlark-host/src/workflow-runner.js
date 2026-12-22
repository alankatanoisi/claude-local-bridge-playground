'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const { ClaudeBridge, CostBudget, MockBridge } = require('./bridge');
const { openCampaignBudget } = require('./campaign-budget');
const { PhasedCoordinator } = require('./coordinator');
const { createDeterministicProvider } = require('./deterministic-analyst');
const { atomicWrite } = require('./ledger');
const { discoverRepositoryDocuments } = require('./repo-manifest');
const { collectTestFailureDocuments } = require('./test-triage');
const { createBridgeWorkerRegistry } = require('./worker-registry');

const ROOT = path.resolve(__dirname, '..');

/**
 * Prepare inputs using host-owned capabilities.
 *
 * The workflow configuration may name a repository collector or one approved
 * test suite. It cannot provide an arbitrary shell command at runtime.
 */
async function prepareWorkflowDocuments({ config, workflowName, prototypeRoot = ROOT }) {
  const workflow = config.workflows?.[workflowName];
  if (!workflow) throw new Error(`unknown workflow '${workflowName}'`);

  if (workflow.input?.type === 'repository') {
    const documents = discoverRepositoryDocuments({
      root: config.targetRoot,
      includeRoots: workflow.input.includeRoots,
      extensions: workflow.input.extensions,
      maxFiles: workflow.input.maxFiles,
      maxFileBytes: workflow.input.maxFileBytes,
      maxTotalBytes: workflow.input.maxTotalBytes,
    });
    if (documents.length === 0) throw new Error(`workflow '${workflowName}' selected no repository files`);
    return {
      documents,
      receipt: {
        type: 'repository',
        targetRoot: config.targetRoot,
        selected: documents.map(publicInput),
      },
    };
  }

  if (workflow.input?.type === 'test_suite') {
    const collected = await collectTestFailureDocuments({
      suiteName: workflow.input.suite,
      suites: config.testSuites,
      baseRoot: prototypeRoot,
    });
    if (collected.documents.length === 0) {
      throw new Error(`test suite '${collected.suite}' produced no parseable failures`);
    }
    return {
      documents: collected.documents,
      receipt: {
        type: 'test_suite',
        suite: collected.suite,
        execution: publicExecution(collected.execution),
        selected: collected.documents.map(publicInput),
      },
    };
  }

  throw new Error(`workflow '${workflowName}' has unsupported input type '${workflow.input?.type || ''}'`);
}

/**
 * Execute one workflow through the same coordinator used by the original
 * experiment. Concrete provider/model routes remain host-owned configuration.
 */
async function runWorkflow({
  config,
  workflowName,
  mode = 'mock',
  plannerModel = config.fixedPlannerModel,
  plannerLadder = null,
  workerModel = config.fixedWorkerModel,
  faultProfile = 'none',
  traceLevel = config.traceLevel || 'off',
  maxCostUsd = 0,
  campaignId = null,
  workerProvider = 'local_claude_bridge',
  planSource = 'starlark',
  runRoot = path.join(ROOT, 'workflow-runs'),
  prototypeRoot = ROOT,
  controller,
}) {
  validateRunOptions({ config, mode, faultProfile, traceLevel, maxCostUsd });
  const workflow = config.workflows[workflowName];
  const collection = await prepareWorkflowDocuments({ config, workflowName, prototypeRoot });
  const runDir = makeRunDir({ runRoot, workflowName, mode, plannerModel, workerModel, faultProfile });
  // Live spend is metered by the durable campaign ledger (R1): separate
  // commands naming the same campaign share ONE allowance instead of each
  // starting a fresh in-memory cap. Mock runs stay in-memory and free.
  const budget = mode === 'live' ? await openCampaignBudget({ campaignId, limitUsd: maxCostUsd }) : new CostBudget(0);
  const traceId = `workflow-${crypto.randomUUID()}`;
  const bridge =
    mode === 'live'
      ? new ClaudeBridge({
          runnerRepo: config.runnerRepo,
          bridgeUrl: config.bridgeUrl,
          callerToken: process.env.BRIDGE_CALLER_TOKEN,
          budget,
          effort: config.effort,
          traceLevel,
          traceId,
          runId: traceId,
        })
      : new MockBridge({ budget, workerName: workflow.worker });

  if (!['local_claude_bridge', 'deterministic_analyst'].includes(workerProvider)) {
    throw new Error(`unknown worker provider '${workerProvider}'`);
  }
  const modelRoutes = routesForProfiles(config.workerProfiles, workerModel, workerProvider);
  const workerRegistry = createBridgeWorkerRegistry({
    profiles: config.workerProfiles,
    bridge,
    modelRoutes,
    extraProviders: { deterministic_analyst: createDeterministicProvider() },
  });
  const workflowConfig = {
    ...config,
    objective: workflow.objective,
    workerName: workflow.worker,
    // Every input must become exactly one job, but discovery already bounded
    // this count. Generated Starlark cannot expand the fan-out beyond it.
    maxJobsPerPhase: collection.documents.length,
  };
  const coordinator = new PhasedCoordinator({
    config: workflowConfig,
    bridge,
    plannerModel,
    plannerLadder,
    workerModel,
    faultProfile,
    runDir,
    documents: collection.documents,
    workerName: workflow.worker,
    workerRegistry,
    planSource,
    controller,
    executionContext: {
      mode,
      maxCostUsd,
      campaignId: budget.campaignId || null,
      budgetLedgerPath: budget.ledgerPath || null,
      traceLevel,
      workerProvider,
    },
  });

  atomicWrite(path.join(runDir, 'collection.json'), collection.receipt);
  const started = Date.now();
  try {
    const state = await coordinator.run();
    return summarizeWorkflow({
      workflowName,
      mode,
      plannerModel,
      workerModel,
      faultProfile,
      runDir,
      durationMs: Date.now() - started,
      collection: collection.receipt,
      state,
      budget,
    });
  } catch (error) {
    coordinator.state.phase = 'failed';
    coordinator.state.error = { name: error.name, message: error.message };
    coordinator.ledger.append('run_failed', coordinator.state.error);
    coordinator.checkpoint();
    error.runDir = runDir;
    throw error;
  }
}

/** Reopen the same run for either CLI; no collection or replanning on resume. */
async function resumeWorkerRun({
  runDir,
  currentConfig = null,
  mode = 'mock',
  maxCostUsd = 0,
  campaignId = null,
  controller,
}) {
  runDir = path.resolve(runDir);
  const saved = JSON.parse(fs.readFileSync(path.join(runDir, 'run-context.json'), 'utf8'));
  const context = saved.executionContext;
  if (!context || mode !== context.mode) throw new Error('resume mode must explicitly match the saved run mode');
  const state = JSON.parse(fs.readFileSync(path.join(runDir, 'state.json'), 'utf8'));
  const completed = state.phase === 'completed';
  // Two saved fields could redirect a live resume: runnerRepo (code we load)
  // and bridgeUrl (where prompts and the caller token go). Both must equal the
  // host configuration loaded for this invocation, checked before any module
  // loading, budget reopening, or network request. ONLY those two are compared;
  // other saved fields, such as the campaign ledger path, are still trusted.
  // A completed run uses neither, so a repo that has since moved is no obstacle.
  const liveAuthority = mode === 'live' && !completed ? resolveLiveResumeAuthority(saved.config, currentConfig) : null;
  validateRunOptions({
    config: liveAuthority ? currentConfig : saved.config,
    mode,
    faultProfile: saved.faultProfile,
    traceLevel: context.traceLevel,
    maxCostUsd,
  });
  if (mode === 'live' && (maxCostUsd !== context.maxCostUsd || (campaignId && campaignId !== context.campaignId))) {
    throw new Error('live resume must retain the saved cost cap and campaign');
  }
  // A completed run is a read-only no-op, including no new budget calls.
  if (completed) return { runDir, phase: state.phase, resumed: false };
  if (mode === 'live' && (!context.budgetLedgerPath || !fs.existsSync(context.budgetLedgerPath))) {
    throw new Error('saved campaign ledger is missing; refusing to create a fresh allowance on resume');
  }
  const budget =
    mode === 'live'
      ? await openCampaignBudget({
          campaignId: context.campaignId,
          limitUsd: maxCostUsd,
          dir: path.dirname(path.dirname(context.budgetLedgerPath)),
        })
      : new CostBudget(0);
  const traceId = `resume-${crypto.randomUUID()}`;
  const bridge =
    mode === 'live'
      ? new ClaudeBridge({
          runnerRepo: liveAuthority.runnerRepo,
          bridgeUrl: liveAuthority.bridgeUrl,
          callerToken: process.env.BRIDGE_CALLER_TOKEN,
          budget,
          effort: saved.config.effort,
          traceLevel: context.traceLevel,
          traceId,
          runId: traceId,
        })
      : new MockBridge({ budget, workerName: saved.workerName });
  const workerRegistry = createBridgeWorkerRegistry({
    profiles: saved.config.workerProfiles,
    bridge,
    modelRoutes: routesForProfiles(saved.config.workerProfiles, saved.workerModel, context.workerProvider),
    extraProviders: { deterministic_analyst: createDeterministicProvider() },
  });
  const coordinator = new PhasedCoordinator({ ...saved, bridge, workerRegistry, runDir, controller });
  const result = await coordinator.run({ resume: true });
  return {
    runDir,
    phase: result.phase,
    resumed: true,
    successes: result.results.filter((item) => item.ok).length,
    failures: result.results.filter((item) => !item.ok).length,
    estimatedCostUsd: budget.usedUsd,
    campaignId: budget.campaignId || null,
  };
}

function resolveLiveResumeAuthority(savedConfig, currentConfig) {
  if (!currentConfig) {
    throw new Error('live resume requires the current host configuration');
  }
  for (const field of ['runnerRepo', 'bridgeUrl']) {
    if (typeof currentConfig[field] !== 'string' || currentConfig[field].length === 0) {
      throw new Error(`current host configuration is missing ${field}`);
    }
    if (savedConfig?.[field] !== currentConfig[field]) {
      // The saved value is untrusted text about to be printed to a terminal, so
      // JSON.stringify quotes it and escapes newlines and ESC (the character
      // that starts terminal color/cursor commands).
      throw new Error(
        `saved ${field} does not match current host configuration; refusing live resume ` +
          `(saved: ${JSON.stringify(savedConfig?.[field])}, current: ${JSON.stringify(currentConfig[field])}). ` +
          'If you moved the repository or changed its configuration, resume from the original setup or start a new run.',
      );
    }
  }
  return {
    runnerRepo: currentConfig.runnerRepo,
    bridgeUrl: currentConfig.bridgeUrl,
  };
}

function routesForProfiles(profiles, workerModel, provider = 'local_claude_bridge') {
  const routes = {};
  for (const profile of Object.values(profiles)) {
    routes[profile.route] = {
      provider,
      model: workerModel,
    };
  }
  return routes;
}

function validateRunOptions({ config, mode, faultProfile, traceLevel, maxCostUsd }) {
  if (!['mock', 'live'].includes(mode)) throw new Error('mode must be mock or live');
  if (!['none', 'mixed'].includes(faultProfile)) throw new Error('fault profile must be none or mixed');
  if (!['off', 'summary', 'redacted', 'full'].includes(traceLevel)) throw new Error('invalid trace level');
  if (mode === 'live' && (!Number.isFinite(maxCostUsd) || maxCostUsd <= 0)) {
    throw new Error('live mode requires an explicit positive cost cap');
  }
  if (mode === 'live' && maxCostUsd > config.maxExperimentCostUsd) {
    throw new Error(`cost cap $${maxCostUsd} exceeds configured ceiling $${config.maxExperimentCostUsd}`);
  }
}

function makeRunDir({ runRoot, workflowName, mode, plannerModel, workerModel, faultProfile }) {
  fs.mkdirSync(runRoot, { recursive: true, mode: 0o700 });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const suffix = crypto.randomUUID().slice(0, 8);
  const name = [stamp, workflowName, mode, plannerModel, workerModel, faultProfile, suffix]
    .join('__')
    .replace(/[^a-zA-Z0-9._-]/g, '_');
  const runDir = path.join(runRoot, name);
  fs.mkdirSync(runDir, { mode: 0o700 });
  return runDir;
}

function publicInput(document) {
  return {
    id: document.id,
    kind: document.kind,
    path: document.relativePath,
    bytes: document.bytes,
    sha256: document.sha256,
    metadata: document.metadata || {},
  };
}

function publicExecution(execution) {
  return {
    command: execution.command,
    cwd: execution.cwd,
    exitCode: execution.exitCode,
    signal: execution.signal,
    timedOut: execution.timedOut,
    truncated: execution.truncated,
    stdoutBytes: Buffer.byteLength(execution.stdout),
    stderrBytes: Buffer.byteLength(execution.stderr),
  };
}

function summarizeWorkflow({
  workflowName,
  mode,
  plannerModel,
  workerModel,
  faultProfile,
  runDir,
  durationMs,
  collection,
  state,
  budget,
}) {
  return {
    workflow: workflowName,
    mode,
    plannerModel,
    workerModel,
    faultProfile,
    phase: state.phase,
    inputs: collection.selected.length,
    planAttempts: state.planMetrics?.attempts || 0,
    recoveryAttempts: state.recoveryMetrics?.attempts || 0,
    successes: state.results.filter((item) => item.ok).length,
    failures: state.results.filter((item) => !item.ok).length,
    synthesisOk: state.phase === 'completed' && !state.synthesisFailure,
    durationMs,
    estimatedCostUsd: budget.usedUsd,
    // Durable campaign fields (absent for in-memory mock budgets).
    campaignId: budget.campaignId || null,
    campaignLimitUsd: budget.campaignId ? budget.limitUsd : null,
    campaignRemainingUsd: budget.campaignId ? budget.remainingUsd : null,
    budgetLedgerPath: budget.ledgerPath || null,
    runDir,
    trace: state.trace,
  };
}

module.exports = {
  ROOT,
  prepareWorkflowDocuments,
  routesForProfiles,
  runWorkflow,
  resumeWorkerRun,
  summarizeWorkflow,
  validateRunOptions,
};
