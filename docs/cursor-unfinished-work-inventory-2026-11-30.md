# Unfinished work, from the reviewer seat

**November 30, 2026 (Pacific time).** Cursor inventory of the Claude Local Bridge playground. Source read: `main` at `54b98f9`. Browser copy: [cursor-unfinished-work-inventory-2026-11-30.html](cursor-unfinished-work-inventory-2026-11-30.html).

This is a map of work that is unfinished, waiting on you, parked, or deliberately retired. It is meant to help you choose the next session. It is a research notebook, not a release plan.

Claude and Codex each committed their own inventory earlier the same evening. Those files stay as they are.

- Claude’s longer narrative catalog, 73 cards: [unfinished-work-inventory-2026-11-30.html](unfinished-work-inventory-2026-11-30.html)
- Codex’s catalog, in the other repository: [codex-unfinished-work-inventory-2026-11-30.md](https://github.com/alankatanoisi/codex-local-bridge-playground/blob/main/docs/codex-unfinished-work-inventory-2026-11-30.md)

I read both, then re-opened the code and GitHub for the claims that change what to do next. Where I only trusted a dated write-up, the table says so.

## Where to go next

Do the credential check first. It is outside the repository: sign in to the Claude account and confirm the login that leaked in August was revoked. The value is still in public Git history. Details are in [Before a long project](#before-a-long-project). I did not print it.

After that, pick one lane. Each one is a real project. Doing all three in one sitting will tangle them.

| If you want… | Start here | What you gain | What you give up |
| --- | --- | --- | --- |
| A small programming task on code everyone can see | **R1.** Make the coordinator’s verify phase able to come back failed | The files are on `main`. A fake local model is enough. You relearn the loop without a paid campaign | You do not resume Starlark, and you do not refresh the editor connection |
| To learn how a bounded plan drives many workers | **S1.** Fix the two medium bugs on the Starlark resume branch, after you locate any patch that exists only on your Mac | The October review already says what is wrong. Landing it finishes a months-long thread | The branch is not `main`. A live matrix spends money. A missing Mac-only patch has to be found or rewritten |
| The editors to talk to Claude again after time away | **B1.** Refresh the compatibility fingerprint, then send one tiny request through the host you actually use | You find out whether the November 11 connection still works | This is upkeep. The fingerprint will drift again. It teaches less about the agent loop |

My recommendation: after the account check, do **R1** on published `main`. The Mac-only finish-verification experiment (Claude’s QA-01) teaches a similar lesson and may already be further along, and it lives in a folder this cloud checkout cannot see. Copy that folder aside before another agent edits the Mac checkout. Then build R1 where the history is shared.

## Words used here

- **Main** is the default line of Git history. This playground normally commits straight to `main`.
- A **branch** is a named side line of that history. A **pull request** is a GitHub page asking to merge a branch. Several old ones are still open.
- A **worktree** is a second folder checked out from the same history. Your Mac has had several. This cloud machine has only the `main` folder.
- The **bridge** is the local service that forwards model requests with your Claude login. The **runner** is the loop that asks the model, runs tools, and sends results back.
- The **coordinator** is the runner piece that can split work across several workers and then ask one of them to check the result.
- **Starlark** is the separate lab where a small program describes jobs and a host runs them with budgets and records.
- **ACP** (Agent Client Protocol) is how T3 Code and the editor talk to the runner.
- A **fingerprint** is the compatibility stamp sent with a model request so it looks like a current Claude Code client.

## How to read a row

| Status | Meaning |
| --- | --- |
| Now | Do this before choosing a long project |
| Open | A specific gap is visible in published code or a current handoff |
| Partial | Useful behavior exists and a named piece is still unfinished |
| Review | A review, or a decision to land a branch, is waiting |
| Yours | Only you can choose. An agent should not guess |
| Mac-only | Described from your computers. This cloud checkout does not contain the files |
| Check again | A live test once passed. It has not been repeated since |
| Housekeeping | The useful change already landed. Closing the GitHub item is the leftover |
| Parked | Written down for later. It is not a queue |
| Retired | Dropped on purpose. Leave it there |

Fifty-eight rows are in the tables below. The Codex fork is a separate list at the end.

## Before a long project

### N1 · The August login is still in public history

**Now.** The GitHub repository `alankatanoisi/claude-local-bridge-playground` is public. On November 30 I counted credential-shaped strings without printing them. The current evidence file is clean. The parent of commit `39ec363` is still an ancestor of `main` and still contains one 108-character value. The August architecture review records this as “A removed credential remains in Git history.”

Confirm in the Claude account that this login was revoked or rotated. Rewriting Git history is a separate decision and is easy to get wrong; do not start there. I did not print the value, and this report does not link to the old file contents.

[August review](runner-architecture-progress-review-2026-08-10.md)

### N2 · Copy aside the Mac-only experiments

**Mac-only.** Claude’s inventory, committed at 4:07pm Pacific as `54b98f9`, says your Mac checkout had uncommitted files, including a finish-verification prototype on the worktree `codex/verify-finish-offline-2026-11-11`, and that a Starlark isolation patch was recorded and then not found in the folders they searched.

This cloud machine’s checkout is clean `main`, with one worktree and no stashes. I cannot see those Mac folders. Before the next agent edits the Mac copy, copy the uncommitted work somewhere safe and write down which folder it came from. Claude’s cards GIT-05, QA-01, and STAR-03 are the longer write-up.

### N3 · The November 12 shell change has no Cursor review yet

**Review.** Commit `f8b8661` (pull request #34) gives every fast-shell command its own Bash process. The handoff at the repository root says, in its own words, that this landed code is not yet Cursor-reviewed. The charter says landed runner code gets that review.

The same handoff already lists leftovers that were seen and left alone:

1. A command that makes Bash exit can run twice on the fast path.
2. A command can misreport success by printing the end-of-output marker itself.
3. Variable indirection inside one command (`f=vault/ID_RSA; cat $f`) still reaches a protected fixture. That matches the written limit: the scanner is not a full shell parser.
4. One older test fails if the fast-path environment variable is turned on for the whole suite.

Claude’s card SEC-02 also mentions a startup-file issue and a child process that survives a timeout, from a later local review. Those notes are not in the published handoff, and they are not in this checkout. Treat them as Mac-only until the file is found.

[Published handoff](../HANDOFF-persistent-shell-single-use-2026-11-12.md)

## GitHub, still open on November 30

| ID | What | Status | What to do |
| --- | --- | --- | --- |
| G1 | Draft pull request [#32](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/32), the October 20 Starlark review | Review | The review is done. The branch it targets is not ready for `main`. See S1 |
| G2 | Pull request [#30](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/30), fingerprint 2.1.287 | Housekeeping | `main` already has 2.1.322. Close it when you next tidy GitHub |
| G3 | Pull request [#26](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/26), case-variant path safety | Housekeeping | The code objective landed later as #33. Close it after a glance at any doc edits you still want |
| G4 | Draft pull request [#21](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/21), July orchestration study revision | Yours | The draft is far behind `main`. Keep any research correction you still care about, then close the draft |
| G5 | Issues [#18](https://github.com/alankatanoisi/claude-local-bridge-playground/issues/18) and [#20](https://github.com/alankatanoisi/claude-local-bridge-playground/issues/20) | Housekeeping | Both are July 9 chat tests (“just testing gchat”). They are not work |

Branches whose tips are not in `main`, beyond the pull requests above:

| Branch | Dated tip | How to treat it |
| --- | --- | --- |
| `codex/starlark-resume-2020-2026-09-26` | September 26, plus the October review commits | The real Starlark landing candidate. See S1 |
| `claude/modest-archimedes-4J6GK` | May 31, 2026 | One unmerged memo about fingerprint and billing-header defenses. Read it only if you want that note. It is not a build |
| `claude/runner-lane-impl-a73rlr` | June 30, 2026 | A docs refresh from midsummer. Later edits to the README and command builder superseded the reason to merge it whole |
| `claude/test-gaps-coverage-6t9dro` | August 8, 2026 | The tip is not an ancestor of `main`, and the same test filenames already exist on `main`. Compare before assuming the branch has new tests |
| `copilot/analyze-test-coverage` and `…-again` | May 2026 | Old coverage attempts. Mine only if you start a coverage sweep |
| `copilot/research-protocol-parity-clause-p` | one README commit | A use-case note. Fold in only if you are rewriting the README |
| `copilot/fix-analyze-job-failure` | an “Initial plan” commit | No file difference against `main`. Drop it |

## Runner gaps I re-checked in source today

These are on published `main`. A fake bridge is enough for the first three. No Claude login is required to write the test.

### R1 · Verify is marked completed even when the check fails

**Open.** In `src/runner/coordinator.js` the execute phase can be `completed` or `failed`. The verify phase always emits `status: 'completed'` after the checker returns, and the final result sets `error: null`. A failed or inconclusive check currently looks like a finished success.

A good first test: a scripted worker that says the task failed, with the run recorded as failed, and the summary pointing at evidence a person can open.

### R2 · A plausible failed claim can still enter the spec

**Open.** `src/runner/coordinator-spec-compiler.js` drops a short, vague summary. A long summary, or anything in a `claims` array, is copied into the implementation spec. A worker that failed and wrote a confident paragraph is not filtered by success or failure.

The older `synthesizeSpec` helper, marked deprecated, still pastes rejected research text back into the spec when a digest exists.

### R3 · A transport retry spends one of the task’s steps

**Open.** The model loop is `for (let step = 1; step <= steps; step++)`. On a temporary bridge error the code `continue`s, which moves to the next step number. A one-step run can burn its only step on a retry and never do the task. Separate the retry budget from the task-step budget, then test a one-step run that hits one temporary failure and still finishes.

### R4 · Nested skills are invisible

**Open.** `src/runner/skills/skills-index.js` lists only `*.md` files sitting directly in `.bridge-runner/skills` or `.cursor/skills`. A folder named `something/SKILL.md`, which is the usual skill package, is skipped. Add one disposable nested skill and load it through the normal tool.

### R5 · Managed worktrees sit inside a denied folder

**Open.** `enter_worktree` creates the directory under `~/.bridge-runner/worktrees/`. `safety.js` denies any path that contains a `.bridge-runner` segment. Ordinary file tools then refuse the worktree the runner just created. The fix has to keep the deny rule for sessions, traces, and credentials, and allow only the one worktree root the run chose. I confirmed the two locations in source. I did not re-run the August live probe.

### R6 · Two speed helpers have no caller

**Open.** Nothing in `src/` imports `tool-prefetch.js` or `streaming-write.js`. They are built and unused. Either wire one to a measured win, or retire it so the next reader does not think it is part of the loop.

### R7 · Fast-shell leftovers

**Open.** See N3. The single-use design should stay. The four published leftovers each need your yes before anyone builds them. The cross-call protection itself is the part that landed.

## Runner gaps I am carrying from the records

I did not re-run these experiments today. The write-ups are still the best map, and nothing later on `main` claims they were closed.

| ID | What remains | Status | Where the record is |
| --- | --- | --- | --- |
| R8 | Resume should return to the same worktree. The tool still describes a fresh branch. Startup order versus saved-session restore was an August finding | Open | [August architecture review](runner-architecture-progress-review-2026-08-10.md) |
| R9 | Central redaction exists. The September audit named modern credential formats and generic private-key blocks that the patterns still miss. Test files use short fake markers; that is not the gap | Partial | [SECURITY.md](../SECURITY.md), `src/runner/safety.js` |
| R10 | Case-variant protected paths landed (#33, November). Sibling writes through symbolic links and hard links, and a case-sensitive disk, are still the older Safari leftovers | Partial | [Safari plan](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) |
| R11 | The ledger can reconcile many interrupted runs. Named leftovers: a falsely healthy resume, guard asymmetry, replay wording, and a kill that leaves an effect with no receipt | Partial | [Ledger-aware resume](../HANDOFF-f6-ledger-aware-resume-2026-07-31.md) |
| R12 | The in-process budget broker reserves tokens. Cache-aware dollar limits, limits that survive a new process, and a final cost receipt are still open | Partial | `src/runner/budget-broker.js` |
| R13 | The coordinator can batch dependent jobs. A record you can resume, stable outputs passed to the next job, and cancellation that reaches the children are still open | Partial | `src/runner/coordinator.js` |
| R14 | Golden replays: nine cases, checklist scoring fixed in November. Growing toward a deeper set of ordinary failures is a choice, not a defect in the nine | Partial | [Golden review](../HANDOFF-golden-eval-he06-thermo-nuclear-2026-09-06.md) |
| R15 | Searchable history landed. The September 10 closure left Lows 4–6 open: the live history array, stub-only headline wording, and range labels that look like real addresses | Open | [Context closure](../HANDOFF-context-layer-mediums-closed-2026-09-10.md) |

Also still true, and easy to mistake for a bug: shell stays off unless `--allow-shell` is set. `--no-network` is a best-effort scan, not an operating-system firewall. `SECURITY.md` records both as owner-accepted on August 10, 2026. A stronger sandbox is the parked item P12.

## Starlark

### S1 · Two medium bugs block the resume branch

**Review.** Pull request #32 is the October 20 review of `codex/starlark-resume-2020-2026-09-26`. The main saved-response path worked. Two mediums remain: a disk-write failure can pay for a more expensive planner tier, and cancellation during a real planner rejection can crash instead of recording a clean stop. Five smaller notes follow (exit codes, a closed pipe, tests that write the real runs folder, a duplicated rule, docs owed on landing).

Land this only after any Mac-only correction is reconciled. Do not merge the review documents by themselves and call the lab finished.

### S2 · Lows 5–8 are still open on main

**Open.** I re-read `starlark-host/bin/run-experiment.js`. Signal handlers in `run-abort.js` set exit code 130 or 143. The experiment runner then sets `process.exitCode = 1` when a run failed, which overwrites the signal code. The September 26 low-review asked you to choose Low 8: keep the evaluator off the abort signal (the recommended choice; the evaluator is already time-bounded), or add a distinct “evaluation interrupted” event. That choice is still unanswered in the code.

### S3 · The matrix-isolation patch

**Mac-only.** An October note described a configurable run directory and passing tests. The branch name people would look for still points at unchanged `2596b2c`. I could not find the patch in this checkout. See N2.

### S4 · Keep Starlark a separate lab

**Yours.** The August decision, reaffirmed in September, was to keep Starlark out of the normal runner. Revisit that only for one concrete workflow that needs it. A searchable join of campaign spend, worker results, and traces (the old “R12”) stays deferred with that decision.

### S5 · Another paid evaluation

**Yours.** The harness exists. A new live matrix, a new worker ranking, or another provider is a new spend decision. Set a dollar ceiling and a scoring sheet before any live run. There is no unfinished harness bug that requires a paid run to discover.

### S6 · Small lab extensions

**Parked.** Trace which worker claim came from which input. Split overlong worker summaries. Narrow auto-repair for the planner. Reopen a second provider. Archive the R11 brief once you accept it. None of these unblock S1.

## Bridge, models, and the editors

### B1 · Fingerprint is 2.1.322, and later drift notes exist

**Open.** `src/claude-code-fingerprint-fallback.json` says `verifiedAt` 2026-11-11 and Claude Code 2.1.322. Claude’s inventory says report-only checks on November 18 and 26 saw newer local or registry builds. Those later reports were described as local files. I did not repeat a live fingerprint capture. The next maintenance session is: capture the current client, read the diff, then decide whether to update the fallback. Pull request #30 is the old 2.1.287 attempt (G2).

### B2 · Model catalog upkeep

**Partial.** The November 11 refresh exercised current model names. Per-account availability, price-table accuracy, and whether optional thinking controls are useful here are follow-ups. Check a live model only after you have a bounded task.

### B3 · Four hosts passed on November 11

**Check again.** Ordinary VS Code and the three managed T3 modes had a live acceptance that day. I did not repeat it. A second Mac, sleep and wake, and a fresh login are separate checks. The bridge is a VS Code extension and cannot be started in this cloud VM.

### B4 · Subscription-meter follow-through

**Yours.** The bridge forwards meter headers (commit `2fc7d92`). The November 4 experiment reported one interval and left the cause of entry-point differences open. Another paid comparison is optional. An invariant review of that proxy change is still the right review if you want the forwarding trusted.

### B5 · The real T3 checklist

**Check again.** Connection cards and scripted ACP tests exist. A person sitting in the real window still has a leftover list: permission cards, question cards, two chats at once, Stop, and recovery. Code for image prompts, Stop, and structured questions is in the tree.

### B6 · Reloading a session does not refill the editor scrollback

**Partial.** `session/load` in `src/runner/acp/agent.js` resumes the checkpoint so the model sees history. The comment in that function says replaying past messages into the client is not implemented. The scrollback starts empty. Build this only if the empty scrollback actually bothers you.

### B7 · Sleep, restart, and the other Mac

**Check again.** November runtime notes left ordinary browser-server launch, vendor-bundled Node, and process reload as machine-specific. Do these when you are at the machine, not from a cloud agent.

## Docs and learning pages

| ID | What | Status | Note |
| --- | --- | --- | --- |
| D1 | The living roadmap’s “recommended next step” is stale | Open | Section 13 still says the next build is `read_file` paging, then `ask_user_question`. `read-file.js` already pages with offset and limit. `ask_user_question` is already in the tool catalog. [Roadmap](runner-expansion-roadmap.md) |
| D2 | An old assignment note still expects a Linux test failure | Open | `docs/runner-expansion-agent-assignments.md` says to expect `reports signal when process is killed` to fail. I ran that test on this Linux VM on November 30. It passed. `AGENTS.md` already says the old `dash` wrapper difference was closed |
| D3 | Which command builder you use day to day | Yours | V1 is the one you preferred as the daily page. V2 exists and has drift tests. Pick one as the page you open, and keep the other as a lab |
| D4 | Which document is the front door | Yours | `README.md` is the live one. `README-v2.md` is a draft beside it. The July concordance still describes older counts. Choose the front door before asking for a big docs rewrite |
| D5 | Hands-on learning pages | Parked | An interactive walk through the loop, a picture of worktrees and branches, a beginner command builder. Pick one confusion you actually hit |
| D6 | Stranded May–August branches | Parked | Listed in the GitHub section. They are history until a specific gap needs them |

`scripts/check-agent-docs.js` does exist, and `CLAUDE.md` says the mirror check runs with `npm run check:docs`. That part of the doc system is in place. What remains is judgment about stale prose, which is D1 and D2.

## Parked labs and side projects

These have write-ups. None of them is the next session unless you choose it. Months of quiet does not mean the idea was rejected. It means nobody picked it up.

| ID | Idea | Status | What “starting” would mean |
| --- | --- | --- | --- |
| P1 | Programmatic tool calling and CodeAct (`run_block`) | Parked | A model-free comparison on the same fixture. A generated-code tool needs an isolation boundary first. The September note says not to build a runner edge into Starlark for this |
| P2 | DBOS half of the crash bake-off | Parked | Same failure points as the July ledger tests, counted the same way |
| P3 | Provider-neutral workers and an agent-as-a-tool study | Parked | The study text landed. The implementation agenda was never started |
| P4 | Jev as a shadow classifier for Starlark rejections | Yours | Shadow mode means it labels and does not decide. Needs a small redacted set and a score. No implementation was found |
| P5 | Route later runs from past cost and evidence | Parked | Needs a question and a score before any new counter |
| P6 | Datadog or OpenTelemetry export | Parked | Local traces exist. An export adapter was a proposal. Start from one measurement you want |
| P7 | Fifteen Apple Shortcuts recipes | Parked | The recipes are written. Installing and using one, with current flags, is the unfinished part |
| P8 | Harbor and Terminal-Bench smoke task | Check again | The adapter and one task file are in `evals/harbor/`. A passing job was not re-established today |
| P9 | GitHub Pages and the custom-domain experiment | Yours | Two workflows are still in `.github/workflows/`. Decide whether any page should be public before turning them on |
| P10 | Self-hosted Actions proof and the container file | Parked | `Dockerfile` and a manual workflow exist. Each needs a host and a reason |
| P11 | Beginner demo against a fake bridge | Parked | The July L1 notes describe it. A repeatable tour of a bad run would make the runner easier to learn |
| P12 | Operating-system sandbox for shell | Parked | July’s sandbox-runtime probe was an experiment. `--no-network` stays best-effort until you choose a real boundary |
| P13 | Compaction research and provider-side conversation threads | Parked | The runner already builds a shorter view for the next request. Provider-managed threads conflict with the bridge’s own system text and with tools that change mid-run. Measure a latency win before a design |
| P14 | Stronger plan mode | Partial | Plan mode already records proposed edits instead of writing them. Your standing preference is that a plan be usable without you spelling every step. That depth is unfinished |
| P15 | Promote work into the canonical `claude-local-bridge` repository | Parked | The playground is the lab. Promotion is a separate, explicit decision. Do not open pull requests against the canonical repo as a side effect of playground work |
| P16 | Codex fork as a place to copy features from | Parked | See the next section. Copy a fix only on purpose, and log it in that repo’s `PORTING.md` |

## Codex fork, kept separate

The other repository is `codex-local-bridge-playground`. Its own inventory from this evening is the catalog: T3 setup on the two Macs, transport choice, session recovery, native compaction, permissions, docs, and parked comparisons. I did not rebuild that catalog.

I did re-check their top code bug, **automatic `--continue`**.

In `bin/local-bridge-runner.js`, `--continue` finds the latest `.jsonl` transcript under `~/.bridge-runner/logs/` and sets the resume path. In `src/runner/run.js`, a transcript resume then stops with exit code 1 and the hint “Transcript resume is deprecated. Use --session-id or --session-path.” So the flag finds a file and then refuses the kind of file it found. Explicit session-checkpoint resume is a different path and is not this bug.

Their recommended fork sequence, which I am not second-guessing: decide the connection you want, run one supervised T3 task with a read, a declined edit, and an approved edit, and fix `--continue` if you want a bounded code task that needs no live model. Native compaction and private session files are the longer session project.

Do not edit both repositories in one session. The working agreement is that one agent holds one working tree, and the two lanes do not share commits.

## Retired on purpose

Leave these alone unless you open the decision again in writing.

- Agent profiles and capability profiles (`--agent`, `--profile`, `--list-agents`, `--list-profiles`). Capability groups replaced them.
- OpenAI-compatible routes on this playground (`/v1/chat/completions`, `/v1/models`). This repo stays on Anthropic `/v1/messages`. The Codex fork is the other lane.
- An upstream Anthropic API key as a fallback. The bridge uses the Claude Code login.
- Carrying shell state from one fast-path command to the next. The November 12 change removed that on purpose.
- The custom T3 development fork as the main way to connect. Packaged Nightly plus the ACP launcher replaced it.
- The five-paste-block direction as an experiment to repeat. The dated evidence stays. One of those files is also the historical credential in N1.
- P0-01 through P0-12 on the July concordance. Those items were closed. New work uses a specific id, not “a P0.”

## What I checked, and what I did not

Checked on November 30 from this cloud checkout:

- `main` matches `origin/main` at `54b98f9`.
- Open GitHub pull requests: #32, #30, #26, #21. Open issues: #18, #20.
- Remote branches whose tips are not contained in `main`, listed above.
- The coordinator verify path, the spec compiler, the step loop’s retry, the skills index, worktree location, the deny segment, the two unused helpers, Starlark’s exit-code overwrite, the fingerprint file, `session/load`, and the Codex `--continue` path.
- Credential-shaped strings, counts and lengths only. Current evidence file: no long value. Parent of `39ec363`: one 108-character value. Repository visibility: public.
- One test, `reports signal when process is killed`, on this Linux VM: passed.

Not checked:

- Your Mac’s uncommitted files, worktrees, and stashes.
- A live model call, a live fingerprint capture, or a live T3 click-through. This VM has no Claude login, and the bridge cannot start outside VS Code.
- The full test suite. I did not re-run the 1,400 tests. Claude’s inventory reports that suite passing on their machine the same day.
- Line-by-line re-audit of every September low. R8 through R15 and the parked table say when the evidence is a handoff.

## Handoff

- **Folder:** `/agent/repos/claude-local-bridge-playground` on this cloud machine, which is the playground repository. Your Mac folder is `/Users/alanman/Developer/claude-local-bridge-playground`.
- **Branch:** `main`.
- **Files changed:** this note and `docs/cursor-unfinished-work-inventory-2026-11-30.html`.
- **Checks:** the single bash signal test above. `npm run check:docs` does not scan this report. The full suite, lint, and format check were not re-run for a docs-only inventory.
- **Skipped:** live model calls, Mac filesystem, history rewrite, closing the old pull requests.
- **Risk:** N1 stays a real exposure until you confirm the login is dead. N2’s Mac files can be overwritten by the next agent that edits that checkout. Push this report only after `git push` succeeds.
