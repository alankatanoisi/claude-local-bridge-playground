# Bridge maintenance check — December 20, 2026

Weekly scheduled run (T3 Code scheduled task on the 2024 MacBook Air). **The fallback fingerprint moved from Claude Code 2.1.333 to 2.1.353; the model catalog needed no change; standalone and desktop passed every live check; browser mode could not be tested.**

1. **Fingerprint refreshed to 2.1.353.** This Mac's Claude Code is now 2.1.353, which equals npm `latest`. The localhost capture showed the same stable headers as before except the version in the user agent. The December 2 and December 6 channel blocker is gone without anyone changing a setting (see "Why the version moved").
2. **Model catalog: no drift.** 289 facts were compared against official pages fetched today. Ten claimed discrepancies were raised, and independent skeptics refuted all ten. The catalog file was not edited.
3. **Browser mode was not tested.** As on December 6, its editor was waiting at the login page and nobody was present to paste the local password.

## Location and Git scope

- Folder: `/Users/alanman/Developer/claude-local-bridge-fingerprint-2026-12-20/claude-local-bridge-playground`, a new Git worktree of the playground repository (remote `https://github.com/alankatanoisi/claude-local-bridge-playground.git`).
- Why a new worktree: this scheduled task started in the main checkout (`/Users/alanman/Developer/claude-local-bridge-playground`) on `main`, not in a T3 worktree. That checkout held another session's uncommitted work: an edited `CLAUDE.md`, plus untracked `docs/codemap/`, `docs/current-work-thread.md` and `docs/automation-ledger/fingerprint-checks/2026-12-14T06-37-55-948Z-check.md`. Committing on `main` was not allowed, and that work was not this run's to move. So this run created a separate worktree and left the main checkout exactly as it was.
- Branch: `codex/fingerprint-refresh-2026-12-20`, created from `origin/main` at `4f5c3b6` (the merged December 6 maintenance pull request).
- `git fetch origin` printed an error about a stray file named `main (1)` in the main checkout's `.git/refs/heads/` folder (dated October 11). It looks like a copy a file-sync tool made. `git ls-remote` confirmed that `origin/main` was still current (`4f5c3b6`), so the run continued. The stray file was not deleted.
- The worktree had no `node_modules`. A temporary, Git-ignored symlink to the main checkout's `node_modules` made every gate use the project's pinned ESLint and Prettier.
- No other worktree, the canonical repository, or the sibling Codex playground was modified.
- Managed host running at the start: **none** (standalone, desktop, and browser were all stopped). All three were left stopped.

## Fingerprint

| Field                 | Saved fallback (Nov 30)                                | Local capture (Dec 20)                                 | npm registry (Dec 20)                 |
| --------------------- | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------- |
| Claude Code version   | 2.1.333                                                | 2.1.353                                                | `latest`: 2.1.353 / `stable`: 2.1.352 |
| User agent            | claude-cli/2.1.333 (external, sdk-cli)                 | claude-cli/2.1.353 (external, sdk-cli)                 | —                                     |
| Beta headers          | `claude-code-20250219,interleaved-thinking-2025-05-14` | `claude-code-20250219,interleaved-thinking-2025-05-14` | —                                     |
| Identity system block | Agent SDK identity line                                | matched                                                | —                                     |
| Billing system block  | `null` (never persisted)                               | present (value not recorded)                           | —                                     |

- **Why the version moved.** `~/.local/bin/claude` now points into the Claude desktop app's own copy of Claude Code (`~/Library/Application Support/Claude/claude-code/2.1.353/…`), updated December 19. The `autoUpdatesChannel: stable` setting is unchanged. The capture ran the real local binary, so no version string was substituted and no installer was run.
- The capture used dummy credentials and a localhost mock. The December 6 environment scrub held: the user agent said `sdk-cli`, not `t3-code`.
- `src/claude-code-fingerprint-fallback.json`: `claudeCodeVersion` and the `user-agent` version 2.1.333 → 2.1.353, `verifiedAt` 2026-11-30 → 2026-12-20. Every other stable header matched and was left unchanged. `billingBlock` stays `null`.
- The seven capability-specific beta flags that the comparison deliberately ignores were the same seven names as on December 6.
- Ledger entries (UTC filenames; both are December 20 Pacific), each with an HTML companion:
  - Prepare: `docs/automation-ledger/fingerprint-checks/2026-12-21T02-41-54-302Z-prepare.md`
  - Final check: `docs/automation-ledger/fingerprint-checks/2026-12-21T02-59-19-781Z-check.md`. It shows no stable-header difference and no release drift. It still says "drift detected" for one reason only: the billing block is present in the live capture and, by design, never saved.

