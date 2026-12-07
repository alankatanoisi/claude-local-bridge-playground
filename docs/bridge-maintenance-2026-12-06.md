# Bridge maintenance check — December 6, 2026

Weekly scheduled run (T3 Code scheduled task on the 2024 MacBook Air). **Two real changes were found and fixed; one mode could not be tested.**

1. **Fingerprint capture bug, fixed.** When the fingerprint script runs inside another Claude Code session (exactly what this T3 scheduled task does), the probe `claude -p` inherited the parent session's environment. Its user agent then said `t3-code` instead of `sdk-cli`, and the billing block disappeared. If the versions had matched, `prepare` would have written that contaminated label into the bridge's fallback fingerprint. The capture now scrubs inherited `CLAUDE*` and `ANTHROPIC_*` variables; three new unit tests guard it.
2. **Model catalog drift, fixed.** Official pages fetched today disagree with the catalog on three facts, all about limited-access Mythos models: Mythos Preview's context window (200K → **1M**) and max output (64K → **128K**), and the Mythos 5.1 access wording (no longer "Project Glasswing"; now Anthropic's verification programs). The four mainstream models, all prices, effort rules, and thinking rules matched exactly.
3. **Browser mode was not tested.** Its editor was waiting at the login page and nobody was present to paste the local password. Standalone and desktop both passed every live check.

The Claude Code fingerprint stays at **2.1.333**: this Mac's Claude Code follows the `stable` channel (2.1.332), while npm `latest` is **2.1.337**. That is the same channel blocker as December 2, and it was not worked around.

## Location and Git scope

- Folder: `/Users/alanman/.t3/worktrees/claude-local-bridge-playground/t3-76856322-33d65756bb35d84f` (a T3 Code worktree of the playground repository; remote `https://github.com/alankatanoisi/claude-local-bridge-playground.git`).
- Branch: `codex/fingerprint-refresh-2026-12-06`, created from `origin/main` at `8f09860` after `git fetch origin main`. The worktree was clean before the branch was created.
- The worktree had no `node_modules`. A temporary, Git-ignored symlink to the main checkout's `node_modules` made every gate use the project's pinned ESLint 9.39.4 and Prettier 3.8.3. It was removed at the end.
- No other worktree, the canonical repository, or the sibling Codex playground was modified.
- Managed host running at the start: **none** (standalone, desktop, and browser were all stopped). All three were left stopped.

## Fingerprint status and the capture bug

| Field                  | Saved fallback (Nov 30)                                | Clean local capture (Dec 6)                            | npm registry (Dec 6)                  |
| ---------------------- | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------- |
| Claude Code version    | 2.1.333                                                | 2.1.332                                                | `stable`: 2.1.332 / `latest`: 2.1.337 |
| User agent             | claude-cli/2.1.333 (external, sdk-cli)                 | claude-cli/2.1.332 (external, sdk-cli)                 | —                                     |
| Beta headers           | `claude-code-20250219,interleaved-thinking-2025-05-14` | `claude-code-20250219,interleaved-thinking-2025-05-14` | —                                     |
| Identity system block  | Agent SDK identity line                                | matched                                                | —                                     |
| Billing system block   | `null` (never persisted)                               | present (value not recorded)                           | —                                     |

- `claude update` (the normal native installer) reported `Checking for updates to stable version… Claude Code is up to date (2.1.332)`. Reaching 2.1.337 would require switching Claude Code's update channel, which is Alan's setting to decide. No version string was substituted, the fallback was not edited, and the explicit fingerprint version test was not changed.
- **First capture (contaminated).** The script built the probe's environment from `...process.env`. Inside T3 that includes `CLAUDE_CODE_ENTRYPOINT`, `CLAUDE_AGENT_SDK_VERSION`, the parent session id, a messaging token, and a beta toggle. The probe reported `(external, t3-code, agent-sdk/…)` and omitted the billing block. Nothing left the machine: the probe only talks to a localhost mock, and the sanitizer keeps only stable headers.
- **Fix.** `scripts/claude-code-fingerprint.js` gained `buildCaptureEnvironment()`. It drops every inherited `CLAUDE*` and `ANTHROPIC_*` variable and the proxy variables, then sets only the probe's dummy credentials, mock URL, and private config folder. `ANTHROPIC_*` is included because names such as `ANTHROPIC_CUSTOM_HEADERS` could otherwise inject headers. `test/fingerprint-automation.test.js` adds three tests: inherited variables are dropped, the probe's own settings are exact, and the caller's object is not mutated.
- **Clean recapture** after the fix: the user agent was back to `sdk-cli`. The only header difference from the fallback is the version, and the billing block was present, as on December 2.
- Ledger entries (UTC filenames; all are December 6 Pacific), each with an HTML companion:
  - Contaminated first prepare: `docs/automation-ledger/fingerprint-checks/2026-12-07T05-01-01-814Z-prepare.md`
  - Clean recapture: `docs/automation-ledger/fingerprint-checks/2026-12-07T05-02-39-147Z-prepare.md`
  - Final check: `docs/automation-ledger/fingerprint-checks/2026-12-07T05-14-01-057Z-check.md`
