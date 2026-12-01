# Claude Local Bridge Playground unfinished work inventory

**November 30, 2026** · Runtime and repository baseline `f8b8661` · [Standalone HTML edition](unfinished-work-inventory-2026-11-30.html)

73 entries across 10 areas, with a crosswalk for all 30 assignments on the October board.

## Where to pick up

The playground has three substantial directions to choose from. **Improve the everyday runner** if the goal is to make real work easier to trust. Start with the isolated finish-verification experiment or the existing coordinator’s success criteria. **Continue the Starlark lab** if the goal is to learn how a tightly bounded plan can drive many workers. Start by recovering and reconciling the local corrections to the already-reviewed branch. **Return to bridge maintenance** if the immediate goal is a reliable Claude connection from editors and T3 Code. Start with the later fingerprint drift reports and a narrowly scoped compatibility check.

Two items deserve attention before choosing a larger direction. Confirm whether the credential recorded in public history was invalidated (**SEC-01**). Preserve the unpublished finish-verification work and locate the temporary Starlark corrections before starting fresh (**GIT-05**, **STAR-03**, **QA-01**). The shared checkout already contains five changes from earlier work. This inventory draws on those records without including those changes in the report commit.

| If you want to learn or improve…                                             | First contained piece of work                                                              | What would count as progress                                                                                                     |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Whether the runner knows when it is finished                                 | Review **QA-01** and **ORCH-01** together, then choose one bounded verification path       | A deliberately unsuccessful run is recorded as unsuccessful, and the outcome points to evidence the reader can check             |
| Whether orchestration can stop and resume without buying the same work twice | Reconcile **STAR-02**, **STAR-03**, and **STAR-04** against current main                   | Simulated interruption reuses the saved result, storage failure stops spending, and tests leave private experiment folders alone |
| Whether the bridge is ready for everyday use after time away                 | Check **BR-01**, **BR-03**, and **ACP-01**                                                 | The chosen installed host and model pass a tiny request, a streamed reply, and a real tool-result round trip                     |
| A small, concrete programming task                                           | Pick **RUN-03** nested skill discovery or **DOC-02** a single command-builder browser test | One previously failing ordinary workflow gets a focused regression test                                                          |
| A more speculative research question                                         | Pick **LAB-01** a model-free comparison or **LAB-04** the Jev classifier study             | Agree on the same task, fixtures, scoring, and stop condition before comparing approaches                                        |

**My preferred sequence** is to confirm the credential status and preserve the local experiments, then use one verification-focused runner task to get reacquainted with the project. Choose the Starlark recovery sequence first if you expect to run another paid campaign. Either choice fits the project’s original purpose as a local research playground.

## How to read the inventory

The **bridge** is the local service that forwards model requests. The **runner** is the loop that asks a model what to do, checks its tool requests, and returns results. The **native coordinator** arranges several runner workers. **Starlark** is a separate lab where a restricted programming language emits job descriptions and a host handles execution, budgets, and records. **Agent Client Protocol (ACP)** connects an editor or T3 Code to the runner.

A **branch** is a named line of Git work. A **worktree** is an additional folder checked out from the same Git history. A **pull request** is a request to merge changes, sometimes used here to share review documents. **Main** is the default branch. A **regression test** checks that behavior stays correct after later edits. A **fixture** is disposable input for a test.

| Status     | Meaning in this report                                                          |
| ---------- | ------------------------------------------------------------------------------- |
| Open       | A specific residual has current source or review evidence                       |
| Partial    | Useful behavior exists and a named part of the original goal remains unfinished |
| Review     | A concrete review, reconciliation, or landing decision is due                   |
| Local only | Work or evidence was prepared outside published main                            |
| Verify     | A dated claim has no current acceptance result in the inspected evidence        |
| Decision   | The next commitment belongs to Alan                                             |
| Parked     | An idea or experiment recorded for possible later use                           |
| Abandoned  | A historical direction was deliberately dropped or frozen                       |
| Superseded | Later work covers the old objective or replaces the original approach           |

The item codes let you refer to a single entry when choosing a task. Several old trackers describe the same issue under different names. Those older identifiers appear alongside the relevant entry. **The list includes open residuals, proposed research, and paths that were deliberately retired.** A dated positive result applies to its tested source, machine, and inputs.

## GitHub and local work

### GIT-01 · Starlark invariant review draft

**Status** Review · **Last evidence** November 30 GitHub read

Pull request #32 is a draft containing review documents. It targets the **Starlark resume branch**, and GitHub reports zero checks on that particular draft. The review has already happened and found blockers. The implementation needs its own reconcile-and-land decision. See **STAR-02** through **STAR-04**. [Draft review](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/32)

### GIT-02 · August protected-path pull request

**Status** Superseded · **Last evidence** November 30 GitHub read

Pull request #26 remains open and conflicting. Its principal code objective was addressed on current main by #33 and November hardening. Its charter and roadmap edits merit a selective comparison if updating the docs. Decide whether to close it after that comparison. [Original pull request](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/26) · [Merged replacement](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/33)

### GIT-03 · October fingerprint pull request

**Status** Superseded · **Last evidence** November 30 GitHub read

Pull request #30 is open and conflicting. It pins Claude Code 2.1.287. Main contains the later 2.1.301 and 2.1.322 updates, so the remaining decision is administrative closure. A fresh drift check is a separate maintenance task. [Original pull request](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/30) · [November maintenance](bridge-maintenance-2026-11-11.md)

### GIT-04 · July orchestration-study revision

**Status** Decision · **Last evidence** November 30 GitHub read

Draft #21 contains the July R2 fact-check on a branch 182 commits behind the baseline and currently conflicting. Main has #22’s consolidation. Compare individual research corrections and choose which still matter before closing the draft or preparing an updated reconciliation. Old green checks apply to that old submission. [R2 draft](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/21) · [Merged consolidation](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/22)

### GIT-05 · Preserve local-only work and handoffs

**Status** Local only · **Last evidence** November 30 filesystem and Git inspection

