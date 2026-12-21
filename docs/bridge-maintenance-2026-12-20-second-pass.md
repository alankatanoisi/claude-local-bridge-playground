# Bridge maintenance check — December 20, 2026 (second pass)

Second scheduled run of the weekly maintenance task on the same evening, about two hours after the first pass ([`bridge-maintenance-2026-12-20.md`](bridge-maintenance-2026-12-20.md)). **No fingerprint, model, or ACP drift. One real defect was found and fixed: the full-test-suite check inside `npm run fingerprint:prepare` could never pass. Standalone and desktop passed every live check. Browser mode was blocked at its login page again.**

1. **Fingerprint unchanged.** Local Claude Code, npm `latest`, and the saved fallback are all 2.1.353. No installer run was needed.
2. **Model catalog unchanged.** 333 facts were compared against official pages fetched tonight. No discrepancy was claimed, and no new model identifier appeared.
3. **Fixed: prepare's full-suite check was a "false red".** A false red is a check that fails even when everything is fine. Details below.

## Location and Git scope

- This task started in the main checkout (`/Users/alanman/Developer/claude-local-bridge-playground`) on `main`, not in a T3 worktree. That checkout still holds another session's uncommitted work (an edited `CLAUDE.md`, untracked `docs/codemap/`, `docs/current-work-thread.md`, `tstack/`, and a December 14 ledger entry). It was left exactly as it was.
- Today's dated branch, `codex/fingerprint-refresh-2026-12-20`, already existed in its own worktree: `/Users/alanman/Developer/claude-local-bridge-fingerprint-2026-12-20/claude-local-bridge-playground`. It was clean, sat one commit (`c0caa38`) on top of `origin/main` (`4f5c3b6`), and already had open pull request #38. Following the task rules, this pass worked in that worktree and pushed onto that branch instead of opening a second pull request.
- `git fetch` again printed `bad object refs/heads/main (1)`. That message comes from a stray file named `main (1)` in the main checkout's `.git/refs/heads/` folder; it points to an old commit, `8ef529f`. `git ls-remote` confirmed `origin/main` was current, so the run continued. The file was not deleted.
- The worktree has no `node_modules`. A temporary, Git-ignored symlink to the main checkout's copy was used during the run and removed afterwards, so every gate used the project's pinned ESLint and Prettier.
- Managed host running at the start: **none**. All three were left stopped.

## Fingerprint

- `claude --version`: 2.1.353. npm dist-tags: `latest` 2.1.353, `next` 2.1.353, `stable` 2.1.352.
- Capture (dummy credentials, localhost mock): 0 stable-header differences, no release drift, identity block matched. The billing block was present in the live capture and absent from the fallback, by design (value not recorded). Seven capability-specific beta flags were seen and excluded from the comparison, the same count as the first pass.
- `src/claude-code-fingerprint-fallback.json` was rewritten byte-for-byte identical, so it shows no change in Git. The explicit version test was **not** touched, because the version did not change.
- Ledger entries (UTC filenames; all three are December 20 Pacific), each with an HTML companion:
  - First prepare: `docs/automation-ledger/fingerprint-checks/2026-12-21T05-01-13-234Z-prepare.md`. Validation was 5 passed, 1 failed (see the next section).
  - Prepare rerun after the fix: `docs/automation-ledger/fingerprint-checks/2026-12-21T05-05-36-828Z-prepare.md`. Validation was **6 passed, 0 failed**.
  - Final check: `docs/automation-ledger/fingerprint-checks/2026-12-21T05-12-16-412Z-check.md`.

## The defect: prepare's full-suite check could never pass

**First failure, kept visible.** The first prepare run reported "Validation: 5 passed, 1 failed". The failed item was `full test suite`. Run on its own a minute later, `npm test` passed 1,412/1,412.

**Cause.** `scripts/claude-code-fingerprint.js` ran every validation command, including `npm test`, through one helper (`runFile`). That helper used a 30-second timeout and a 64 KB output buffer. The full suite takes about 119 seconds and prints about 396 KB. A direct reproduction with those exact settings showed Node killing `npm test` after **1.9 seconds** with `ERR_CHILD_PROCESS_STDIO_MAXBUFFER` ("too much output"). The helper turns that kind of error into "exit code 1", which hid the real reason.

