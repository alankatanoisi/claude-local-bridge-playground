# Bridge maintenance check — December 2, 2026

All three managed bridge modes (**standalone**, **desktop**, and **browser**) passed live buffered, streaming, and `list_files` runner-loop verification against the current installed snapshot. Official Anthropic model, pricing, effort, thinking, and deprecation pages matched the repository catalog (`2026-11-30-lifecycle-provenance`) with zero drift. One release-channel mismatch remains for the Claude Code fingerprint: npm `latest` is **2.1.335**, while the local Claude Code binary is on the `stable` update channel at **2.1.332**, and the repository fallback remains at **2.1.333** (never guessed or downgraded).

## Location and Git scope

- Folder and repository root: `/Users/alanman/Developer/claude-local-bridge-playground`.
- Remote: `https://github.com/alankatanoisi/claude-local-bridge-playground.git`.
- Branch: `main` at `a3a86cf` (`git pull --ff-only origin main` was already up to date).
- Pre-existing untracked directory preserved untouched: `docs/codemap/`.
- Worktrees: 12 worktrees listed; no other worktree, canonical repository, or sibling Codex playground was modified.
- Originally running managed mode: **standalone** (`job=running`, `bridge=listening (owned)` on `http://127.0.0.1:11467/v1/messages`); desktop and browser were stopped. Standalone was restored and re-verified at the end.

## Verified fingerprint status and channel blocker

| Field                  | Saved fallback (2026-11-30)            | Fresh local capture (2026-12-02)       | npm registry (2026-12-02) |
| ---------------------- | -------------------------------------- | -------------------------------------- | ------------------------- |
| Claude Code version    | 2.1.333                                | 2.1.332                                | `stable`: 2.1.332 / `latest`: 2.1.335 |
| User agent             | claude-cli/2.1.333 (external, sdk-cli) | claude-cli/2.1.332 (external, sdk-cli) | —                         |
| Runtime identification | v26.12.1                               | v26.12.1                               | —                         |
| Library identification | 0.128.0                                | 0.128.0                                | —                         |
| Beta headers           | `claude-code-20250219,interleaved-thinking-2025-05-14` | `claude-code-20250219,interleaved-thinking-2025-05-14` | — |

- `claude update` reported `Checking for updates to stable version… Claude Code is up to date (2.1.332)`.
- Because the local binary is pinned to the `stable` channel (`2.1.332`) while npm `latest` is `2.1.335`, a `2.1.335` fingerprint cannot be captured without switching the local Claude Code update channel. The version string was **not** substituted without a capture, and the saved `2.1.333` fallback was **not** downgraded.
- All non-version stable headers and the short `agentIdentity` system block matched `2.1.333` identically. A billing system block was present in the live capture; its text was not saved and the fallback `billingBlock` stays `null`.
- Captures used dummy credentials and a localhost mock. No credentials, billing values, session identifiers, or raw request bodies were saved in Git.
- Ledger files use UTC timestamps (`2026-12-03` UTC = December 2 Pacific):
  - Prepare check: `docs/automation-ledger/fingerprint-checks/2026-12-03T01-02-12-346Z-prepare.md` (+ `.html`)
  - Final check: `docs/automation-ledger/fingerprint-checks/2026-12-03T03-59-05-032Z-check.md` (+ `.html`)

## Model catalog and T3 ACP verification

Official Anthropic pages fetched live on **December 2, 2026**:

- [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)
- [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking)
- [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)

Results:

- Current lineup (`claude-fable-5-2`, `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`), prices, cache multipliers, Haiku 5.5 100K long-context tier, effort defaults (`medium` on Opus 5.5 and Haiku 5.5; `high` elsewhere), thinking rules, and deprecation/retirement statuses are **unchanged** from `src/runner/model-catalog.js` (`2026-11-30-lifecycle-provenance`).
- Shared default remains `claude-sonnet-5`. No model catalog, ACP agent, command-builder, or shim source edits were needed.
- Protocol handshake through `bin/t3-bridge-runner.sh`:
  - `initialize` reported `bridge-runner-acp` version `1.0.0+2026-11-30-lifecycle-provenance`.
  - `cursor/list_available_models` and `session/new` both advertised 10 models, and `session/set_model` succeeded for all 10.
  - `bin/t3-cursor-shim.sh about --format json` returned `cliVersion: 2026.11.30-bridge-runner-nightly`.
  - The visible T3 Code desktop picker was not inspected in this pass.

## Installed copies and live mode results

Current installed snapshot from `installation.json`:

- `/Users/alanman/Library/Application Support/Claude Bridge Lab/releases/2026-12-01T04-56-10-169Z-166830`

Parity check against the repository checkout:

- Standalone snapshot: **152/152** `src/` files match, `bin/` matches, `package.json` matches; fingerprint `2.1.333`.
- Dedicated desktop extension (`alankatanoisi.claude-local-bridge-1.0.0`): **152/152** `src/` files match; fingerprint `2.1.333`.
- Dedicated browser extension (`alankatanoisi.claude-local-bridge-1.0.0`): **152/152** `src/` files match; fingerprint `2.1.333`.

Live acceptance via `node scripts/hosting/verify-live.js MODE` (synthetic prompts only, model `claude-sonnet-5`):

| Mode       | Port  | Listener         | Buffered (`BRIDGE_OK`) | Streaming (SSE) | Runner `list_files` loop |
| ---------- | ----- | ---------------- | ---------------------- | --------------- | ------------------------ |
| Standalone (initial) | 11467 | Owned | HTTP 200, pass (550 B) | HTTP 200, pass (1,393 B) | Exit 0, 1 call, 1 ok result |
| Desktop    | 11447 | Owned            | HTTP 200, pass (550 B) | HTTP 200, pass (1,405 B) | Exit 0, 1 call, 1 ok result |
| Browser    | 11457 | Owned (after editor login at `http://127.0.0.1:18080`) | HTTP 200, pass (550 B) | HTTP 200, pass (1,399 B) | Exit 0, 1 call, 1 ok result |
| Standalone (restored) | 11467 | Owned | HTTP 200, pass (550 B) | HTTP 200, pass (1,378 B) | Exit 0, 1 call, 1 ok result |

The local browser editor password was never printed or recorded. Browser mode and desktop mode were stopped after testing; **standalone** is running and verified as originally found.

## Automated checks and first-run failure history

- `npm run lint`: passed.
- `npm run check:docs`: passed (22 tools, 78 CLI flags, 18 models offered, default `claude-sonnet-5`, 24 live primitives, 10 mirrored rules).
- `npm run format:check`: passed.
- `npm --prefix starlark-host test`: **128 passed**, 0 failed, 0 skipped.
- `npm test`:
  - First run (inside sandbox): failed on sandbox filesystem restrictions (`EPERM` writing to `~/.claude-local-bridge/traces/...` in `test/anthropic.integration.test.js`, plus temp-folder git worktree check in `test/runner/command-builder-v2.test.js`).
  - Second run (outside sandbox): **1,409 passed**, 0 failed, 0 skipped, 0 TODO.

## Skipped checks and limits

- Ordinary VS Code (`VS Code — existing/debug`, port `11437`) was not requested and was not modified or tested.
- T3 Code's on-screen model picker was not visually inspected; ACP protocol advertisement and `session/set_model` acceptance were verified directly against `bin/t3-bridge-runner.sh`.
- Refreshing the fallback fingerprint from `2.1.333` to `2.1.335` is blocked only by the local Claude Code installer being on the `stable` channel (`2.1.332`). If you want to track `latest` (`2.1.335`), switch Claude Code's update channel or wait until `stable` advances past `2.1.333`, then rerun `npm run fingerprint:prepare`.