The main checkout has two modified files and three untracked files, including the November 12 shell review and two fingerprint reports. The `codex/verify-finish-offline-2026-11-11` worktree has 12 modified and six untracked files. Its branch tip alone contains none of those edits. Ten registered worktrees were inspected. The September abort, synthesis, and short handoff branch tips are ancestors of main. The Starlark resume branch holds three distinct commits beyond its common base. One named saved-change bundle, called a **stash**, contains Cursor session-state changes. Decide what to preserve, publish, and eventually remove after each owner confirms the work. [Published shell handoff](../HANDOFF-persistent-shell-single-use-2026-11-12.md) · [Starlark branch comparison](https://github.com/alankatanoisi/claude-local-bridge-playground/compare/main...codex/starlark-resume-2020-2026-09-26)

### GIT-06 · Stranded May and June branches

**Status** Parked · **Last evidence** November 30 ancestry check

The May Copilot coverage branches contain four and three distinct commits respectively (`copilot/analyze-test-coverage` and `copilot/analyze-test-coverage-again`). The protocol-parity branch has one distinct use-case document commit. Re-evaluate only the parts that cover a present gap. The old transport-architecture, runner-report, and Harbor harness branch tips are already ancestors of main. Closed #15 is a historical docs-and-builder proposal worth mining only if the present documentation effort needs it. [Coverage branch](https://github.com/alankatanoisi/claude-local-bridge-playground/compare/main...copilot/analyze-test-coverage) · [Closed docs proposal](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/15)

### GIT-07 · Tracker and dependency housekeeping

**Status** Decision · **Last evidence** November 30 GitHub read

GitHub lists two open issues, #18 and #20, both titled as Google Chat tests. The retained dependency pull requests #5, #28, and #31 are closed. The unused Jest dependency removal landed separately in October. Decide whether to close the test issues and whether a fresh dependency review serves a real maintenance need. [Issue #18](https://github.com/alankatanoisi/claude-local-bridge-playground/issues/18) · [Issue #20](https://github.com/alankatanoisi/claude-local-bridge-playground/issues/20) · [Dependency cleanup](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/023d056)

## Safety and recovery

### SEC-01 · Credential invalidation and public history

**Status** Open · **Last evidence** November 30 count-only check

The August architecture review recorded an accidentally captured Claude login credential. The affected historical revision is still reachable from main. A count-only check found one matching historical file and zero matching current files in the affected report folder. Repository visibility is public. I found no confirmation of invalidation. Confirm revocation or rotation through the account first. Treat any history rewrite or repository secret-scanning configuration as a separate owner decision. Credential values and the affected historical file link are omitted here. [August architecture review](runner-architecture-progress-review-2026-08-10.md)

### SEC-02 · Single-use fast shell follow-up

**Status** Open · **Last evidence** November 12 local review, checked against November 30 source

Merged #34 kept the speed benefit of pre-starting Bash while giving each command a separate process. The later local review recorded a remaining startup-file issue in the opt-in fast path and a child process that survives timeout. The startup environment and cutoff lifecycle are bounded defensive follow-ups. Separately record the known repeat-on-early-exit and output-boundary behavior. Preserve the single-use design. [Merged change](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/34) · [Published build record](../HANDOFF-persistent-shell-single-use-2026-11-12.md)

### SEC-03 · Redaction coverage and old local artifacts

**Status** Partial · **Last evidence** November 30 source review and September field records

Central redaction and private file permissions are implemented. The September audit identified coverage gaps for modern credential formats and generic private-key blocks. The inspected source still lacks the named format coverage. Check synthetic values across whole messages, streamed chunks, structured objects, and exports. Older artifact file modes remain a local verification item. Cross-line tokens, transformed strings, and binary content require separate claims. [Safety implementation](../src/runner/safety.js) · [Redaction boundary](../src/runner/redaction-boundary.js) · [Security policy](../SECURITY.md)

### SEC-04 · File-tool coverage beyond HS-01

**Status** Partial · **Last evidence** November 30 source and test inventory

HS-01, the case-variant protected-path issue, landed in #33 and November follow-ups. Remaining older Safari coverage includes sibling write tools across symbolic links and hard links, testing on a case-sensitive volume, and runner-created worktree composition. A symbolic link points to another path. A hard link is another name for the same file. Start with a current test matrix to avoid redoing existing cases. Historical references include FD-02, FD-13, Safari A5, and HE-01. [Merged hardening](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/33) · [Safari remediation plan](../HANDOFF-safari-3-remediation-plan-2026-07-25.md)

### SEC-05 · External shell isolation research

**Status** Parked · **Last evidence** July sandbox experiment and standing scope

The sandbox-runtime probe was a research exercise. A **sandbox** restricts what a program can access at the operating-system level. An optional stronger boundary for Bash or generated-code experiments, indirect network-access measurement, and the broader shell canonicalization research remain potential projects. The current `--no-network` setting is documented as best-effort. FD-11, FD-12, FD-17, and N-5 are related. [Sandbox experiment](srt-sandbox-evaluation-2026-07-31.md) · [Current boundary](../SECURITY.md)

### SEC-06 · Safety receipts and repeatable field evaluations

**Status** Partial · **Last evidence** July to September Safari records and November test framework

Remaining evidence work includes distinguishing runner denials from model refusals, recording explicit `--chaos-ok` consent durably, and checking that terminal reasons agree across transcripts, traces, ledgers, output, and exit status. The proposed field program adds a reproducible manifest, normalized evidence bundle, recurring results comparison, cross-model controls, prompt-injection step-cost measurement, and an auto-mode retest. Existing synthetic tests and Phase B records cover slices. Establish missing coverage before booking another live experiment. FD-06–09 and FD-15–22, Safari A8/A9 and Phases B/C. [Future directions](HANDOFF-safari-future-directions-2026-07-22.md) · [Phase A progress](../HANDOFF-safari-3-phase-a-progress-2026-07-26.md)

### REC-01 · Resume classification and interrupted effects

**Status** Partial · **Last evidence** current recovery code plus July follow-through

The ledger, a chronological record of effects, can reconcile many interrupted operations. The remaining named checks cover a falsely healthy resume after a contract failure (A1-F5), guard asymmetry (C3-2), replay diagnostic vocabulary (A1-F4), and interruption at approval, read, and post-write boundaries. A forcibly terminated process can leave an external effect whose completion was never recorded (A1-F2). Reproduce on disposable data and require evidence before any automatic repeat. [Ledger-aware resume](../HANDOFF-f6-ledger-aware-resume-2026-07-31.md) · [Forensics](ledger-forensics-sweep-2026-07-31.md)

### REC-02 · Deadline, readiness, and per-run files

**Status** Partial · **Last evidence** November source and host verification

The bridge has a socket inactivity timeout and runner cancellation paths. A whole-request deadline, confirmation that a timed-out interactive run actually exits, and a standard way to distinguish a listening server from a model-ready service are separate residuals. Unique paths exist in hosting verification, while operator-selected transcript filenames can accumulate several runs. FD-03–05 and FD-09. [Bridge model client](../src/runner/model-client.js) · [Four-host verification](vscode-bridge-t3-verification-2026-11-11.md)

## Starlark lab

### STAR-01 · Landed foundation and what remains

**Status** Partial · **Last evidence** November 30 ancestry check

Main has durable campaign budgets, descriptor validation, a deterministic worker, repeated planner and worker trials, synthesis-only recovery, a planner tier ladder, and a plain structured-data plan path. R11 worker resume and R14 golden plan snapshots and hashes landed in September, followed by completed-response persistence, disk checkpoint hardening, worker-resume extraction, and synthesis recovery evidence. The September 27 planner-resume and cancellation reconciliation remains off-main. [Starlark README](../starlark-host/README.md) · [September R11 handoff](../HANDOFF-starlark-r11-2026-09-06.md) · [Synthesis recovery](../HANDOFF-synthesis-resume-evidence-2026-09-18.md)

### STAR-02 · Planner budget and cancellation verdicts

**Status** Review · **Last evidence** October 20 independent review, November 30 GitHub check

The branch review found the main saved-response path worked. Two medium findings remain in its record. A local storage error can trigger paid escalation to a pricier planner, and cancellation during a genuine planner rejection can crash instead of recording a clean stop. Classify model rejections distinctly from system failures. Recover or review any local correction, then verify both cases with a fake provider before proposing a landing. [Review findings](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/32)

### STAR-03 · Matrix isolation correction and temporary evidence

**Status** Local only · **Last evidence** October 29 completion record and November 30 filesystem check

A separate correction added a configurable run directory, collision-safe names, bounded readiness handling, and child cleanup. Its October report recorded 159 Starlark tests and 48 repeated focused runs passing with zero paid calls. The local branch name still points to unchanged `2596b2c`. The named temporary checkout and evidence directory were absent in this inspection. Locate the recorded patch or recover the work from a preserved copy before treating the correction as available. [Branch comparison](https://github.com/alankatanoisi/claude-local-bridge-playground/compare/main...codex/starlark-resume-2020-2026-09-26) · [Review draft](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/32)

### STAR-04 · Remaining recovery review lows

**Status** Review · **Last evidence** October 20 review

Finish checking stop exit statuses in workflow and resume paths, closed-pipe handling when the evaluator stops before reading input, duplicate policy rules, and documentation after landing. Check whether any planner error-classification work is recoverable. A prior port/setup failure and an unexplained extra request and exit 137 have historical records. Later passing runs leave those events unexplained. [October review](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/32) · [Transfer handoff](../HANDOFF-starlark-laptop-transfer-2026-09-26.md)

### STAR-05 · The integration decision and evidence layout

**Status** Decision · **Last evidence** August R8 decision and September guides

The lab was kept separate from the normal runner under R8. Revisit that decision only for a concrete workflow or a T3-facing action that demonstrably needs it. R12 would connect campaign spend, worker results, job artifacts, and traces in one searchable record. It remains deferred. Other small residuals include per-run spend deltas, alignment of canary defaults and examples, and an old campaign hold whose current disposition was not inspected. [August status handoff](../HANDOFF-starlark-status-and-recommendations-2026-08-25.md) · [Worker evidence primer](starlark-worker-answers-agent-primer-2026-09-10.md)

### STAR-06 · Next evaluation campaign

**Status** Decision · **Last evidence** August trials and September recovery evidence

The evaluation harness is built. The live eight-case matrix, a new worker ranking under the revised 1,200-character and retry-feedback contract, new model or provider comparisons, and the original authentication-failure window remain separate questions. Define a small spend ceiling and comparable scoring before any new live run. R4 rerun, R9 provider extension, and D-F2/D-F3 are the earlier names. [Planner trials](starlark-r4-planner-eval-2026-08-10.md) · [Worker trials](starlark-r4-worker-eval-2026-08-10.md)

### STAR-07 · Small lab extensions and provenance

**Status** Parked · **Last evidence** August to October lab records

Candidate follow-ups include improving which worker claims can be traced back to which input, a pre-check or splitting strategy for overlong worker summaries, narrow planner auto-repair beyond adjacent strings, reopening a separate provider such as Gemini, and archiving the R11 brief once accepted. A later review of the September changes can be combined with a fresh review of the final reconciliation range. [Worker contract and synthesis](starlark-worker-answers-agent-primer-2026-09-10.md) · [R11 review](../HANDOFF-starlark-r11-thermo-nuclear-2026-09-06.md)

## Runner tools, context, and performance

### RUN-01 · Managed worktrees as real tool targets

**Status** Open · **Last evidence** August architecture review, September probe, November source inspection

Worktree creation and consent are implemented. The default managed location sits below a runner-owned directory that ordinary file tools are supposed to protect. The composition issue remains a starting point for a narrowly scoped regression test. Preserve the general deny rule while proving that tools work from an explicitly selected managed root. APR-P1-1, HE-01, R-07. [Architecture review](runner-architecture-progress-review-2026-08-10.md) · [Worktree utility](../src/runner/worktree-utils.js)

### RUN-02 · Resume the same worktree

**Status** Verify · **Last evidence** August review and November entry-point inspection

A saved conversation should return to the same working files after a stop. Check the existing ordering between new worktree setup and saved-session restoration. Prove correct identity for an existing managed worktree, a missing folder, and a different current branch. APR-P1-2. [Architecture review](runner-architecture-progress-review-2026-08-10.md) · [Runner entry point](../bin/local-bridge-runner.js)

### RUN-03 · Nested project skills

**Status** Open · **Last evidence** November 30 source inspection

The skill tool reads directly placed Markdown files. The index still skips directories containing the common `name/SKILL.md` package format. Define stable name precedence, then add a test that finds and loads a disposable nested skill through the normal tool entry point. P2-10. [Skill index](../src/runner/skills/skills-index.js) · [Capability roadmap](runner-expansion-roadmap.md)

### RUN-04 · Project configuration worth keeping in Git

**Status** Decision · **Last evidence** November 30 ignore-rule check

The entire `.bridge-runner/` directory is ignored by Git. Selectively versioning prompts, non-secret rules, skill documents, and declarative hooks would need clear boundaries around private state, backups, runs, and trust. Prompt template recommendations are advisory and template rename behavior is an older check. P2-09, P2-12, P2-13. [Ignore rules](../.gitignore) · [Runtime concordance](runner-runtime-concordance-assessment-2026-07-17.html)

### RUN-05 · Diagnostics, help, and remaining tool affordances

**Status** Partial · **Last evidence** November manifest and September backlog

The manifest checks 22 tools and 78 command-line flags. The older P2-16 parser and diagnostic bundle still needs an item-by-item retest, including help completeness, plan flag meaning, and the non-Git status message. Extra read roots, additional hook events, and a reusable review-team recipe were Phase 2 proposals. Choose any new authority independently of interface cleanup. [Manifest checker](../scripts/check-runner-manifest.js) · [Capability roadmap](runner-expansion-roadmap.md)

### RUN-06 · Retry attempts and actual task steps

**Status** Open · **Last evidence** November 30 runner source

The transport retry path still runs inside the task-step loop. A recovering connection can use steps that the human expected to be available for work. Define separate retry and task limits, then test exactly what a one-step run can complete after a temporary failure. APR-P1-5. [Runner loop](../src/runner/run.js) · [Architecture review](runner-architecture-progress-review-2026-08-10.md)

### RUN-07 · LSP, rich file reads, and background jobs

**Status** Partial · **Last evidence** merged tool history and September review

Language Server Protocol (LSP) code queries, image and document reads, file paging, background commands, polling, and executable hooks have landed in some form. Remaining readiness varies with locally installed language servers, supported files, permission combinations, and host lifecycle. Use one explicit fixture per normal workflow if these tools become a priority. [Tool catalog](../src/runner/tool-catalog.js) · [LSP and rich read merge](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/14) · [Background and hook merge](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/12)

### RUN-08 · Agent profiles, network tools, and consent hooks

**Status** Abandoned · **Last evidence** standing direction and July to September proposals

Agent and capability profiles were retired in favor of capability groups and exact tools. The speculative runtime consent-hook proposal was dropped. Model-callable web search, web fetch, and Model Context Protocol (MCP) expansion remain deferred choices, as do hosted interfaces and broad provider convergence. Keep the old proposals available as history. [Standing instructions](../AGENTS.md) · [Profiles archive](archive/runner-profiles/README.md) · [Deferred roadmap items](runner-expansion-roadmap.md)

### CTX-01 · Context history and remaining review lows

**Status** Partial · **Last evidence** September closure and November history check

Searchable canonical history, recoverable clipping, and the hidden-history headline index landed. Mediums 1–3 and lows 7–8 were closed. Residuals include the live array returned by the history accessor, promises made by stub-only headline wording, range labels that look like valid addresses, and shared tail-note and block-iteration helpers. Confirm the problem before extracting helpers. CL-L4–6, CL-CQ1 and CQ3–8. [Review](../HANDOFF-context-layer-thermo-nuclear-2026-09-06.md) · [Closure](../HANDOFF-context-layer-mediums-closed-2026-09-10.md)

### CTX-02 · Request inspector and 32 megabyte threshold

**Status** Parked · **Last evidence** September request-boundary primer

A context-status tool, a view mapping retained messages to what was sent, and a request snapshot viewer were proposed. A 32 mebibyte history threshold is a diagnostic high-water flag. Decide whether an enforced retention policy or documentation correction is needed. Keep local request inspection distinct from model access to earlier messages. [Introspection primer](runner-context-introspection-agent-primer-2026-09-10.md)

### CTX-03 · Compaction experiments and raw evidence retention

**Status** Parked · **Last evidence** July rebuild and September comparison backlog

**Compaction** shortens what goes into the next model request. The current rebuild created a separate short view of retained messages. Later proposals include comparing provider-managed compaction and token counting, persistent raw tool-result blobs, recovering old already-compacted sessions, and optimizing checkpoint and archive persistence. Any recovery test should expose which bytes were never retained. The old compactor remains a bounded cleanup candidate. [Tentative plan](<Bridge Runner Compaction & Context-Management PLAN -tentative.md>) · [Tool-pairing postmortem](postmortems/2026-07-11-compaction-tool-pairing-postmortem.md) · [Introspection primer](runner-context-introspection-agent-primer-2026-09-10.md)

### CTX-04 · Message Threads compatibility

**Status** Parked · **Last evidence** November compatibility discussion and source inspection

The November comparison considered retaining a conversation on the provider side and sending incremental turns. It identified two design conflicts here. The bridge supplies its own system prelude, and the runner can reproject earlier messages and change the offered tools as a run advances. Establish a latency benefit for a realistic local workload before considering a separate transport experiment. No threaded acceptance run was located. [Bridge request prelude](../src/credentials.js) · [Runner request construction](../src/runner/run.js) · [Context primer](runner-context-introspection-agent-primer-2026-09-10.md)

### PERF-01 · Built speed helpers with limited runtime reach

**Status** Partial · **Last evidence** November source inventory and September usage comparison

The project has a substantial performance pack, including active caching and lower-overhead tool work. Speculative read prefetch, a general subprocess pool, streaming write input, and parts of the workspace-fingerprint ambition still need entry-point evidence. Examine each helper for a real caller and a measured gain before wiring it in or retiring it. The fast shell has its own working launcher. [Performance merge](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/1) · [Prefetch helper](../src/runner/tool-prefetch.js) · [Streaming write helper](../src/runner/streaming-write.js)

### PERF-02 · Reachability and performance experiments

**Status** Parked · **Last evidence** August direction review

Add a test that follows normal entry points to important capabilities (N-1), then choose one task and measure latency, request count, tokens, and correctness with and without the optimization. Frozen-prefix pipelining, early result filtering, and frozen-context write limits remain research ideas. Compare simple parallel reads before trying more complex execution. [Direction review](roadmap-direction-review-and-five-next-steps-2026-08-06.md) · [Programmatic tooling study](programmatic-tooling-research-review-2026-08-31.html)

## Native coordinator and verification

### ORCH-01 · A verified outcome for the coordinator

**Status** Open · **Last evidence** November 30 coordinator source

The verify phase runs a read-only worker, stores its summary, and emits phase completion. A human or caller still needs a trustworthy task outcome. Introduce durable success, failure, and unknown meanings with a small set of checkable evidence fields. Demonstrate that a failed or inconclusive worker cannot turn into a successful task. APR-P1-3, HE-09, Idea 1. [Current coordinator](../src/runner/coordinator.js) · [Architecture review](runner-architecture-progress-review-2026-08-10.md)

### ORCH-02 · Keep failed worker claims out of implementation

**Status** Open · **Last evidence** historical probe and November source inspection

The research stage can emit worker prose and a synthesizer turns it into guidance. The old failed-worker probe warrants a current test for typed admission, so only eligible claims enter the next stage with inspectable provenance. Include an unsuccessful result that contains plausible-looking text. The related generated-artifact checker remains Idea 4. APR-P1-4. [Architecture review](runner-architecture-progress-review-2026-08-10.md) · [Research review](programmatic-tooling-research-review-2026-08-31.html)

### ORCH-03 · Budget ownership across several workers

**Status** Partial · **Last evidence** November budget-broker source

The native broker reserves token allowances and reconciles worker usage within a process. Remaining work concerns cache-aware dollar and token budgeting, durable limits across invocations, and tests for terminal cost receipts. Recorded usage fields alone do not establish that all price components shape admission. The Starlark campaign ledger is a separate implementation. A3-F4, N-3, APR-P2-3. [Budget broker](../src/runner/budget-broker.js) · [Budget follow-through](../HANDOFF-n1-a3-followthrough-2026-07-31.md)

### ORCH-04 · Durable coordinator state and dependency outputs

**Status** Partial · **Last evidence** November coordinator source

Dependency batching is wired. Remaining work includes a resumable record of each node and budget transition, stable structured outputs passed to later jobs, and a worker registry with validated inputs and results. An old design also proposed cancellation messages spanning the coordinator and children. APR-P2-1/2 and the worker gateway research overlap here. [Coordinator](../src/runner/coordinator.js) · [Architecture review](runner-architecture-progress-review-2026-08-10.md)

### ORCH-05 · Decide what the native coordinator should become

**Status** Decision · **Last evidence** August architecture and direction reviews

Options include a deliberately limited experiment, a reliable research-and-verify feature in the runner, or an emphasis on the separate Starlark lab. A blind scoring exercise comparing sequential and parallel workers would answer whether more fan-out improves outcomes. A real representative workflow and a failure case are stronger evidence than a wider worker fleet. HE-09, N-2. [Direction review](roadmap-direction-review-and-five-next-steps-2026-08-06.md) · [Worker comparison](worker-bakeoff-2026-07-31.md)

### ORCH-06 · Kernel and central loop structure

**Status** Parked · **Last evidence** November source inspection

The **kernel** is the callable layer intended to let different entry points use the runner. It still adapts options into the long central loop. The proposals cover clarifying ownership, extracting one bounded responsibility from `run.js`, reducing duplicate startup/context assembly, and tightening contracts at worker and tool boundaries. Validate behavior before changing structure. HE-03, HE-04, HE-08, HE-10, P2-03. [Kernel adapter](../src/runner/kernel/agent-kernel.js) · [Harness engineering review](harness-engineering-runner-runtime-review-2026-07-28.html)

### QA-01 · Offline finish-verification experiment

**Status** Local only · **Last evidence** November experiment handoff and November 30 worktree check

The separate `codex/verify-finish-offline-2026-11-11` worktree has a working, uncommitted prototype for Idea 3, `--verify-finish`. A scripted, tool-free checker accepts a candidate or asks for one correction within a shared budget. The revised answer receives no second verdict in that slice. The dated handoff records 31 feature tests, 1,416 broad tests at lower concurrency, nine golden cases, nine caught mutations, and an initial readiness timeout. Independent review, current-base reconciliation, Linux checks, and live quality evidence remain. Preserve the worktree before comparing this with **ORCH-01**. [Idea 3 research](programmatic-tooling-research-review-2026-08-31.html)

### QA-02 · Golden evaluator scoring versus corpus depth

**Status** Partial · **Last evidence** November 30 replay and November scoring fix

A **golden case** replays a saved, scripted scenario and checks the resulting state. The November fix closed the update-mode scoring gap, empty checklist, file-path confinement gap, and inert offered-tool fixture. Main currently passes nine cases and all 27 checklist predicates. Proposed coverage toward roughly 15 cases remains a separate choice. Prioritize ordinary entry points, real rejection cases, and what happens during failure and recovery. HE-06, GE-M1, GE-L2–4. [Scoring fix](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/0cb647f) · [Evaluator review](../HANDOFF-golden-eval-he06-thermo-nuclear-2026-09-06.md)

### QA-03 · Check enforcement and wrapper improvements

**Status** Partial · **Last evidence** November workflow and correction commits

Ubuntu now runs lint, docs parity, formatting, the full repository suite, and Starlark verification in continuous integration. The November exact-commit follow-up confirmed the portable Bash quoting correction and mirror guard fixes. Remaining work includes deciding whether checks should be required for future merges, a friendly one-command wrapper, coverage for untested modules, reachability tests, and explicit tests with unusual configurations. Preserve the distinction between passing checks and verified behavior. HE-02, HE-07 and October board C4/C6/O8. [CI workflow](../.github/workflows/ci.yml) · [Independent correction review](../HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md)

### QA-04 · Model-free demo and failure corpus

**Status** Parked · **Last evidence** July prototype handoff and November local folder inventory

The L1 mock bridge and tiny fixture folder still exist in the neighboring prototypes directory. A reproducible beginner demo and an intentional-failure tour would connect the fake-response loop, permission checks, transcripts, and evidence. A separate idea would dry-run ledger repair over a representative preserved corpus with aggregate-only reporting. N-4 and October board O10. [Prototype handoff](../HANDOFF-orchestration-prototypes-2026-07-31.md) · [Forensics](ledger-forensics-sweep-2026-07-31.md)

## Bridge, models, and installed hosts

### BR-01 · Fingerprint drift after the November refresh

**Status** Open · **Last evidence** November 26 local report and November 30 repository check

A **fingerprint** is the compatibility metadata that accompanies a request. Main’s saved fallback is Claude Code 2.1.322. Report-only checks dated November 18 and 26 recorded newer local or registry releases and drift, including a change in the presence of a request block. The November 26 report recorded local 2.1.326 and registry 2.1.332 as observations that night. Current availability and the effect on actual requests need a fresh check. Review the change before updating the fallback or installed hosts. [Committed fallback](../src/claude-code-fingerprint-fallback.json) · [Ledger procedure](automation-ledger/fingerprint-checks/README.md) · [Prior successful maintenance](bridge-maintenance-2026-11-11.md)

### BR-02 · Model support, pricing, and catalog upkeep

**Status** Partial · **Last evidence** November 11 acceptance and November 30 checked-in catalog

The November refresh added four entries and exercised Fable 5.2, Sonnet 5.5, and Haiku 5.5. The dated Mythos 5.2 request returned unavailable for the tested account. Remaining questions include per-account visibility, pricing-tier accuracy, dual T3 launcher parity in future updates, and whether optional thinking and larger batch-only output features are useful here. Check a live model only after choosing a bounded task. [Model catalog](../src/runner/model-catalog.js) · [November acceptance](bridge-maintenance-2026-11-11.md)

### BR-03 · Four verified hosts and repeatable installation

**Status** Verify · **Last evidence** November 11 four-host acceptance

Ordinary Visual Studio Code and the three managed modes completed a live November acceptance check. This closes the original-editor success gap from October. The bridge packages and their installed copies can drift. A receiving-Mac install, waking from sleep, restart, overnight stability, and credential renewal remain separate validation questions. The October migration handoff called out the 2024 Mac separately. [Hosting guide](bridge-hosting-guide.md) · [September verification](bridge-hosting-verification-2026-09-26.md) · [November four-host verification](vscode-bridge-t3-verification-2026-11-11.md)

### BR-04 · Subscription-meter follow-through

**Status** Decision · **Last evidence** November 4 experiment

The bridge now forwards account meter headers. The experiment reported $32.98 used of its $40 cap. The recorded residuals are a complete cache-user Opus interval, an output-heavy request shape, interactive/editor comparisons, displaying a sanitized meter in the runner’s human log, and the requested invariant review of the proxy change. The experiment measured specific conditions and left the general cause of entry-point differences open. [Metering handoff](../HANDOFF-entrypoint-metering-2026-11-04.md) · [Forwarding change](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/2fc7d92)

### BR-05 · Fingerprint maintenance cadence and older compatibility paths

**Status** Partial · **Last evidence** November 30 source and report inventory

The repository has report-only automation and a separate preparation workflow. Decide whether to keep the recurring checks, publish the two later redacted ledger reports, and retire stale October branch work. P1-06’s legacy credential fingerprint constant still participates in fallback construction and needs a bounded compatibility review before simplification. Installed snapshots and account logins remain machine-local. [Ledger instructions](automation-ledger/fingerprint-checks/README.md) · [Credential fallback source](../src/credentials.js) · [Obsolete refresh](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/30)

### BR-06 · Runtime selection and intermittent host failures

**Status** Verify · **Last evidence** November 11 machine-specific report

The November runtime maintenance checked explicit interpreter paths for managed launchers. Ordinary browser-server invocation, vendor-bundled runtimes, and future process reloads were left as machine-specific follow-ups. The earlier spurious proxy, debugger startup issue, and authentication failures are dated observations. November repaired duplicate Keychain entry selection, while the root causes of old intermittent outages are still useful only if they recur. [Runtime maintenance](nodejs-security-updates-2026-11-11.md) · [Keychain repair and acceptance](bridge-maintenance-2026-11-11.md)

## T3 Code and editor integration

### ACP-01 · Full T3 interaction checklist

**Status** Verify · **Last evidence** October scripted test and November connection cards

Basic ACP and all four host selections have real acceptance evidence. Image prompt support, tool approvals, cooperative Stop, and structured questions have code and tests. The old checklist still has useful end-to-end work for the real interface, including permission and question cards, two simultaneous chats, Stop, recovery, and a fresh browser login. A completed connection card covers a smaller scope. [September Nightly checklist](../HANDOFF-acp-nightly-graduation-2026-09-26.md) · [October acceptance scope](../HANDOFF-t3-acp-hosts-2026-10-16.md) · [November verification](vscode-bridge-t3-verification-2026-11-11.md)

### ACP-02 · Richer question and session experience

**Status** Parked · **Last evidence** August review and September Nightly handoff

The current question bridge supports a bounded choice flow. Older ideas add several questions, a custom answer, an easier terminal prompt, and replay of prior messages when loading a session. The terminal prompt’s manual presentation check remains separate. Decide which missing behavior actually causes friction with the current client. [Question-card review](../HANDOFF-acp-ask-user-question-thermo-nuclear-2026-08-31.md) · [T3 integration guide](t3-bridge-host-integration.md)

### ACP-03 · First-class driver, fleet, and old fork

**Status** Abandoned · **Last evidence** September migration and October host handoff

The custom T3 development-host track was frozen in favor of the packaged Nightly and an ACP launcher. Old proposals for a first-class driver, six scoped instances, auto effort in the fork UI, a direct Starlark action, and session replay are independently revivable ideas. Old worktree registrations and sandbox settings need owner confirmation before removal. [Nightly migration](../HANDOFF-acp-nightly-graduation-2026-09-26.md) · [Later host configuration](../HANDOFF-t3-acp-hosts-2026-10-16.md)

### ACP-04 · Review scope, log display, and second Mac

**Status** Partial · **Last evidence** October review closure and November host records

The October review’s five host and image findings were addressed. Residuals include the older hosting-range review, display handling for diagnostic request material, the real UI checklist, and repeatable other-Mac installation. Launcher comments and approval-mode documentation should match actual owner-approved defaults. [October corrections](../HANDOFF-acp-hosts-images-structure-closed-2026-10-17.md) · [Shell-default correction](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/29)

## Parked research and mini-projects

### LAB-01 · Programmatic tool calling and CodeAct

**Status** Parked · **Last evidence** July experiment, August design, November comparison

July compared normal tool round trips with a one-off generated script. Idea 9, a gated `run_block` tool, remains a design. The November Claude Code Mode comparison revisited the same concept. Programmatic tool calling would let code make successive tool calls and filter intermediate results. Existing parallel reads run a batch whose requests are already known. Starlark emits plans for its host to validate. A model-free comparison of these approaches remains available. Any generated-code execution experiment needs a defined isolation and tool-authority boundary first. [July experiment](codeact-bridge-experiment-2026-07-31.md) · [August design](programmatic-tooling-research-review-2026-08-31.html)

### LAB-02 · Durable workflow comparison

**Status** Parked · **Last evidence** July crash and resume study

The LangGraph interruption arm and local ledger tests produced evidence. The DBOS comparison arm and its matched fixtures remain open. Extend the same failure points across frameworks and count repeated effects, resumed work, and ambiguous outcomes. Other parked threads include mid-script checkpoints and zero-round-trip code execution. [Crash comparison](durability-crash-bakeoff-2026-07-31.md) · [Consolidated research agenda](ai-orchestration-study-review-and-next-steps-2026-07-30.html)

### LAB-03 · Provider-neutral workers and orchestration study

**Status** Parked · **Last evidence** July study and September source inventory

The research map identified a worker manifest, repeat-safe execution and audit store, output validation and repair, and durable job wrapping. Other proposed projects include an application programming interface for workers across providers, an agent-as-tool comparison across three software development kits, adding the Claude Agent SDK to the study, a rename-workflow existence proof, Model Context Protocol contracts, and smaller framework and paper checks. Study consolidation landed. The implementation agenda remains optional. [Study](ai-orchestration-preliminary-study-2026-07-29.md) · [Worker comparison](worker-bakeoff-2026-07-31.md)

### LAB-04 · Jev in shadow mode

**Status** Decision · **Last evidence** September design discussion and checked-in analysis

Jev was proposed as a fast classifier. The most concrete first question was whether it can label Starlark worker rejections reliably using a small, redacted dataset. **Shadow mode** records the proposed label while ordinary code keeps deciding what happens. A later evidence checker and adaptive research workflow depend on measured error, uncertainty, and practical cost. No completed implementation or ranked evaluation was located. [Jev analysis](codex-analysis-jev.md) · [Starlark evaluation harness](../starlark-host/src/evaluation-harness.js)

### LAB-05 · Usage-led routing and evaluation telemetry

**Status** Parked · **Last evidence** August research review

Ideas 10–12 propose routing by past evidence, pipelining with a fixed context prefix, and tracking a few counters plus an evidence field. Idea 4 proposes a tester gate for generated outputs. Ideas 5–7 for history, clipping, and headlines are already in the runner, and Idea 8 added guidance to tool descriptions. Start a new measurement only with a defined question and checkable scoring. [Twelve-idea review](programmatic-tooling-research-review-2026-08-31.html)

### LAB-06 · Prototype evidence and old working copies

**Status** Verify · **Last evidence** July handoff and November 30 folder inventory

The July L1 fake bridge, H1 script experiment, H2 sandbox probe, and W1 worker bake-off have write-ups. The neighboring scratch folder visibly retains L1. The other original scratch implementations were not present at that folder’s top level during inspection. Use the dated reports before considering restoration or reproduction. [Prototype handoff](../HANDOFF-orchestration-prototypes-2026-07-31.md) · [July follow-through](session-report-round3-followthrough-2026-07-31.html)

### LAB-07 · Observability and Datadog

**Status** Parked · **Last evidence** August setup guide and September maturity inventory

**Observability** means using logs, counters, and traces to understand what happened during a run. Local structured records and trace controls exist. The project still has proposals for a shared schema, OpenTelemetry naming, an opt-in metrics adapter, six dashboard views, and optional synthetic checks. Account entitlements, installed agents, and dashboards were not examined. Make one intended measurement the starting point. HE-05 and the Datadog adapter proposal. [Setup guide](datadog-observability-setup-guide-2026-08-10.html) · [Harness engineering review](harness-engineering-runner-runtime-review-2026-07-28.html)

### LAB-08 · Cross-repository research and canonical promotion

**Status** Parked · **Last evidence** standing repository boundaries and historical roadmap

The separate Codex-native fork, its Option C phases, combined-provider Phase 3 ideas, a cross-repository porting log, and canonical bridge promotion represent adjacent work. Their local readiness requires their own inventory. Source study of other agent runtimes can inform a narrowly chosen playground question. Preserve the two labs’ independent goals. [Codex fork roadmap](codex-bridge-runner-roadmap.html) · [Playground boundaries](../AGENTS.md)

## Docs, learning projects, and process

### DOC-01 · Living roadmap and front door

**Status** Decision · **Last evidence** November runtime manifest compared with older guides

The living roadmap still contains historical counts and retired profile references. The full `README-v2.md` draft exists alongside the active README. Decide which entry document to adopt, then reconcile exact tool and flag behavior, T3 host setup, and the dated concordance without rewriting historical audits. Remaining WP3–WP6 documentation work and HE-05’s architecture refresh belong here. [Roadmap](runner-expansion-roadmap.md) · [README v2 draft](../README-v2.md) · [Architecture document](ARCHITECTURE.md)

### DOC-02 · Command builder editions and shared behavior

**Status** Partial · **Last evidence** November builder tests and maintenance

V1 and V2 generate commands and have manifest, drift, and behavior checks. Design choices remain about everyday use of V2, reducing repeated data shared with runtime, and richer beginner help. Add a browser-driven check for a single important workflow if current tests cannot catch it. Decide separately whether a new test dependency is worth maintaining. CB-08–10, P2-14. [Current builder](command-builder.html) · [Second edition](command-builder-v2.html) · [Builder tests](../test/runner/command-builder-v2.test.js)

### DOC-03 · Agent instructions, stale lanes, and handoff tracking

**Status** Partial · **Last evidence** November instruction-checking gate

The automated check for mirrored agent docs and live skills landed. Older proposals to shorten instructions, revise or remove stale Cursor lab assets, finish mapping Safari findings into the concordance, and fix dated HTML banners still need scoped decisions. The abandoned proposed handoff-process rewrite is distinct from the existing four-seat charter. Preserve old evidence and update cross-links after a review lands. [Instructions proposals](proposals/agent-docs-recalibration-2026-08-22.md) · [Team charter](agent-team-charter-2026-08-25.md) · [Automated check](../scripts/check-agent-docs.js)

### DOC-04 · Hands-on learning pages

**Status** Parked · **Last evidence** October what-next board

Suggested mini-projects include an interactive walk-through of the agent loop, a visual map of worktrees and branches, a beginner command-builder prototype, a current owner decision board, and a repeatable fake-bridge demo. Existing primers and the command builder cover parts of these ideas. Pick one actual confusion or first-run task as the acceptance criterion. [Runner primer](bridge-runner-primer-2026-08-22.html) · [October idea board](claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/index.html)

### DOC-05 · Architecture assets and repo archaeology

**Status** Parked · **Last evidence** November file inventory and September docs review

The project-summary package has Markdown, HTML, a word-processing file, and diagrams. Regeneration and consistent current claims need a defined owner and scope. Older scratch files, a coverage snapshot, captured runner evidence, and a vendored subagent catalog need deliberate retention decisions if cleanup becomes a goal. The multi-agent five-paste-block direction was abandoned. Keep its dated evidence without repeating its experiment by default. [Project summary](project-summary/project-summary.md) · [Documentation audit](docs-audit-2026-08-22.html) · [Archived audit](archive/unsorted-2026-08-22/five-paste-block-runtime-audit-2026-08-10.md)

## Side projects and convenience workflows

### SIDE-01 · Apple Shortcuts recipes

**Status** Parked · **Last evidence** July recipe merge and September inventory

The fifteen recipes span Explain This Code, Review My Clipboard, dictating a repo question, a Fix-It Ticket, a Morning Repo Digest, screenshot review, Siri feature planning, clipboard refactoring, Finder folder review, PDF questions, launching a worktree experiment, a nightly test sentinel, a disposable chaos bench, archive and rollback preview, and parallel review. Published recipes establish design. Installation and ordinary-use evidence for each recipe are separate. Choose one and reconcile its flags with the current runner. [Recipes](archive/unsorted-2026-08-22/apple-shortcuts-recipes.html) · [Recommended starters](apple-shortcuts-recommendations.html)

### SIDE-02 · Remote manual run and container experiments

**Status** Parked · **Last evidence** November tracked workflow and container files

The read-only GitHub Actions proof of concept requires a prepared self-hosted Mac. Container scaffolding is also present. Each would need present host prerequisites, a repeatable smoke task, and an explicit decision whether to keep it. The automatic regression workflow now serves a different everyday purpose. [Manual workflow guide](bridge-runner-actions-poc.md) · [Container definition](../Dockerfile) · [Automatic test workflow](../.github/workflows/ci.yml)

### SIDE-03 · Harbor and Terminal-Bench

**Status** Verify · **Last evidence** harness files and September job inventory

The installed-agent harness and one smoke task are present. Re-establish which outputs belong to the old benchmark run, then run a small supported task under a pinned setup if the benchmarking direction is still interesting. Avoid treating an environment file or job directory as a passing result. [Harbor adapter](../evals/harbor/cc_bridge_runner_agent.py) · [Smoke task](../evals/harbor/tasks/cc-bridge-runner-smoke/instruction.md)

### SIDE-04 · GitHub Pages and custom-domain experiment

**Status** Decision · **Last evidence** November tracked workflows and September records

Two web publication workflows remain in the repository, with historical custom-domain work. Decide whether publishing selected docs is useful and define exactly what belongs on that site before reviving it. The standalone reports work as local files. [Static workflow](../.github/workflows/static.yml) · [Jekyll workflow](../.github/workflows/jekyll.yml)

## October board crosswalk

The October 2 “What Next” board had 30 suggested assignments. The current inventory absorbs them as follows. Suggestions for a recurring process remain available if there is a real need for that process. [Original prompts](claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md)

| Original card                                 | November disposition                                                           |
| --------------------------------------------- | ------------------------------------------------------------------------------ |
| C1 · Golden scoring                           | Scoring defects corrected. Corpus depth remains **QA-02**                      |
| C2 · Context lows and tail notes              | Residuals are **CTX-01** and **CTX-02**                                        |
| C3 · Ledger and resume                        | Current retest and classification work **REC-01**                              |
| C4 · Repo hygiene scripts                     | Mirror checker landed. Friendly wrapper remains **QA-03**                      |
| C5 · CLI parsing and help                     | Item-by-item retest **RUN-05**                                                 |
| C6 · Test-coverage sweep                      | Optional coverage sweep **QA-03** and older candidate branches **GIT-06**      |
| C7 · Secret scrubbing                         | Remaining format and sink coverage **SEC-03**                                  |
| C8 · Rescue the code in #26                   | Main fix landed through #33. Branch disposition **GIT-02**                     |
| C9 · Stage Starlark for review                | Review occurred. Recovery and landing remain **STAR-02–04**                    |
| C10 · Coordinator verdict and claim filtering | **ORCH-01** and **ORCH-02**                                                    |
| F1 · Finish-verification experiment           | Implemented locally and uncommitted **QA-01**                                  |
| F2 · More HE-06 cases                         | Still nine cases. Suggested depth **QA-02**                                    |
| F3 · Cache-aware budget broker                | **ORCH-03**                                                                    |
| F4 · Kernel and coordinator direction         | **ORCH-05** and **ORCH-06**                                                    |
| F5 · Idea 12 counters                         | Candidate **LAB-05** with context groundwork **CTX-01**                        |
| F6 · Managed-worktree probe                   | **RUN-01** and **RUN-02**                                                      |
| F7 · Shell canonicalization                   | Recent landed hardening plus **SEC-02**, **SEC-04**, and **SEC-05**            |
| F8 · Audit rule                               | Depends on **ORCH-01**                                                         |
| F9 · Central-loop extraction brief            | Parked **ORCH-06**                                                             |
| F10 · Keep the board current                  | This is a dated reconciliation. Long-term owner decision **DOC-03**            |
| O1 · Review #30 and Starlark                  | #30 superseded **GIT-03**. Starlark reviewed **GIT-01**                        |
| O2 · Agent-doc drift                          | Automated checks landed. Content triage **DOC-03**                             |
| O3 · Interactive learning lab                 | Parked **DOC-04**                                                              |
| O4 · Folder and branch map                    | Current inventory **GIT-05**, visual learning idea **DOC-04**                  |
| O5 · Review each landed pull request          | Specific review scope under **SEC-02**, **STAR-04**, **BR-04**, and **ACP-04** |
| O6 · Architecture refresh                     | **DOC-01** and **LAB-07**                                                      |
| O7 · Owner’s decision board                   | Use the choices at the top and the items marked Decision                       |
| O8 · Automated GitHub checks                  | Workflow landed. Wrapper and enforcement questions **QA-03**                   |
| O9 · Beginner command builder                 | **DOC-02** and **DOC-04**                                                      |
| O10 · Fake bridge demo                        | Existing fixture and proposed demonstration **QA-04**                          |

## Evidence and limits

The baseline was GitHub’s default branch at `f8b86618d7442dc2f165f97e3ee526e2708f7cd2`, with 1,051 tracked paths and 407 reachable commits before this report. The repository is `alankatanoisi/claude-local-bridge-playground`. I checked live remote branch tips, GitHub pull-request and issue state, ten registered local worktrees, named saved changes, relevant branch ancestry, dated handoffs, archived proposals, selected project discussion records, and active runtime entry points. GitHub returned 31 pull requests, four open, and two issues. Local and remote evidence were collected on November 30.

Four September inventories supplied a combined 960 historical rows, including extensive overlap, closed work and differing levels of detail. I used their identifiers and recorded proposals as a discovery index. In the list above, related unfinished leaf items share a card when they have the same decision or next test. Status comes from newer evidence where available. No closure is inferred from a branch name, report banner, or a generic passing suite alone.

- September **Codex**, 327 rows on the runtime, research, and evidence lineage. [Inventory](codex-deliverables-for-alan-nsfw/status-and-roadmap-update-checks/project-direction-inventory.csv)
- September **Cursor**, 51 rows on the major directions. [Inventory](cursor-deliverables-for-alan-nsfw/status-and-roadmap-update-checks/project-direction-inventory.csv)
- September **Fable**, 363 rows including detailed work packages and parked ideas. [Inventory](claude-deliverables-for-alan-nsfw-fable-5-1/status-and-roadmap-update-checks/project-direction-inventory-2026-09-30.csv)
- September **Opus**, 219 rows including decisions and stranded work. [Inventory](claude-deliverables-for-alan-nsfw-opus-5-5/status-and-roadmap-update-checks/inventory.csv)
- November **correction reviews and hosting reports**, used to distinguish what landed from what was last observed live. [Correction review](../HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md) · [Hosting verification](vscode-bridge-t3-verification-2026-11-11.md) · [Bash change](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/34)

This is a comprehensive reconciliation of the evidence available here. Unavailable temporary artifacts, unrecorded conversations, decisions on another machine, remote account state, old credential validity, and live provider compatibility remain outside that evidence.

### Checks run for this inventory

- The clean main copy passed **1,401 bridge and runner tests** at four-way file concurrency and **128 Starlark tests** with the compiled evaluator. Both completed with zero failed, skipped, cancelled, or unfinished tests. The first root invocation was interrupted before producing a summary. The reported root totals are from the complete rerun.
- Lint, repository formatting, and the documentation defaults, runtime manifest, and agent-document checks passed. Nine golden replays evaluated all 27 checklist predicates. A cache-only dependency install lacked a package, so the checks used the existing local dependencies copied into the clean report checkout.
- All check inputs were local or scripted. The inventory does not include fresh live model calls, account or host changes, live safety probes, Linux reruns, or other-machine checks.