**How long.** Across the private prepare reports in `~/.bridge-runner/fingerprint-checks/`, the full-suite check recorded **5 failures, 0 passes**, plus 3 older reports with no such check. So every prepare run has said "one or more validations failed; leave for manual review", even when nothing was wrong.

**Correction to the first pass.** The first pass's report and ledger page say the full-suite failure was the version pin in `test/fingerprint-automation.test.js`. The pin did fail the focused tests that evening, but the full-suite check would have failed anyway because of the limits above. The first pass's files were left unedited; this note is the correction.

**Fix.**

- `scripts/claude-code-fingerprint.js`: the full test suite now gets its own 20-minute timeout and 32 MB output buffer. `runFile` now honors a caller's buffer size instead of always using 64 KB. The quick checks keep their small limits. `runFile` and `runValidations` are exported so they can be tested.
- `test/fingerprint-automation.test.js`: two regression tests. One checks the full suite's limits. The other runs a real child process that prints 200 KB, and checks that the default buffer still rejects it while a raised buffer lets it finish.
- Red first, honestly: the very first test run failed only with "not a function" (the functions were not yet exported), which proved nothing. After exporting, both tests failed for the real reasons ("full suite needs at least ten minutes"; "a raised maxBuffer should let the command finish"). After the fix they passed, and the focused fingerprint tests went from 50 to 52/52.
- End-to-end proof: the fix was committed locally (`af83d82`) so prepare could run on a clean tree, and the prepare rerun reported 6/6 validations passed, the first recorded pass of its full-suite check.

## Model catalog check

Official pages fetched as raw Markdown on **December 20, 2026** (Pacific), by five read-only comparers. One verifier per dimension was ready to try to refute any claim, but no comparer raised one.

| Dimension       | Pages loaded | Facts compared | Claims | New IDs |
| --------------- | ------------ | -------------- | ------ | ------- |
| Pricing         | 1            | 76             | 0      | 0       |
| Effort          | 2            | 38             | 0      | 0       |
| Thinking        | 8            | 78             | 0      | 0       |
| Lifecycle       | 7            | 52             | 0      | 0       |
| Per-model specs | 20           | 89             | 0      | 0       |

