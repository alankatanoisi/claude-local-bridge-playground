# Bridge maintenance check — December 27, 2026

**Outcome: the Claude Code fallback is refreshed from 2.1.333 to a real localhost capture of 2.1.358, the December Opus 5.6 and Sonnet 5.6 model updates are included, and standalone plus desktop passed live verification. Browser-mode verification was skipped because its editor login could not be completed. All automated test suites and repository gates passed.**

## Location and Git scope

- Original checkout: `/Users/alanman/Developer/claude-local-bridge-playground`, on `main` at `8f09860`.
- The original checkout held another session's work: modified `CLAUDE.md`, untracked `.claude/`, `docs/codemap/`, `docs/current-work-thread.md`, `tstack/`, and ledger files. It was not reset, stashed, fast-forwarded, or used for the source patch.
- Clean worktree used for this run: `/Users/alanman/Developer/claude-local-bridge-playground/.claude/worktrees/fingerprint-refresh-2026-12-27`.
- Branch: `codex/fingerprint-refresh-2026-12-27`, created from remote `main` at `4f5c3b6d1c1e5ebfe64e82195c1866140d3bbca1`.
- Remote: `https://github.com/alankatanoisi/claude-local-bridge-playground.git`.
- `git fetch origin main` failed with `fatal: bad object refs/heads/main (1)`. The extra reference file is `.git/refs/heads/main (1)` and points to an old commit. It was left untouched. `git ls-remote` independently confirmed remote `main` as `4f5c3b6`, and the new branch starts at that exact commit.
- Originally running managed host: **standalone** on port 11467. Desktop and browser were stopped. Standalone was restored and re-verified at the end.
- Ordinary VS Code, other editors, and port 11437 were excluded and left alone. No process was killed by guesswork.