## Model catalog check

Official pages fetched as raw Markdown on **December 20, 2026**:

- [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [Model IDs and versions](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions), [What's new in Opus 5](https://platform.claude.com/docs/en/about-claude/models/whats-new-opus-5)
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)
- [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking)
- [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- 17 per-model pages under `https://platform.claude.com/docs/en/models/<id>/overview` (Fable 5.2/5.1/5, Mythos 5.2/5.1/5, Opus 5.5/5/4.8/4.7/4.6/4.5, Sonnet 5.5/5/4.6, Haiku 5.5/4.5). Mythos Preview still has no page of its own.

No new model identifier appeared. Method (same as December 6): five read-only comparers each checked one dimension against `src/runner/model-catalog.js`. Each claimed discrepancy then went to two independent skeptics told to refute it. A claim was kept only if both skeptics upheld it.

| Dimension       | Facts compared | Claims raised | Drift kept |
| --------------- | -------------- | ------------- | ---------- |
| Pricing         | 79             | 0             | 0          |
| Effort          | 53             | 0             | 0          |
| Thinking        | 45             | 2             | 0          |
| Lifecycle       | 76             | 8             | 0          |
| Per-model specs | 36             | 0             | 0          |

- **Refuted, for the record.** Eight lifecycle claims said a model page labels Fable 5.1, Fable 5, Opus 5, Sonnet 5, Opus 4.8/4.7, Opus 4.6, Sonnet 4.6, or Haiku 4.5 as "Active (legacy)" while the catalog says `active`. The deprecations table, which is the status authority, lists all of them as plain `Active`. "Legacy" there means "a newer model in the family exists", not a different status. Two thinking claims concerned display labels: Mythos Preview also accepting manual thinking, and Sonnet 5.5 labelled "Adaptive" rather than "Adaptive (always on)". The catalog already records both through its runtime classes and source notes.
- **Hand check of the specs dimension.** Because that comparer counted fewer facts than on December 6, context window and max output were re-read by hand for all 17 per-model pages. Every one matched. Lifecycle labels were re-read too: Mythos 5.2, 5.1 and 5 are "Active (verification required)", and the catalog labels them limited availability. Mythos Preview and Opus 4.5 are labelled deprecated; Opus 4.5 retires January 22, 2027.
- **Observation, no action.** The deprecations page still gives Haiku 4.5 a tentative retirement date of "Not sooner than October 15, 2026", which has passed. It remains Active.
- **Not changed:** `src/runner/model-catalog.js` (version stays `2026-12-06-mythos-preview-limits`, and its `checked` dates stay where they were; this report records today's access date), the default model (`claude-sonnet-5`), the matcher order, both command builders, and the ACP model list.
- `bin/t3-cursor-shim.sh`: `cliVersion` `2026.12.06-bridge-runner-nightly` → `2026.12.20-bridge-runner-nightly`, so T3 refreshes its cached model list.

## T3 ACP protocol check

A handshake-only probe was run against this checkout's `bin/t3-bridge-runner.sh`. ACP means Agent Client Protocol, the protocol T3 Code uses to talk to the runner. No prompt was sent, so no bridge host started and no model was called:

- `initialize` → `bridge-runner-acp` version `1.0.0+2026-12-06-mythos-preview-limits`.
- `cursor/list_available_models` and `session/new` advertised the same 10 models. `session/new` reported the current model as `claude-sonnet-5`.
- `session/set_model` accepted 10/10 advertised models and rejected an unknown model ID.
- `bin/t3-cursor-shim.sh about --format json` → `cliVersion: 2026.12.20-bridge-runner-nightly`.
- **The visible T3 Code model picker was not inspected.** No provider was disabled, T3 was not restarted, and nothing was clicked in the running task.

## Install and live mode results

Source changed, so `node bin/bridge-hosts.js install` was run from this checkout:

- Before installing, the December 6 release (`2026-12-07T05-11-19-196Z-ce1b52`) matched this checkout on 149/150 tracked `src/` files. The only difference was the refreshed fallback fingerprint.
- New release: `/Users/alanman/Library/Application Support/Claude Bridge Lab/releases/2026-12-21T02-57-06-965Z-e9bd39` (installed December 20, 18:57 Pacific).
- Parity after install: standalone, the desktop extension, and the browser extension each match **150/150** tracked `src/` files. Standalone `bin/` (10/10) and `package.json` match too. All three report fingerprint 2.1.353 and catalog `2026-12-06-mythos-preview-limits`.
- `installation.json` now records this worktree as its `source`. That field is informational; the runtime runs only from the copied release folder.

Live acceptance via `node scripts/hosting/verify-live.js MODE`, one mode at a time, with synthetic prompts on `claude-sonnet-5`:

| Mode       | Port  | Listener                      | Buffered (`BRIDGE_OK`) | Streaming (SSE)          | Runner `list_files` loop    |
| ---------- | ----- | ----------------------------- | ---------------------- | ------------------------ | --------------------------- |
| Standalone | 11467 | Owned                         | HTTP 200, pass (550 B) | HTTP 200, pass (1,379 B) | Exit 0, 1 call, 1 ok result |
| Desktop    | 11447 | Owned                         | HTTP 200, pass (550 B) | HTTP 200, pass (1,388 B) | Exit 0, 1 call, 1 ok result |
| Browser    | 11457 | Not listening (login pending) | not run                | not run                  | not run                     |

- Desktop passed on the first try, with no empty HTTP 500, so no retry was needed. No request returned HTTP 429.
- Browser: the editor answered `/healthz` with HTTP 200, but `/` redirected to `/login`. Signing in needs a person to paste the local password, and nobody was present. The run recorded that, stopped browser mode, and continued without waiting. The password was never printed or typed.
- About six short live model requests were sent in total, all from standalone and desktop.

## Checks and first-failure history

- **First failure (expected).** Inside `fingerprint:prepare`, validation reported 4 passed and 2 failed. Rerunning the focused fingerprint tests showed one failing test out of 50: `fingerprint automation header containment`, with `expected: '2.1.333'` and `actual: '2.1.353'`. That is the explicit version pin in `test/fingerprint-automation.test.js`. It is designed to fail after every real refresh, so a person has to review the new identity. The same test made the prepare step's full-suite validation fail.
- Fix: the pin and its comment moved to 2.1.353. Reruns: focused fingerprint tests 50/50, full `npm test` 1,412/1,412.
- Focused fingerprint, model, ACP and T3 shim, pricing, and command-builder tests (19 files): 264/264 passed.
- Final gates: `npm test` 1,412/1,412 passed (0 skipped, 0 todo). `npm run lint` passed. `npm run check:docs` passed. `npm run format:check` passed. `npm run test:starlark` passed 128/128 (0 skipped).

## Skipped checks and limits

- Browser mode live test: blocked at the editor login (see above).
- T3 Code's on-screen picker: not inspected. Protocol advertisement only. T3's configured provider most likely launches the main checkout's copy of the launcher, so the picker shows the new `cliVersion` only after this branch merges and the main checkout pulls it.
- Ordinary VS Code (`VS Code — existing/debug`, port 11437): excluded by the task. Not touched or tested.
- New model identifiers: none appeared, so no extra per-model live requests were sent.

## Next steps for Alan

1. Review and merge the pull request from `codex/fingerprint-refresh-2026-12-20` into playground `main`. This run was not allowed to merge.
2. The main checkout at `/Users/alanman/Developer/claude-local-bridge-playground` holds uncommitted work from another session (`CLAUDE.md` edits, `docs/codemap/`, `docs/current-work-thread.md`, and an untracked December 14 ledger entry with no HTML companion). Decide what happens to it before anyone pulls `main` there.
3. Optional cleanup: the stray `.git/refs/heads/main (1)` file in the main checkout makes `git fetch` print an error. It points to an old commit, `8ef529f`. Ask an agent to remove it with you present, or leave it. This run confirmed with `git ls-remote` that `origin/main` already matched GitHub.
4. If you want browser mode verified, start it from the **Claude Bridge Lab** launchers, paste the copied password into the login page, then run `node scripts/hosting/verify-live.js browser` from the playground folder.