- Sources: [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), [Effort](https://platform.claude.com/docs/en/build-with-claude/effort), [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [Model IDs and versions](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions), [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and its configuration reference (`/build-with-claude/thinking/reference/configuration`, which holds the "thinking types by model" table), [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking), [What's new in Opus 5](https://platform.claude.com/docs/en/about-claude/models/whats-new-opus-5), [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), and 17 per-model pages.
- **URL note for future runs.** Per-model pages live at `https://platform.claude.com/docs/en/models/<family>-<version>/overview` (for example `models/fable-5-2/overview`), **without** a `claude-` prefix. This run's task list used the prefixed form, so 18 of the specs comparer's 38 fetch attempts returned 404 or an empty page shell before it found the real addresses. All 17 per-model pages then loaded.
- Pricing re-checked the Haiku 5.5 prompt-size tier: "over 100,000 tokens", counting cache reads and writes. The catalog's strict `>` and its token sum both match.
- Recorded, not changed: the catalog bills all cache writes at the 1-hour rate (2×). For default 5-minute caching (1.25×) the cache-write part of an estimate is high. That is an existing, documented estimating choice. Batch discounts, data residency, and fast-mode prices are not modelled.
- **Not changed:** `src/runner/model-catalog.js` (version stays `2026-12-06-mythos-preview-limits`), the default model (`claude-sonnet-5`), matcher order, both command builders, and the ACP model list.
- `bin/t3-cursor-shim.sh`: `cliVersion` already reads `2026.12.20-bridge-runner-nightly` from the first pass. The catalog did not change, so it was not bumped again.

## T3 ACP protocol check

A handshake-only probe was run against this checkout's `bin/t3-bridge-runner.sh`. ACP means Agent Client Protocol, the protocol T3 Code uses to talk to the runner. No prompt was sent, so no bridge host started and no model was called.

- `initialize` → `bridge-runner-acp` version `1.0.0+2026-12-06-mythos-preview-limits`, protocol 1.
- `cursor/list_available_models` and `session/new` advertised the same 10 models in the same order. `session/new` reported the current model as `claude-sonnet-5`.
- `session/set_model` accepted 10/10 advertised models and rejected an unknown ID.
- `bin/t3-cursor-shim.sh about --format json` → `cliVersion: 2026.12.20-bridge-runner-nightly`.
- **The visible T3 Code model picker was not inspected.** No provider was disabled, T3 was not restarted, and nothing was clicked in the running task.

## Install and live mode results

- Before installing, the first pass's release (`2026-12-21T02-57-06-965Z-e9bd39`) already matched this checkout: standalone 160/160 tracked `src/` and `bin/` files plus `package.json`; desktop and browser extensions 150/150 `src/` files each.
- This run still changed source in Git (`scripts/`, which the installer does not copy), so, as the task requires, `node bin/bridge-hosts.js install` was run from this worktree.
- New release: `/Users/alanman/Library/Application Support/Claude Bridge Lab/releases/2026-12-21T05-11-10-721Z-17efef` (installed December 20, 21:11 Pacific). Parity after install: 160/160, 150/150, 150/150, fingerprint 2.1.353, catalog `2026-12-06-mythos-preview-limits`.

Live acceptance via `node scripts/hosting/verify-live.js MODE`, one mode at a time, synthetic prompts on `claude-sonnet-5`:

| Mode       | Port  | Listener                      | Buffered (`BRIDGE_OK`) | Streaming (SSE)          | Runner `list_files` loop    |
| ---------- | ----- | ----------------------------- | ---------------------- | ------------------------ | --------------------------- |
| Standalone | 11467 | Owned                         | HTTP 200, pass (550 B) | HTTP 200, pass (1,400 B) | Exit 0, 1 call, 1 ok result |
| Desktop    | 11447 | Owned                         | HTTP 200, pass (550 B) | HTTP 200, pass (1,399 B) | Exit 0, 1 call, 1 ok result |
| Browser    | 11457 | Not listening (login pending) | not run                | not run                  | not run                     |

- Desktop passed on the first try, with no empty HTTP 500, so no retry was needed. No request returned HTTP 429.
- Browser: the editor answered `/healthz` with HTTP 200, but `/` redirected to `/login`. Nobody was present to paste the local password, so the run recorded that, stopped browser mode, and continued without waiting. The password was never printed or typed.
- About eight short synthetic model requests were sent in total, all from standalone and desktop.
- Minor tooling note: piping `node bin/bridge-hosts.js status` into `head -1` made the status command crash with an unhandled `EPIPE` ("the reader closed the pipe early"). It does not affect the bridge. A future clean-up could make the status command exit quietly in that case.

## Checks and first failures

| Check                                                                 | Result                                                                                                                                                        |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prepare validation, first run                                         | 5 passed, **1 failed** (full suite; false red, fixed above)                                                                                                   |
| Prepare validation, rerun after fix                                   | 6 passed, 0 failed                                                                                                                                            |
| Focused fingerprint, model, ACP and T3 shim, pricing, command builder | First attempt **did not run**: a setup error in this run's own command (zsh passed 18 file names as one name). Rerun with the files split: 271/271 passed |
| `npm test`                                                            | 1,414/1,414 passed (0 skipped, 0 todo)                                                                                                                        |
| `npm run lint`                                                        | passed                                                                                                                                                        |
| `npm run check:docs`                                                  | passed                                                                                                                                                        |
| `npm run format:check`                                                | passed                                                                                                                                                        |
| `npm run test:starlark`                                               | 128/128 passed (0 skipped)                                                                                                                                    |

## Skipped checks and limits

- Browser mode live test: blocked at the editor login.
- T3 Code's on-screen picker: not inspected (protocol advertisement only).
- Ordinary VS Code (`VS Code — existing/debug`, port 11437): excluded by the task; not touched or tested.
- No new model identifiers appeared, so no extra per-model live requests were sent.

## Next steps for Alan

1. Review pull request #38 (`codex/fingerprint-refresh-2026-12-20`), which now also contains this pass's fix. This run was not allowed to merge it.
2. The main checkout still holds another session's uncommitted work. Decide what happens to it before anyone pulls `main` there.
3. Optional: remove the stray `.git/refs/heads/main (1)` file with an agent while you are present.
4. To verify browser mode, start it from the **Claude Bridge Lab** launchers, paste the copied password into the login page, then run `node scripts/hosting/verify-live.js browser` from the playground folder.
