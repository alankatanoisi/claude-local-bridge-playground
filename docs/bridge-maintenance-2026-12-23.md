# Bridge maintenance check — December 23, 2026

Weekly scheduled run on the 2024 MacBook Air, started at 21:00 Pacific. **Outcome: one real catalog change, two blocked areas.**

1. **New models added.** Anthropic released **Claude Opus 5.6** (`claude-opus-5-6`) and **Claude Sonnet 5.6** (`claude-sonnet-5-6`) on December 21, 2026, one day after the last catalog check. The runner did not know them: both IDs fell into the older _Opus 5_ and _Sonnet 5_ rules. That priced Opus 5.6 at $5/$25 instead of $4/$20, still labeled as a published price, and allowed `--thinking off`, which Anthropic rejects on both models. The catalog, the T3 ACP (Agent Client Protocol) model list, both command builders, and the quickstart are updated, with tests.
2. **Fingerprint: not refreshed (blocked).** Local Claude Code is 2.1.355 and npm `latest` is 2.1.358. This copy of Claude Code updates only with the Claude desktop app, so `claude update` declined. The capture could not run anyway: this session's sandbox blocks all localhost networking. No header value was guessed.
3. **Install and live mode tests: not run (blocked).** The same localhost block stopped the bridge controller's lock, so nothing was installed and no model request was sent. No managed host was running before or after.

## Location and Git scope

- The scheduled task opened in the main checkout (`/Users/alanman/Developer/claude-local-bridge-playground`) on `main`, not in a T3 worktree. That checkout still holds another session's uncommitted work (an edited `CLAUDE.md`, untracked `docs/codemap/`, `docs/current-work-thread.md`, `tstack/`, and a December 14 ledger entry). It was left exactly as it was. Its local `main` (`8f09860`) is two commits behind `origin/main`; it was not fast-forwarded.
- To work without touching that checkout, this run created its own worktree, `/Users/alanman/Developer/claude-local-bridge-playground/.claude/worktrees/fingerprint-refresh-2026-12-23`, and the dated branch `codex/fingerprint-refresh-2026-12-23` from `origin/main` (`4f5c3b6`).
- `git fetch` again failed with `bad object refs/heads/main (1)`. A stray file named `main (1)` in the main checkout's `.git/refs/heads/` folder causes it; it points to an old commit (`8ef529f`). `git ls-remote` confirmed remote `main` is `4f5c3b6`, the same as the local `origin/main`, so nothing was missed. The file was not touched.
- **Pull request #38 is still open.** It carries the December 20 work: fallback fingerprint 2.1.353, a fix to `fingerprint:prepare`'s full-suite timeout, and `cliVersion` `2026.12.20`. This branch starts from `origin/main`, as the task requires, so it does not contain #38. The two overlap on a single line: the `cliVersion` in `bin/t3-cursor-shim.sh`. Whichever merges second needs that one line resolved; keep the newer `2026.12.23` value.
- The worktree has no `node_modules`. A temporary, Git-ignored symlink to the main checkout's copy was used so every gate ran the project's pinned ESLint and Prettier.

## What blocked this run: the session sandbox

This scheduled run's commands ran inside a macOS sandbox with **local networking turned off**. Both listening and connecting on `127.0.0.1` returned `EPERM` ("operation not permitted"). Every step that needs localhost was therefore blocked:

| Step                                          | What happened                                                      |
| --------------------------------------------- | ------------------------------------------------------------------ |
| Fingerprint capture (localhost mock)          | `listen EPERM 127.0.0.1`; drift recorded as "unknown"              |
| Controller lock (install, start, stop)        | `Could not acquire the bridge controller lock on port 18081`       |
| Live mode tests (`verify-live.js`)            | Not attempted: no host could be started                            |
| 43 of `npm test`'s tests and 9 Starlark tests | Failed or were cancelled the same way before and after this change |

Two more sandbox limits needed workarounds that change no project behavior:

- Writes to `~/.bridge-runner` are blocked, so the fingerprint script's private reports went to a temporary home folder outside Git (the first `prepare` attempt failed on this before checking anything).
- Go's build cache in `~/Library/Caches/go-build` is blocked, so the Starlark suite used a temporary `GOCACHE`.

**To allow these steps in future scheduled runs**, Alan can set `sandbox.network.allowLocalBinding: true` in his Claude Code settings. This run did not change any settings.

## Fingerprint

