# Bridge fingerprint and model catalog refresh — November 30, 2026

The saved Claude Code fingerprint is now **2.1.333**, matching the local client and the latest npm release. The model catalog was checked against official Anthropic pages the same evening. No new model identifier was added. Live model replies could not be completed because the account's 5-hour usage window was already full.

## Location and Git scope

- Folder and repository root: `/Users/alanman/Developer/claude-local-bridge-playground`.
- Remote: `https://github.com/alankatanoisi/claude-local-bridge-playground.git`.
- Started on clean, current `main` at `54b98f9`. `git pull --ff-only origin main` was already up to date.
- The fingerprint preparation command created `codex/fingerprint-refresh-2026-11-30`.
- Commit, push, and synchronization were not requested. The patch is uncommitted.
- No other worktree, other Mac, canonical repository, or sibling Codex playground was updated.
- At the start, desktop, browser, and standalone were all stopped. Port 11437, the ordinary editor port, had no listener. That port was still quiet at the end. Ordinary Visual Studio Code was outside this refresh.

## Verified fingerprint delta

| Field                  | Previous fallback                      | Fresh local capture                    |
| ---------------------- | -------------------------------------- | -------------------------------------- |
| Claude Code            | 2.1.322                                | 2.1.333                                |
| User agent             | claude-cli/2.1.322 (external, sdk-cli) | claude-cli/2.1.333 (external, sdk-cli) |
| Runtime identification | v26.12.1                               | v26.12.1                               |
| Library identification | 0.128.0                                | 0.128.0                                |
| Verification date      | 2026-11-11                             | 2026-11-30                             |

The short agent identity sentence was unchanged. A billing system block was present in the capture. Its text was not saved. The fallback billing field remains `null`, so a later check still reports that one presence difference. Stable headers and the version now match. Captures used dummy credentials and a localhost mock. No credentials, billing values, session identifiers, or raw request bodies were saved in Git.

Ledger filenames use UTC, so these November 30 Pacific records begin with `2026-12-01`. The preparation result is `docs/automation-ledger/fingerprint-checks/2026-12-01T02-02-32-521Z-prepare.md`. The final check is `2026-12-01T02-14-42-235Z-check.md`. Both have HTML companions.

## Model catalogs and T3

The catalog revision is `2026-11-30-lifecycle-refresh`. The shared default remains `claude-sonnet-5`. Official pages were fetched on November 30, 2026.

Current lineup, from the [models overview](https://platform.claude.com/docs/en/about-claude/models/overview): Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5. Prices and context limits for those four matched the catalog already on disk. Cache reads stay 0.025× input on Fable and Mythos 5.2 and 5.1, 0.05× on Opus 5.5 and Sonnet 5.5, and 0.1× on the other catalogued rates. Haiku 5.5 still uses the higher tier above 100,000 prompt tokens, and cache reads and writes count toward that size. The catalog stores the 1-hour cache-write rate. Sources: [pricing](https://platform.claude.com/docs/en/about-claude/pricing).

Effort and thinking, from the [effort](https://platform.claude.com/docs/en/build-with-claude/effort) and [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) pages:

- Opus 5.5 and Haiku 5.5 default to medium effort. The runner still omits effort unless asked, so those API defaults apply.
- Sonnet 5.5 still rejects thinking fully off. Its separate `between_tools` setting, which turns off up-front thinking at high effort or below, is still not offered by this runner.
- Haiku 5.5 accepts thinking off at high effort or below, which the catalog already enforced.

Lifecycle, from [model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations):

- `claude-sonnet-4-5` retired on Anthropic-operated platforms on November 30, 2026. It was removed from the catalog and from both command builders. An unknown identifier still passes through with a warning.
- `claude-opus-4-1` has been retired since August 5, 2026. It was removed from the catalog. It was not in the pickers.
- `claude-opus-4-5` is deprecated as of November 23, 2026, with a tentative retirement of January 22, 2027. It stays selectable and is labeled deprecated. The documented replacement is `claude-opus-5-5`.
- `claude-mythos-preview` is deprecated as of June 9, 2026, with no announced retirement date. It stays selectable and is labeled deprecated and limited availability.

The generic ACP agent reports version `1.0.0+2026-11-30-lifecycle-refresh`. ACP means Agent Client Protocol, the message format T3 uses to talk to the runner. A protocol check through `bin/t3-bridge-runner.sh` advertised the same 10 models from `session/new` and `cursor/list_available_models`, and accepted `session/set_model` for each. No prompt was sent, so this did not spend the usage window. The historical Cursor shim's dated version was bumped to `2026.11.30-bridge-runner-nightly`. T3 Code was not running, so the visible model menu was not inspected.

## Installed copies and live results

Current installed snapshot: `/Users/alanman/Library/Application Support/Claude Bridge Lab/releases/2026-12-01T02-10-32-509Z-7912b2`.

All **152** source files under `src/`, plus `bin/` and `package.json` in the standalone snapshot, match the checkout. Both dedicated extensions match those source files. Their `package.json` files add only VS Code's `__metadata` field. All three copies carry fingerprint 2.1.333.

| Mode       | Port  | Listener                         | Model request                                                                 |
| ---------- | ----- | -------------------------------- | ----------------------------------------------------------------------------- |
| Standalone | 11467 | Owned listener                   | HTTP 429, `rate_limit_error`. The 5-hour window status was rejected.          |
| Desktop    | 11447 | Owned listener                   | First three requests: HTTP 500, `internal_error`, empty message. Later start: HTTP 429, `rate_limit_error`. |
| Browser    | 11457 | Owned listener after editor login | HTTP 429, `rate_limit_error`.                                                 |

The 5-hour window utilization reported on the standalone response was 1.02. The reset time in that header is Monday, November 30, 2026 at 8:50 PM Pacific. Streaming and the runner `list_files` loop were not run, because the first buffered request was already rejected and further prompts would not return a model answer. The browser editor at `http://127.0.0.1:18080` was opened and signed in. The local password was not written into this report. After the checks, all three managed jobs were stopped, which is how they were found. Ordinary editors were not stopped.

## Automated validation and failure history

- Preparation validation failed two checks before any repair. The focused fingerprint tests failed because they still expected 2.1.322. The bundled full-suite check also failed. That wrapper limits each command to 30 seconds, so its failure is not a full-suite diagnosis. Lint, documentation checks, formatting of the fallback file, and the Git whitespace check passed inside that same preparation run.
- After the version pin was moved to 2.1.333, the focused fingerprint, model, command-builder, and ACP tests passed: **207 passed**, zero failed.
- Full suite after the catalog update: **1,401 passed**, zero failed, skipped, or TODO.
- Starlark verification, including the evaluator build: **128 passed**, zero failed or skipped.
- Lint, documentation defaults, runner manifest, cross-surface agent and skill parity, and formatting passed. The manifest reported 18 offered models and default `claude-sonnet-5`.
- Final fingerprint check: local Claude Code and npm latest are both 2.1.333. Stable headers match. Billing-block presence still differs because the value is intentionally unsaved.

## Limits

This confirms the installed fingerprint and the catalog facts fetched on November 30. It does not confirm a successful model sentence, streaming, or a tool loop on this account until the usage window resets. It does not inspect T3's on-screen picker. Haiku's long-prompt tier and the `between_tools` setting are unchanged decisions: the tier is already in the catalog, and `between_tools` is still not a runner control.