Earlier maintenance pull requests remain open: [#38](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/38) (fingerprint 2.1.353) and [#42](https://github.com/alankatanoisi/claude-local-bridge-playground/pull/42) (the December 23 model changes). This branch starts from `main`, as requested, rather than stacking on either one. If they merge first, this branch should keep fingerprint **2.1.358** and `cliVersion` **2026.12.27-bridge-runner-nightly** during conflict resolution.

## Fingerprint result

| Field | Saved fallback before | Fresh local capture | npm registry |
| --- | --- | --- | --- |
| Claude Code version | 2.1.333 | 2.1.358 | latest: 2.1.358 |
| User agent | claude-cli/2.1.333 (external, sdk-cli) | claude-cli/2.1.358 (external, sdk-cli) | — |
| Runtime identification | v26.12.1 | v26.12.1 | — |
| Library identification | 0.128.0 | 0.128.0 | — |
| Beta headers | `claude-code-20250219,interleaved-thinking-2025-05-14` | identical | — |

- The first `prepare` ran in the dirty main checkout and correctly skipped its patch. The clean-worktree `prepare` then captured 2.1.358 and updated only the allowlisted fallback fields.
- The optional combined updater command was declined and was not retried. It was unnecessary: the completed capture had already established that local Claude Code and npm `latest` were both 2.1.358.
- All non-version stable headers matched the prior fallback. Capability-specific or unreviewed beta flags were excluded rather than promoted into the fallback.
- The short agent-identity block matched. A billing system block was present; only its presence was recorded. Its value was not saved, printed, or replayed, and `billingBlock` remains `null`.
- The explicit version test moved from 2.1.333 to 2.1.358 only after the real capture.
- Final check: local and npm latest are 2.1.358, saved fallback is 2.1.358, and there are **zero stable-header differences**. Presence-only billing drift remains, so the final action is `report only` rather than a claim of zero total drift.

Ledger files use UTC timestamps; all three are December 27 Pacific. Each has a standalone HTML companion:

1. `docs/automation-ledger/fingerprint-checks/2026-12-28T05-40-47-111Z-prepare.md` — initial dirty-main skip.
2. `docs/automation-ledger/fingerprint-checks/2026-12-28T05-44-29-300Z-prepare.md` — real patch prepared on the dated branch.
3. `docs/automation-ledger/fingerprint-checks/2026-12-28T07-48-03-062Z-check.md` — final check after standalone was restored.

No credentials, authorization values, session identifiers, raw request bodies, private logs, or billing values are included in this report or the Git diff.

## Model catalog and T3 ACP verification

Official Anthropic pages fetched on **December 27, 2026**:

- [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)
- [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [thinking configuration](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration)
- [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Claude Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/overview) and [Claude Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/overview)

Today's pages confirm the facts in catalog version `2026-12-23-opus-sonnet-5-6`:

- Current lineup: Fable 5.2, Opus 5.6, Sonnet 5.6, and Haiku 5.5.
- Opus 5.6: 1M context, 128K output, always-on adaptive thinking, medium default effort, $4/$20 per million input/output tokens, $0.20 cache reads, $8 one-hour cache writes.
- Sonnet 5.6: 1M context, 128K output, always-on adaptive thinking, medium default effort, $2/$10, $0.10 cache reads, $4 one-hour cache writes.
- Both 5.6 point-release matchers sit above their broader Opus 5 and Sonnet 5 family matchers. Older models, limited-availability Mythos entries, deprecated Mythos Preview and Opus 4.5, Haiku 5.5's 100K pricing tier, and cache-inclusive prompt sizing remain intact.
- The shared default remains **`claude-sonnet-5`**.

The already-reviewed December 23 source changes were brought forward from local commit `6a91de7`; their old report files were not copied. The model facts were re-checked against today's official pages before inclusion.

Updated surfaces:

- `src/runner/model-catalog.js`: model entries, provenance, pricing rules, and family-estimate bases.
- `src/runner/acp/agent.js`: 12 advertised ACP models, default first.
- `docs/command-builder.html` and `docs/command-builder-v2.html`: matching model choices and control rules.
- `docs/runner-quickstart.html`: current model guidance.
- `bin/t3-cursor-shim.sh`: `cliVersion` bumped to `2026.12.27-bridge-runner-nightly` to invalidate T3's cached model list.

Protocol-only check through `bin/t3-bridge-runner.sh`:

- Agent version: `1.0.0+2026-12-23-opus-sonnet-5-6`; protocol version 1.
- `cursor/list_available_models` and `session/new` advertised the same 12 models in the same order.
- Current model remained `claude-sonnet-5`.
- `session/set_model` accepted all 12 identifiers and rejected an unknown identifier.
- No prompt was sent, no managed host started, and **zero model requests** were made by this check.
- The visible T3 Code picker was **not inspected**. T3 was not restarted, no provider was disabled, and the running task was not clicked.

## Installed copies and live host results

Installed release from the new `installation.json`:

`/Users/alanman/Library/Application Support/Claude Bridge Lab/releases/2026-12-28T07-43-26-594Z-28892c`

Post-install parity with this branch:

- Standalone: **161/161** files match across `src/`, `bin/`, and `package.json`; fingerprint 2.1.358.
- Dedicated desktop extension: **150/150** `src/` files match; fingerprint 2.1.358.
- Dedicated browser extension: **150/150** `src/` files match; fingerprint 2.1.358.

Live checks used synthetic prompts and the unchanged default model `claude-sonnet-5`:

| Mode | Buffered | Streaming | Runner `list_files` loop | Result |
| --- | --- | --- | --- | --- |
| Standalone (initial) | HTTP 200, 550 bytes | HTTP 200, 1,398 bytes | exit 0; 1 call; 1 successful result | pass |
| Desktop | HTTP 200, 550 bytes | HTTP 200, 1,413 bytes | exit 0; 1 call; 1 successful result | pass on first attempt |
| Browser | not run | not run | not run | skipped at editor login |
| Standalone (restored) | HTTP 200, 550 bytes | HTTP 200, 1,413 bytes | exit 0; 1 call; 1 successful result | pass |

- Desktop produced no empty HTTP 500, so no retry was needed.
- No request returned HTTP 429, so no rate-limit reset time needed recording and no early model-request stop was triggered.
- Browser mode reached the code-server login page. A paste keystroke did not reach the workbench within 20 seconds; one alternate in-page clipboard attempt timed out after 15 seconds. The password was never printed or recorded. The preview tab was closed, browser mode was stopped, and no browser model request was sent.
- Standalone was restored after testing and is the managed mode left running. Desktop and browser are stopped.

## Automated checks and first failures

| Check | Result |
| --- | --- |
| Initial built-in `fingerprint:prepare` validation | **4 passed, 2 failed**: focused fingerprint and full suite exited 1 before the version-pin fix; lint, docs, focused formatting, and whitespace passed |
| First manual focused fingerprint run | **49 passed, 1 failed**: actual fallback 2.1.358 versus explicit expected 2.1.333 |
| Focused fingerprint/model/pricing/ACP/shim/command-builder suite after the pin fix and model updates | **256 passed**, 0 failed |
| Full `npm test` | **1,414 passed**, 0 failed, 0 skipped, 0 cancelled |
| `npm run lint` | passed |
| `npm run check:docs` | passed; 22 tools, 78 CLI flags, 20 offered builder models, default `claude-sonnet-5`, 24 live primitives, 10 mirrored rules |
| `npm run format:check` | passed |
| `npm run test:starlark` | **128 passed**, 0 failed, 0 skipped |

The initial failures are preserved here and in the prepare ledger/HTML; they were not rewritten as first-attempt passes.

## Skipped checks, limits, and handoff

- Browser buffered, streaming, and runner-loop verification: **skipped at login**, as described above.
- Opus 5.6 and Sonnet 5.6 were not exercised with live model requests. Their catalog facts come from the official pages, protocol advertisement, and unit/integration tests. Live acceptance used only `claude-sonnet-5`.
- The visible T3 Code model picker was not inspected; only the ACP protocol path was checked.
- Ordinary VS Code (`VS Code — existing/debug`, port 11437) was excluded and not tested.
- The stray Git reference and the other session's dirty files remain in the original checkout for owner review; this run did not clean them up.

To retry browser mode by hand:

1. In Terminal, open `/Users/alanman/Developer/claude-local-bridge-playground/.claude/worktrees/fingerprint-refresh-2026-12-27`, then run `node bin/bridge-hosts.js start browser`. Success looks like the local editor opening and the password being copied to the clipboard. This temporarily stops standalone.
2. Paste the clipboard into the code-server login page. Success is the VS Code workbench appearing, not merely a listening port.
3. From that same folder, run `node scripts/hosting/verify-live.js browser`. Success is HTTP 200 for buffered and streaming checks plus one successful `list_files` loop.
4. Restore the original mode from that folder with `node bin/bridge-hosts.js start standalone --no-open`, then run `node scripts/hosting/verify-live.js standalone`. Success is the same three passing checks with standalone left running.