- `claude --version`: 2.1.355. npm dist-tags: `latest` 2.1.358, `next` 2.1.358, `stable` 2.1.352.
- `claude update` printed: "This copy of Claude Code updates with the Claude app. Open the app to get the latest version." The `claude` command is a link into the Claude desktop app's bundle, so updating means updating the Claude app.
- Fallback on `origin/main`: 2.1.333. Pull request #38 carries 2.1.353.
- No fingerprint file, header value, or version test was changed.
- Ledger entries (UTC filenames; both are December 23 Pacific), each with an HTML companion:
  - `docs/automation-ledger/fingerprint-checks/2026-12-24T05-03-02-903Z-prepare.md` (action: skipped; capture incomplete)
  - `docs/automation-ledger/fingerprint-checks/2026-12-24T05-17-59-476Z-check.md` (final check; action: none)

## Model catalog check

Official pages were fetched as raw Markdown on **December 23, 2026** (Pacific) by five read-only comparers, one per dimension. A separate skeptic per dimension re-fetched every cited page and tried to refute each claim. **Every claim was upheld.**

| Dimension         | Pages loaded | Facts compared | Claims | Upheld |
| ----------------- | ------------ | -------------- | ------ | ------ |
| Pricing           | 32 of 32     | 118            | 6      | 6      |
| Effort            | 15 of 15     | 31             | 9      | 9      |
| Thinking          | 31 of 31     | 48             | 5      | 5      |
| Lifecycle and IDs | 16 of 16     | 48             | 9      | 9      |
| Per-model specs   | 29 of 30     | 130            | 9      | 9      |