- Captures used dummy credentials and a localhost mock. No credentials, billing values, session identifiers, or request bodies were saved in Git.

## Model catalog refresh

Official pages fetched as raw Markdown on **December 6, 2026**:

- [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)
- [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking)
- [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- 17 per-model pages under `https://platform.claude.com/docs/en/models/<id>/overview` (Fable 5.2/5.1/5, Mythos 5.2/5.1/5, Opus 5.5/5/4.8/4.7/4.6/4.5, Sonnet 5.5/5/4.6, Haiku 5.5/4.5)

Method: five read-only comparers each checked one dimension against `src/runner/model-catalog.js`. Each claimed discrepancy then went to two independent skeptics told to refute it, and only claims both skeptics upheld were kept. All three surviving claims were then re-read by hand in the page text.

| Dimension     | Facts compared | Drift kept | Notes                                                                                                                     |
| ------------- | -------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| Pricing       | 72             | 0          | Every rate object and cache multiplier matched. The Haiku 5.5 tier above 100K prompt tokens matched, cache tokens included. |
| Effort        | 42             | 0          | Defaults: `medium` on Opus 5.5 and Haiku 5.5, `high` elsewhere. `xhigh`/`max` availability matched.                         |
| Thinking      | 42             | 0          | Always-on, default-on, and thinking-off rules matched. `between_tools` remains deliberately unexposed.                     |
| Lifecycle     | 31             | 1          | Mythos 5.1 access wording was stale (note only; the `limited-availability` label is still correct).                        |
| Per-model specs | 86           | 2          | Mythos Preview context window and max output.                                                                             |

Refuted claims, kept for the record: four retired models (Opus 4.1, Opus 4, Sonnet 4.5, Sonnet 4) appear on the pricing page but not in the catalog. Both skeptics refuted all four, because the catalog drops retired models on purpose and labels any fallback price as a `family-estimate`.

Changes:

- `src/runner/model-catalog.js`: `CATALOG_VERSION` `2026-11-30-lifecycle-provenance` → `2026-12-06-mythos-preview-limits`. Mythos Preview `contextWindow` 200,000 → 1,000,000 and `maxOutputTokens` 64,000 → 128,000. Sources: the pricing page says Mythos Preview includes "the full 1M token context window at standard pricing", and the thinking page's output-limits table lists it at 128K. The Mythos 5.1 provenance note now uses the page's verification-program wording. Pricing and thinking source notes record the new facts. `checked` was re-dated to 2026-12-06 on every source actually fetched and compared today. The `whats-new-opus-5` page was not fetched, so its date stays.
- The default model is unchanged (`claude-sonnet-5`). The matcher order is unchanged; point releases still sit above family matchers. Mythos Preview stays labeled deprecated with limited availability.
- `docs/command-builder.html` and `docs/command-builder-v2.html`: Mythos Preview `maxOutput` 64000 → 128000, so `--max-tokens` above 64,000 is no longer wrongly blocked.
- `test/runner/p1-07-model-catalog.test.js` and `test/runner/false-green-model-evolution.test.js`: the pinned catalog version was updated, and the FG-H3 content hash was re-pinned (`105556eb53d1a37b` → `c4b4b3d74e7b1ca0`). Before computing the new hash, the replica hash function was checked against the old catalog, where it reproduced the old pinned value.
- `bin/t3-cursor-shim.sh`: `cliVersion` `2026.11.30-bridge-runner-nightly` → `2026.12.06-bridge-runner-nightly`, so T3 refreshes its cached model list.
- ACP model list (`src/runner/acp/agent.js`): no change needed. Mythos Preview is not offered there, and the agent version already includes `CATALOG_VERSION` automatically.

## T3 ACP protocol check

Run against this checkout's `bin/t3-bridge-runner.sh` with a handshake-only probe. No prompt was sent, so no bridge host started and no model was called:

- `initialize` → `bridge-runner-acp` version `1.0.0+2026-12-06-mythos-preview-limits`.
- `cursor/list_available_models` and `session/new` advertised the same 10 models. `session/new` reported the current model as `claude-sonnet-5`.
- `session/set_model` accepted 10/10 advertised models and rejected an unknown model ID.
- `bin/t3-cursor-shim.sh about --format json` → `cliVersion: 2026.12.06-bridge-runner-nightly`.
- **The visible T3 Code model picker was not inspected.** No provider was disabled, no T3 restart happened, and no clicks were made in the running task. T3's configured provider most likely launches the main checkout's copy of the launcher, so the picker shows the new catalog revision only after this branch merges and the main checkout pulls it.

## Install and live mode results

Source changed, so `node bin/bridge-hosts.js install` was run from this checkout:

- New release: `/Users/alanman/Library/Application Support/Claude Bridge Lab/releases/2026-12-07T05-11-19-196Z-ce1b52` (installed December 6, 21:11 Pacific).
- The previous release (`2026-12-01T04-56-10-169Z-166830`) had matched `origin/main` on every tracked runtime file before this run's edits.
- Parity after install: standalone, desktop extension, and browser extension each match **150/150** tracked `src/` files. Standalone `bin/` and `package.json` match too. All three report fingerprint 2.1.333 and catalog `2026-12-06-mythos-preview-limits`.
- `installation.json` now records this T3 worktree as its `source`. That field is informational; the runtime runs only from the copied release folder.

Live acceptance via `node scripts/hosting/verify-live.js MODE`, one mode at a time, with synthetic prompts on `claude-sonnet-5`:

| Mode       | Port  | Listener                     | Buffered (`BRIDGE_OK`)  | Streaming (SSE)          | Runner `list_files` loop    |
| ---------- | ----- | ---------------------------- | ----------------------- | ------------------------ | --------------------------- |
| Standalone | 11467 | Owned                        | HTTP 200, pass (550 B)  | HTTP 200, pass (1,378 B) | Exit 0, 1 call, 1 ok result |
| Desktop    | 11447 | Owned                        | HTTP 200, pass (550 B)  | HTTP 200, pass (1,378 B) | Exit 0, 1 call, 1 ok result |
| Browser    | 11457 | Not listening (login pending) | not run                | not run                  | not run                     |

- Desktop passed on the first try; there was no empty HTTP 500, so no retry was needed. No request returned HTTP 429.
- Browser: the editor answered `/healthz` with HTTP 200, but `/` redirected to `/login`. The normal login flow copies the local password to the clipboard for a person to paste, and nobody was present. Typing it from this session would have written it into the transcript. Per the scheduled task's instructions, this was recorded, browser mode was stopped, and the run continued without waiting. The password was never printed.
- About six short live model requests were sent in total, all from standalone and desktop.

## Checks and first-failure history

- Focused fingerprint tests after the capture fix: 50/50 passed.
- Focused baseline before the catalog edit (fingerprint, ACP, T3 shim, command builders, model, pricing): 238/238 passed.
- Full `npm test` before the catalog edit: 1,412/1,412 passed. `npm run test:starlark`: 128/128 passed.
- **First run after the catalog edit: 4 failures out of 225 focused tests.** All four were the intended drift guards:
  - `command-builder-combinatorics`: "blocks a response-token allowance exactly when deriveContextPolicy would". `claude-mythos-preview max-tokens 64001` was still blocked.
  - `command-builder-v2`: "MODEL_RULES equal the runtime catalog". `claude-mythos-preview maxOutput 64000 !== 128000`.
  - `command-builder-v2`: "response-token ceiling equals deriveContextPolicy". Same cause.
  - `p1-07-model-catalog`: "has a version and provenance-annotated sources". The pinned version string was the old one.
  - Fixed by updating both builder mirrors and re-pinning the version tests (FG-H3 included), then rerun.
- Focused rerun: 258/258 passed.
- Final gates: `npm test` 1,412/1,412 passed (0 skipped, 0 todo). `npm run lint` passed. `npm run check:docs` passed (22 tools, 78 CLI flags, 18 models offered, default `claude-sonnet-5`, 24 live primitives, 10 mirrored rules). `npm run format:check` passed. `npm run test:starlark` passed 128/128 (0 skipped).

## Skipped checks and limits

- Browser mode live test: blocked at the editor login. See above.
- T3 Code's on-screen picker: not inspected. Protocol advertisement only.
- Ordinary VS Code (`VS Code — existing/debug`, port 11437): excluded by the task. Not touched or tested.
- Fingerprint refresh to 2.1.337: blocked by the local `stable` update channel.
- `scripts/claude-code-fingerprint.js` grew from 1,183 to about 1,205 lines. The repository's 1,000-line ceiling does not cover `scripts/`, but the file is a candidate for extraction later.
- The historical `docs/command-builder-coherence-check-2026-09-26.html` still mentions Project Glasswing. It is a dated record and was deliberately not rewritten.

## Next steps for Alan

1. Review and merge the pull request from `codex/fingerprint-refresh-2026-12-06` into playground `main` (this run was not allowed to merge). Then pull `main` in `/Users/alanman/Developer/claude-local-bridge-playground` so T3's launcher sees the new catalog revision.
2. If you want browser mode verified, start it from the **Claude Bridge Lab** launchers, paste the copied password into the login page, then run `node scripts/hosting/verify-live.js browser` from the playground folder.
3. Decide whether Claude Code should follow `latest` instead of `stable`. Until one of them moves past 2.1.333, the fallback fingerprint stays where it is.