- 49 distinct official URLs loaded. One did not: `/docs/en/models/mythos-preview/overview` (Mythos Preview has no per-model page). Its facts were checked on the pricing and thinking pages instead.
- The claims overlap heavily across dimensions. They reduce to: two new model IDs, five out-of-date catalog notes, and one changed label.
- Sources: [Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/overview), [Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/overview), [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), [Effort](https://platform.claude.com/docs/en/build-with-claude/effort), [Thinking configuration](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration), [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview), [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), the Opus 5.5 and Sonnet 5.5 pages, and Anthropic's December 21 launch announcement.

### Verified facts for the new models

|                          | Claude Opus 5.6                                                                                                                                                                    | Claude Sonnet 5.6                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| API ID                   | `claude-opus-5-6` (dateless pinned snapshot)                                                                                                                                       | `claude-sonnet-5-6`                                               |
| Released / status        | December 21, 2026; Active (latest)                                                                                                                                                 | December 21, 2026; Active (latest)                                |
| Retirement               | Not sooner than December 21, 2027                                                                                                                                                  | Not sooner than December 21, 2027                                 |
| Context / max output     | 1M / 128K                                                                                                                                                                          | 1M / 128K                                                         |
| Thinking                 | Adaptive, always on; `disabled` and `enabled` return 400                                                                                                                           | Adaptive, always on; `disabled` and `between_tools` return 400    |
| Effort                   | All five levels; default `medium`                                                                                                                                                  | All five levels; default `medium` (Sonnet 5.5 defaults to `high`) |
| Price per million tokens | $4 in / $20 out; cache read $0.20; 1-hour cache write $8                                                                                                                           | $2 in / $10 out; cache read $0.10; 1-hour cache write $4          |
| Special condition        | A "Covered Model" (like every Fable and Mythos 5.x model): requires 30-day data retention unless the organization qualifies for zero data retention; otherwise the API returns 400 | None stated                                                       |

Opus 5.5 and Sonnet 5.5 are now labeled **Legacy** ("Active (legacy)") on their own model pages. The deprecations page still lists both as plain Active, with retirement not sooner than September 2027. The catalog keeps them as `active`, following its existing convention for Opus/Sonnet 4.6. The pickers do not add "legacy" tags: Sonnet 5 (the runner default) and Opus 5 are also Active (legacy), and tagging only some models would mislead.

The 30-day data-retention rule is not unique to Opus 5.6. The [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) page names these "Covered Models": Fable 5.2, 5.1, and 5; Mythos 5.2, 5.1, and 5; and Opus 5.6.

### Changes made

- `src/runner/model-catalog.js`: version `2026-12-23-opus-sonnet-5-6`. New entries for Opus 5.6 and Sonnet 5.6 at the top of the list, above the broad `claude-opus-5` and `claude-sonnet-5` matchers. New provenance records, including the data-retention page. Updated notes (lineup, pricing, effort, thinking, deprecations, the Opus 4.5 replacement). Price-estimate fallbacks for unknown Opus/Sonnet IDs now use the 5.6 releases (same rates as 5.5).
- `src/runner/acp/agent.js`: the T3 picker list grows from 10 to 12. The default `claude-sonnet-5` stays first.
- `docs/command-builder.html` and `docs/command-builder-v2.html`: new options and rules. Opus 5.6 is "latest Opus" and Sonnet 5.6 "latest Sonnet", both with "effort defaults to medium". Opus 5.5 lost its "latest Opus" label.
- `docs/runner-quickstart.html`: the "newest Opus" advice and example now use `claude-opus-5-6`. The old text also called Fable 5.1 "the most capable"; it now names Fable 5.2 as the newest Fable model, and says the 30-day retention rule applies to Opus 5.6 and every Fable and Mythos 5.x model.
- `bin/t3-cursor-shim.sh`: `cliVersion` `2026.12.23-bridge-runner-nightly`, so T3 refreshes its cached model list.
- **Not changed:** the default model (`claude-sonnet-5`), the fingerprint, and every existing price.

## Tests added, and their first failures

- `test/runner/p1-07-model-catalog.test.js`: a new test for both 5.6 entries (limits, effort, always-on thinking, sampling, prices, `--thinking off` rejected, older family members unchanged, fallback labels), plus the version pin.
- `test/runner/false-green-model-evolution.test.js`: point-release probes for both IDs; the FG-H3 catalog fingerprint re-pinned to `60a06e6ba94fb4e8` with the new version; FG-H9 now checks that the Opus price estimate names Opus 5.6 as its basis. The rates alone cannot show this, because Opus 5.6 and 5.5 cost the same.
- `test/runner/acp-agent.test.js`: 12 advertised models; selecting each new ID reaches the runner unchanged.
- `test/runner/command-builder-behavior.test.js`: **new guard.** Every model either picker in `docs/command-builder.html` offers must use the same rules as the runtime catalog. The V2 builder already had this check; this page did not.

First failures, kept visible:

1. **Red before the change, for the right reasons:** "expected 'Claude Opus 5.6', actual 'Claude Opus 5'", "expected 12, actual 10", and the version pin.
2. **One mistake in my own new test:** it asserted that `claude-opus-5-7` gets a family price estimate. It does not: by design, any `claude-opus-5-…` ID matches the broad Opus 5 entry, and the existing FG-H2 test documents that. The probe now uses `claude-opus-6` and `claude-sonnet-6`, which no entry claims.
3. **Proof the new builder guard can fail:** with the page's `claude-opus-5-6` rule temporarily removed, it failed ("expected 'always-on', actual 'default-on'"). The file was then restored.
4. **First format check failed** on the new builder test's line length. It was fixed with the project's pinned Prettier 3.8.3.

## Independent review before commit

Two reviewers read the finished diff independently: one re-checked every fact against the official pages, the other checked consistency and invariants. A separate skeptic then re-checked each finding. Seven findings, all confirmed, all labeling or provenance (no price, rule, or ordering error):

1. The retention caveat named only Opus 5.6, while the same sentence recommended Fable 5.2, which has the same rule. **Fixed** (see above).
2. The "legacy" tags covered Opus/Sonnet 5.5 but not Sonnet 5 or Opus 5, which are also Active (legacy). **Fixed** by not tagging any model "legacy".
3. The models-overview provenance note claimed the "legacy" status, but only the per-model pages say it. **Fixed** (claim removed from that note).
4. and 5. The Opus 5.5 and Sonnet 5.5 provenance notes gained a December 23 fact but kept a December 6 `checked` date. **Fixed**.
5. Test FG-H9 still named Opus 5.5 as the estimate's basis. **Fixed** (it now checks the label).
6. `README-v2.md` (last edited September 26) still describes an older lineup and catalog version. It was already stale before this run. **Not changed**; recorded here for a later docs pass.

The reviewers also confirmed matcher order, dated-snapshot IDs (`claude-opus-5-6-20261221`), the FG-H3 fingerprint, builder and catalog agreement for all 20 offered IDs, and that each new test fails if its part of the change is reverted.

## T3 ACP protocol check

A handshake-only probe ran against this branch's `bin/t3-bridge-runner.sh` over standard input and output. No prompt was sent, so no bridge host started and no model was called.

- Before the change: version `1.0.0+2026-12-06-mythos-preview-limits`; 10 models.
- After the change: version `1.0.0+2026-12-23-opus-sonnet-5-6`, protocol 1. `cursor/list_available_models` and `session/new` advertised the same 12 models in the same order, beginning `claude-sonnet-5`, `claude-opus-5-6`, `claude-sonnet-5-6`. `session/new` reported `claude-sonnet-5` as current. `session/set_model` accepted 12 of 12 and rejected an unknown ID.
- `bin/t3-cursor-shim.sh about --format json` → `cliVersion: 2026.12.23-bridge-runner-nightly`.
- **The visible T3 Code model picker was not inspected.** No provider was disabled, T3 was not restarted, and nothing was clicked in the running task.

## Hosts and install

- Managed host running at the start: **none** (all three launchd jobs not loaded; status reported all stopped).
- Installed release: `/Users/alanman/Library/Application Support/Claude Bridge Lab/releases/2026-12-21T05-11-10-721Z-17efef`, installed on December 20 from pull request #38's worktree. Compared file by file with this branch's base (`origin/main`), 159 of 161 tracked `src/`, `bin/`, and `package.json` files match. The 2 that differ are the fallback fingerprint and the shim, and in both the installed copy is #38's newer version.
- `node bin/bridge-hosts.js install` was attempted once and refused at the controller lock (sandbox). Nothing was installed. Installing from this branch before #38 merges would also have rolled the installed fingerprint back from 2.1.353 to 2.1.333.
- Standalone, desktop, and browser live tests: **not run**. No model requests were sent, so no HTTP 429 or 500 was observed. Browser login was not reached.
- Host mode left running: **none** (same as at the start).

## Checks

| Check                                                                           | Result                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Focused fingerprint, model, ACP/shim, pricing, command-builder tests (18 files) | final run: 234 of 242 pass. The 8 failures are `model-client` tests that start a localhost mock (`listen EPERM`)                                                                                        |
| `npm test` before the change                                                    | 1,373 of 1,416 pass; 38 fail and 5 are cancelled. All but one hit localhost `EPERM`. The exception checks that `http_proxy` is not a localhost address, and the sandbox injects its own localhost proxy |
| `npm test` after the change, and again after the review fixes                   | 1,375 of 1,418 pass; the **identical** 38 failures and 5 cancellations both times                                                                                                                       |
| `npm run lint`                                                                  | passed                                                                                                                                                                                                  |
| `npm run check:docs`                                                            | passed                                                                                                                                                                                                  |
| `npm run format:check`                                                          | first run failed (my new test's formatting); passed after the fix and again after the review fixes                                                                                                      |
| `npm run test:starlark`                                                         | first run did not start (Go cache blocked by the sandbox). With a temporary `GOCACHE`: 119 of 128 pass; 9 fail with `listen EPERM` (same result on the final tree)                                      |

For comparison, the December 20 run, which had localhost access, passed all 1,414 tests and all 128 Starlark tests.

## Skipped checks and limits

- Fingerprint capture and refresh: blocked (sandbox localhost; Claude Code is behind npm `latest` and updates only through the Claude app).
- Install, standalone, desktop, and browser live tests: blocked (sandbox localhost).
- New model identifiers were **not** exercised with live requests. The catalog facts come from the official pages only.
- T3 Code's on-screen picker: not inspected (protocol advertisement only).
- Ordinary VS Code (`VS Code — existing/debug`, port 11437): excluded by the task; not touched.

## Next steps for Alan

1. **Review and merge pull request #38 first**, then this run's pull request. The second one will show a one-line conflict in `bin/t3-cursor-shim.sh`; keep `2026.12.23-bridge-runner-nightly`.
2. **Update the Claude desktop app** (it updates Claude Code from 2.1.355 toward 2.1.358). Then rerun the fingerprint refresh in a session that allows localhost.
3. **Allow localhost for scheduled runs** if you want them to install and live-test: set `sandbox.network.allowLocalBinding: true` in your Claude Code settings. Without it, every weekly run will repeat today's blocks.
4. After both pull requests merge, reinstall and live-test from the playground folder in Terminal: `node bin/bridge-hosts.js install`, then `node scripts/hosting/verify-live.js standalone` (success looks like `BRIDGE_OK` with HTTP 200). If you plan to choose Opus 5.6 (or any Fable or Mythos 5.x model), your organization needs 30-day data retention or zero-data-retention eligibility; otherwise Anthropic answers with HTTP 400.
5. The main checkout still holds another session's uncommitted work, and the stray `.git/refs/heads/main (1)` file is still there.
