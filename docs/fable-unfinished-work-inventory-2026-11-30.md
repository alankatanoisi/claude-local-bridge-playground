# Unfinished work inventory

_Claude Local Bridge playground · status as of 2026-11-30 (main at `4345e91`)_

Everything in this project that is outstanding, waiting on you, awaiting review or a live check, immature, parked, or abandoned, with the evidence for each, and a view on where to go next.

Written by Fable (Claude Code) for Alan, independently of the Codex and Cursor inventories committed the same day, which were deliberately not read. Markdown companion: [fable-unfinished-work-inventory-2026-11-30.md](../docs/fable-unfinished-work-inventory-2026-11-30.md). Browser version: [fable-unfinished-work-inventory-2026-11-30.html](../docs/fable-unfinished-work-inventory-2026-11-30.html).

## Contents

1. [The short version](#short)
2. [How to read this report](#read)
3. [Health of main today](#health)
4. [What only you can unblock](#needs)
5. [Work that exists but is not on main](#hidden)
6. [Every unfinished item, thread by thread](#threads)
7. [The long tail: parked, abandoned and retired](#tail)
8. [What closed since 2026-09-30](#closed)
9. [Records that disagree with each other or with the code](#contra)
10. [Where this could go next](#next)
11. [Method, coverage and limits](#method)
12. [Glossary](#gloss)

<a id="short"></a>

## 1. The short version

| Unfinished items | Needs you | In flight | Open | Parked | Dropped | Housekeeping | Closed since 2026-09-30 |
| ---------------- | --------- | --------- | ---- | ------ | ------- | ------------ | ----------------------- |
| **339**          | 84        | 20        | 95   | 80     | 14      | 46           | 61                      |

The project is healthy where it counts and cluttered everywhere else. Every automated check passes on `main`, and the last month closed real safety work. But almost nothing has been _decided_ since September: **a quarter of everything unfinished (84 of 339 items) is waiting on you**, not on an agent. Most of those are one-sentence answers.

- **One thing is urgent and takes two minutes.** A Claude Code login token was committed to this public repository on 2026-08-09 and is still readable in its history. Nothing records that it was replaced. A second token was seen on screen in a T3 terminal on 2026-11-11 with the same open follow-up. Logging out of Claude Code and back in replaces the token. See [SEC-TOKEN-2bdc167](#it-sec-token-2bdc167) and [SEC-T3-TERMINAL-CREDENTIAL](#it-sec-t3-terminal-credential).
- **Finished work exists that `main` cannot see.** A complete `--verify-finish` feature sits uncommitted in one Codex folder (one cleanup away from being lost), and it contains a genuine spending-guard fix. The newest Starlark code sits on a branch Cursor reviewed as not ready. Cursor's review of the shell change sits on a laptop-only branch. Section 5 lists all of it.
- **Review debt is the main quality gap.** The team rule says landed code gets one independent Cursor review. Six landed ranges never got one, and three of them are in the bridge layer, the part that carries your login.
- **The records have drifted from reality.** `CLAUDE.md`, which every Claude session loads first, is wrong or stale in each of its long status paragraphs; the 'single tracker' has not been edited since 2026-07-26. Readers found 86 places where two documents, or a document and the code, disagree.
- **Three research threads are idle awaiting direction**: Starlark (since 2026-09-27), orchestration (since 2026-08-10), and the permission safaris (since 2026-09-09). The research-ideas thread quietly advanced without its decision being recorded.

The table shows where the unfinished items sit. Section 4 turns the 'Needs you' column into eleven decisions with my recommendation for each.

**What the status words mean:**

- **Needs you**: Waiting on a decision or an action that only you can take.
- **In flight**: Started. Waiting on a review, a live check, or the next working session.
- **Open**: Known unfinished work that nobody is doing right now.
- **Parked**: Set aside on purpose, or only ever an idea.
- **Dropped**: Abandoned, or retired by an explicit decision.
- **Housekeeping**: Tidying: stale records, leftovers, small inconsistencies.

| Thread                                                                                     | Needs you | In flight | Open   | Parked | Dropped | Housekeeping | Total   |
| ------------------------------------------------------------------------------------------ | --------- | --------- | ------ | ------ | ------- | ------------ | ------- |
| [Bridge layer, maintenance and side projects](#th-bridge-infra-side)                       | 12        | 3         | 9      | 2      | 1       | 7            | **34**  |
| [ACP and T3 Code integration, and bridge hosting](#th-acp-t3-hosting)                      | 13        | 3         | 4      | 9      |         | 5            | **34**  |
| [Shell safety (HS-01), test integrity and the automatic gates](#th-safety-hs01-gates)      | 9         | 2         | 7      | 9      | 3       | 2            | **32**  |
| [Permission safaris and the safety backlog](#th-safety-safaris)                            | 7         | 4         | 14     | 9      |         | 4            | **38**  |
| [Runner core: trackers, harness review, roadmaps and the command builder](#th-runner-core) | 8         | 3         | 16     | 12     | 4       | 7            | **50**  |
| [AI-orchestration study and the native coordinator](#th-orchestration)                     | 9         | 1         | 15     | 10     |         | 4            | **39**  |
| [Research ideas, context layer and golden evaluations](#th-context-tooling)                | 8         | 1         | 10     | 11     | 2       | 5            | **37**  |
| [Starlark lab](#th-starlark)                                                               | 11        | 2         | 12     | 14     |         | 5            | **44**  |
| [Process, documentation and agent governance](#th-meta-docs)                               | 7         | 1         | 8      | 4      | 2       | 3            | **25**  |
| [Git and GitHub loose ends](#th-git-loose-ends)                                            |           |           |        |        | 2       | 4            | **6**   |
| **All threads**                                                                            | **84**    | **20**    | **95** | **80** | **14**  | **46**       | **339** |

<a id="read"></a>

## 2. How to read this report

An **item** is one distinct piece of unfinished work or one pending decision. Each has a short identifier. Where the project already had a name for it (for example `HE-04` or `FD-17`) that name is kept so you can search the older documents.

Each item is sorted into one of six statuses, defined under the table in section 1. **Size** is a rough estimate of agent effort: S is under an hour, M is one working session, L is several sessions, XL is a multi-week direction.

In the browser version, section 6 has a search box and filters, and every item opens to show what remains, the evidence, and how it was checked. Links to files open the file in this repository; links to commits open GitHub. A **commit** is one saved change in Git's history; **`main`** is the primary line of that history.

> **What 'unfinished' includes here**
>
> Following your request, this list is deliberately wide. It includes work that is merely unreviewed, documents that are merely stale, ideas that were only ever written down, and directions that were retired on purpose. A long list is therefore not a sign of trouble: 94 of the items are parked or dropped and need nothing.

<a id="health"></a>

## 3. Health of main today

I ran the project's five standard checks on tonight's `main` (commit `4345e91`) on this Mac. A **check** is an automatic test that the code and documents still obey the project's rules.

| Check                   | What it verifies                                                   | Result                                         |
| ----------------------- | ------------------------------------------------------------------ | ---------------------------------------------- |
| `npm run lint`          | Code style and the custom safety lint rules                        | Passed                                         |
| `npm run check:docs`    | Documents match the runtime; agent instruction files stay mirrored | Passed                                         |
| `npm run format:check`  | Formatting of code and top-level Markdown                          | Passed                                         |
| `npm test`              | The full bridge and runner test suite                              | **1,409 of 1,409 passed**, 0 failed, 0 skipped |
| `npm run test:starlark` | The Starlark lab's test suite                                      | **128 of 128 passed**, 0 skipped               |

- GitHub's own automatic run (continuous integration, CI) passed on the last pushed commit, and the weekly code scan has passed every week through 2026-11-27.
- Zero open dependency alerts. Nine open code-scanning alerts have never been triaged ([CODEQL-ALERTS](#it-codeql-alerts)).
- The repository is **public**. GitHub does not require CI to pass before a change reaches `main` ([CI-NOT-REQUIRED](#it-ci-not-required)).
- `src/runner/run.js` is 1,990 lines against an enforced ceiling of 1,992. The next feature that touches the main loop will fail the tests until something is extracted ([HE-04](#it-he-04)).

> **What changed tonight while this inventory ran**
>
> Between 18:00 and 20:40 another session refreshed the fingerprint to Claude Code 2.1.333 and dropped retired models (pull request #35), fixed the main finding of Cursor's shell review (pull request #36), and committed the loose fingerprint reports. This report describes `main` after those changes.

<a id="needs"></a>

## 4. What only you can unblock

These are the decisions that unblock the most work, in the order I would take them. Each lists the options with reasons for and against, then my recommendation. You own every one of these; the recommendations are only that.

### Decision 1. Have the two exposed login tokens been replaced?

This is an operational security warning, not a judgment. One token is readable in the public Git history (commit `2bdc167`); another was visible in a T3 terminal panel on 2026-11-11. If either is still valid, someone else could use your subscription. Tonight's maintenance record mentions Claude Code version changes but no re-login.

| Option                                                       | For                                                                                  | Against                                                                                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Log out and back in now, then tell an agent to record it** | Two minutes. Makes the old tokens useless whether or not they were already replaced. | You sign in again on each machine.                                                                                           |
| **Also rewrite Git history to remove the old commit**        | Removes the string from the public record.                                           | Destructive: breaks every clone, all twelve working folders and four open pull requests. Unnecessary once the token is dead. |
| **Also switch on GitHub push protection**                    | GitHub then refuses future pushes that contain a recognised secret.                  | Occasional false alarms.                                                                                                     |

**My recommendation:** Do the first and the third. Skip the history rewrite: a replaced token is harmless text.

Related items: [`SEC-TOKEN-2bdc167`](#it-sec-token-2bdc167), [`SEC-T3-TERMINAL-CREDENTIAL`](#it-sec-t3-terminal-credential)

### Decision 2. What happens to the finished-but-uncommitted `--verify-finish` work?

Codex built the whole feature offline on 2026-11-11 and stopped because it was told not to commit. Eighteen files exist only in `~/.codex/worktrees/verify-finish-offline/`. Its base is now 14 commits behind `main`, and tonight's command-builder edits touch the same files. It also holds a real fix: a spending allowance of exactly zero is currently read as 'no limit'.

| Option                                                        | For                                                                                    | Against                                                               |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **Save it first (commit on its own branch), then decide**     | Removes the data-loss risk at no cost. Nothing reaches `main`.                         | One more branch.                                                      |
| **Rebase onto `main`, Cursor review, land as an opt-in flag** | Completes idea 3 of the research thread, which is otherwise the next candidate anyway. | A session of agent work plus a review; no live model test exists yet. |
| **Land only the zero-allowance fix**                          | Small, independent, closes a spending-guard flaw now.                                  | Leaves the feature parked.                                            |
| **Discard**                                                   | Nothing to maintain.                                                                   | Throws away finished, tested work and the fix.                        |

**My recommendation:** Save it today, land the zero-allowance fix by itself, then rebase and review the feature as the research thread's next slice.

Related items: [`IDEA-3 / VF-WORKTREE`](#it-idea-3-vf-worktree), [`VF-ZERO-BUDGET`](#it-vf-zero-budget), [`VF-LIVE`](#it-vf-live), [`RES-DIR`](#it-res-dir)

### Decision 3. Where does the Starlark lab go: finish the branch, freeze, or point it at a new question?

Nothing under `starlark-host/` has changed on `main` since 2026-09-18. The newest work (keeping a paid plan when you press Ctrl-C) is on a branch that Cursor reviewed on 2026-10-20 as 'not ready for `main` as-is', with two Medium findings that share one small fix. Nobody has started that fix. Separately, the record disagrees about whether you already chose option 2 for Low #8; one written confirmation settles it.

| Option                                                                             | For                                                                                                                      | Against                                                                         |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| **Fix the two findings on the branch, short re-review, merge, then pause the lab** | Cursor's own recommended path. About one session. Leaves the lab at a clean, documented stopping point.                  | Spends a session on a thread you may not return to.                             |
| **Merge, then use the lab for real work**                                          | Only real use can answer the parked architecture questions (R8, R12).                                                    | Open-ended; needs a real task and a spend ceiling.                              |
| **Drop the branch and freeze `main` as it is**                                     | Zero effort.                                                                                                             | Discards about 1,300 lines of reviewed work, and four small findings stay open. |
| **Point the lab at trustworthy synthesis**                                         | The 2026-09-07 review found the lab's final reports invent details; this is its most interesting open research question. | A new multi-session direction.                                                  |

**My recommendation:** Take the first option, and confirm Low #8 in one sentence. Decide about further use only after the lab is at a clean stop.

Related items: [`STAR-DIR`](#it-star-dir), [`STAR-BRANCH-0927`](#it-star-branch-0927), [`STAR-Low-8`](#it-star-low-8), [`STAR-1020-M1`](#it-star-1020-m1), [`STAR-1020-M2`](#it-star-1020-m2), [`STAR-PR32`](#it-star-pr32)

### Decision 4. Should Cursor do one catch-up review of the code that never got one?

Unreviewed landed ranges: the ACP closure of 2026-10-17 (about 20 files), the bridge-hosting range, the meter-header change in `src/proxy.js`, the Keychain fix in `src/credentials.js`, the HS-01 fix (pull request #33), the native coordinator, the September Starlark fixes, and tonight's #35 and #36. Three of these are in the bridge layer, which handles your login token.

| Option                                                            | For                                                                       | Against                                             |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------- |
| **One bounded Cursor pass over the bridge layer**                 | Covers hosting, meter and Keychain at once; highest consequence per hour. | One Cursor session.                                 |
| **A second pass over ACP closure, HS-01 and tonight's shell fix** | Clears the runner-side debt.                                              | Another session.                                    |
| **Record that these are accepted as they stand**                  | No effort; honest paperwork.                                              | The charter rule then no longer describes practice. |

**My recommendation:** Commission the bridge-layer pass first. Then merge the stranded shell review into `main` and have the second pass include its unfixed Low #2.

Related items: [`BR-CORE-REVIEW-COVERAGE`](#it-br-core-review-coverage), [`METER-REVIEW`](#it-meter-review), [`BR-CRED-REVIEW`](#it-br-cred-review), [`HOST-CURSOR-REVIEW`](#it-host-cursor-review), [`ACP-1017-CURSOR-REVIEW`](#it-acp-1017-cursor-review), [`HS01-REVIEW-DEBT`](#it-hs01-review-debt), [`PS-REVIEW-UNPUBLISHED`](#it-ps-review-unpublished), [`PS-LOW-2`](#it-ps-low-2), [`COORD-REVIEW`](#it-coord-review), [`STAR-CURSOR-2`](#it-star-cursor-2), [`REVIEW-DEBT`](#it-review-debt)

### Decision 5. Is the native coordinator a feature, an experiment, or frozen?

The coordinator is the second program that splits a job across several workers. It has never been declared either way. Both command builders offer it with no 'experimental' label, yet its verify step always reports success, failed workers' text is used as evidence, and its spending limiter ignores cached tokens. Meanwhile the Starlark lab grew its own scheduler. The whole orchestration follow-up list has been untouched since August.

| Option                                                   | For                                                                           | Against                                                           |
| -------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **Label it experimental and do only the free clean-ups** | Honest label in help text and builders; five small fixes need no model calls. | Leaves two orchestration paths in the tree.                       |
| **Harden it as a first-class feature**                   | Fixes the honesty bugs and the budget limiter properly.                       | Several sessions, plus a paid quality run.                        |
| **Freeze it in favour of the Starlark lab**              | One orchestration home.                                                       | The coordinator is the only one reachable from the runner and T3. |

**My recommendation:** Label it experimental now and fix the budget limiter before any further paid multi-worker run. Defer the larger choice until you know whether you are using Starlark.

Related items: [`HE-09`](#it-he-09), [`ORCH-DIR`](#it-orch-dir), [`A3-F4`](#it-a3-f4), [`APR-P1-3`](#it-apr-p1-3), [`APR-P1-4`](#it-apr-p1-4), [`A1-F5`](#it-a1-f5), [`C3-2`](#it-c3-2), [`N-4`](#it-n-4)

### Decision 6. Permission safaris: authorize the live Phase B, go offline-only, or close?

Phase B would re-run the field probes against the repaired runner using real model calls. The budget you granted on 2026-07-25 expired unused. Sixteen backlog items (the FD series) are open, and several have an offline half that needs no model at all.

| Option                                                | For                                                                                               | Against                                          |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| **Do the offline halves first, decide Phase B after** | No spend. Closes denial reason codes, the `--chaos-ok` audit marker, and the symlink test matrix. | Live confirmation stays pending.                 |
| **Authorize B0 to B4 with a stated cap**              | Proves the repairs in a real run.                                                                 | Spends allowance; the bridge has stalled before. |
| **Close Phase B as not pursued**                      | Clears the gate from every instruction file.                                                      | No field proof of the fixes.                     |

**My recommendation:** Offline halves first. They are the larger part of the value and cost nothing.

Related items: [`S3-PHASE-B`](#it-s3-phase-b), [`SAF-DIR`](#it-saf-dir), [`FD-06`](#it-fd-06), [`FD-07`](#it-fd-07), [`FD-02`](#it-fd-02), [`FD-17`](#it-fd-17), [`HS01-SCANNER-RESIDUALS`](#it-hs01-scanner-residuals)

### Decision 7. Split `run.js`, or renew its exception?

The main loop file is 1,990 lines under a written exception ('do not split unbidden') that allows it to shrink but not grow, with a ceiling of 1,992 and an expiry of 2027-02-10. With two lines of headroom, the next runner feature will fail the test suite and surprise whichever agent is working.

| Option                                                            | For                                                  | Against                                                         |
| ----------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------- |
| **Commission one planned extraction (resume and start-up first)** | Restores headroom on your schedule, not mid-feature. | A careful session plus a review; touches the most central file. |
| **Raise the ceiling and renew the exception**                     | Minutes.                                             | Defers the same problem.                                        |

**My recommendation:** Commission the extraction before the next runner feature. `--verify-finish` already needs room in this file.

Related items: [`HE-04`](#it-he-04), [`HE-03`](#it-he-03)

### Decision 8. Which command builder is the everyday one?

Two builder pages are maintained by hand in parallel since September. Every flag or model change is made twice; tonight's refresh edited both.

| Option                            | For                                               | Against                                                                      |
| --------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Make V2 primary and retire V1** | V2 is half the size with clearer authority dials. | V2 omits a few advanced switches; your preferences file names V1 as primary. |
| **Keep V1, drop V2**              | No habit change.                                  | Discards the redesign.                                                       |
| **Keep both**                     | Nothing to decide.                                | Double maintenance indefinitely.                                             |

**My recommendation:** Try V2 for one real session, then pick one. Either choice is better than both.

Related items: [`CB-08`](#it-cb-08), [`CB-09`](#it-cb-09), [`CB-10`](#it-cb-10)

### Decision 9. Shorten `CLAUDE.md` and adopt an archive rule for old handoffs?

`CLAUDE.md` says its work-thread section 'holds pointers only', then carries about 150 lines of status, parts of it wrong (five errors in the ACP paragraph alone). A proposal to fix the structure has waited for your yes or no since 2026-08-22. Separately, 67 handoff files sit at the repository root with no rule for archiving closed ones, and the 'single tracker' has been frozen since July.

| Option                                                                       | For                                                    | Against                                   |
| ---------------------------------------------------------------------------- | ------------------------------------------------------ | ----------------------------------------- |
| **Approve only the smallest piece: cut the work-thread section to pointers** | Fixes what misleads every arriving agent. One session. | Status needs a new home.                  |
| **Approve the full August proposal**                                         | Both instruction files restructured consistently.      | Larger, with an exact-text approval step. |
| **Make this inventory the tracker**                                          | One current list replaces a frozen one.                | Someone must keep it current.             |
| **Leave as is**                                                              | No effort.                                             | Drift keeps compounding.                  |

**My recommendation:** Approve the smallest piece and an archive folder for closed handoffs. Then reconcile the three agents' inventories into one list and call that the tracker.

Related items: [`DA-04`](#it-da-04), [`WORKTHREAD-BLOAT`](#it-workthread-bloat), [`ROOT-CLUTTER`](#it-root-clutter), [`CONC-TRACKER-FROZEN`](#it-conc-tracker-frozen), [`AUDITS-RELEASE`](#it-audits-release), [`BRIEFS-ACCEPT`](#it-briefs-accept)

### Decision 10. Close the stale pull requests and clear the leftover branches and folders?

Four pull requests are open and none can merge cleanly. #30 is fully overtaken. #26's code was overtaken by #33; only a stale roadmap refresh is unique. #21 still holds five verified points missing from the main study. About two thirds of 36 GitHub branches and eleven extra working folders carry nothing.

| Option                                                             | For                                                      | Against                                                                                     |
| ------------------------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **Close #30 and #26; salvage five points from #21, then close it** | GitHub's 'open' list means 'pending' again.              | Ten minutes of your attention.                                                              |
| **Delete merged branches and clean folders**                       | Removes folders an agent could mistake for the real one. | Deleting is permanent; do it only after the verify-finish and Starlark folders are decided. |

**My recommendation:** Close the pull requests now. Clean branches and folders only after decisions 2 and 3.

Related items: [`PR-30`](#it-pr-30), [`PR-26`](#it-pr-26), [`PR-21`](#it-pr-21), [`GIT-07`](#it-git-07), [`GIT-08`](#it-git-08), [`GIT-09`](#it-git-09), [`GIT-10`](#it-git-10), [`GIT-06`](#it-git-06)

### Decision 11. Which computer do the maintenance records describe?

This inventory ran on the 2020 MacBook Air. The Node.js security updates recorded on 2026-11-11 are not present here (Node 22.22.3, not 22.23.5), and the everyday VS Code copy of the bridge is one fingerprint refresh behind. The records never name the machine they describe, so 'patched' and 'verified' cannot be trusted across laptops. The weekly fingerprint check also now reports 'drift' every week because of an unexplained billing block.

| Option                                                                            | For                                      | Against                                                          |
| --------------------------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------- |
| **Have reports name the machine from now on, and repeat the Node.js update here** | Makes every 'installed' claim checkable. | The update changes system-wide programs and needs your approval. |
| **Declare this Mac intentionally behind**                                         | No work.                                 | The bridge here runs a Node.js older than two rounds of fixes.   |

**My recommendation:** Adopt the naming rule now. Decide the Node.js update separately; it is the only item here that changes your system.

Related items: [`NODE-THIS-MAC`](#it-node-this-mac), [`NODE-RESIDUALS`](#it-node-residuals), [`HOST-VSCODE-EXT-STALE`](#it-host-vscode-ext-stale), [`FP-BILLING-BLOCK`](#it-fp-billing-block), [`HOST-OTHER-LAPTOP`](#it-host-other-laptop)

### Smaller calls that are also yours

Each of these is a short answer. Open the item for the options.

| Item                                                                                                                                                                              | The question or action                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Thread                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [`ACP-DIR`](#it-acp-dir) ACP thread as a whole: what the next chunk is                                                                                                            | Is the ACP/T3 integration "good enough to just use", or do you want another build slice? Options: (1) stop building, only finish the live checks and the Cursor review; (2) one small slice (for example question-card enrichment or a step-ceiling selector); (3) a larger direction (session scrollback replay, composer-visible capability toggles).                                                                                                                                                                                                                                                                                                                                           | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-LIVE-IMAGES`](#it-acp-live-images) Live check: drop a screenshot into a T3 chat                                                                                             | Planned check (10-16 handoff section 4): restart the provider, drop one screenshot on a text turn and confirm the model describes it; then a two-image turn; then a follow-up turn that refers back to the image (exercises the saved-checkpoint path). The 10-17 closure adds "on each of the four hosts". Expected cost about 1,600 input tokens per image. The 2026-11-11 and 2026-11-30 live records used text-only synthetic prompts. Done = a dated note recording the result.                                                                                                                                                                                                              | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-NIGHTLY-CHECKLIST`](#it-acp-nightly-checklist) Owner checklist in the real T3 app: streaming, Stop, approval card, question card                                            | Written 2026-09-26 against the old Cursor-driver route; never filled in. Since then the route changed to T3's "Local ACP command" provider (bin/t3-bridge-runner.sh). Scripted evidence now covers streaming and cancel (10-16 campaign: cancel settled in 115 ms, later reload answered) and plain replies on all four hosts (11-11), but no record shows a human pressing Stop in the T3 window, an approval card, or a question card on the current provider. The 10-16 handoff separately lists "two concurrent T3 UI chats and T3 Stop button" as outstanding, and the 10-17 closure adds "a Stop pressed during startup" (the card should end as failed/cancelled, not stay "in progress"). | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-CURSOR-SHIM-LEGACY`](#it-acp-cursor-shim-legacy) Legacy Cursor-driver launcher (bin/t3-cursor-shim.sh) and its setup guide are kept alive but no longer the working route   | Keep the old Cursor-style launcher as labelled history (costs a version bump at each maintenance pass), or retire it and its test, and delete the disabled "bridge-runner-acp" Cursor instance in T3 settings?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-FORK-AUTO`](#it-acp-fork-auto) "Auto" effort in T3's reasoning menu via a T3 fork patch (commit 100b3890a) -- commit cannot be found; route retired                         | Retire the T3 fork patch for "Auto" effort as lost-and-no-longer-needed (recommended if "Auto" shows in the Local ACP provider's effort menu), or do you want it recreated?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ACP and T3 Code integration, and bridge hosting                         |
| [`T3-FORK-DISPOSITION`](#it-t3-fork-disposition) Alan's personal T3 Code fork (~/Developer/t3code): dormant, 6,717 commits behind upstream                                        | Keep the T3 fork as a parked reference, bring it up to date for a new exploration (large), or archive/delete it (local folder and the GitHub fork) since the packaged app plus Local ACP covers current needs?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-AUQ-TERMINAL-EYEBALL`](#it-acp-auq-terminal-eyeball) Terminal version of the question prompt has never been seen by a human                                                 | One command with an ambiguous request, run by Alan in Terminal, then a note of what appeared. Open since 2026-08-31; no record since.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ACP and T3 Code integration, and bridge hosting                         |
| [`HOST-MANUAL-START-EXCLUSIVE`](#it-host-manual-start-exclusive) Two start behaviours coexist: Finder "Start" buttons stop the other hosts, T3's automatic start does not         | Should the Finder "Start" launchers keep their original stop-the-others behaviour (saves memory on the 8 GB laptop), or change to T3's leave-the-others-running behaviour (no surprise interruptions)?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-LAUNCHER-POSTURE`](#it-acp-launcher-posture) Everyday T3 launcher always enables shell and trusts every opened project; a read-only entry is documented but not set up      | Keep one shell-and-edits entry as the only Bridge Runner in T3, or add a second read-only entry (no shell, no edits) as the default for exploring unfamiliar folders?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | ACP and T3 Code integration, and bridge hosting                         |
| [`METER-RELABEL`](#it-meter-relabel) Undecided: should the bridge announce itself under a different "entrypoint" label?                                                           | Should the bridge's entrypoint label (a) stay as it is (headless-style, matches what was measured), (b) be changed to another label Claude Code uses, or (c) stay as is until a measurement of other labels has been run? Note that only (a) is backed by data today; (c) costs live spend.                                                                                                                                                                                                                                                                                                                                                                                                       | Bridge layer, maintenance and side projects                             |
| [`METER-FOLLOWUPS`](#it-meter-followups) Three proposed follow-up measurements for the usage-meter experiment (none run)                                                          | Run more meter measurements? Options: (a) none - the experiment is finished as is; (b) the ~$6 cache-user Opus arm only; (c) cache-user arm plus one output-heavy shape (needs a new budget cap); (d) also measure another entrypoint label (ties to the relabel decision).                                                                                                                                                                                                                                                                                                                                                                                                                       | Bridge layer, maintenance and side projects                             |
| [`BR-LEGACY-CONST`](#it-br-legacy-const) Legacy CLAUDE_CODE_FINGERPRINT object in src/credentials.js: keep or clean (sign-off never asked)                                        | May an agent trim the leftover fingerprint object in src/credentials.js down to the two fields still used (a behaviour-neutral tidy in a protected file), or should it be left alone?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Bridge layer, maintenance and side projects                             |
| [`MODEL-LIFECYCLE`](#it-model-lifecycle) Model list chores left by the maintenance reports (deprecations, an unoffered setting, default model)                                    | Three small choices: (a) move the default model from claude-sonnet-5 to claude-sonnet-5-5 or keep it; (b) add the Sonnet 5.5 between_tools control to the runner or leave it out; (c) keep listing models this account cannot use (Mythos) or hide them.                                                                                                                                                                                                                                                                                                                                                                                                                                          | Bridge layer, maintenance and side projects                             |
| [`SCRATCH-BIN`](#it-scratch-bin) Personal files and raw request logs tracked in the public repository (alans-scratch-bin/)                                                        | Should the personal files in alans-scratch-bin/ stay in the public repository, move to a private place, or be deleted? (The vaccine-thesis files and the saved help-centre page are unrelated to the project; the hot-day report is project evidence.)                                                                                                                                                                                                                                                                                                                                                                                                                                            | Bridge layer, maintenance and side projects                             |
| [`RX-27`](#it-rx-27) Vendored copy of a third-party repository (awesome-claude-code-subagents/, 188 files)                                                                        | Delete the vendored awesome-claude-code-subagents/ folder (its only consumer was retired), or keep it as reference material?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Bridge layer, maintenance and side projects                             |
| [`PAGES`](#it-pages) GitHub Pages: both deploy workflows were switched off, but the site setting and the workflow files remain                                                    | Do you want a public website for this repository? (a) No - turn GitHub Pages off and delete the two workflow files; (b) Yes - publish only the docs/ folder with one workflow and an explicit exclusion list.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Bridge layer, maintenance and side projects                             |
| [`RD-02`](#it-rd-02) README-v2.md: a from-scratch rewrite proposed on 2026-09-26, still waiting, now two months staler                                                            | What should happen to README-v2.md? (a) delete it - the live README stays; (b) have an agent bring it up to date and replace the live README; (c) borrow its overview section only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Bridge layer, maintenance and side projects                             |
| [`IDEA-1`](#it-idea-1) Idea 1: the audit rule -- a worker's claim of "done" never counts; only an independent read-only check does                                                | Should idea 1 be the next slice, stay a candidate, or be parked? It depends on whether the coordinator is being promoted or kept on the sidelines (HE-09).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Research ideas, context layer and golden evaluations                    |
| [`IDEA-12`](#it-idea-12) Idea 12: three telemetry counters and one field                                                                                                          | Should idea 12 be the next slice? (Part of RES-DIR.)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Research ideas, context layer and golden evaluations                    |
| [`HE-06-HEADROOM`](#it-he-06-headroom) Golden-eval corpus: 9 cases against the review's roughly 15-case target                                                                    | Is the extra headroom wanted? Options: (a) yes -- have an agent propose six cases from the features landed since September; (b) no -- record 9 as sufficient and close the headroom note.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Research ideas, context layer and golden evaluations                    |
| [`CI-STATUS-MAP`](#it-ci-status-map) Proposed: a context-status tool and a "what is actually in this request" map                                                                 | Should the context-status tool and projection map join the candidate list for the next slice? Options: (a) yes, as a small opt-in tool in the history group; (b) park; (c) decline.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Research ideas, context layer and golden evaluations                    |
| [`S0831-REVERTED-SKILLS`](#it-s0831-reverted-skills) Decision never recorded: do any of the reverted .agents/skills files deserve deliberate re-landing?                          | Is anything from the reverted 915ea89 skills still wanted, or can this be closed as moot?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Research ideas, context layer and golden evaluations                    |
| [`CU-02`](#it-cu-02) Cursor folder triage: Alan's locked decisions from 2026-07-26 still not carried out                                                                          | Run the .cursor clean-up now? Options: (a) run it as amended: delete the four dead skills (lab-integrator, oauth-evidence, observability-scribe, parity-archivist) in .cursor/skills AND their copies in .agents/skills, banner the four plans, refresh the two Anthropic skills, add the shared-context rule; (b) banner-only (mark everything historical, delete nothing); (c) leave as is and record that decision.                                                                                                                                                                                                                                                                            | Process, documentation and agent governance                             |
| [`CHARTER-DRIFT`](#it-charter-drift) The four-seat charter no longer describes how the agents actually work                                                                       | Update the charter to match practice? Points to settle: is Opus 5.5 a seat; may Cursor build and Codex review; is the default now 'branch + pull request + CI' rather than 'directly on main'; are parallel same-task audits an allowed exception to one-agent-at-a-time?                                                                                                                                                                                                                                                                                                                                                                                                                         | Process, documentation and agent governance                             |
| [`AUDIT-0930-FOLLOWUP`](#it-audit-0930-followup) Scorecard: the 2026-09-30 audit's 20 'decisions for Alan' -- 4 acted on, 4 partly, 12 with no record                             | Go through the twelve 'no record' rows once and answer each with yes / no / park; the fastest are #4, #10, #12, #13, #14 (one sentence each).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Process, documentation and agent governance                             |
| [`P1a`](#it-p1a) Rename-workflow worker contract (the thesis existence proof)                                                                                                     | Do you still want the rename pipeline written up as a typed worker contract (docs only, no code, needs you to describe or share the real Shortcut/Python pieces), or should it be dropped?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | AI-orchestration study and the native coordinator                       |
| [`HE-05-OTEL`](#it-he-05-otel) Observability half of HE-05: docs/OBSERVABILITY.md with OpenTelemetry naming                                                                       | Which observability direction, if any: (a) a vocabulary-only document using OpenTelemetry names; (b) build the small local Datadog exporter the 08-10 guide assumes; (c) neither -- the existing transcript, ledger and trace files are enough?                                                                                                                                                                                                                                                                                                                                                                                                                                                   | AI-orchestration study and the native coordinator                       |
| [`N-2`](#it-n-2) Quality comparison of parallel versus sequential coordinator runs (never measured)                                                                               | Authorize one spending-capped paid run to score parallel versus sequential answer quality, or leave unmeasured?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | AI-orchestration study and the native coordinator                       |
| [`APR-P2-1`](#it-apr-p2-1) Native coordinator keeps its state only in memory                                                                                                      | Should the native coordinator ever get durable state, or is it frozen as a demonstration while the Starlark lab carries durable orchestration?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | AI-orchestration study and the native coordinator                       |
| [`PROTO-DISK`](#it-proto-disk) Prototype scratch evidence is missing from disk, including the L1 notes CLAUDE.md points to                                                        | Do you still have the old laptop's ~/Developer/orchestration-prototypes folder? If yes, copy it over; if no, agents should correct CLAUDE.md so it stops pointing at files that are gone.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | AI-orchestration study and the native coordinator                       |
| [`STUDY-DOWNLOADS`](#it-study-downloads) Leftover study drafts in ~/Downloads and the archived original                                                                           | Nothing to decide unless the old laptop still has the Downloads copies.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | AI-orchestration study and the native coordinator                       |
| [`P2-12`](#it-p2-12) P2-12: the whole .bridge-runner/ folder is git-ignored, so stable project primitives cannot be versioned                                                     | Should stable runner customisation files under .bridge-runner/ (prompts, skills, hooks) be tracked in git while run data stays ignored, or should everything in that folder stay local-only?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Runner core: trackers, harness review, roadmaps and the command builder |
| [`WP6`](#it-wp6) WP6: final documentation rewrite (README, quickstart, builder, threat model) never scheduled; README-v2 draft unpromoted                                         | Promote README-v2.md to be the README (and call that the WP6 documentation pass), keep both, or discard the draft?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Runner core: trackers, harness review, roadmaps and the command builder |
| [`TRACKER-Q2`](#it-tracker-q2) Unanswered tracker question: where exact session state lives (inside the run bundle or a sibling store)                                            | Record 'session state stays in the separate ~/.bridge-runner/sessions store' as the decision (current behaviour), or ask for the unified per-run bundle from work package WP3?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Runner core: trackers, harness review, roadmaps and the command builder |
| [`JEV`](#it-jev) Jev fast-classifier memo: proposed shadow-mode relevance-ranking experiment awaiting a yes/no                                                                    | Run a small shadow-mode Jev experiment (needs a TypeSafe account/key and a labelled sample), or shelve the memo?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Runner core: trackers, harness review, roadmaps and the command builder |
| [`PS-OPEN-1`](#it-ps-open-1) A command that makes Bash exit runs twice on the fast path                                                                                           | Fix the double run on the fast shell (do not retry a command once it has started), or accept it as a known quirk of an opt-in experimental path?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Shell safety (HS-01), test integrity and the automatic gates            |
| [`PS-OPEN-2`](#it-ps-open-2) A command can misreport its own exit status by printing the end-of-output marker                                                                     | Harden the end-of-output marker (random per process) or accept the limitation for an experimental opt-in path?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Shell safety (HS-01), test integrity and the automatic gates            |
| [`PS-OPEN-4`](#it-ps-open-4) The fast shell is never exercised across the whole test suite; two tests fail when the flag is exported                                              | Add a second automated test pass with the fast shell switched on (and fix the two launcher-specific tests), or leave the fast shell covered only by its own files?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Shell safety (HS-01), test integrity and the automatic gates            |
| [`CI-NOT-REQUIRED`](#it-ci-not-required) The new GitHub check runs on every push but nothing requires it to pass                                                                  | Should GitHub require the CI run to pass before changes reach main? Options: (a) leave it advisory (simplest for a one-person lab; a red main is possible), (b) switch on branch protection requiring the 'Lint, Docs, Format, and Tests' check, which forces work through pull requests, (c) keep direct pushes but add a rule that agents must watch the run to green before handing off.                                                                                                                                                                                                                                                                                                       | Shell safety (HS-01), test integrity and the automatic gates            |
| [`PR-REVIEW-QUOTA`](#it-pr-review-quota) Two of the three automated pull-request reviewers have been skipping every review for lack of quota                                      | Keep the Claude and Copilot pull-request reviewers attached (and fund them), or remove them so a skipped review is not mistaken for a passed one?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`HOOK-STATE-OTHER-CLONES`](#it-hook-state-other-clones) Other copies of the repository lose their Cursor hook counters on the next pull                                          | 0659333 ran git rm --cached on .cursor/hooks/state/\*.json; FG-G11 keeps them untracked. The review classed counter regeneration as 'a follow-up concern'. No record that the other machine has pulled since.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Shell safety (HS-01), test integrity and the automatic gates            |
| [`FD-16`](#it-fd-16) Measure how many steps hostile text inside a project can waste                                                                                               | Covered by the Phase B question: authorize live probes B1-B5 with a stated budget, or close Phase B.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Permission safaris and the safety backlog                               |
| [`FD-20`](#it-fd-20) Repeat a small probe set across several models                                                                                                               | Covered by the Phase B question.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Permission safaris and the safety backlog                               |
| [`S1-REC4`](#it-s1-rec4) Whether to rename the --dont-ask flag                                                                                                                    | Keep the name --dont-ask now that the builder explains it, or rename it (for example --no-prompts)? Keeping costs nothing; renaming costs a session of coordinated edits.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Permission safaris and the safety backlog                               |
| [`ARCHIVE-0644`](#it-archive-0644) Older run-archive files on disk are still readable by other user accounts                                                                      | Should the existing archive files be re-secured to owner-only in one pass, or left as they are?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Permission safaris and the safety backlog                               |
| [`STAR-Low-6`](#it-star-low-6) Low #6: one shared 'safe file name' rule for writing and re-reading run inputs (done on branch, not on main)                                       | Covered by the branch decision (STAR-BRANCH-0927); no separate answer needed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Starlark lab                                                            |
| [`STAR-Low-7`](#it-star-low-7) Low #7: a clear named error when the last ledger line is cut off (done on branch, not on main)                                                     | Covered by the branch decision (STAR-BRANCH-0927); no separate answer needed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Starlark lab                                                            |
| [`R4-RERUN`](#it-r4-rerun) Fresh paid model ranking under today's worker rules (worker-axis re-run)                                                                               | Do you want a new paid ranking of worker models under the current rules? If yes, what dollar ceiling (about $5 for a three-model directional slice, about $10 for the full five-by-five)? If no, the 08-10 tables stay marked as 'old contract' permanently.                                                                                                                                                                                                                                                                                                                                                                                                                                      | Starlark lab                                                            |
| [`D-F3`](#it-d-f3) D-F3: what to do when a worker's summary is too long (cut it, split it, or reject and explain)                                                                 | When a worker's summary is over the 1,200-character limit, should the host (a) keep rejecting it and explaining why (current behaviour, recommended), (b) cut it to fit and mark it as cut, or (c) split it? Option (a) can be closed today with no code.                                                                                                                                                                                                                                                                                                                                                                                                                                         | Starlark lab                                                            |
| [`STAR-CODEX-TASK-ARCHIVE`](#it-star-codex-task-archive) The R11 task brief is still at the top of the repository, waiting for Alan to accept the work                            | Do you accept the R11 stop-and-resume work as delivered (so the brief can be archived), or do you want acceptance to wait until the Low #5-#8 branch is settled?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Starlark lab                                                            |
| [`STAR-EVIDENCE-LOCATION`](#it-star-evidence-location) The only paid live evidence sits in git-ignored folders inside a Codex worktree; the August evidence is not on this laptop | Do you want the 2026-09-07 live-run evidence preserved somewhere safe before any worktree clean-up (it is needed for the synthesis-accuracy idea), or is the written handoff enough? And is the August 2026 evaluation evidence still on the other laptop, or should the docs say it is gone?                                                                                                                                                                                                                                                                                                                                                                                                     | Starlark lab                                                            |
| [`STAR-XFER-LEFTOVERS`](#it-star-xfer-leftovers) Leftovers from the laptop move (transfer package here; paused work folders on the other laptop)                                  | On the 2024 laptop: are the Starlark reconcile/transfer folders still there, and may they be deleted now that the work lives on the pushed branch? On this laptop: delete the transfer zip?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Starlark lab                                                            |

<a id="hidden"></a>

## 5. Work that exists but is not on main

This is work that was done but that you cannot see by looking at `main` or at GitHub's front page. It is the easiest kind to lose, so it gets its own list. A **branch** is a named side line of history; a **worktree** is a second folder showing the same repository at a different branch.

| What                                                                    | Where it lives                                                                        | Risk                                                       | Item                                                     |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------- |
| Complete `--verify-finish` feature, 18 files, plus a spending-guard fix | Uncommitted, in `~/.codex/worktrees/verify-finish-offline/`                           | **Lost if that folder is cleaned.** Not in Git at all.     | [IDEA-3 / VF-WORKTREE](item:IDEA-3 / VF-WORKTREE)        |
| Starlark resume work, about 1,300 lines, reviewed                       | Branch `codex/starlark-resume-2020-2026-09-26` (on GitHub) and draft pull request #32 | Safe, but invisible and going stale                        | [STAR-BRANCH-0927](#it-star-branch-0927)                 |
| Cursor's review of the single-use shell change                          | Branch `codex/local-cursor-shell-review-2026-11-12`, this laptop only                 | Lost with the laptop; `main` still says 'not yet reviewed' | [PS-REVIEW-UNPUBLISHED](#it-ps-review-unpublished)       |
| The only paid live Starlark run evidence                                | Git-ignored folders inside a Codex worktree                                           | Deleted by any worktree cleanup                            | [STAR-EVIDENCE-LOCATION](#it-star-evidence-location)     |
| 855 lines of bridge-layer tests from May                                | Two `copilot/` branches on GitHub                                                     | Stale against today's code                                 | [GIT-05](#it-git-05)                                     |
| Three unmerged documents (a memo, a README refresh, ten use cases)      | Old branches on GitHub                                                                | Deleting the branch deletes the only copy                  | [GIT-06](#it-git-06)                                     |
| Five verified study corrections                                         | Draft pull request #21                                                                | Closing it without salvage loses them                      | [PR-21](#it-pr-21)                                       |
| Orchestration prototype scratch code and the L1 notes `CLAUDE.md` cites | Missing from this disk                                                                | Already gone here; possibly on the other laptop            | [PROTO-DISK](#it-proto-disk)                             |
| Codex-side bridge wired into T3, 341 session files in 11 days           | Sibling repository and `~/.bridge-runner/codex-acp`                                   | No conclusion recorded in this repository                  | [CODEX-BRIDGE-T3-PARALLEL](#it-codex-bridge-t3-parallel) |

<a id="threads"></a>

## 6. Every unfinished item, thread by thread

All items, grouped by thread. Within a thread, items needing you come first. Each thread opens with what it is and how mature it is.

<a id="th-bridge-infra-side"></a>

### Bridge layer, maintenance and side projects

_34 items: 12 needs you, 3 in flight, 9 open, 2 parked, 1 dropped, 7 housekeeping_

The bridge is the VS Code extension and small local server that carries model traffic using your Claude Code login. This thread also holds its chores (fingerprint refreshes, Node.js updates, the usage-meter experiment) and every side project: Docker, GitHub Actions, the Harbor benchmark, Apple Shortcuts.

> **Maturity:** The bridge works daily and was refreshed tonight. It is the least reviewed code in the repository. Every side project stalled after its first attempt.

| Item                                                     | Title                                                                                                                    | Status                                      | Waiting on       | Size | Last touched |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- | ---------------- | ---- | ------------ |
| [`FP-BILLING-BLOCK`](#it-fp-billing-block)               | Fingerprint checker reports permanent drift: a "billing block" keeps reappearing and the saved copy stays empty          | Needs you: awaiting your decision           | your decision    | M    | 2026-11-30   |
| [`MODEL-LIFECYCLE`](#it-model-lifecycle)                 | Model list chores left by the maintenance reports (deprecations, an unoffered setting, default model)                    | Needs you: awaiting your decision           | your decision    | S    | 2026-11-30   |
| [`BR-LEGACY-CONST`](#it-br-legacy-const)                 | Legacy CLAUDE_CODE_FINGERPRINT object in src/credentials.js: keep or clean (sign-off never asked)                        | Needs you: awaiting your decision           | your decision    | S    | 2026-11-11   |
| [`NODE-RESIDUALS`](#it-node-residuals)                   | Node.js security follow-ups left open by the November reports                                                            | Needs you: awaiting your action             | an action by you | M    | 2026-11-11   |
| [`METER-FOLLOWUPS`](#it-meter-followups)                 | Three proposed follow-up measurements for the usage-meter experiment (none run)                                          | Needs you: awaiting your decision           | your decision    | M    | 2026-11-04   |
| [`METER-RELABEL`](#it-meter-relabel)                     | Undecided: should the bridge announce itself under a different "entrypoint" label?                                       | Needs you: awaiting your decision           | your decision    | S    | 2026-11-04   |
| [`PAGES`](#it-pages)                                     | GitHub Pages: both deploy workflows were switched off, but the site setting and the workflow files remain                | Needs you: awaiting your decision           | your decision    | S    | 2026-11-03   |
| [`PR-30`](#it-pr-30)                                     | Open pull request #30 (fingerprint refresh to 2.1.287) is obsolete but never closed                                      | Needs you: awaiting your action             | an action by you | S    | 2026-10-02   |
| [`SEC-TOKEN-2bdc167`](#it-sec-token-2bdc167)             | A login credential is still in the public history of this repository                                                     | Needs you: awaiting your action             | an action by you | S    | 2026-09-30   |
| [`RD-02`](#it-rd-02)                                     | README-v2.md: a from-scratch rewrite proposed on 2026-09-26, still waiting, now two months staler                        | Needs you: awaiting your decision           | your decision    | M    | 2026-09-26   |
| [`SCRATCH-BIN`](#it-scratch-bin)                         | Personal files and raw request logs tracked in the public repository (alans-scratch-bin/)                                | Needs you: awaiting your decision           | your decision    | S    | 2026-07-19   |
| [`RX-27`](#it-rx-27)                                     | Vendored copy of a third-party repository (awesome-claude-code-subagents/, 188 files)                                    | Needs you: awaiting your decision           | your decision    | S    | 2026-06-28   |
| [`FP-LIVE-1130`](#it-fp-live-1130)                       | The 2026-11-30 fingerprint refresh was never confirmed with a real model reply                                           | In flight: awaiting a live check            | agent work       | S    | 2026-11-30   |
| [`BR-CRED-REVIEW`](#it-br-cred-review)                   | Keychain lookup fix in the bridge credential reader has had no independent review                                        | In flight: awaiting review                  | a Cursor review  | S    | 2026-11-11   |
| [`METER-REVIEW`](#it-meter-review)                       | Meter-header forwarding in the bridge has had no independent review                                                      | In flight: awaiting review                  | a Cursor review  | M    | 2026-11-04   |
| [`FP-PREPARE-VALIDATION`](#it-fp-prepare-validation)     | Fingerprint "prepare" always reports failed validation (30-second limit on a 4-minute test suite)                        | Open: open, not started                     | agent work       | S    | 2026-11-30   |
| [`SIBLING-OFFSHOOTS`](#it-sibling-offshoots)             | Sibling folders in ~/Developer that look like unfinished offshoots of this project                                       | Open: stalled                               | your decision    | M    | 2026-11-30   |
| [`BR-CORE-REVIEW-COVERAGE`](#it-br-core-review-coverage) | Bridge core (server, proxy, interceptors, capture proxy) has never had a dedicated invariant review                      | Open: stalled                               | your decision    | M    | 2026-11-11   |
| [`T3-BIND-3773`](#it-t3-bind-3773)                       | T3 Code was listening on all network interfaces (port 3773), flagged for a separate check that never happened            | Open: open, not started                     | agent work       | S    | 2026-11-11   |
| [`CODEQL-ALERTS`](#it-codeql-alerts)                     | Nine open code-scanning alerts on GitHub, none triaged                                                                   | Open: open, not started                     | agent work       | M    | 2026-09-26   |
| [`HB-02`](#it-hb-02)                                     | Harbor / Terminal-Bench evaluation: adapter written, the only recorded run failed in 14 seconds and used the wrong agent | Open: stalled                               | your decision    | L    | 2026-08-06   |
| [`HOTDAY-ROADMAP`](#it-hotday-roadmap)                   | "Hot day today" request-shape experiment (2026-07-19): finished as a measurement, its four recommendations never tracked | Open: stalled                               | your decision    | M    | 2026-07-19   |
| [`DK-01`](#it-dk-01)                                     | Docker support: one commit, never built or run, instructions contradict the project's login rule                         | Open: stalled                               | your decision    | M    | 2026-07-11   |
| [`GA-01`](#it-ga-01)                                     | Read-only GitHub Actions proof of concept: two failed runs in June, the self-hosted runner no longer exists              | Open: stalled                               | your decision    | M    | 2026-06-29   |
| [`METER-HUMAN-LOG`](#it-meter-human-log)                 | Show the subscription meter in the runner's readable log (proposed, not built)                                           | Parked: idea only                           | your decision    | S    | 2026-11-04   |
| [`AS-01-02`](#it-as-01-02)                               | Apple Shortcuts for the runner: two recipe documents, no Shortcut ever built                                             | Parked: idea only                           | your decision    | M    | 2026-08-22   |
| [`PB-04`](#it-pb-04)                                     | Five paste-block implementation runs (August) - abandoned; only the token exposure remains live                          | Dropped: abandoned                          | nothing (parked) | S    | 2026-08-10   |
| [`FP-LEDGER-HYGIENE`](#it-fp-ledger-hygiene)             | Automation ledger: index page stale, scheduled checks leave uncommitted files, one 21-day gap                            | Housekeeping: housekeeping                  | your decision    | S    | 2026-11-30   |
| [`NODE-THIS-MAC`](#it-node-this-mac)                     | Node.js on this Mac does not match the "patched" state recorded on 2026-11-11                                            | Housekeeping: stale or contradictory record | your decision    | M    | 2026-11-11   |
| [`PS-01`](#it-ps-01)                                     | Project summary package and its builder script are a frozen 2026-08-05 snapshot presented as current                     | Housekeeping: stale or contradictory record | your decision    | S    | 2026-11-10   |
| [`STRAY-ROOT`](#it-stray-root)                           | Stray files and links at the top of the repository                                                                       | Housekeeping: housekeeping                  | your decision    | S    | 2026-07-28   |
| [`DEBUG-VIEWER`](#it-debug-viewer)                       | docs/debug-viewer.html: small undated helper page with no owner or link                                                  | Housekeeping: housekeeping                  | agent work       | S    | 2026-07-11   |
| [`CONTEXT-MD-STALE`](#it-context-md-stale)               | CONTEXT.md (the project vocabulary file) still describes a built component as "not yet implemented"                      | Housekeeping: stale or contradictory record | agent work       | S    | 2026-06-12   |
| [`OT-09`](#it-ot-09)                                     | scripts/diff-claude-p-injection.py: orphan of the purged May comparison work                                             | Housekeeping: housekeeping                  | your decision    | S    | 2026-05-30   |

<a id="it-fp-billing-block"></a>

#### `FP-BILLING-BLOCK` · Fingerprint checker reports permanent drift: a "billing block" keeps reappearing and the saved copy stays empty

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-30

The bridge imitates the exact request shape of the real Claude Code program (its "fingerprint": version number, headers, and a few fixed text blocks). A weekly automatic check compares the saved copy with what the real program sends today. Since at least 2026-10-02 the real program often includes an extra "billing" text block that the saved copy deliberately does not store, so the checker says "drift detected: yes" even right after a refresh.

- **What remains:** Ledger evidence: billing block PRESENT in the scheduled captures of 2026-10-02, 10-09, 10-16 (08:09Z), 11-07, 11-19, 11-26 and in both manual captures of 2026-11-30; ABSENT in the manual captures of 2026-10-16 (08:32Z, 08:34Z) and 2026-11-12. So presence is intermittent or depends on how the capture is launched, and nobody has explained why. src/claude-code-fingerprint-fallback.json still has systemBlocks.billingBlock = null (verified today). The 2026-11-30 prepare entry says "review and update the manifest billingBlock manually"; docs/bridge-maintenance-2026-11-30.md says the difference is left in place on purpose. Consequences: (1) the weekly check can no longer distinguish "nothing changed" from "something changed" because it always reports drift; (2) the bridge sends requests without a block the real client now usually sends. On 2026-09-10 a stale billing block caused HTTP 400 errors on newer models, which is why the value is not auto-saved. Done would look like: an owner decision on whether the bridge should send a billing block (and how its value is produced), or a checker change that treats "billing present, value intentionally unsaved" as a known state rather than drift, plus an explanation of the intermittency.
- **Question for you:** Should the bridge keep sending NO billing block (current state; the weekly checker will keep saying "drift"), or should an agent investigate what the block contains and whether the bridge should reproduce it? Options: (a) keep null and teach the checker that this difference is expected; (b) investigate the intermittency first (read-only, local mock, no spend); (c) add the block to the manifest by hand after review.
- **Why it matters:** Restores the weekly check as a meaningful alarm, and settles whether the bridge request shape actually matches the real client in the request body, not only in headers.
- **Risk:** While the checker always says "drift", a real change in the request shape can go unnoticed. Changing the billing block carelessly broke newer models once (2026-09-10).
- **Timeline:** started 2026-09-10; regressed since 2026-09-30
- **Evidence:** docs/automation-ledger/fingerprint-checks/2026-11-19T04-00-04-853Z-check.md, 2026-11-26T08-00-03-697Z-check.md, 2026-12-01T02-14-42-235Z-check.md ("billing block present (DRIFT -- value not recorded)"); [`docs/automation-ledger/fingerprint-checks/2026-12-01T02-02-32-521Z-prepare.md`](../docs/automation-ledger/fingerprint-checks/2026-12-01T02-02-32-521Z-prepare.md) ("A billing system block reappeared ... review and update the manifest billingBlock manually"); docs/automation-ledger/fingerprint-checks/2026-11-12T00-28-56-164Z-check.md and 2026-10-16T08-34-12-442Z-check.md ("billing block absent", drift no); [`src/claude-code-fingerprint-fallback.json`](../src/claude-code-fingerprint-fallback.json) (systemBlocks.billingBlock is null, claudeCodeVersion 2.1.333, verifiedAt 2026-11-30); [`docs/bridge-maintenance-2026-11-30.md`](../docs/bridge-maintenance-2026-11-30.md) ("The fallback billing field remains null, so a later check still reports that one presence difference"); [`docs/automation-ledger/README.md`](../docs/automation-ledger/README.md) (2026-09-10 background on the billing-block 400 errors)
- **How this was checked:** Read every ledger entry from 2026-10-02 onward for the drift and billing lines; parsed the fallback manifest (types only, no values) to confirm billingBlock is null. (confidence: high)

<a id="it-model-lifecycle"></a>

#### `MODEL-LIFECYCLE` · Model list chores left by the maintenance reports (deprecations, an unoffered setting, default model)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-30

The runner keeps a catalogue of Claude models with prices and limits. Anthropic retires models on a schedule and adds options; each maintenance pass records what it chose not to do.

- **What remains:** Open after the 2026-11-30 pass: (1) claude-opus-4-5 is deprecated with a tentative retirement of 2027-01-22: it must be removed from the catalogue and both command builders around then (same routine as claude-sonnet-4-5 on 2026-11-30). (2) claude-mythos-preview is deprecated with no date. (3) claude-mythos-5-2 returned HTTP 404 on this account on 2026-11-11; it stays listed as "limited availability" though it has never worked here. (4) Sonnet 5.5's separate between_tools thinking setting is "still not offered by this runner" (stated in both reports as an unchanged decision). (5) "300K batch output" was explicitly not added. (6) The shared default model is still claude-sonnet-5 although Sonnet 5.5 is in the catalogue; no record that keeping the older default is a deliberate choice. (7) Haiku 5.5 run-cost summaries may overstate cost by using the long-prompt price tier when accumulated usage crosses 100k tokens (stated as an estimate limitation).
- **Question for you:** Three small choices: (a) move the default model from claude-sonnet-5 to claude-sonnet-5-5 or keep it; (b) add the Sonnet 5.5 between_tools control to the runner or leave it out; (c) keep listing models this account cannot use (Mythos) or hide them.
- **Why it matters:** Keeps the catalogue honest; the default-model choice affects every run that does not name a model.
- **Risk:** A retired model left as selectable produces confusing upstream errors (the reason a3e2144 added a replacement requirement).
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** docs/bridge-maintenance-2026-11-30.md "Model catalogs and T3" and "Limits"; docs/bridge-maintenance-2026-11-11.md final sections ("did not add between_tools, 300K batch output, or new default models"; Mythos 404 row); commits 5aeeb9f, 53f54c9, a3e2144 (2026-11-30)
- **How this was checked:** Read both maintenance reports; did not re-verify the catalogue file contents line by line (runner-core slice). (confidence: medium)

<a id="it-br-legacy-const"></a>

#### `BR-LEGACY-CONST` · Legacy CLAUDE_CODE_FINGERPRINT object in src/credentials.js: keep or clean (sign-off never asked)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-11

An older piece of the bridge's credential file still exports a bundle of fingerprint values "for compatibility". The header-building job moved to another file in July; the leftover was flagged as needing Alan's explicit sign-off before anyone touches it, and nobody asked.

- **What remains:** src/credentials.js line 230 still defines and exports CLAUDE_CODE_FINGERPRINT. It is no longer wholly dead: the body-level values (agentIdentity, billingBlock) are read from it at lines 321-326, while its header fields (userAgent, anthropicBeta, stainless) duplicate src/fingerprint.js. Done: decide (a) leave, (b) trim to the two body fields and rename, with the existing tests proving no behaviour change. Related baseline residual P1-06 #2 (a header-isolated HTTP 429 "canary" measurement) was never run either.
- **Question for you:** May an agent trim the leftover fingerprint object in src/credentials.js down to the two fields still used (a behaviour-neutral tidy in a protected file), or should it be left alone?
- **Why it matters:** Little: tidiness in a sensitive file.
- **Risk:** Touching a credential file for tidiness has more downside than upside unless reviewed.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** src/credentials.js lines 227-236, 321-326, 362; baseline rows P1-06 (IN-PROGRESS) and P1-06.r3 (BLOCKED-ON-ALAN)
- **How this was checked:** Read the lines on main today. (confidence: high)

<a id="it-node-residuals"></a>

#### `NODE-RESIDUALS` · Node.js security follow-ups left open by the November reports

**Needs you** · awaiting your action · waiting on an action by you · size M · last touched 2026-11-11

The November Node.js update left a list of things that could not be finished at the time because they depend on other software publishers or on Alan quitting an application.

- **What remains:** From docs/nodejs-security-updates-2026-11-11.md "Remaining actions": (1) Homebrew-managed Node.js 22 and default Node.js were still unpatched because Homebrew had not published the fixes; recheck and upgrade; the plain code-server command still starts through that Homebrew copy. (2) Quit and reopen the ChatGPT/Codex desktop app so its 15 helper processes pick up the patched runtime ("has not yet been observed"). (3) Application-bundled runtimes (VS Code, Cursor, T3 Code Nightly, Claude Desktop, ChatGPT/Codex, Raycast, Antigravity and nine others listed) were all below the November fix level; needs a recheck after vendors update. (4) "AI Renamer" bundles Node.js 20, an end-of-support line: review or retire. (5) Recovery copies (.app.recovery bundles, old runtimes) were kept and never cleaned up. (6) A separate Codex chat owned a 46-changed-paths cleanup of the sibling codex-local-bridge-playground; its result is not recorded in this repository. No later report exists (latest Node.js doc is 2026-11-11). Note NODE-THIS-MAC: these items describe whichever Mac the report was written on.
- **Depends on:** NODE-THIS-MAC
- **Why it matters:** Closes a machine-hygiene chore; little to learn from it.
- **Risk:** Stale runtimes with known published fixes remain installed; actual exposure for local-only tools was not established by the reports.
- **Timeline:** started 2026-11-04; new since 2026-09-30
- **Evidence:** [`docs/nodejs-security-updates-2026-11-11.md`](../docs/nodejs-security-updates-2026-11-11.md) (status line and "Remaining actions" paragraph); [`docs/nodejs-runtime-updates-2026-11-04.md`](../docs/nodejs-runtime-updates-2026-11-04.md) ("Remaining follow-up"); ls docs/nodejs\* (nothing after 2026-11-11)
- **How this was checked:** Read the 11-11 report in full and the status sections of the two 11-04 reports; checked for any later Node.js document. (confidence: medium)

<a id="it-meter-followups"></a>

#### `METER-FOLLOWUPS` · Three proposed follow-up measurements for the usage-meter experiment (none run)

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-04

The experiment of 2026-11-04 measured how many tokens (units of text) it takes to use up one percent of the five-hour subscription allowance, for three models, through the bridge and through real headless Claude Code. It spent $32.98 (at list prices) of a $40 ceiling and left three measurements undone.

- **What remains:** Proposed in section 9 of the record and in the handoff, all explicitly "Alan's call": (1) complete the cache-user bridge arm on Opus - only a lower bound exists (one tick, then 291,808 cache-write tokens without the next); about $6 for two intervals; would turn observation 2 ("same path cost, slightly heavier weighting for cache writes") from supported to proven; (2) one output-heavy request shape on one model - every interval so far is input-side, so how output tokens weigh on the meter is unknown; (3) not a measurement: print the forwarded meter in the runner's human-readable log (tracked separately as METER-HUMAN-LOG). Also unmeasured and not proposed with a price: interactive / editor-label rates; Haiku above its 100k-token price step; more than one interval for Opus and for all three headless arms. Remaining headroom under the cap is $7.02; the cap itself was a per-session budget enforced by a ledger file at ~/.bridge-runner/experiments/entrypoint-metering-2026-11-04/ (outside git).
- **Question for you:** Run more meter measurements? Options: (a) none - the experiment is finished as is; (b) the ~$6 cache-user Opus arm only; (c) cache-user arm plus one output-heavy shape (needs a new budget cap); (d) also measure another entrypoint label (ties to the relabel decision).
- **Depends on:** Live spend approval; a running lab bridge on port 11477
- **Why it matters:** Would give Alan a usable rule of thumb for what a runner session costs in subscription-window terms, including output and cached input.
- **Risk:** Costs real subscription allowance while running (the probe deliberately burns it); arms must run one at a time because the meter is shared with everything else on the account.
- **Timeline:** started 2026-11-04; new since 2026-09-30
- **Evidence:** docs/entrypoint-metering-experiment-2026-11-04.html sections 6, 7, 9; HANDOFF-entrypoint-metering-2026-11-04.md "Not measured" and "Next (Alan's decision)"; [`scripts/meter-probe.js`](../scripts/meter-probe.js) (exists, 1 commit (2fc7d92), not referenced in package.json scripts)
- **How this was checked:** Extracted and read sections 4-9 of the HTML as text; confirmed no later commit touches scripts/meter-probe.js. (confidence: high)

<a id="it-meter-relabel"></a>

#### `METER-RELABEL` · Undecided: should the bridge announce itself under a different "entrypoint" label?

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-04

Every request the real Claude Code sends carries a short label saying how it was started (for example interactive terminal, editor extension, or headless "print" mode). The bridge currently sends the headless-style fallback label ("sdk-cli" in the user-agent string). The metering experiment was partly motivated by the question of whether the label affects how fast the subscription allowance is consumed.

- **What remains:** State today: label unchanged on purpose (fallback manifest user-agent ends "(external, sdk-cli)"). The 2026-11-04 experiment compared bridge versus headless Claude Code AT THE SAME label and found similar draw per token (headless needed 0.79x-0.88x the prompt tokens per 1% of the window, its tokens being cache writes). It did NOT measure any other label, so there is no evidence either way about whether a different label would be metered differently. Done: an explicit owner decision recorded in the handoff; if "measure first", a new arm in scripts/meter-probe.js.
- **Question for you:** Should the bridge's entrypoint label (a) stay as it is (headless-style, matches what was measured), (b) be changed to another label Claude Code uses, or (c) stay as is until a measurement of other labels has been run? Note that only (a) is backed by data today; (c) costs live spend.
- **Depends on:** METER-FOLLOWUPS for option (c)
- **Why it matters:** Closes the question that started the experiment.
- **Risk:** Changing the label changes what the bridge claims to be on the wire; the fingerprint checker pins the current value, so tests and the manifest would need to move together.
- **Timeline:** started 2026-11-04; new since 2026-09-30
- **Evidence:** [`CLAUDE.md`](../CLAUDE.md) ("The bridge's own entrypoint label is deliberately unchanged; relabeling stays Alan's undecided call"); docs/entrypoint-metering-experiment-2026-11-04.html section 6 ("No interactive or VS Code session rate was measured"); [`src/claude-code-fingerprint-fallback.json`](../src/claude-code-fingerprint-fallback.json) (user-agent "claude-cli/2.1.333 (external, sdk-cli)")
- **How this was checked:** Read handoff and the HTML record sections 4-9; checked the manifest value. (confidence: high)

<a id="it-pages"></a>

#### `PAGES` · GitHub Pages: both deploy workflows were switched off, but the site setting and the workflow files remain

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-03

GitHub Pages turns a repository into a public website. It was switched on for this repository in August with two competing automatic "deploy" jobs that failed on every push. Sometime after 2026-11-03 both jobs were switched off by hand on GitHub, which stopped the failures but left everything else in place.

- **What remains:** gh workflow list: "Deploy Jekyll site to Pages" and "Deploy static content to Pages" are disabled_manually; their last runs (2026-11-03) were failures. The files .github/workflows/static.yml and jekyll.yml are still in the repository; static.yml uploads path "." (the entire repository, including the per-agent deliverable folders and personal scratch files) if it were ever re-enabled and succeeded. The Pages setting itself is still on: the API reports source main "/", public true, status "building", URL alankatanoisi.github.io/claude-local-bridge-playground/, and a system workflow "pages-build-deployment" is active. There is no Jekyll Gemfile. Whether anything is actually being served was not checked (no network beyond gh). Done: decide whether a public documentation site is wanted; if not, turn Pages off in repository settings and delete both workflow files; if yes, publish only docs/ through one workflow.
- **Question for you:** Do you want a public website for this repository? (a) No - turn GitHub Pages off and delete the two workflow files; (b) Yes - publish only the docs/ folder with one workflow and an explicit exclusion list.
- **Why it matters:** Removes a latent "publish everything" switch.
- **Risk:** If the static workflow is re-enabled and passes, every tracked file becomes a public web page (the repository is already public, so the increment is discoverability, not secrecy).
- **Timeline:** started 2026-08-06; progressed since 2026-09-30
- **Evidence:** gh workflow list --all (both Pages workflows disabled_manually); gh run list --workflow static.yml / jekyll.yml (failure 2026-11-03, 2026-10-18); .github/workflows/static.yml line 40 (path: "."); gh api .../pages (status building, source main "/", public true)
- **How this was checked:** gh workflow/run/pages API calls today; read the workflow triggers. (confidence: high)

<a id="it-pr-30"></a>

#### `PR-30` · Open pull request #30 (fingerprint refresh to 2.1.287) is obsolete but never closed

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-10-02

A pull request is a GitHub page asking to merge one line of work into the main one. Number 30, opened 2026-10-02, proposed updating the saved Claude Code fingerprint to version 2.1.287. Main has since been refreshed three more times (2.1.301, 2.1.322, 2.1.333), so this request can no longer be merged and has no remaining purpose.

- **What remains:** gh reports state OPEN, mergeable CONFLICTING, branch codex/fingerprint-refresh-2026-10-01 (1 commit ahead of main, 44 behind; local and on origin). Done: close PR #30 without merging and delete the branch (local + remote). Nothing in it is worth salvaging: the manifest values are older than main.
- **Question for you:** Close pull request #30 and delete its branch? (Recommended yes: main already carries a newer fingerprint.)
- **Why it matters:** Tidiness only.
- **Risk:** None; closing is reversible.
- **Timeline:** started 2026-10-02; new since 2026-09-30
- **Evidence:** gh pr list (#30 OPEN, CONFLICTING, head codex/fingerprint-refresh-2026-10-01); git rev-list (branch is ahead 1 / behind 44 versus main); src/claude-code-fingerprint-fallback.json on main (2.1.333)
- **How this was checked:** gh pr list and git rev-list counts today. (confidence: high)

<a id="it-sec-token-2bdc167"></a>

#### `SEC-TOKEN-2bdc167` · A login credential is still in the public history of this repository

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-09-30

On 2026-08-09 a pasted terminal capture that contained a Claude Code login token (an OAuth token: the long secret string that proves to Anthropic that a request comes from Alan's account) was committed to this repository, which is public on GitHub. The line was deleted the next day, but Git keeps every old version, so the secret can still be read by anyone who looks at the old commit.

- **What remains:** Commit 2bdc167 added docs/5-paste-block-tests/paste-block-3 with exactly 1 line matching the OAuth-token pattern class; commit 39ec363 (2026-08-10) removed that 1 line while renaming the file. Both commits are ancestors of origin/main and of every local branch. The current tree has 0 matches. No record anywhere in the repository (docs, handoffs, commit messages since 2026-09-29) says the token was rotated/revoked or that history was rewritten. GitHub secret scanning is enabled but lists 0 alerts for it, and push protection is disabled. Done would look like: (1) Alan confirms the token was invalidated (signing out and back in to Claude Code issues a new one; many re-logins have happened since August, so it may already be dead, but nobody wrote that down), (2) a one-line dated record in the repo, (3) an explicit decision on whether to rewrite history (destructive; invalidates every clone, worktree and open pull request) or leave it, (4) optionally turn on GitHub push protection so a future paste is blocked at push time.
- **Question for you:** Has the Claude Code login token that was exposed on 2026-08-09 been invalidated (for example by logging out and back in since then)? Options: (a) yes, already rotated - record it and close; (b) not sure - log out and back in now, then record it; and separately: (c) leave the old commit in history, or (d) rewrite history to remove it (destructive, affects all 12 worktrees and 4 open pull requests).
- **Why it matters:** Closes the only concrete secret-exposure event on record; turning on push protection would prevent the same class of accident (pasted terminal text bypasses the runner's own redaction).
- **Risk:** If the token is still valid, anyone could use Alan's Claude subscription from the public history. History rewriting is itself risky: it breaks every existing clone, worktree and open pull request.
- **Timeline:** started 2026-08-09; unchanged since 2026-09-30
- **Evidence:** git show 2bdc167 --stat (adds docs/5-paste-block-tests/paste-block-3 (407 lines); pattern-class grep count on that diff = 1); git show 39ec363 --stat (paste-block-3 renamed to .txt with 1 deletion); gh repo view (visibility PUBLIC); docs/archive/unsorted-2026-08-22/five-paste-block-runtime-audit-2026-08-10.md lines 20, 26, 358, 373 (flagged P0; "not printed, tested, revoked, or rewritten"); docs/runner-architecture-progress-review-2026-08-10.md lines 237, 373 ("Rotation/revocation is the first action"); gh api .../secret-scanning/alerts (0 alerts; security_and_analysis: secret_scanning enabled, push_protection disabled); git log --since=2026-09-29 --grep rotat/gitleaks/filter-repo (no commits)
- **How this was checked:** Counted pattern-class matches in the two commits and the current tree (never printed the value); checked repo visibility with gh; grepped docs/handoffs/commit messages for rotat|revok|gitleaks|filter-repo; queried GitHub secret-scanning alerts (0). (confidence: high)

<a id="it-rd-02"></a>

#### `RD-02` · README-v2.md: a from-scratch rewrite proposed on 2026-09-26, still waiting, now two months staler

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-09-26

The README is the front-page document of the repository. In September an agent wrote a complete replacement as a separate file and asked Alan to review it and decide whether it should take over. No decision is recorded.

- **What remains:** README-v2.md (about 50 KB) has one commit (1e06820, 2026-09-26) and its banner still says "a proposal, not yet the live root README.md". Meanwhile README.md was edited through 2026-11-30 (meter headers, per-chat host selection, image prompts, retired models, startup-file fix), so v2 now lacks all of October and November: it mentions a retired model once, links the failed GitHub Actions proof of concept and Docker as features, and predates the single-use shell, the ACP host table, the subscription meter and the gates/CI work. Promoting it today would lose content. Done: (a) discard v2, (b) re-base v2 on today's README and promote, or (c) lift only its structure (the "four layers" overview) into the live README.
- **Question for you:** What should happen to README-v2.md? (a) delete it - the live README stays; (b) have an agent bring it up to date and replace the live README; (c) borrow its overview section only.
- **Why it matters:** A shorter, layered front page would help Alan and new agents orient; the live README is 51 KB.
- **Risk:** Two front pages that disagree.
- **Timeline:** started 2026-09-26; regressed since 2026-09-30
- **Evidence:** README-v2.md lines 1-6 banner; git log (README-v2.md: 1e06820 only); README.md modified 2026-11-30; grep counts: retired model identifiers 1 in README-v2.md, 0 in README.md
- **How this was checked:** Read the banner and layer table; compared commit dates and a few drift markers; did not diff the two files section by section. (confidence: high)

<a id="it-scratch-bin"></a>

#### `SCRATCH-BIN` · Personal files and raw request logs tracked in the public repository (alans-scratch-bin/)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-07-19

A folder of Alan's personal working files is part of the public repository: an image and an assessment of a vaccine thesis, a saved help-centre web page, a screenshot, and the outputs of the hot-day experiment.

- **What remains:** Nine files are tracked (git ls-files alans-scratch-bin). The two raw logs (bridge-runner-hot-day-today.log, claude-p-hot-day-today.log) are on disk but NOT tracked, because \*.log is in .gitignore. The tracked file "debug output" is a sample of the bridge's /v1/debug page (7 lines mention redaction; pattern-class count of token-shaped strings: 0). The SQL file itself says the raw logs "contain sensitive context". Unchanged since 2026-07-19. Done: Alan decides whether these belong in a public repository; if not, they are removed from the current tree (history would still hold them).
- **Question for you:** Should the personal files in alans-scratch-bin/ stay in the public repository, move to a private place, or be deleted? (The vaccine-thesis files and the saved help-centre page are unrelated to the project; the hot-day report is project evidence.)
- **Why it matters:** Privacy tidiness.
- **Risk:** Personal material is publicly visible; removal from the tree does not remove it from history.
- **Timeline:** started 2026-07-19; unchanged since 2026-09-30
- **Evidence:** git ls-files alans-scratch-bin (9 files); [`.gitignore`](../.gitignore) (\*.log); pattern-class grep counts on "debug output": token-shaped 0, bearer-long 0
- **How this was checked:** Listed tracked files; pattern-class counts only. (confidence: high)

<a id="it-rx-27"></a>

#### `RX-27` · Vendored copy of a third-party repository (awesome-claude-code-subagents/, 188 files)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-06-28

A whole outside project - a public collection of ready-made "subagent" instruction files - was copied into this repository in June to feed a feature (file-based agent profiles) that has since been retired.

- **What remains:** git ls-files awesome-claude-code-subagents counts 188 tracked files (README, LICENSE, install script, categories/). Last commit touching it: f1460e8 (2026-06-28). Agent profiles are a retired runtime concept (CLAUDE.md safety rules; test/runner/profiles-retired.test.js), so nothing in the runtime reads this folder. It is a plain copy, not a Git submodule. Done: remove it (the upstream project remains available) or record why it stays.
- **Question for you:** Delete the vendored awesome-claude-code-subagents/ folder (its only consumer was retired), or keep it as reference material?
- **Why it matters:** Removes 188 unrelated files from every search and review.
- **Risk:** None beyond a large deletion diff.
- **Timeline:** started 2026-06-28; unchanged since 2026-09-30
- **Evidence:** git ls-files awesome-claude-code-subagents | wc -l (188); git log -1 (awesome-claude-code-subagents: f1460e8 2026-06-28); [`CLAUDE.md`](../CLAUDE.md) (agent profiles retired)
- **How this was checked:** Counted tracked files and last commit. (confidence: high)

<a id="it-fp-live-1130"></a>

#### `FP-LIVE-1130` · The 2026-11-30 fingerprint refresh was never confirmed with a real model reply

**In flight** · awaiting a live check · waiting on agent work · size S · last touched 2026-11-30

On the evening of 2026-11-30 the bridge's saved imitation of Claude Code was updated to version 2.1.333 and two retired models were removed from the model list. The usual proof - sending one real request through each of the three managed ways of running the bridge and seeing an answer - could not be done because the account's five-hour usage allowance was already used up.

- **What remains:** docs/bridge-maintenance-2026-11-30.md: standalone (port 11467), desktop (11447) and browser (11457) all returned HTTP 429 rate_limit_error; desktop first returned three HTTP 500 internal_error responses with an empty message (unexplained). Streaming and the runner list_files tool loop were not run. T3 Code was not running so its on-screen model menu was not inspected. The usage window reset at 20:50 Pacific the same evening. Done: rerun scripts/hosting/verify-live.js for the three modes (normal reply, streaming, one tool loop), look at the T3 model picker, and add a short dated note. The three unexplained HTTP 500s on desktop deserve one look if they recur.
- **Depends on:** Usage window available
- **Why it matters:** Confirms the bridge actually works on the new fingerprint; small.
- **Risk:** Low. Until done, "the bridge works today" is an assumption; the last full live pass was 2026-11-11.
- **Timeline:** started 2026-11-30; new since 2026-09-30
- **Evidence:** docs/bridge-maintenance-2026-11-30.md "Installed copies and live results" and "Limits" sections; commit 5aeeb9f / PR #35 merged 2026-12-01T03:33Z
- **How this was checked:** Read the maintenance report in full; no later ledger or doc entry records a successful live reply after the refresh. (confidence: high)

<a id="it-br-cred-review"></a>

#### `BR-CRED-REVIEW` · Keychain lookup fix in the bridge credential reader has had no independent review

**In flight** · awaiting review · waiting on a Cursor review · size S · last touched 2026-11-11

The bridge reads Alan's Claude Code login from the macOS Keychain (the system password store). On 2026-11-11 an agent found two Keychain entries with the same service name and changed the bridge to ask for the entry belonging to the current macOS user. That is a change to one of the files agents are told not to touch without need (src/credentials.js), and it has not been checked by the reviewing seat.

- **What remains:** Commit 1fac44f changed src/credentials.js to call the security tool via execFileSync with a separate -a &lt;username> argument, plus test/keychain-account.test.js (synthetic credentials). No thermo-nuclear handoff covers 1fac44f. Loose ends visible today: (1) the root-level probe.js still uses the old unscoped lookup (execSync "security find-generic-password -s ... -w"), so it can pick the wrong entry on this Mac; (2) why a second, token-less Keychain entry exists was never explained or cleaned up; (3) the same commit also carried model-catalog and T3 changes, so a review would need to split the bridge part out. Done: a short Cursor review handoff, or an explicit note that Alan waives review for this range.
- **Why it matters:** Completes the charter for bridge-boundary edits; small diff.
- **Risk:** An unreviewed change in the credential path. If the duplicate Keychain entry changes again, authentication could silently fail (HTTP 401) as it did on 2026-11-11.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** docs/bridge-maintenance-2026-11-11.md "Authentication repair found during live validation"; git log (src/credentials.js: 1fac44f 2026-11-11); probe.js line 35 (unscoped security find-generic-password); test/keychain-account.test.js exists
- **How this was checked:** git log on the bridge files since 2026-09-29 (only 2fc7d92 and 1fac44f); listed root handoffs for a matching review; read probe.js lookup line. (confidence: high)

<a id="it-meter-review"></a>

#### `METER-REVIEW` · Meter-header forwarding in the bridge has had no independent review

**In flight** · awaiting review · waiting on a Cursor review · size M · last touched 2026-11-04

On 2026-11-04 the bridge was changed so that it passes along the "usage meter" numbers Anthropic attaches to each reply (how much of the five-hour and seven-day subscription allowance has been used). The team rule is that landed code gets at least one review by the Cursor seat, and that changes to the bridge's traffic-carrying files get the full brief-build-review relay. This change touched such a file (src/proxy.js) and has not been reviewed.

- **What remains:** Commit 2fc7d92 added to src/proxy.js: forwarding of every anthropic-ratelimit-unified-_ response header to the local caller, a new upstream_subscription_meter trace event, and the export subscriptionMeterHeaders(); src/runner/model-client.js now carries 5h/7d utilization in response metadata; one new integration test. Both the handoff and CLAUDE.md say "not yet Cursor-reviewed"; no HANDOFF-_-thermo-nuclear-\* file for this range exists on main or on any local branch. Review questions: does the forwarded set leak anything account-identifying (organisation/workspace ids are stated as withheld - verify by test), is the trace event redacted through the central boundary, does forwarding survive streaming and error paths. Done: a dated review handoff at the repo root with findings and a not-bugs list.
- **Why it matters:** Satisfies the charter for the one bridge-transport change of the autumn; small diff, cheap to review.
- **Risk:** An unreviewed change in the traffic path; the meter values are account state and are now visible to any local caller of the bridge.
- **Timeline:** started 2026-11-04; new since 2026-09-30
- **Evidence:** [`HANDOFF-entrypoint-metering-2026-11-04.md`](../HANDOFF-entrypoint-metering-2026-11-04.md) ("Not yet Cursor-reviewed"; "Next: Cursor invariant review of this range (bridge file touched: src/proxy.js)"); CLAUDE.md Subscription-meter thread ("(src/proxy.js, not yet Cursor-reviewed)"); git log (2fc7d92 2026-11-04 "Forward the subscription meter headers and record the tick-counting experiment"); ls HANDOFF-_thermo-nuclear_ (none for metering)
- **How this was checked:** Grepped src/proxy.js for the function, listed root handoffs, checked CLAUDE.md wording. (confidence: high)

<a id="it-fp-prepare-validation"></a>

#### `FP-PREPARE-VALIDATION` · Fingerprint "prepare" always reports failed validation (30-second limit on a 4-minute test suite)

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-30

When the weekly checker finds drift, the "prepare" command edits the saved fingerprint and then runs the project's checks to prove nothing broke. Every recorded prepare run says "2 failed", which looks alarming, but both failures are artefacts of how the command is built.

- **What remains:** scripts/claude-code-fingerprint.js sets COMMAND_TIMEOUT_MS = 30_000 for every validation command, and runValidations() includes the full "npm test" (about 229 seconds on this machine per the 2026-11-11 report), so the full-suite check can never pass. The other failure is test/fingerprint-automation.test.js, which pins the previous version number and therefore must fail right after the manifest is changed (the agent then edits the pin by hand). All three prepare runs (2026-10-16, 2026-11-12, 2026-12-01) record failures; both maintenance reports explain them away in prose. Done: give the full suite its own generous timeout or drop it from prepare in favour of an explicit instruction, and make the version pin derive from the manifest (or have prepare update it), so that a clean prepare reads "all passed".
- **Why it matters:** Turns a recurring false alarm into a trustworthy signal; each refresh currently needs an agent to explain the same two failures.
- **Risk:** A check that always fails trains everyone to ignore it.
- **Timeline:** started 2026-09-10; existed on 2026-09-30 but not listed then
- **Evidence:** scripts/claude-code-fingerprint.js line 22 (COMMAND_TIMEOUT_MS) and lines 908-936 (runValidations); [`docs/automation-ledger/fingerprint-checks/2026-12-01T02-02-32-521Z-prepare.md`](../docs/automation-ledger/fingerprint-checks/2026-12-01T02-02-32-521Z-prepare.md) ("Validation: 4 passed, 2 failed"); docs/bridge-maintenance-2026-11-30.md and -11-11.md "Automated validation and failure history"
- **How this was checked:** Read the constants and runValidations in the script; compared with the three prepare ledger entries. (confidence: high)

<a id="it-sibling-offshoots"></a>

#### `SIBLING-OFFSHOOTS` · Sibling folders in ~/Developer that look like unfinished offshoots of this project

**Open** · stalled · waiting on your decision · size M · last touched 2026-11-30

Next to the playground folder sit a number of related folders. Some are old copies of the original project, some are evaluation bundles, some are other experiments. Nothing in this repository says which are still alive.

- **What remains:** Top-level listing only (contents not read). Offshoots of this project: claude-local-bridge (the "canonical" reference clone; last commit 2026-05-25; 2 uncommitted paths; contains letter-to-anthropic drafts and a nested claude-local-bridge folder) and claude-local-bridge-2 (a near-identical second copy, same last commit, 2 uncommitted paths) - a duplicate with no stated purpose; claude-local-bridge-model-compat-2026-10-02 (a worktree detached at e41ee7b, already on main; no document in this repository mentions a model-compatibility study, so its purpose is unrecorded); codex-evaluation-2026-10-18 plus a .zip (not a Git repository; HANDOFF, manifest, private-evaluation, results, reviews, verify.py - an evaluation of Codex with no result document in this repository); codex-bridge-t3-comparison-2026-11-19 (README + note only - a stub started 2026-11-19); codex-local-bridge-playground (the sibling Codex lab: last commit 2026-11-30, 11 uncommitted paths; a separate Codex chat was created 2026-11-11 to review and clean 46 changed paths there; no document here proposes cross-work beyond "keep separate", and the ACP handoffs say it "stays paused unless Alan" asks); orchestration-prototypes (CLAUDE.md says the L1/H2/H1/W1 scratch code lives here, but on this Mac it contains only l1-stub-harness). Related but separate experiments: pi-claude-code (last commit 2026-11-04), opencode (upstream clone), opencode-go-cowork-lab (2026-09-05, 1 uncommitted path; runs a background gateway service), agent-study (not Git; inventory.json, repos/), t3code (the T3 fork, last commit 2026-08-11, superseded by the packaged Nightly app). Loose files: HANDOFF-starlark-laptop-transfer-2026-09-26.{md,html}, starlark-transfer-2026-09-26.zip, cursor_thermo_nuclear_review.md.
- **Question for you:** Which sibling folders are still live? In particular: is claude-local-bridge-2 needed; is the Codex lab paused or active; should the 2026-10-18 Codex evaluation and the 2026-11-19 comparison stub get a result note in this repository?
- **Why it matters:** A one-page map of the folders would save every future agent the "which clone is this" detour.
- **Risk:** Uncommitted paths in three sibling repositories; evaluation results that exist only in an unversioned folder and a zip.
- **Timeline:** started 2026-05-25; new since 2026-09-30
- **Evidence:** ls ~/Developer (names and dates only); git -C &lt;sibling> log -1 / status --short counts; CLAUDE.md Learned Workspace Facts (sibling Codex lab, orchestration-prototypes); [`docs/nodejs-security-updates-2026-11-11.md`](../docs/nodejs-security-updates-2026-11-11.md) (separate Codex cleanup chat, 46 changed paths)
- **How this was checked:** Top-level listings and last-commit dates only, as instructed; did not read any sibling file. (confidence: medium)

<a id="it-br-core-review-coverage"></a>

#### `BR-CORE-REVIEW-COVERAGE` · Bridge core (server, proxy, interceptors, capture proxy) has never had a dedicated invariant review

**Open** · stalled · waiting on your decision · size M · last touched 2026-11-11

The bridge layer is the small set of files that actually carries Alan's credentials and model traffic (about 1,600 lines). The project has spent its review effort on the runner; the bridge is treated as stable plumbing. It works daily, but its maturity rests on use and on 12 test files, not on a written review.

- **What remains:** Sizes today: src/server.js 229 lines, src/proxy.js 297, src/credentials.js 363, src/interceptors/https.js 231, src/capture-proxy.js 202, src/handlers 187, src/standalone.js 126. Tests: 12 files under test/ (bridge, caller-auth, anthropic integration, fingerprint containment, keychain-account, standalone-host, hosts). Open signals: (a) baseline HOST-CursorReview - the hosting range 899ba4a^..fcf181d that edited proxy/server/caller-auth/handlers was never Cursor-reviewed and still has no handoff; (b) METER-REVIEW and BR-CRED-REVIEW above; (c) GitHub code scanning (CodeQL) has 3 open alerts in bridge files since 2026-05-25: #1 polynomial regular expression and #6 incomplete sanitization in src/server.js, #2 clear-text logging in probe.js; (d) no test file imports src/interceptors/https.js directly (only capture-proxy is imported by test/bridge.test.js) - interceptor coverage is indirect at best; (e) /v1/messages/count_tokens returns a hard-coded 0. Done: one bounded review of the bridge files with a findings list and a not-bugs list, or an explicit owner statement that the bridge is accepted as is.
- **Question for you:** Request one Cursor invariant review of the whole bridge layer (covering the unreviewed hosting, meter and Keychain ranges at once), or record that the bridge is accepted as it stands?
- **Why it matters:** One review would clear three separate "not yet reviewed" flags and three code-scanning alerts in the files that hold credentials.
- **Risk:** These files handle the login token; unreviewed edits there carry more consequence than runner edits.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** wc -l on the bridge files; ls test/\*.test.js (12 files); gh api code-scanning alerts (#1, #6 src/server.js; #2 probe.js (open since 2026-05-25)); baseline row HOST-CursorReview (STALLED); git grep interceptors (test: no direct import)
- **How this was checked:** Counted lines and tests, listed code-scanning alerts via gh, searched root for review handoffs. Did not read the bridge source in depth (maturity judgement only, per the slice instructions). (confidence: medium)

<a id="it-t3-bind-3773"></a>

#### `T3-BIND-3773` · T3 Code was listening on all network interfaces (port 3773), flagged for a separate check that never happened

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-11

T3 Code is the desktop app Alan uses as a chat front end for the runner. The 2026-11-04 security assessment noticed that it accepted connections on every network interface of the Mac, not only from the Mac itself, and set that aside as a separate follow-up.

- **What remains:** docs/nodejs-security-assessment-2026-11-04.md: "T3 Code Nightly was listening on IPv4 \*:3773 ... Firewall rules, application authentication, router behavior, and any tunnel routing were not evaluated." The 11-11 report says "T3's previously observed network binding was not changed." No later document evaluates it. Done: a bounded read-only check (what listens on 3773 today, is there authentication, is the macOS firewall on) and, if local-only is wanted, the T3 setting that restricts the binding. This is T3's behaviour, not this repository's code.
- **Question for you:** Is it intended that T3 Code be reachable from other devices on the same network (for example for remote use), or should it be restricted to this Mac only?
- **Why it matters:** Answers whether another device on the same Wi-Fi could reach an app that can drive the runner.
- **Risk:** Unassessed exposure on shared networks; nothing established either way.
- **Timeline:** started 2026-11-04; new since 2026-09-30
- **Evidence:** docs/nodejs-security-assessment-2026-11-04.md lines 68 and 94; [`docs/nodejs-security-updates-2026-11-11.md`](../docs/nodejs-security-updates-2026-11-11.md) ("network binding was not changed")
- **How this was checked:** Read both reports; did not probe the port (no servers or network checks in this read-only pass). (confidence: medium)

<a id="it-codeql-alerts"></a>

#### `CODEQL-ALERTS` · Nine open code-scanning alerts on GitHub, none triaged

**Open** · open, not started · waiting on agent work · size M · last touched 2026-09-26

GitHub automatically scans the code for known risky patterns (the tool is called CodeQL) and lists what it finds as alerts. Nine are open; the oldest date from May. No document in the repository discusses any of them.

- **What remains:** Open alerts (number, rule, GitHub severity, file, first seen): #1 polynomial regular expression, high, src/server.js, 2026-05-25; #6 incomplete sanitization, high, src/server.js, 2026-05-25; #2 clear-text logging, high, probe.js, 2026-05-25; #7 regular-expression denial of service, high, test/runner/command-builder-drift.test.js, 2026-07-08; #8 clear-text storage of sensitive data, high, docs/command-builder.html, 2026-07-08; #10 bad HTML tag filter, high, test/runner/helpers/command-builder-harness.js, 2026-09-26; #11 incomplete HTML attribute sanitization, medium, docs/command-builder-v2.html; #12 and #13 prototype-pollution utility, medium, docs/command-builder-v2.html and its test. Most are in test helpers and local HTML tools where the scanner's threat model (untrusted web input) does not apply, but the two src/server.js alerts are in the bridge's HTTP server and deserve a real look. SECURITY.md defines reportability rules that could be used to dismiss the rest with a reason. Dependabot alerts: 0 open. Secret-scanning alerts: 0. Done: each alert either fixed or dismissed on GitHub with a one-line reason, and a short dated note in docs/.
- **Depends on:** BR-CORE-REVIEW-COVERAGE for the two server.js alerts
- **Why it matters:** Either finds a real weakness in the bridge server or clears the board so a new alert stands out.
- **Risk:** Two high-severity alerts sit in the file that serves the credential-bearing local endpoint; unassessed.
- **Timeline:** started 2026-05-25; existed on 2026-09-30 but not listed then
- **Evidence:** gh api code-scanning/alerts?state=open (9 alerts as listed); gh api dependabot/alerts?state=open (0); [`.github/workflows/codeql.yml`](../.github/workflows/codeql.yml) (runs on push, pull request and schedule; last runs success)
- **How this was checked:** Listed alerts via gh today; did not open the flagged lines. (confidence: high)

<a id="it-hb-02"></a>

#### `HB-02` · Harbor / Terminal-Bench evaluation: adapter written, the only recorded run failed in 14 seconds and used the wrong agent

**Open** · stalled · waiting on your decision · size L · last touched 2026-08-06

Harbor is an outside test harness that runs coding agents against standard benchmark tasks (Terminal-Bench) inside containers. An adapter was written in May so the bridge runner could be measured that way, plus one tiny smoke task. The only run stored in the repository never reached the runner.

- **What remains:** jobs/2026-08-06**11-38-52/result.json: 5 trials, 5 errors (RuntimeError), 0 completed, started 11:39:19 and finished 11:39:33; the evaluation key is "oracle**terminal-bench..." i.e. Harbor's built-in reference agent, not evals/harbor/cc_bridge_runner_agent.py. 17 files of this failed job are tracked. The adapter (evals/harbor/, 7 tracked files) passes --allow-shell and has no recorded passing smoke run (baseline HB-01 was marked DONE but "unverified"). Neither docker nor harbor is installed on this Mac. Done: install Docker and Harbor, run the smoke task with the bridge-runner agent, record one result; or delete jobs/ and mark the adapter as an unexercised sketch.
- **Question for you:** Is an external benchmark of the runner still wanted? Options: (a) yes - set up Docker and Harbor and get one real run (several sessions, some live spend); (b) no - remove the failed job folder and banner the adapter as never exercised.
- **Depends on:** DK-01 (Docker); a way for a container to reach the bridge
- **Why it matters:** Would give the first outside, comparable measure of the runner's ability; today all evidence is the project's own golden tests.
- **Risk:** Benchmark runs give the model shell access inside containers and spend subscription allowance.
- **Timeline:** started 2026-05-30; unchanged since 2026-09-30
- **Evidence:** [`jobs/2026-08-06__11-38-52/result.json`](../jobs/2026-08-06__11-38-52/result.json) (n_total_trials 5, n_errors 5, 14 seconds, oracle agent); git ls-files evals jobs (7 + 17 files); which docker harbor (not found); evals/harbor/cc_bridge_runner_agent.py line 120 (--allow-shell)
- **How this was checked:** Read summary fields of result.json only; listed tracked files. (confidence: high)

<a id="it-hotday-roadmap"></a>

#### `HOTDAY-ROADMAP` · "Hot day today" request-shape experiment (2026-07-19): finished as a measurement, its four recommendations never tracked

**Open** · stalled · waiting on your decision · size M · last touched 2026-07-19

In July an experiment sent the same three-word prompt ("hot day today") once through real headless Claude Code and once through the bridge runner, and compared what each actually put on the wire. It found Claude Code's request was about 17 times larger. The analysis ended with a four-step list of bridge improvements. The files live in a personal scratch folder and no later document picks the list up.

- **What remains:** Finished: the measurement and a 500 KB report (alans-scratch-bin/hot-day-today-deep-dive-report.html, analysis JSON, a SQL file of the reviewed numbers). Headline numbers: request size multiple 17.4, tool-definition payload multiple 9.0, instruction-text multiple 61.9; Claude Code needed two upstream attempts (first got HTTP 401), the runner one. Not finished - the roadmap in hot-day-today-analysis.json: (1) "Shorten or eliminate negative credential caching" (status: recommended fix) - src/context.js still has CREDS_CACHE_TTL 300_000 and getCredentials caches whatever discovery returned, so a "no credentials yet" answer appears to be cached for five minutes (not verified by test); (2) "Add safe completion and usage summaries" (duration, output tokens, cache reads/writes without response content) - partly overtaken by the 2026-11-04 meter trace event, otherwise not built; (3) "Implement real count_tokens parity" - src/handlers/anthropic.js still returns a hard-coded {input_tokens: 0}; (4) "Add request-shape summary mode" - not built. The experiment also stated its own limit: logs lack response text, usage and end-of-response timing. Note: scripts/diff-claude-p-injection.py (baseline OT-09) is a leftover from the earlier May attempt at the same comparison.
- **Question for you:** Do any of the four July bridge recommendations still matter (negative credential caching fix, usage summaries, real count_tokens, request-shape summary)? Options: adopt one or more as bridge work (needs the bridge-transport relay), or record the experiment as closed and archive the scratch files.
- **Why it matters:** Item 1 would remove a predictable first-request failure after the bridge starts before login; item 3 would let Claude Code's own context preflight work through the bridge. The request-size finding is the empirical basis for the project's "minimal default prompt" direction.
- **Risk:** All four touch bridge files (protected lane).
- **Timeline:** started 2026-07-19; existed on 2026-09-30 but not listed then
- **Evidence:** [`alans-scratch-bin/hot-day-today-analysis.json`](../alans-scratch-bin/hot-day-today-analysis.json) (experiment, headline_metrics, roadmap (4 items)); [`alans-scratch-bin/hot-day-today-reviewed-measurements.sql`](../alans-scratch-bin/hot-day-today-reviewed-measurements.sql); git log (alans-scratch-bin: 42a69e1, fa670cc (2026-07-19) only); src/handlers/anthropic.js handleCountTokens (returns input_tokens 0); src/context.js CREDS_CACHE_TTL: 300_000; src/credentials.js lines 170-183
- **How this was checked:** Read the analysis JSON structure and the SQL header; grepped the bridge for count_tokens and the cache constant. Did not open the two raw logs beyond pattern counts. (confidence: medium)

<a id="it-dk-01"></a>

#### `DK-01` · Docker support: one commit, never built or run, instructions contradict the project's login rule

**Open** · stalled · waiting on your decision · size M · last touched 2026-07-11

Docker is a way of packaging a program with everything it needs into a sealed box ("container"). In July a Dockerfile and a docker-compose file were added so the runner could run inside such a box. Nothing shows they were ever used.

- **What remains:** Unchanged since 7bcd3ae (2026-07-10/11). Problems visible today: docker-compose.yml tells the user to "copy .env.example to .env" but no .env.example exists; its comment says "Pass your Anthropic credentials" although the project's rule is login-token-only via the local bridge; it publishes port 11437 although the image runs the runner (which listens on nothing) rather than the bridge; restart: unless-stopped with a default command of --help would loop; the image copies bin/ and src/ only, so starlark-host and prompts outside src would be missing; a container cannot reach the Mac's localhost bridge without extra settings and the bridge cannot read the macOS Keychain from inside Linux. Docker is not installed on this Mac (which docker: not found), which is also why the Harbor benchmark run failed. README-v2 and the project summary present Docker as available. Done: either a recorded build-and-run on one machine with the files corrected, or removal.
- **Question for you:** Keep Docker as a direction (then it needs Docker installed, the files fixed, and one recorded run), or delete Dockerfile, docker-compose.yml and .dockerignore?
- **Depends on:** Docker installed; a design for reaching the bridge from a container
- **Why it matters:** A working container would be the prerequisite for the Harbor / Terminal-Bench evaluation path (HB-02) and for running the runner in a sandbox.
- **Risk:** Misleading instructions about credentials in a public repository.
- **Timeline:** started 2026-07-10; unchanged since 2026-09-30
- **Evidence:** Dockerfile; docker-compose.yml (read in full); ls .env.example (absent); which docker (not found); git log (Dockerfile: 7bcd3ae only)
- **How this was checked:** Read both files; checked for .env.example and a docker binary. (confidence: high)

<a id="it-ga-01"></a>

#### `GA-01` · Read-only GitHub Actions proof of concept: two failed runs in June, the self-hosted runner no longer exists

**Open** · stalled · waiting on your decision · size M · last touched 2026-06-29

GitHub Actions is GitHub's automation service. In June a workflow was written so that Alan could press a button on GitHub and have his own Mac run the bridge runner in a harmless read-only mode. It was tried twice on one day and failed both times.

- **What remains:** gh run list for the workflow: 2 runs, both failure, both 2026-06-29 (manual trigger). GitHub reports 0 self-hosted runners registered for the repository, and the actions-runner/ folder the document describes is absent on this Mac, so the workflow cannot run at all today (it would queue forever). docs/bridge-runner-actions-poc.md still reads as a working how-to; README-v2 links it as a feature. scripts/github-actions-readonly-poc.sh (135 lines) uses --plan and a read-only tool list. Done: re-register a runner and get one green run with artifacts, or banner the document as a failed attempt and delete the workflow and script.
- **Question for you:** Revive the "press a button on GitHub, my Mac runs the runner" experiment (needs a self-hosted runner installed again), or retire the workflow, script and document?
- **Depends on:** A self-hosted runner; a running bridge on port 11437
- **Why it matters:** Would demonstrate scheduled or remote-triggered runs; overlaps with the Apple Shortcuts idea and with T3 remote use.
- **Risk:** A self-hosted runner on a public repository is a known risk if workflows could ever be triggered by outsiders (this one is manual-only).
- **Timeline:** started 2026-06-29; regressed since 2026-09-30
- **Evidence:** gh run list --workflow bridge-runner-readonly-poc.yml (2 failures, 2026-06-29); gh api .../actions/runners (total_count 0); ls actions-runner (absent); [`docs/bridge-runner-actions-poc.md`](../docs/bridge-runner-actions-poc.md)
- **How this was checked:** gh run list, gh runners API, local folder check. (confidence: high)

<a id="it-meter-human-log"></a>

#### `METER-HUMAN-LOG` · Show the subscription meter in the runner's readable log (proposed, not built)

**Parked** · idea only · waiting on your decision · size S · last touched 2026-11-04

Since 2026-11-04 every reply that passes through the bridge carries the "how much of the allowance is used" numbers, and the runner stores them internally. The proposal is to print them in the human-readable log so that a person watching a run can see what it costs in subscription terms as it goes.

- **What remains:** src/runner/model-client.js already puts 5h/7d utilization and status into response metadata (commit 2fc7d92). Nothing prints it: grep for "utilization" outside model-client/proxy/tests finds no human-log, footer or ACP usage. Done: one line per model call (or a run footer) in the human log and optionally the JSON output, routed through the redaction boundary, with a test; command-builder and README mention if a flag is added.
- **Question for you:** Build the "print the usage meter in the run log" slice? (Small; it is the only follow-up from the metering experiment that costs no live spend.)
- **Depends on:** METER-REVIEW ideally first
- **Why it matters:** Makes plan cost visible during ordinary use; relates to baseline rows A3-F4 / N-3 ("meter cost, not tokens") in the orchestration thread.
- **Timeline:** started 2026-11-04; new since 2026-09-30
- **Evidence:** HANDOFF-entrypoint-metering-2026-11-04.md "Next" bullet 3; docs/entrypoint-metering-experiment-2026-11-04.html section 9
- **How this was checked:** Read handoff; did not exhaustively trace every consumer of the metadata field. (confidence: medium)

<a id="it-as-01-02"></a>

#### `AS-01-02` · Apple Shortcuts for the runner: two recipe documents, no Shortcut ever built

**Parked** · idea only · waiting on your decision · size M · last touched 2026-08-22

Apple Shortcuts is the Mac and iPhone app for building small one-tap automations. Two documents describe Shortcuts that would hand a file or folder to the bridge runner (for example "review this file", "daily repository digest"). They are recipes only.

- **What remains:** docs/apple-shortcuts-recommendations.html (5 recommendations; last commit 2026-07-11) and docs/archive/unsorted-2026-08-22/apple-shortcuts-recipes.html (10 advanced recipes, archived). No .shortcut file, no test, no record of one being run. The recipes use --dont-ask and --accept-edits style flags and predate later permission and flag changes, so the commands would need re-validation against today's command builder. A remote branch origin/claude/bridge-runner-shortcuts-fsbsl1 (2026-07-08) is the origin. Done: build and run one Shortcut and record it, or mark the direction closed.
- **Question for you:** Still interested in one-tap Apple Shortcuts that call the runner? If yes, which single recipe should be built first (the read-only "explain this file" one is the safest)?
- **Depends on:** A running bridge host (the standalone host makes this easier than in July)
- **Why it matters:** A low-effort way for Alan to use the runner daily without Terminal - "learn by doing".
- **Risk:** Unattended runs without confirmation prompts need tight tool limits.
- **Timeline:** started 2026-07-08; unchanged since 2026-09-30
- **Evidence:** docs/apple-shortcuts-recommendations.html (extracted text); docs/archive/unsorted-2026-08-22/apple-shortcuts-recipes.html exists; git branch -r (origin/claude/bridge-runner-shortcuts-fsbsl1 2026-07-08)
- **How this was checked:** Read the recommendations page text; confirmed no artifacts by file listing. (confidence: high)

<a id="it-pb-04"></a>

#### `PB-04` · Five paste-block implementation runs (August) - abandoned; only the token exposure remains live

**Dropped** · abandoned · size S · last touched 2026-08-10

In August five agents were each given the same hypothetical change to implement, and their terminal output was pasted into the repository for comparison. An audit concluded none of the five should be merged.

- **What remains:** docs/5-paste-block-tests/paste-block-{1..5}.txt remain tracked as raw captures; the audit lives in docs/archive/unsorted-2026-08-22/. The branches are gone and one idea (torn-tail handling) re-landed separately. Nothing remains to do except the security follow-up tracked as SEC-TOKEN-2bdc167 (the exposure came from paste-block-3). The five raw capture files could be archived with the audit.
- **Depends on:** SEC-TOKEN-2bdc167
- **Why it matters:** None.
- **Risk:** Pasting raw terminal output into Git is how the credential leaked; the practice is the lesson.
- **Timeline:** started 2026-08-09; unchanged since 2026-09-30
- **Evidence:** docs/5-paste-block-tests/ (5 files); [`docs/archive/unsorted-2026-08-22/five-paste-block-runtime-audit-2026-08-10.md`](../docs/archive/unsorted-2026-08-22/five-paste-block-runtime-audit-2026-08-10.md)
- **How this was checked:** Baseline row re-checked; files still present. (confidence: high)

<a id="it-fp-ledger-hygiene"></a>

#### `FP-LEDGER-HYGIENE` · Automation ledger: index page stale, scheduled checks leave uncommitted files, one 21-day gap

**Housekeeping** · housekeeping · waiting on your decision · size S · last touched 2026-11-30

Each automatic fingerprint check writes a small report file into the repository folder docs/automation-ledger. By design those files are left uncommitted until someone reviews them, which makes the working folder "dirty" and blocks other agents (who must start on a clean folder). Two such files sat untracked from 2026-11-19 until an agent committed them on 2026-11-30.

- **What remains:** Open points: (1) The design "a scheduled job dirties the tree; prepare mode refuses on a dirty tree" collides with the team rule "start only on a clean, pulled main"; every weekly run creates this friction and it is handled ad hoc ("Record ... catch-up checks" commits). (2) Entries are irregular: no check between 2026-10-16 and 2026-11-07 (three weeks) although the schedule is weekly with catch-up; cause unrecorded (laptop off, or last-success logic). (3) Reports only say "report only" on drift - nothing notifies Alan, so drift detected on 2026-11-19 (npm 2.1.328 vs saved 2.1.322) waited 11 days. (4) docs/automation-ledger/index.html is a static explainer with no list of runs. (5) Each refresh leaves a local branch codex/fingerprint-refresh-YYYY-MM-DD (four exist: 10-01, 10-16, 11-11, 11-30). Done would be an owner choice: keep as is, or write ledger entries only under ~/.bridge-runner (outside git), or auto-commit them.
- **Question for you:** Should the weekly fingerprint check keep writing uncommitted report files into the repository (current design: Alan reviews and commits), or write them outside the repository so the folder stays clean, or be allowed to commit them itself?
- **Why it matters:** Removes a recurring source of dirty-tree confusion between agents.
- **Risk:** A dirty tree makes other agents stop or, worse, commit files they did not write.
- **Timeline:** started 2026-09-10; progressed since 2026-09-30
- **Evidence:** docs/automation-ledger/README.md "Important consequence: a new ledger entry makes the repository dirty"; commit 6b5a5a5 "Record November fingerprint catch-up checks" (2026-11-30); ls docs/automation-ledger/fingerprint-checks (no entries between 2026-10-16 and 2026-11-07); launchctl list shows com.alanman.claude-fingerprint-check loaded, last exit 0; ~/Library/LaunchAgents plist dated 2026-09-10; git branch (codex/fingerprint-refresh-2026-10-01, -10-16, -11-11, -11-30)
- **How this was checked:** Listed ledger directory, checked launchctl and the installed plist date; did not open the private JSON records under ~/.bridge-runner/fingerprint-checks. (confidence: medium)

<a id="it-node-this-mac"></a>

#### `NODE-THIS-MAC` · Node.js on this Mac does not match the "patched" state recorded on 2026-11-11

**Housekeeping** · stale or contradictory record · waiting on your decision · size M · last touched 2026-11-11

Node.js is the program that runs all of this project's JavaScript. Two reports (2026-11-04 and 2026-11-11) record a careful security update of every Node.js copy and say the bridge now runs on version 22.23.5. On the Mac where this inventory was run, none of that is visible.

- **What remains:** Observed today on "2020 MacBook Air (Alan)": ~/.local/bin/node is a link created 2026-07-09 to ~/.hermes/node/bin/node and reports v22.22.3; /usr/local/bin/node reports v24.18.0; ~/.local/share/nodejs/ (the folder the report says holds v22.23.5) does not exist; the version manager folder holds only v24.18.0; Homebrew has node@22 22.23.3; the evidence folder ~/Documents/Codex/2026-11-11-nodejs-security-updates/ does not exist; and ~/Library/Application Support/Claude Bridge Lab/installation.json (rewritten tonight at 2026-12-01T04:56Z) selects ~/.hermes/node/bin/node. The most likely explanation is that the Node.js work was done on Alan's other Mac and the reports travelled here through Git; the reports never say which machine they describe. The same applies to the 2026-11-30 fingerprint refresh (its release folder and its two ledger JSON records are absent here, and Claude Code here is 2.1.330, below the saved 2.1.333). Done: each machine-state report names the computer it describes, and Alan decides whether this Mac should get the same Node.js update (22.22.3 predates both the October and November security releases).
- **Question for you:** The Node.js security updates recorded in November are not present on the 2020 MacBook Air. Should an agent repeat the update on this Mac (changes system-wide programs; needs explicit approval), or is this Mac intentionally left as is?
- **Depends on:** Alan says which Mac is which
- **Why it matters:** Removes a false sense of "already patched"; prevents the next agent from trusting a report about a different computer.
- **Risk:** This Mac runs the bridge on a Node.js version older than two rounds of published security fixes. Whether any fix matters for a localhost-only bridge is unassessed. Updating system programs is itself a risky action and needs approval.
- **Timeline:** started 2026-11-04; new since 2026-09-30
- **Evidence:** ~/.local/bin/node --version -> v22.22.3; link target ~/.hermes/node/bin/node dated 2026-07-09; /usr/local/bin/node --version -> v24.18.0; ls ~/.local/share (no nodejs folder; ls ~/Documents/Codex -- no 2026-11-11 folder); installation.json node field -> ~/.hermes/node/bin/node (installedAt 2026-12-01T04:56Z); [`docs/nodejs-security-updates-2026-11-11.md`](../docs/nodejs-security-updates-2026-11-11.md) ("The shared runtime is now 22.23.5 ... /Users/alanman/.local/share/nodejs/v22.23.5/bin/node"); claude --version here -> 2.1.330; src/claude-code-fingerprint-fallback.json -> 2.1.333; baseline row HOST-OtherLaptop (confirms a second Mac exists)
- **How this was checked:** Ran version commands and directory listings on this machine only. I did not confirm which Mac the reports were written on; that inference is mine. (confidence: medium)

<a id="it-ps-01"></a>

#### `PS-01` · Project summary package and its builder script are a frozen 2026-08-05 snapshot presented as current

**Housekeeping** · stale or contradictory record · waiting on your decision · size S · last touched 2026-11-10

In early August a "project summary" was produced in several formats (Markdown, two web pages, a Word file, diagrams), addressed to an imagined "Engineering Team, Architects, Stakeholders". It has not been updated and carries no "this is a snapshot" label.

- **What remains:** docs/project-summary/project-summary.md front matter: date 2026-08-05, version 1.0; no banner. It predates ACP/T3, hosting, Starlark graduation, the context layer and the gates, and (per the baseline) presents Docker and the Actions proof of concept as available. scripts/build-html-summary.js (baseline PS-02) still writes to docs/project-summary.html, a path that no longer exists since the files moved into docs/project-summary/, and is not in package.json scripts; its only inbound reference is the 2026-08-22 docs audit. The audience line also conflicts with the owner profile (personal research, no stakeholders). Done: add a snapshot banner or delete the package; fix or delete the script.
- **Question for you:** Keep the August project-summary package as a labelled historical snapshot, regenerate it, or delete it together with its broken builder script?
- **Why it matters:** Little; removes a misleading overview.
- **Risk:** A reader may take an August picture for the current state.
- **Timeline:** started 2026-08-05; unchanged since 2026-09-30
- **Evidence:** docs/project-summary/project-summary.md lines 1-6; scripts/build-html-summary.js lines 6-11 (htmlPath docs/project-summary.html); git grep build-html-summary (only docs/docs-audit-2026-08-22.html)
- **How this was checked:** Read front matter and the script path constants. Covers baseline rows PS-01 and PS-02. (confidence: high)

<a id="it-stray-root"></a>

#### `STRAY-ROOT` · Stray files and links at the top of the repository

**Housekeeping** · housekeeping · waiting on your decision · size S · last touched 2026-07-28

Several leftovers sit at the top level of the repository and confuse anyone reading the folder: an empty file, an old probe script, a coverage report from April, a duplicate configuration file, a "copy" of a handoff, and a link that points to a folder on one specific computer.

- **What remains:** Tracked today: (1) "claude" - a 0-byte file (2026-07-10, arrived with the Docker commit); (2) "claude-local-bridge" - a tracked symbolic link to /Users/alanman/Documents/GitHub/claude-local-bridge, an absolute path that only exists on one machine and exposes a home-folder path publicly; (3) probe.js - April "token probe" that reads the Keychain with the old unscoped lookup and prints a redacted token (open CodeQL alert #2 clear-text logging); the fingerprint README says the checker "never runs probe.js"; (4) lcov.info - a test-coverage report from 2026-04; (5) eslint.config.js alongside the eslint.config.cjs that package.json actually uses; (6) "HANDOFF-permission-safari-2026-07-20 copy.txt"; (7) .hintrc; (8) .github/copilot-instructions.md last touched 2026-08-11. Also root-level briefs CODEX-TASK-docs-audit-2026-08-22.md and CODEX-TASK-starlark-r11-2026-09-06.md waiting to be archived (the latter "stays at the root until Alan accepts"). Done: one housekeeping commit after Alan lifts the "no cleanup yet" instruction recorded in the baseline.
- **Question for you:** May an agent do one housekeeping pass on the repository root (delete the empty file, the machine-specific link, the old coverage report, the duplicate lint config and the "copy" handoff; move or delete probe.js)?
- **Why it matters:** Tidiness; removes one code-scanning alert and one stale credential-reading script.
- **Risk:** probe.js reads the real Keychain and contacts Anthropic if run; a newcomer might run it.
- **Timeline:** started 2026-04-26; unchanged since 2026-09-30
- **Evidence:** git ls-files claude claude-local-bridge probe.js lcov.info eslint.config.js "HANDOFF-permission-safari-2026-07-20 copy.txt" (all tracked); git ls-files -s claude-local-bridge (mode 120000 (symbolic link)); package.json lint script (uses eslint.config.cjs); gh code-scanning alert #2 (probe.js)
- **How this was checked:** git ls-files and file listing today. (confidence: high)

<a id="it-debug-viewer"></a>

#### `DEBUG-VIEWER` · docs/debug-viewer.html: small undated helper page with no owner or link

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-07-11

A single web page that displays the bridge's /v1/debug status output in a readable two-pane view when a saved copy of that output is dropped onto it.

- **What remains:** Works as a standalone page (not exercised here). It is undated, linked from nowhere except the 2026-08-22 docs audit, and its sample input is the tracked file alans-scratch-bin/"debug output". It predates the standalone hosts and the meter fields, so whether it still parses today's /v1/debug output is unknown. Done: link it from the README troubleshooting section after one manual check, or archive it.
- **Why it matters:** Small convenience for a novice reading bridge status.
- **Timeline:** started 2026-07-11; existed on 2026-09-30 but not listed then
- **Evidence:** docs/debug-viewer.html header comment; git grep debug-viewer (only docs/docs-audit-2026-08-22.html)
- **How this was checked:** Read page text and reference search; did not load it in a browser. (confidence: medium)

<a id="it-context-md-stale"></a>

#### `CONTEXT-MD-STALE` · CONTEXT.md (the project vocabulary file) still describes a built component as "not yet implemented"

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-06-12

CONTEXT.md is a glossary agents are told to use so that everyone names things the same way. One whole section is headed "Tool pipeline (decided 2026-06-12, not yet implemented)".

- **What remains:** The tool pipeline exists: src/runner/tool-pipeline.js and test/runner/tool-pipeline.test.js are on main and run.js uses createToolPipeline. CONTEXT.md has a single commit (329752b, 2026-06-12), so it also lacks every later term (capability group, projection, checkpoint, history group, headline index, ACP, host, campaign ledger, effective flags) and says the bridge is "the VS Code extension" only, with no standalone host. Its "Flagged ambiguities" section speaks of the pipeline in the future tense. Done: refresh the glossary or banner it as a June snapshot.
- **Why it matters:** A current glossary is cheap and directly serves Alan's request that jargon be defined once.
- **Timeline:** started 2026-06-12; existed on 2026-09-30 but not listed then
- **Evidence:** CONTEXT.md line 28 heading and "Flagged ambiguities"; git grep createToolPipeline (src/runner/run.js, src/runner/tool-pipeline.js); git log (CONTEXT.md: 329752b only)
- **How this was checked:** Read the file; grepped for the pipeline module. (confidence: high)

<a id="it-ot-09"></a>

#### `OT-09` · scripts/diff-claude-p-injection.py: orphan of the purged May comparison work

**Housekeeping** · housekeeping · waiting on your decision · size S · last touched 2026-05-30

A small Python script from May that compared what Claude Code injects into a request with what the bridge sends. The work it belonged to was deleted; the script stayed.

- **What remains:** No file in the repository references it (git grep finds nothing outside itself); last commit a3adbac (2026-05-30); it is the only Python script under scripts/. The July hot-day experiment and the November meter probe superseded its purpose. Done: delete, or move next to the hot-day material with one line of documentation.
- **Question for you:** Delete scripts/diff-claude-p-injection.py? (Part of the same housekeeping pass as STRAY-ROOT.)
- **Why it matters:** None beyond tidiness.
- **Timeline:** started 2026-05-30; unchanged since 2026-09-30
- **Evidence:** git grep -F diff-claude-p-injection.py (no references); git log -1 (scripts/diff-claude-p-injection.py: a3adbac 2026-05-30)
- **How this was checked:** Reference search and last-commit check. (confidence: high)

<a id="th-acp-t3-hosting"></a>

### ACP and T3 Code integration, and bridge hosting

_34 items: 13 needs you, 3 in flight, 4 open, 9 parked, 5 housekeeping_

ACP (Agent Client Protocol) is the message format the T3 Code desktop app uses to talk to an agent. This thread makes your runner appear inside T3 as a chat agent, and lets the bridge run outside VS Code (standalone, desktop and browser hosts).

> **Maturity:** The most complete thread: all four hosts answered a real message through T3 on 2026-11-11. What remains is one unreviewed commit, a few checks only you can do in the real app, and stale pointers.

| Item                                                                 | Title                                                                                                                                                | Status                                      | Waiting on       | Size    | Last touched |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------------- | ------- | ------------ |
| [`ACP-CURSOR-SHIM-LEGACY`](#it-acp-cursor-shim-legacy)               | Legacy Cursor-driver launcher (bin/t3-cursor-shim.sh) and its setup guide are kept alive but no longer the working route                             | Needs you: awaiting your decision           | your decision    | S       | 2026-11-30   |
| [`ACP-DIR`](#it-acp-dir)                                             | ACP thread as a whole: what the next chunk is                                                                                                        | Needs you: awaiting your decision           | your decision    | unknown | 2026-11-30   |
| [`HOST-OTHER-LAPTOP`](#it-host-other-laptop)                         | Second laptop (2024): installation and T3 migration have no repository record                                                                        | Needs you: awaiting your action             | an action by you | S       | 2026-11-30   |
| [`HOST-VSCODE-EXT-STALE`](#it-host-vscode-ext-stale)                 | Ordinary VS Code bridge extension on the 2020 laptop is one refresh behind (2.1.322) and not running                                                 | Needs you: awaiting your decision           | your decision    | S       | 2026-11-30   |
| [`ACP-NIGHTLY-CHECKLIST`](#it-acp-nightly-checklist)                 | Owner checklist in the real T3 app: streaming, Stop, approval card, question card                                                                    | Needs you: awaiting your action             | an action by you | S       | 2026-11-11   |
| [`HOST-CURSOR-REVIEW`](#it-host-cursor-review)                       | Cursor invariant review of the bridge-hosting range (899ba4a^..fcf181d) and later bridge-transport edits                                             | Needs you: awaiting your decision           | your decision    | M       | 2026-11-11   |
| [`SEC-T3-TERMINAL-CREDENTIAL`](#it-sec-t3-terminal-credential)       | Credential seen on screen in a T3 terminal panel (2026-11-11): revoke/renew still an owner follow-up                                                 | Needs you: security (operational)           | an action by you | S       | 2026-11-11   |
| [`ACP-LIVE-IMAGES`](#it-acp-live-images)                             | Live check: drop a screenshot into a T3 chat                                                                                                         | Needs you: awaiting your action             | an action by you | S       | 2026-10-17   |
| [`HOST-MANUAL-START-EXCLUSIVE`](#it-host-manual-start-exclusive)     | Two start behaviours coexist: Finder "Start" buttons stop the other hosts, T3's automatic start does not                                             | Needs you: awaiting your decision           | your decision    | S       | 2026-10-17   |
| [`ACP-LAUNCHER-POSTURE`](#it-acp-launcher-posture)                   | Everyday T3 launcher always enables shell and trusts every opened project; a read-only entry is documented but not set up                            | Needs you: awaiting your decision           | your decision    | S       | 2026-10-16   |
| [`ACP-FORK-AUTO`](#it-acp-fork-auto)                                 | "Auto" effort in T3's reasoning menu via a T3 fork patch (commit 100b3890a) -- commit cannot be found; route retired                                 | Needs you: awaiting your decision           | your decision    | S       | 2026-09-26   |
| [`ACP-AUQ-TERMINAL-EYEBALL`](#it-acp-auq-terminal-eyeball)           | Terminal version of the question prompt has never been seen by a human                                                                               | Needs you: awaiting your action             | an action by you | S       | 2026-08-31   |
| [`T3-FORK-DISPOSITION`](#it-t3-fork-disposition)                     | Alan's personal T3 Code fork (~/Developer/t3code): dormant, 6,717 commits behind upstream                                                            | Needs you: awaiting your decision           | your decision    | S       | 2026-08-28   |
| [`HOST-DESKTOP-BROWSER-LIVE-333`](#it-host-desktop-browser-live-333) | Desktop and Browser hosts not yet live-verified after the 2026-11-30 refresh                                                                         | In flight: awaiting a live check            | agent work       | S       | 2026-11-30   |
| [`ACP-1017-CURSOR-REVIEW`](#it-acp-1017-cursor-review)               | Cursor invariant review of the 2026-10-17 closure commit (f0c30a2) never happened                                                                    | In flight: awaiting review                  | a Cursor review  | M       | 2026-10-17   |
| [`ACP-QUESTION-CARD-GENERIC`](#it-acp-question-card-generic)         | Question card on the new Local ACP provider is unverified (it relies on a Cursor-only message)                                                       | In flight: awaiting a live check            | an action by you | S       | 2026-10-16   |
| [`ACP-DESKTOP-COLD-START`](#it-acp-desktop-cold-start)               | Desktop host: cold-start timeout and unexplained HTTP 500s                                                                                           | Open: open, not started                     | agent work       | M       | 2026-11-30   |
| [`ACP-SESSION-STORE-GROWTH`](#it-acp-session-store-growth)           | No retention rule for ACP session files; attached images are stored as bytes in checkpoints                                                          | Open: open, not started                     | agent work       | S       | 2026-10-16   |
| [`ACP-PROTOCOL-VERSION`](#it-acp-protocol-version)                   | T3 asks for ACP protocol version 2; the runner answers version 1                                                                                     | Open: immature prototype                    | agent work       | M       | 2026-10-11   |
| [`ACP-LIVE-PROBE`](#it-acp-live-probe)                               | scripts/acp-live-probe.js has never completed a full pass and now tests a retired route                                                              | Open: stalled                               | your decision    | S       | 2026-09-26   |
| [`CODEX-BRIDGE-T3-PARALLEL`](#it-codex-bridge-t3-parallel)           | A second, Codex-side bridge is also wired into T3 ("Codex Bridge (Local ACP)") and is in heavy use; relationship to this thread is undocumented here | Parked: idea only                           | your decision    | unknown | 2026-11-30   |
| [`HOST-LIMITS`](#it-host-limits)                                     | Accepted operational limits of the hosts: no endurance, sleep/wake, reboot or login-renewal testing; no start at login                               | Parked: parked on purpose                   | nothing (parked) | M       | 2026-11-11   |
| [`ACP-COMPOSER-CONTROLS`](#it-acp-composer-controls)                 | More controls in the T3 chat box: step ceiling, time/cost limits, prompt templates, diagnostics, session list/export/fork, MCP, audio                | Parked: idea only                           | nothing (parked) | L       | 2026-10-17   |
| [`ACP-SESSION-LOAD-REPLAY`](#it-acp-session-load-replay)             | session/load does not replay the earlier conversation into the T3 window                                                                             | Parked: parked on purpose                   | nothing (parked) | M       | 2026-10-16   |
| [`ACP-T3-HELPERS`](#it-acp-t3-helpers)                               | Generic ACP provider cannot do T3's helper jobs (automatic chat titles, branch names, commit messages)                                               | Parked: parked on purpose                   | nothing (parked) | unknown | 2026-10-11   |
| [`ACP-FIRST-CLASS-DRIVER`](#it-acp-first-class-driver)               | First-class T3 driver for Bridge Runner (own name, icon, composer-visible capability toggles)                                                        | Parked: parked on purpose                   | nothing (parked) | XL      | 2026-09-26   |
| [`ACP-LOG-HYGIENE`](#it-acp-log-hygiene)                             | Bridge log output: request-body capture mode and partial credential prefix                                                                           | Parked: parked on purpose                   | agent work       | S       | 2026-09-26   |
| [`ACP-REAL-FLEET`](#it-acp-real-fleet)                               | A real multi-instance "fleet" (several Bridge Runner entries with different permissions)                                                             | Parked: parked on purpose                   | nothing (parked) | S       | 2026-09-26   |
| [`ACP-QUESTION-CARD-ENRICH`](#it-acp-question-card-enrich)           | Question-card enrichments (several questions at once, free-text "Other")                                                                             | Parked: idea only                           | your decision    | M       | 2026-08-31   |
| [`ACP-AGENT-SIZE`](#it-acp-agent-size)                               | agent.js is at 948 of the 1,000-line ceiling; measure-memory.js refactor is untested                                                                 | Housekeeping: housekeeping                  | agent work       | S       | 2026-11-30   |
| [`HOST-MAINT-RECORD-GAP`](#it-host-maint-record-gap)                 | Tonight's successful Standalone check lives only in a private folder; the repo record still says no live reply; machine is not named                 | Housekeeping: stale or contradictory record | agent work       | S       | 2026-11-30   |
| [`ACP-THREAD-DOCS-STALE`](#it-acp-thread-docs-stale)                 | Integration guide and 10-16 handoff still say the VS Code host success is pending                                                                    | Housekeeping: stale or contradictory record | agent work       | S       | 2026-11-11   |
| [`ACP-CLAUDE-MD-STALE`](#it-acp-claude-md-stale)                     | CLAUDE.md ACP paragraph is out of date in at least five places (AGENTS.md has no ACP pointer at all)                                                 | Housekeeping: stale or contradictory record | agent work       | S       | 2026-10-17   |
| [`HOST-INSTALLER-ZIP-STALE`](#it-host-installer-zip-stale)           | Portable installer ZIP in ~/Applications is the 2026-09-26 build; the guide still points to it                                                       | Housekeeping: housekeeping                  | agent work       | S       | 2026-09-27   |

<a id="it-acp-cursor-shim-legacy"></a>

#### `ACP-CURSOR-SHIM-LEGACY` · Legacy Cursor-driver launcher (bin/t3-cursor-shim.sh) and its setup guide are kept alive but no longer the working route

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-30

There are two small launcher scripts T3 can start. The older one pretended to be the Cursor command-line tool; the newer one is a plain ACP launcher. The current T3 app no longer runs outside programs through its Cursor driver (it needs a real Cursor login), so the older launcher only matters for an old T3 version.

- **What remains:** bin/t3-cursor-shim.sh (plus test/runner/acp-t3-shim.test.js, docs/t3-code-nightly-setup-2026-09-26.html and the live probe) is still maintained -- its dated version string was bumped again on 2026-11-30 -- and the bridge-maintenance skill still touches it. The T3 settings file still holds the old instance cursor_bridge_runner_acp, disabled. Done = an explicit choice: keep as history with a clear "legacy" label everywhere, or remove shim + test + probe dependency and delete the disabled T3 instance.
- **Question for you:** Keep the old Cursor-style launcher as labelled history (costs a version bump at each maintenance pass), or retire it and its test, and delete the disabled "bridge-runner-acp" Cursor instance in T3 settings?
- **Why it matters:** Removes a recurring maintenance step and a source of confusion about which launcher is "the" route.
- **Risk:** CLAUDE.md still names the legacy shim as the graduation route, so a fresh agent may wire or debug the wrong launcher.
- **Timeline:** started 2026-09-26; new since 2026-09-30
- **Evidence:** docs/t3-local-acp-diagnosis-2026-10-11.md "Finding" (T3 Cursor provider now uses the Cursor Agent SDK and requires Cursor credentials); bin/t3-bridge-runner.sh line 4 ("Keep the old t3-cursor-shim.sh for historical Cursor-provider configurations"); [`5aeeb9f`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/5aeeb9f) (bumped the shim version string on 2026-11-30); ~/.t3/userdata/settings.json (cursor_bridge_runner_acp enabled=false)
- **How this was checked:** Read both launchers, the 10-11 diagnosis, the 11-30 commit stat, and the provider-instance keys (names and enabled flags only) in the T3 settings file. (confidence: high)

<a id="it-acp-dir"></a>

#### `ACP-DIR` · ACP thread as a whole: what the next chunk is

**Needs you** · awaiting your decision · waiting on your decision · last touched 2026-11-30

ACP (Agent Client Protocol) is the message format the T3 Code desktop app uses to talk to an agent program. This thread makes Alan's own Bridge Runner show up inside T3 Code as a chat agent, with approval cards, a Stop button, image attachments and a menu for choosing which local bridge to use.

- **What remains:** Slices A-D, the question card, the Nightly graduation, per-chat bridge-host selection, image attachments and the 1000-step ceiling are all on main and unit-tested, and all four hosts returned a real reply through T3 on 2026-11-11. What is open is (a) an unreviewed closure commit, (b) several owner-side live checks, (c) stale pointers, and (d) no chosen next slice: every remaining build idea (first-class driver, scrollback replay, fleet, composer controls) is parked on Alan's word.
- **Question for you:** Is the ACP/T3 integration "good enough to just use", or do you want another build slice? Options: (1) stop building, only finish the live checks and the Cursor review; (2) one small slice (for example question-card enrichment or a step-ceiling selector); (3) a larger direction (session scrollback replay, composer-visible capability toggles).
- **Why it matters:** Clarifies whether this thread is finished-and-in-use or still an active build line.
- **Timeline:** started 2026-08-11; progressed since 2026-09-30
- **Evidence:** CLAUDE.md "ACP thread" paragraph (current pointer text); 3b6d9c1 (2026-11-11) (four-host T3 verification); 5aeeb9f (2026-11-30) (ACP agent version/model list refreshed)
- **How this was checked:** Read every ACP handoff, git log since 2026-09-29 for the slice, and the 2026-11-11 verification record. (confidence: high)

<a id="it-host-other-laptop"></a>

#### `HOST-OTHER-LAPTOP` · Second laptop (2024): installation and T3 migration have no repository record

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-11-30

Everything in this thread was set up and tested on the 2020 MacBook Air. The other laptop needs its own installation, its own Claude login and its own T3 provider settings.

- **What remains:** Baseline: "AirDrop the ZIP, run Install.command, test the three hosts" -- owner action. Since then: the 10-16 diagnosis notes "Alan separately reported that the manual ACP setup worked on the 2024 laptop; that machine was not inspected", the 10-16 handoff calls the 2024 migration "a separate action", and tonight's maintenance record appears to have been produced there (all three hosts installed at the current version, live replies blocked by the usage window). So the other laptop probably has working hosts, but no document says which hosts are installed there, whether the four-host T3 selector was migrated, or records one live reply per host. Done = one dated verification note from that machine (verify-live for each host + one T3 chat).
- **Question for you:** On the 2024 laptop: are all three dedicated hosts installed and is T3 there using "Bridge Runner (Local ACP)" with the Bridge host menu? If you are unsure, ask an agent on that laptop to run the verification and write it down.
- **Why it matters:** Both machines on the same documented footing.
- **Timeline:** started 2026-09-26; progressed since 2026-09-30
- **Evidence:** [`docs/t3-local-acp-diagnosis-2026-10-11.md`](../docs/t3-local-acp-diagnosis-2026-10-11.md) (Alan-reported success on the 2024 laptop, not inspected); HANDOFF-t3-acp-hosts-2026-10-16.md row "2024 laptop (Outside this migration and acceptance"); docs/bridge-hosting-guide.md "Install on the other laptop"
- **How this was checked:** Inference from indirect statements; I could not inspect the other machine. (confidence: low)

<a id="it-host-vscode-ext-stale"></a>

#### `HOST-VSCODE-EXT-STALE` · Ordinary VS Code bridge extension on the 2020 laptop is one refresh behind (2.1.322) and not running

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-30

The "VS Code - existing/debug" choice in T3 uses the bridge inside Alan's everyday VS Code. That copy is installed by hand and is not updated when the other three hosts are.

- **What remains:** On this Mac the installed extension ~/.vscode/extensions/alankatanoisi.claude-local-bridge-1.0.0 carries client-version metadata 2.1.322 while the checkout and the three managed hosts are at 2.1.333 after tonight's refresh; nothing listens on port 11437 right now. By design the tooling never installs, starts or stops the ordinary editor. Done = either reinstall the current package into ordinary VS Code (an explicitly authorised maintenance step, as on 2026-11-11) and re-run "node scripts/hosting/verify-live.js vscode", or decide this host is debug-only and may lag.
- **Question for you:** Should the ordinary VS Code bridge be refreshed at every fingerprint update like the other three hosts (adds a manual step each time), or is it acceptable for it to lag because it is only a debugging option?
- **Why it matters:** Keeps the fourth menu choice honest.
- **Risk:** A chat set to the VS Code host fails with "unavailable" until Alan opens VS Code and starts the server; an older client-version label may behave differently upstream.
- **Timeline:** started 2026-11-11; progressed since 2026-09-30
- **Evidence:** installed extension fallback file (version field reads 2.1.322 (checked 2026-11-30)); lsof listeners 2026-11-30 (only 127.0.0.1:11467 (standalone) and T3 on 3773; no 11437); ~/.bridge-runner/hosting-verification/2026-11-30-macbook-air-standalone-refresh.md ("Ordinary Visual Studio Code uses a separate installation")
- **How this was checked:** Read only the version field of the installed fallback file; listed listening ports. (confidence: high)

<a id="it-acp-nightly-checklist"></a>

#### `ACP-NIGHTLY-CHECKLIST` · Owner checklist in the real T3 app: streaming, Stop, approval card, question card

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-11-11

A four-step hands-on check Alan was asked to do in the T3 Code app: watch text arrive gradually, press Stop mid-answer, see a permission card before a file edit, and see a multiple-choice question card.

- **What remains:** Written 2026-09-26 against the old Cursor-driver route; never filled in. Since then the route changed to T3's "Local ACP command" provider (bin/t3-bridge-runner.sh). Scripted evidence now covers streaming and cancel (10-16 campaign: cancel settled in 115 ms, later reload answered) and plain replies on all four hosts (11-11), but no record shows a human pressing Stop in the T3 window, an approval card, or a question card on the current provider. The 10-16 handoff separately lists "two concurrent T3 UI chats and T3 Stop button" as outstanding, and the 10-17 closure adds "a Stop pressed during startup" (the card should end as failed/cancelled, not stay "in progress").
- **Depends on:** ACP-QUESTION-CARD-GENERIC
- **Why it matters:** Turns "tested by script" into "seen working by the person who uses it"; the approval card is the main safety surface when shell and edits are enabled.
- **Risk:** The everyday launcher enables shell and marks every opened project as trusted; approval cards are the only brake, and they have not been eyeballed on this provider.
- **Timeline:** started 2026-09-26; progressed since 2026-09-30
- **Evidence:** HANDOFF-acp-nightly-graduation-2026-09-26.md section 4.3 ("Pending Alan"); HANDOFF-t3-acp-hosts-2026-10-16.md evidence table row "Two concurrent T3 UI chats and T3 Stop button ... remains outstanding"; [`docs/t3-local-acp-diagnosis-2026-10-11.md`](../docs/t3-local-acp-diagnosis-2026-10-11.md) ("Tool approvals, file edits, cancellation ... were not exercised during this setup")
- **How this was checked:** Looked for any filled-in checklist or UI evidence in all later handoffs/docs; found scripted evidence only. (confidence: high)

<a id="it-host-cursor-review"></a>

#### `HOST-CURSOR-REVIEW` · Cursor invariant review of the bridge-hosting range (899ba4a^..fcf181d) and later bridge-transport edits

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-11

In late September the bridge learned to run three new ways (a background program, a dedicated editor, a browser editor). That work changed the sensitive transport files. The team charter says bridge-transport work gets the full brief-build-review relay, but only a read-only Codex look happened, not the Cursor review.

- **What remains:** Range 899ba4a^..fcf181d edited src/proxy.js, src/server.js, src/caller-auth.js and handlers. Since the baseline, more transport-adjacent work landed without a Cursor review record: 1fac44f (2026-11-11, account-scoped Keychain lookup fix) and 2fc7d92 (2026-11-04, usage-header forwarding in src/proxy.js -- owned by the subscription-meter thread). Done = a dated review handoff, or an explicit owner note that the Codex review is accepted as sufficient.
- **Question for you:** Should Cursor review the hosting range (and the 2026-11-11 Keychain fix) as the charter asks for bridge-transport work, or do you formally accept the Codex read-only review plus two months of live use as enough?
- **Why it matters:** Either closes a two-month-old charter gap or retires it on the record so it stops reappearing in audits.
- **Risk:** Transport and credential-lookup code is the part of the repo where an unnoticed mistake is most costly.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** docs/bridge-hosting-verification-2026-09-26.md line 42 ("This was not a Cursor review and does not claim to be one"); git grep for "hosting ... cursor review/thermo" in root handoffs and docs (no hits); [`1fac44f`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/1fac44f) (Keychain lookup fix landed 2026-11-11)
- **How this was checked:** Grepped root handoffs and docs/\*.md (excluding the forbidden folders) for the range hashes and for any hosting review; nothing found. (confidence: high)

<a id="it-sec-t3-terminal-credential"></a>

#### `SEC-T3-TERMINAL-CREDENTIAL` · Credential seen on screen in a T3 terminal panel (2026-11-11): revoke/renew still an owner follow-up

**Needs you** · security (operational) · waiting on an action by you · size S · last touched 2026-11-11

While testing, an agent noticed a login token displayed in an already-open terminal panel inside T3. It hid the panel and did not copy the value, and left it to Alan to replace that token.

- **What remains:** docs/vscode-bridge-t3-verification-2026-11-11.md: "A concrete credential exposure was observed in a pre-existing T3 terminal panel ... Revocation or renewal of that displayed token remains an owner follow-up; this task did not change the login." No later record says it was rotated. The class of credential is not stated beyond "token". This sits alongside the separately tracked, also unconfirmed rotation of an OAuth token that was once in public Git history.
- **Question for you:** Has the token that was visible in the T3 terminal panel on 2026-11-11 been revoked or renewed? If not, do that (log out and back in for that service) and tell an agent so it can be recorded.
- **Why it matters:** Closes a concrete exposure.
- **Risk:** T3 stores chat and terminal history; a token shown in a panel may also sit in T3's saved session data on disk.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** docs/vscode-bridge-t3-verification-2026-11-11.md final paragraph
- **How this was checked:** Read the record; searched later docs in my slice for a rotation note (none). I did not look at the token or at T3 session data. (confidence: high)

<a id="it-acp-live-images"></a>

#### `ACP-LIVE-IMAGES` · Live check: drop a screenshot into a T3 chat

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-10-17

Since 2026-10-16 the runner tells T3 it accepts images, so a screenshot dragged into the chat box should reach the model. This has only been proven with automated tests, never by actually dropping a picture in the real app.

- **What remains:** Planned check (10-16 handoff section 4): restart the provider, drop one screenshot on a text turn and confirm the model describes it; then a two-image turn; then a follow-up turn that refers back to the image (exercises the saved-checkpoint path). The 10-17 closure adds "on each of the four hosts". Expected cost about 1,600 input tokens per image. The 2026-11-11 and 2026-11-30 live records used text-only synthetic prompts. Done = a dated note recording the result.
- **Depends on:** A healthy bridge and an open usage window
- **Why it matters:** Confirms the one user-visible feature of the 10-16 slice actually works end to end, including T3's own payload-size handling.
- **Risk:** Images are stored as bytes inside session checkpoint files under ~/.bridge-runner/sessions; a screenshot containing something private stays on disk there.
- **Timeline:** started 2026-10-16; new since 2026-09-30
- **Evidence:** HANDOFF-acp-image-prompts-and-step-ceiling-2026-10-16.md section 4 item 1; HANDOFF-acp-hosts-images-structure-closed-2026-10-17.md section 6; [`docs/vscode-bridge-t3-verification-2026-11-11.md`](../docs/vscode-bridge-t3-verification-2026-11-11.md) (test "did not inspect project files or request tools"; no image)
- **How this was checked:** Grepped handoffs and docs for any record of a live screenshot/image turn after 2026-10-16; only the "still Alan's" statements exist. (confidence: high)

<a id="it-host-manual-start-exclusive"></a>

#### `HOST-MANUAL-START-EXCLUSIVE` · Two start behaviours coexist: Finder "Start" buttons stop the other hosts, T3's automatic start does not

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-10-17

There are two ways a host gets started. Double-clicking a Start launcher in Finder first shuts down the other two dedicated hosts. When T3 starts a host for a chat it leaves the others running. Using the Finder button while a T3 chat is on another host cuts that chat off.

- **What remains:** Kept on purpose on 2026-10-16 ("existing manual commands retain their original behaviour") and listed by Cursor as not-a-bug for that slice. The guide carries a warning. No decision has been taken on whether the launchers should switch to the non-disruptive behaviour now that several hosts running together is normal.
- **Question for you:** Should the Finder "Start" launchers keep their original stop-the-others behaviour (saves memory on the 8 GB laptop), or change to T3's leave-the-others-running behaviour (no surprise interruptions)?
- **Why it matters:** Removes a documented foot-gun.
- **Risk:** An in-flight T3 turn on another host is interrupted by a Finder Start.
- **Timeline:** started 2026-10-16; new since 2026-09-30
- **Evidence:** docs/t3-bridge-host-integration.md line 90; docs/bridge-hosting-guide.md lines 5 and 30; HANDOFF-acp-hosts-images-structure-closed-2026-10-17.md section 4 ("never control.start")
- **How this was checked:** Read the cited lines. (confidence: high)

<a id="it-acp-launcher-posture"></a>

#### `ACP-LAUNCHER-POSTURE` · Everyday T3 launcher always enables shell and trusts every opened project; a read-only entry is documented but not set up

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-10-16

The script T3 starts for each chat always turns on the command-line tool and marks whatever project folder T3 has open as trusted. Alan chose this on 2026-09-28. The safer variant (no shell) exists only as instructions.

- **What remains:** bin/t3-bridge-runner.sh hard-codes --trust-workspace --allow-shell and adds file-edit tools when BRIDGE_RUNNER_CAPABILITIES=edits (set on this Mac). Approval cards in supervised mode are the control; in T3's full-access mode commands can run without a card. This is an owner decision already taken, listed here only because it has never been revisited after host selection, 1000-step turns and image input were added, and because the approval card itself is un-eyeballed on this provider (ACP-NIGHTLY-CHECKLIST).
- **Question for you:** Keep one shell-and-edits entry as the only Bridge Runner in T3, or add a second read-only entry (no shell, no edits) as the default for exploring unfamiliar folders?
- **Depends on:** ACP-REAL-FLEET
- **Why it matters:** A low-risk default entry.
- **Risk:** Workspace trust is granted automatically to any folder opened in T3.
- **Timeline:** started 2026-09-28; new since 2026-09-30
- **Evidence:** bin/t3-bridge-runner.sh line "set (--bridge-host ... --trust-workspace --allow-shell"); docs/t3-bridge-host-integration.md line 78 ("Shell is available in this launcher"); [`64e1562`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/64e1562) (docs corrected to match)
- **How this was checked:** Read the launcher on main. (confidence: high)

<a id="it-acp-fork-auto"></a>

#### `ACP-FORK-AUTO` · "Auto" effort in T3's reasoning menu via a T3 fork patch (commit 100b3890a) -- commit cannot be found; route retired

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-09-26

The runner has an "Auto" reasoning setting (let the model decide how hard to think). T3's old Cursor-style menu dropped that choice, so in August a private copy ("fork") of T3 was patched to keep it. The packaged T3 app could never take that patch.

- **What remains:** State today: the fork clone at ~/Developer/t3code has no object 100b3890a; the fork's pushed branch origin/claude/bridge-runner-mock-provider ends at 6969067f0b (Slice C) and does not contain it; the worktree that held it (~/Developer/t3code-bridge-ui) is gone. The patch therefore appears to be lost. It is also moot for the current route: the generic Local ACP provider renders whatever options the agent advertises, and agent.js advertises {value: auto, name: "Auto"} for effort -- but nobody has recorded whether "Auto" visibly appears in T3's menu on the generic provider. Done = Alan retires the fork-patch idea on the record, plus one glance at the T3 effort menu.
- **Question for you:** Retire the T3 fork patch for "Auto" effort as lost-and-no-longer-needed (recommended if "Auto" shows in the Local ACP provider's effort menu), or do you want it recreated?
- **Why it matters:** Removes a dangling "needs a T3 rebuild" promise from CLAUDE.md.
- **Risk:** If Alan believed the patch was safely stored, it is not.
- **Timeline:** started 2026-08-31; regressed since 2026-09-30
- **Evidence:** git -C ~/Developer/t3code cat-file -t 100b3890a -> "Not a valid object name"; git -C ~/Developer/t3code log origin/claude/bridge-runner-mock-provider -> top commits 6969067f0b, 62a73ae56b only; src/runner/acp/agent.js line 129 (effort option Auto advertised); HANDOFF-acp-nightly-graduation-2026-09-26.md section 6 ("Not pushed")
- **How this was checked:** Checked the fork clone for the object and both local and remote branches. I did not search other machines or GitHub beyond the fetched remote refs, so "lost" is medium confidence. (confidence: medium)

<a id="it-acp-auq-terminal-eyeball"></a>

#### `ACP-AUQ-TERMINAL-EYEBALL` · Terminal version of the question prompt has never been seen by a human

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-08-31

Outside T3, when the runner is used from Terminal, a model question appears as a typed prompt. The agent could not test this itself because its sandbox cannot open a real terminal.

- **What remains:** One command with an ambiguous request, run by Alan in Terminal, then a note of what appeared. Open since 2026-08-31; no record since.
- **Why it matters:** Small; confirms the non-T3 path of a feature that already has unit tests.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** HANDOFF-acp-ask-user-question-2026-08-31.md section 4 item 1 and its 09-26 banner ("remain open")
- **How this was checked:** No later document mentions the check being done. (confidence: high)

<a id="it-t3-fork-disposition"></a>

#### `T3-FORK-DISPOSITION` · Alan's personal T3 Code fork (~/Developer/t3code): dormant, 6,717 commits behind upstream

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-08-28

A private copy of the T3 Code app's source, made in August to explore whether Bridge Runner could become a built-in, first-class choice inside T3 instead of an add-on.

- **What remains:** Local main is 3 commits ahead of the fork's origin and 6,717 behind upstream; last local commit dated 2026-08-11. Its FORK.md still says the purpose is the first-class-provider exploration and points at a proof-of-concept worktree (~/Developer/t3code-acp-poc) that no longer exists. Since 2026-09-26 all real use goes through the packaged T3 app with no fork. The two stale worktree registrations the baseline asked Alan to prune are gone (git worktree list shows only main). One remote experiment branch remains (claude/bridge-runner-mock-provider, two commits: mock agent and Slice C shim).
- **Question for you:** Keep the T3 fork as a parked reference, bring it up to date for a new exploration (large), or archive/delete it (local folder and the GitHub fork) since the packaged app plus Local ACP covers current needs?
- **Depends on:** ACP-FIRST-CLASS-DRIVER
- **Why it matters:** Frees attention and disk; or, if kept, makes clear it is the starting point for a first-class driver.
- **Risk:** Three local merge commits are not pushed to the fork's origin; deleting the folder without pushing would drop them (they are upstream merges, so low value).
- **Timeline:** started 2026-08-11; progressed since 2026-09-30
- **Evidence:** git -C ~/Developer/t3code branch -vv -> main [origin/main: ahead 3, behind 6717]; ~/Developer/t3code/FORK.md "What this fork is for"; git -C ~/Developer/t3code worktree list -> one entry
- **How this was checked:** Top-level listing, FORK.md, read-only git branch/worktree/log commands in the fork. (confidence: high)

<a id="it-host-desktop-browser-live-333"></a>

#### `HOST-DESKTOP-BROWSER-LIVE-333` · Desktop and Browser hosts not yet live-verified after the 2026-11-30 refresh

**In flight** · awaiting a live check · waiting on agent work · size S · last touched 2026-11-30

After tonight's update, only the Standalone host was shown to answer a real question. The two editor-based hosts were installed and compared file-by-file but did not complete a model reply.

- **What remains:** Maintenance record (appears to be from the other laptop -- see HOST-OTHER-LAPTOP): all three hosts got HTTP 429 because the 5-hour usage window was full. On this 2020 laptop a later private note records Standalone answering BRIDGE_OK in a fresh T3 chat at about 20:57; Desktop and Browser were "installed and checked against source" only. Done = "node scripts/hosting/verify-live.js desktop" and "... browser" (three checks each: normal reply, streamed reply, runner list_files loop) once the window has reset, on each laptop.
- **Depends on:** Usage window reset
- **Why it matters:** Completes tonight's refresh evidence.
- **Risk:** Small spend; Browser needs Alan's local password login and an open tab.
- **Timeline:** started 2026-11-30; new since 2026-09-30
- **Evidence:** docs/bridge-maintenance-2026-11-30.md "Installed copies and live results" and "Limits"; ~/.bridge-runner/hosting-verification/2026-11-30-macbook-air-standalone-refresh.md ("Live acceptance covered Standalone")
- **How this was checked:** Read both records; did not run anything. (confidence: high)

<a id="it-acp-1017-cursor-review"></a>

#### `ACP-1017-CURSOR-REVIEW` · Cursor invariant review of the 2026-10-17 closure commit (f0c30a2) never happened

**In flight** · awaiting review · waiting on a Cursor review · size M · last touched 2026-10-17

On 2026-10-17 Cursor (the reviewing agent) found five problems in the host-selection and image code. Fable fixed all five the same day in one commit. The team rule says landed runner code gets one independent Cursor review; that review of the fix itself has not been done.

- **What remains:** Commit f0c30a2 "Simplify ACP host startup and image acceptance onto the existing helpers" rewrote src/hosting/{hosts,control,connection-operations,ensure}.js, src/runner/acp/{agent,host-settings,prompt-content,bridge-connection}.js, media-read.js, run.js and more. Its own handoff says "Not yet Cursor-reviewed" and lists three reviewer focus points: (a) the stricter launchctl handling in control.js job() -- a decision taken beyond the brief (only exit codes 113/3 now mean "not loaded"; anything else fails loudly); (b) withLoopbackLock is one body serving two modes; (c) connectBridgeForTurn must emit exactly one terminal card update on every path. Done = a dated HANDOFF-_-thermo-nuclear-_.md at the repo root covering f0c30a2, with a not-bugs list. No such file exists; no commit since 2026-10-17 mentions a review of it.
- **Question for you:** Do you want to ask Cursor to review commit f0c30a2 now (about one review session), or accept it unreviewed because the four-host live test on 2026-11-11 exercised it?
- **Why it matters:** Closes the charter loop on roughly 20 changed files that sit on the bridge-start path; also confirms or reverses the strict-controller decision.
- **Risk:** The stricter controller means a misbehaving macOS launchctl now makes Status/Stop/Start fail loudly instead of printing "stopped"; nobody but the implementer has looked at that trade.
- **Timeline:** started 2026-10-17; new since 2026-09-30
- **Evidence:** HANDOFF-acp-hosts-images-structure-closed-2026-10-17.md banner + section 6 ("No Cursor invariant review yet of this closure"); git log --since=2026-10-17 (no thermo-nuclear handoff or review commit touching ACP/hosting after f0c30a2); ls HANDOFF-\* (newest ACP handoffs are both dated 2026-10-17)
- **How this was checked:** Searched git log and root handoffs for any review dated after 2026-10-17; none. Confirmed f0c30a2 is on main and hosts.js / prompt-content.js / bridge-connection.js / test/bridge-hosts-table.test.js exist. (confidence: high)

<a id="it-acp-question-card-generic"></a>

#### `ACP-QUESTION-CARD-GENERIC` · Question card on the new Local ACP provider is unverified (it relies on a Cursor-only message)

**In flight** · awaiting a live check · waiting on an action by you · size S · last touched 2026-10-16

When the model wants to ask Alan a multiple-choice question, the runner sends T3 a special request that was invented for the Cursor command-line tool. T3 used to route Bridge Runner through its Cursor driver, which understood that request. In October the route moved to T3's generic driver, and nobody has checked whether the generic driver still shows the card.

- **What remains:** src/runner/acp/agent.js sends connection.request("cursor/ask_question", ...). If the client answers "no such method" (-32601) the runner tells the model to guess and continue, so a broken card would fail silently rather than visibly. No document after 2026-10-11 records a question card rendering under driver "acpRegistry". Done = one ambiguous prompt in a T3 chat that shows the card (or a recorded fallback), and if it falls back, a decision whether to implement a standard ACP alternative.
- **Why it matters:** Tells whether the 2026-08-31 question-card work still does anything in the app Alan actually uses.
- **Risk:** Silent degradation: the model would guess instead of asking, with no error shown.
- **Timeline:** started 2026-10-11; existed on 2026-09-30 but not listed then
- **Evidence:** src/runner/acp/agent.js lines ~716-779 (cursor/ask_question request and METHOD_NOT_FOUND fallback); [`docs/t3-local-acp-diagnosis-2026-10-11.md`](../docs/t3-local-acp-diagnosis-2026-10-11.md) ("permissions, questions, cancellation, images ... are separate checks"); ~/.t3/userdata/settings.json (active instance acpRegistry_bridge_runner (driver acpRegistry); old cursor_bridge_runner_acp disabled)
- **How this was checked:** Read the agent code path and grepped the 10-16 and 11-11 records for "question card" / "ask_question"; no post-migration evidence. I did not inspect T3's own source for the generic driver. (confidence: medium)

<a id="it-acp-desktop-cold-start"></a>

#### `ACP-DESKTOP-COLD-START` · Desktop host: cold-start timeout and unexplained HTTP 500s

**Open** · open, not started · waiting on agent work · size M · last touched 2026-11-30

The "Desktop" choice starts a separate copy of the VS Code editor just to run the bridge. Starting it from cold is slow, and twice the first attempts failed.

- **What remains:** 2026-11-11: the first four-host run hit Desktop's readiness deadline (60 seconds in src/hosting/hosts.js) on a cold start under load; a rerun passed. 2026-11-30 (maintenance record): Desktop's first three model requests returned HTTP 500 internal_error with an empty message before a later start returned the expected rate-limit answer. Neither was investigated. Done = root cause for the empty 500s (private startup logs), and a decision on the deadline or an automatic single retry.
- **Why it matters:** Makes the Desktop choice dependable, or justifies dropping it from the menu on the 8 GB laptop.
- **Risk:** A chat that picks Desktop can fail its first turn with no clear reason.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** [`docs/vscode-bridge-t3-verification-2026-11-11.md`](../docs/vscode-bridge-t3-verification-2026-11-11.md) ("hit desktop's readiness deadline on a cold start ... retained as first-run evidence"); docs/bridge-maintenance-2026-11-30.md results table ("First three requests: HTTP 500, internal_error, empty message"); src/hosting/hosts.js HOSTS table timeouts 30000/60000/90000
- **How this was checked:** Read both records and the timeout table; did not open private logs. (confidence: medium)

<a id="it-acp-session-store-growth"></a>

#### `ACP-SESSION-STORE-GROWTH` · No retention rule for ACP session files; attached images are stored as bytes in checkpoints

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-16

Every chat leaves saved-state files on disk so it can be resumed. Since October those files can include the screenshots that were attached. Nothing ever cleans them up.

- **What remains:** ~/.bridge-runner/sessions currently holds 653 state files, 72 ledgers and 15 ACP host-setting companions. By design (10-16) images persist in the checkpoint at roughly their own size per session; cancelling or closing a chat does not delete anything. No pruning command, age limit or doc guidance exists for ACP sessions. Done = a documented manual clean-up step or a small prune helper.
- **Why it matters:** Disk hygiene and less private material lying around.
- **Risk:** Screenshots may contain private content and stay readable on disk indefinitely.
- **Timeline:** started 2026-10-16; new since 2026-09-30
- **Evidence:** HANDOFF-acp-image-prompts-and-step-ceiling-2026-10-16.md "Images persist in the session checkpoint"; file-type counts in ~/.bridge-runner/sessions (names only)
- **How this was checked:** Counted files by suffix; did not open any. (confidence: medium)

<a id="it-acp-protocol-version"></a>

#### `ACP-PROTOCOL-VERSION` · T3 asks for ACP protocol version 2; the runner answers version 1

**Open** · immature prototype · waiting on agent work · size M · last touched 2026-10-11

ACP has version numbers so both sides agree on the message format. T3's generic driver now asks for version 2, and the runner replies that it speaks version 1. It works today because T3 accepts the older version.

- **What remains:** Observed 2026-10-11; discovery and live turns have worked since, so negotiation succeeds. Nothing tracks what version 2 adds or when T3 might stop accepting version 1. Done = a short note of the v1/v2 differences that matter (for example a standard question or session-list method) and a decision whether to move.
- **Why it matters:** Could replace the Cursor-only question request with a standard one and reduce breakage risk at a T3 update.
- **Risk:** T3 Nightly moves fast (0.0.43 to 0.1.1 between 2026-09-26 and 2026-10-16); a silent drop of v1 would break every chat at once.
- **Timeline:** started 2026-10-11; new since 2026-09-30
- **Evidence:** [`docs/t3-local-acp-diagnosis-2026-10-11.md`](../docs/t3-local-acp-diagnosis-2026-10-11.md) ("T3's generic ACP runtime requests protocol version 2; the runner responds with version 1"); src/runner/acp/agent.js line 397 (protocolVersion: PROTOCOL_VERSION)
- **How this was checked:** Read the diagnosis note and the agent constant; did not read the ACP v2 specification. (confidence: medium)

<a id="it-acp-live-probe"></a>

#### `ACP-LIVE-PROBE` · scripts/acp-live-probe.js has never completed a full pass and now tests a retired route

**Open** · stalled · waiting on your decision · size S · last touched 2026-09-26

A committed script meant to prove, without a human, that pressing Stop mid-answer does not crash the bridge and that the same chat can continue afterwards.

- **What remains:** Two attempts on 2026-09-26 failed for environmental reasons (sandbox write refusal; bridge had lost its network). No run is recorded since. The script still launches bin/t3-cursor-shim.sh with Cursor-style flags and defaults to port 11437 (the ordinary VS Code bridge), whereas T3 now uses bin/t3-bridge-runner.sh with host selection (standalone, port 11467, by default). The behaviour it was built to prove was shown another way on 2026-10-16 (scripted cancel + recovery) but that script is not the committed probe. Done = either update the probe to the current launcher/host route and record one RESULT: PASS from Alan's own Terminal, or retire it.
- **Question for you:** Update the probe to the current launcher and run it once from your Terminal (small agent edit + one command), or retire the script as superseded by the 2026-10-16 scripted evidence?
- **Depends on:** ACP-CURSOR-SHIM-LEGACY
- **Why it matters:** A repeatable zero-thought regression check for the Stop path after any bridge or T3 update.
- **Risk:** A probe that never passed and points at an old route gives false comfort if someone cites it.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** scripts/acp-live-probe.js lines 47, 71, 155 (SHIM = t3-cursor-shim.sh, default bridge 127.0.0.1:11437, spawn with --auto-review acp); git log (scripts/acp-live-probe.js -- single commit 24ed040 (2026-09-26)); [`HANDOFF-t3-acp-hosts-2026-10-16.md`](../HANDOFF-t3-acp-hosts-2026-10-16.md) ("Real streamed chunk followed by ACP cancellation; settled as cancelled after 115 ms")
- **How this was checked:** Read the probe header and constants; checked its git history; searched docs for any recorded PASS. (confidence: high)

<a id="it-codex-bridge-t3-parallel"></a>

#### `CODEX-BRIDGE-T3-PARALLEL` · A second, Codex-side bridge is also wired into T3 ("Codex Bridge (Local ACP)") and is in heavy use; relationship to this thread is undocumented here

**Parked** · idea only · waiting on your decision · last touched 2026-11-30

Alan has a sibling laboratory for a Codex-based bridge. It also appears in T3 as its own agent entry. A small throw-away folder was made on 2026-11-19 to compare "the two local bridges".

- **What remains:** Observed, names and counts only: T3 settings has an enabled instance "Codex Bridge (Local ACP)"; ~/.bridge-runner/codex-acp holds 341 small per-session files dated 2026-11-19 to 2026-11-30 (versus 15 ACP companion files for this repo's runner in ~/.bridge-runner/sessions); ~/.bridge-runner/codex-host holds 3 files from 2026-10-18; ~/Developer/codex-bridge-t3-comparison-2026-11-19 holds a two-line README ("Disposable T3 bridge comparison ... invented text") and a 37-byte note. Nothing in this repository refers to codex-acp or codex-host, and no comparison result is recorded here. CLAUDE.md says to keep the Codex lab separate unless Alan asks. This suggests day-to-day T3 use in late November went mostly through the Codex bridge.
- **Question for you:** Was the 2026-11-19 comparison of the two bridges finished, and do you want its conclusion written down in this repository (for example: which bridge is the everyday one in T3, and should ideas be cross-applied)? The disposable comparison folder can be deleted either way.
- **Why it matters:** Knowing which bridge Alan actually uses in T3 is the single most useful input for deciding whether this ACP thread needs more work.
- **Risk:** Session-state files from a different project share the ~/.bridge-runner folder; mixing layouts there is what the workspace facts warn against.
- **Timeline:** started 2026-10-18; new since 2026-09-30
- **Evidence:** ~/Developer/codex-bridge-t3-comparison-2026-11-19/README.md; file counts in ~/.bridge-runner/codex-acp (341) and codex-host (3); ~/.t3/userdata/settings.json instance names; git grep codex-acp|codex-host in this repo -> no hits
- **How this was checked:** Top-level listings, README, file counts and settings key names only. I did not open the sibling Codex repository or any session file. (confidence: low)

<a id="it-host-limits"></a>

#### `HOST-LIMITS` · Accepted operational limits of the hosts: no endurance, sleep/wake, reboot or login-renewal testing; no start at login

**Parked** · parked on purpose · size M · last touched 2026-11-11

The hosts were tested with short questions. Nobody has checked what happens overnight, after the laptop sleeps, after a restart, or when the Claude login expires while a host is running. The hosts also do not start by themselves when the Mac starts.

- **What remains:** Stated in the guide and both verification records and repeated on 2026-11-11. Related known behaviour: Browser mode stops serving if its editor tab is closed; hosts keep running after T3 quits and must be stopped by hand to free memory on the 8 GB laptop. Done would be a small endurance campaign (leave Standalone up for a day across sleep, record whether the next request works and whether a credential refresh is picked up) and an owner choice about start-at-login.
- **Question for you:** Optional: do you want Standalone to start automatically at login, and do you want a one-day endurance check?
- **Why it matters:** Tells whether Standalone can be treated as "always there" for T3, which is how it is now used (it is the default host).
- **Risk:** If the login silently expires, every T3 chat fails with HTTP 401 until the host is restarted; the recovery is documented but not rehearsed.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** docs/bridge-hosting-guide.md "Evidence and limits"; docs/bridge-hosting-verification-2026-09-26.md "Memory and operational limits"; docs/vscode-bridge-t3-verification-2026-11-11.md "Final state and limits"
- **How this was checked:** Read the three limits sections. (confidence: high)

<a id="it-acp-composer-controls"></a>

#### `ACP-COMPOSER-CONTROLS` · More controls in the T3 chat box: step ceiling, time/cost limits, prompt templates, diagnostics, session list/export/fork, MCP, audio

**Parked** · idea only · size L · last touched 2026-10-17

A list of possible extra buttons and menus for the runner inside T3 that have been mentioned in documents but never started.

- **What remains:** Named in docs/t3-bridge-host-integration.md ("Future separate work could add validated step/time/cost controls, prompt templates, richer diagnostics, session listing/export/fork, or MCP (Model Context Protocol) services") and in the 10-16 image handoff ("Optional later: a composer select for the step ceiling ... needs a live probe first" because T3 may silently drop selectors it does not recognise). Audio and embedded-context attachments are advertised as unsupported. The 2026-08-11 open question 1 ("which runner controls should be promoted into the composer first?") was never answered beyond effort, output tokens, mode, capabilities and host. The ACP step ceiling is a fixed 1000 by owner decision, changeable only by a launch flag.
- **Why it matters:** A step or cost selector would give a visible brake on long turns (the ceiling is 1000 steps).
- **Risk:** A 1000-step ceiling with shell enabled means a runaway turn is bounded mainly by Stop and by the usage window.
- **Timeline:** started 2026-08-11; existed on 2026-09-30 but not listed then
- **Evidence:** docs/t3-bridge-host-integration.md line 145; HANDOFF-acp-image-prompts-and-step-ceiling-2026-10-16.md section 4 item 4; HANDOFF-bridge-runner-acp-2026-08-11.md section 7 question 1; src/runner/acp/agent.js line ~408 (promptCapabilities audio false, embeddedContext false)
- **How this was checked:** Grepped the listed docs and the agent source for each named control. (confidence: high)

<a id="it-acp-session-load-replay"></a>

#### `ACP-SESSION-LOAD-REPLAY` · session/load does not replay the earlier conversation into the T3 window

**Parked** · parked on purpose · size M · last touched 2026-10-16

When an old chat is reopened, the model still remembers it (the runner keeps a saved checkpoint), but the T3 window starts visually empty on the runner side because past messages are not re-sent for display.

- **What remains:** Code comment in agent.js session/load handler: "Replaying past conversation as session/update messages is not implemented in this slice". Cosmetic; parked since 2026-08-25 R6. Done would be: on load, emit the stored user/assistant/tool items as session/update notifications, with redaction, and a test.
- **Why it matters:** Nicer continuity when T3 itself has lost its copy of a chat; T3 normally keeps its own scrollback, so benefit is modest.
- **Timeline:** started 2026-08-22; unchanged since 2026-09-30
- **Evidence:** src/runner/acp/agent.js lines ~452-458; HANDOFF-acp-nightly-graduation-2026-09-26.md section 6
- **How this was checked:** Read the handler comment on main today. (confidence: high)

<a id="it-acp-t3-helpers"></a>

#### `ACP-T3-HELPERS` · Generic ACP provider cannot do T3's helper jobs (automatic chat titles, branch names, commit messages)

**Parked** · parked on purpose · last touched 2026-10-11

T3 uses a model in the background to name chats and write commit messages. The generic ACP slot Bridge Runner uses does not offer that, so those helpers need a different provider configured in T3.

- **What remains:** Recorded as a limitation on 2026-10-11; accepted, no action planned. Listed so Alan knows why titles may come from another provider.
- **Why it matters:** Little.
- **Timeline:** started 2026-10-11; new since 2026-09-30
- **Evidence:** [`docs/t3-local-acp-diagnosis-2026-10-11.md`](../docs/t3-local-acp-diagnosis-2026-10-11.md) ("does not supply application-level text generation such as automatic thread titles, branch names, or commit-message generation")
- **How this was checked:** Single source; not independently re-tested. (confidence: high)

<a id="it-acp-first-class-driver"></a>

#### `ACP-FIRST-CLASS-DRIVER` · First-class T3 driver for Bridge Runner (own name, icon, composer-visible capability toggles)

**Parked** · parked on purpose · size XL · last touched 2026-09-26

Instead of plugging into T3 through a generic slot, Bridge Runner would get its own built-in entry in T3 with its own controls -- for example a switch for "allow file edits" right in the chat box.

- **What remains:** Parked since 2026-08-25 (recommendation R5: do not build unless Alan wants composer-visible capabilities). Would require maintaining fork files inside T3. Partly overtaken by events: T3's generic Local ACP provider already gives a custom display name and renders agent-advertised selectors (model, effort, output tokens, Ask/Plan/Code, capability toggles, bridge host), so the remaining gap is icon/branding and anything the generic driver refuses to render. No work started.
- **Depends on:** T3-FORK-DISPOSITION
- **Why it matters:** Mostly learning about T3 internals; practical gain is now small because the generic provider covers most controls.
- **Risk:** Ongoing merge burden against a fast-moving upstream (thousands of commits in three months).
- **Timeline:** started 2026-08-11; unchanged since 2026-09-30
- **Evidence:** HANDOFF-acp-status-and-recommendations-2026-08-25.md R5; HANDOFF-acp-nightly-graduation-2026-09-26.md section 6; docs/t3-bridge-host-integration.md "Architecture and customization range"
- **How this was checked:** Confirmed no driver code exists in this repo or on the fork branches. (confidence: high)

<a id="it-acp-log-hygiene"></a>

#### `ACP-LOG-HYGIENE` · Bridge log output: request-body capture mode and partial credential prefix

**Parked** · parked on purpose · waiting on agent work · size S · last touched 2026-09-26

On 2026-09-26 an agent noticed the bridge's log window in the editor showing whole requests and a debug password. It was noted as "look later".

- **What remains:** Re-checked today: the debug-token line now prints only "Debug endpoints are locked ..." (token half closed). Body logging is conditional: full bodies and headers are logged only when the logRequests setting is on (default false), and the first 300 characters of each request body when verbose logging is on. In capture mode the authorization header is "redacted" by keeping its first 15 and last 4 characters. Unknown: whether logRequests/verbose are switched on in Alan's editors (a per-machine setting). Done = confirm both are off on each machine, and decide whether the 15-character prefix should be shortened. This is bridge-internal code, so it needs an explicit ask.
- **Why it matters:** Small privacy improvement for local log files.
- **Risk:** Prompt text can land in editor log files when verbose is on.
- **Timeline:** started 2026-09-26; progressed since 2026-09-30
- **Evidence:** src/server.js line 60 (locked-debug message, no token printed); src/handlers/anthropic.js dumpCapture() (gated on logRequests; slice(0,15)+REDACTED+slice(-4)); [`src/handlers/anthropic.js`](../src/handlers/anthropic.js) (verboseLog of raw.slice(0,300))
- **How this was checked:** Read the three code sites on main; did not read any log file or editor setting. (confidence: medium)

<a id="it-acp-real-fleet"></a>

#### `ACP-REAL-FLEET` · A real multi-instance "fleet" (several Bridge Runner entries with different permissions)

**Parked** · parked on purpose · size S · last touched 2026-09-26

Registering several copies of Bridge Runner in T3, each started with different settings -- for example one that can only read and one that can edit -- so the choice of entry is the choice of permissions.

- **What remains:** A six-instance mock fleet was demonstrated on 2026-08-22; the real version is "a T3 settings exercise" and was deferred unless Alan wants a preserved example file. Related unanswered question from 2026-08-11: should separate entries ("Explore", "Implement") be the tool-permission story instead of toggles? The 08-22 handoff leaned yes (instances as permission scopes) but today exactly one enabled instance exists, launched with shell and edits.
- **Why it matters:** A read-only "Explore" entry would give a low-risk default beside the current shell-and-edits entry.
- **Timeline:** started 2026-08-11; unchanged since 2026-09-30
- **Evidence:** HANDOFF-acp-status-and-recommendations-2026-08-25.md R6; HANDOFF-bridge-runner-acp-2026-08-11.md section 7 question 2; ~/.t3/userdata/settings.json (one enabled acpRegistry_bridge_runner instance)
- **How this was checked:** Counted provider instances by name/driver/enabled flag only. (confidence: high)

<a id="it-acp-question-card-enrich"></a>

#### `ACP-QUESTION-CARD-ENRICH` · Question-card enrichments (several questions at once, free-text "Other")

**Parked** · idea only · waiting on your decision · size M · last touched 2026-08-31

Claude Code's own question card can ask several questions together and lets the person type a free answer. The runner's version asks one multiple-choice question.

- **What remains:** Proposed 2026-08-31 as an optional gap; never started; waits on a yes/no from Alan. Should follow ACP-QUESTION-CARD-GENERIC, because if the generic T3 driver does not show the card at all, enrichment is pointless until that is solved.
- **Question for you:** Do you want richer question cards (multi-question, free-text) -- yes, no, or revisit after confirming the card works on the current T3 provider?
- **Depends on:** ACP-QUESTION-CARD-GENERIC
- **Why it matters:** Modest convenience.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** baseline row ACP-QuestionCardEnrich (entry HANDOFF-session-2026-08-31.md); src/runner/acp/agent.js ask_question payload (single questions array from one tool call)
- **How this was checked:** Did not re-read HANDOFF-session-2026-08-31.md (outside my file list); relied on the baseline row and current code. (confidence: medium)

<a id="it-acp-agent-size"></a>

#### `ACP-AGENT-SIZE` · agent.js is at 948 of the 1,000-line ceiling; measure-memory.js refactor is untested

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-11-30

The repository enforces a rule that no JavaScript file may exceed 1,000 lines. The main ACP translator file is back near that limit.

- **What remains:** src/runner/acp/agent.js: 948 lines today (943 after the 10-17 split; the 11-30 model refresh added lines). The next feature in this file will need another extraction first. Separately, scripts/hosting/measure-memory.js was rewritten on 10-17 to share helpers and has no unit test ("needs a live job"; only a syntax check was run).
- **Why it matters:** Keeps the next ACP slice from tripping the line-count gate.
- **Timeline:** started 2026-10-17; new since 2026-09-30
- **Evidence:** wc -l src/runner/acp/agent.js -> 948; HANDOFF-acp-hosts-images-structure-closed-2026-10-17.md section 3 item 5
- **How this was checked:** wc -l on main today. (confidence: high)

<a id="it-host-maint-record-gap"></a>

#### `HOST-MAINT-RECORD-GAP` · Tonight's successful Standalone check lives only in a private folder; the repo record still says no live reply; machine is not named

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-11-30

Two notes were written about tonight's update. The one in the repository says no model answered. A second note, saved only in a private folder on this laptop, says Standalone did answer later. Neither note in the repository says which of the two laptops it describes.

- **What remains:** docs/bridge-maintenance-2026-11-30.md names installed snapshot ...02-10-32-509Z-7912b2, which does not exist in this Mac's releases folder (9 snapshots here; newest 2026-12-01T04-56-10), and says hosts started from "all stopped", whereas this Mac had Standalone running -- so that record was almost certainly made on the other (2024) laptop and arrived here by pull request #35. The 2020-laptop result is in ~/.bridge-runner/hosting-verification/2026-11-30-macbook-air-standalone-refresh.{md,html}, outside Git. Also local main is 2 commits ahead of origin/main (merge 4345e91 and ledger commit 6b5a5a5), i.e. not pushed. Done = a short dated addendum in the repo naming each machine and its result, and Alan's decision on pushing.
- **Why it matters:** Prevents the next agent from "re-verifying" something already verified, or trusting a record about the wrong machine.
- **Timeline:** started 2026-11-30; new since 2026-09-30
- **Evidence:** ls ~/Library/Application Support/Claude Bridge Lab/releases (9 entries, no 02-10-32 snapshot); installation.json installedAt 2026-12-01T04:56Z, source = playground checkout; git log origin/main..main -> 4345e91, 6b5a5a5
- **How this was checked:** Compared snapshot names and start-state statements; the "other laptop" inference is not stated anywhere explicitly. (confidence: medium)

<a id="it-acp-thread-docs-stale"></a>

#### `ACP-THREAD-DOCS-STALE` · Integration guide and 10-16 handoff still say the VS Code host success is pending

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-11-11

The user-facing guide for choosing a bridge inside T3 and the build record behind it both still say one of the four choices has never been seen working. It was seen working on 2026-11-11.

- **What remains:** docs/t3-bridge-host-integration.md (and .html) section "Verification record and remaining acceptance" says the existing/debug success "require Alan's ordinary bridge to be started" and remains outstanding; HANDOFF-t3-acp-hosts-2026-10-16.md has the same pending row. Neither carries a pointer to docs/vscode-bridge-t3-verification-2026-11-11.md. Two sub-claims in that row are genuinely still unproven: one continuing chat switching from Standalone to the ordinary VS Code host (the 11-11 run used a fresh session per host), and seeing the matching request in VS Code's own bridge diagnostics. docs/t3-code-nightly-setup-2026-09-26.html is correctly bannered as historical.
- **Why it matters:** Small: a one-line banner on each file removes a false "pending".
- **Timeline:** started 2026-10-16; new since 2026-09-30
- **Evidence:** docs/t3-bridge-host-integration.md line 153; HANDOFF-t3-acp-hosts-2026-10-16.md line 86 ("Pending Alan starting the ordinary/debug bridge"); docs/vscode-bridge-t3-verification-2026-11-11.md results table (all four hosts passed, "Each host used a fresh session")
- **How this was checked:** Read the cited lines and the 11-11 method description. (confidence: high)

<a id="it-acp-claude-md-stale"></a>

#### `ACP-CLAUDE-MD-STALE` · CLAUDE.md ACP paragraph is out of date in at least five places (AGENTS.md has no ACP pointer at all)

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-10-17

CLAUDE.md is the file every Claude Code session reads first. Its paragraph about the T3 integration still describes the state of mid-October.

- **What remains:** Stale statements: (1) "Live T3 checks (screenshot drop, VS Code connect-only) remain Alan's" -- VS Code connect-only was verified 2026-11-11 (3b6d9c1); only the screenshot check remains. (2) It presents bin/t3-cursor-shim.sh as the route into T3; the working route since 2026-10-16 is bin/t3-bridge-runner.sh via T3's Local ACP command provider, which CLAUDE.md never names. (3) "effort=auto now survives T3's reasoning normalizer (fork commit 100b3890a, needs a T3 app rebuild)" -- that concerned the retired Cursor-driver route and a commit that cannot be found (see ACP-FORK-AUTO). (4) "first full pass is pending a bridge relaunch (phantom proxy)" -- the bridge has answered many times since; the probe is stalled for other reasons. (5) No mention of docs/vscode-bridge-t3-verification-2026-11-11 or docs/t3-local-acp-diagnosis-2026-10-11. AGENTS.md (what Cursor and Codex read) contains no ACP/T3 pointer, so those seats start with less context. Note CLAUDE.md is a guarded file: edits need Alan's say-so and must pass npm run check:docs.
- **Depends on:** ACP-CURSOR-SHIM-LEGACY, ACP-FORK-AUTO
- **Why it matters:** Every future agent session starts from the right launcher and the right list of remaining checks.
- **Risk:** This repository has a recorded history of stale status in CLAUDE.md misinforming agents on arrival; this is a fresh instance.
- **Timeline:** started 2026-10-17; new since 2026-09-30
- **Evidence:** CLAUDE.md "ACP thread" bullet under Current Work Thread; grep -c t3-bridge-runner CLAUDE.md AGENTS.md -> 0 and 0; README.md -> 1; [`docs/vscode-bridge-t3-verification-2026-11-11.md`](../docs/vscode-bridge-t3-verification-2026-11-11.md) (VS Code host verified through visible T3)
- **How this was checked:** Compared the CLAUDE.md paragraph line by line against the 10-11, 10-16, 11-11 and 11-30 records and grep counts. (confidence: high)

<a id="it-host-installer-zip-stale"></a>

#### `HOST-INSTALLER-ZIP-STALE` · Portable installer ZIP in ~/Applications is the 2026-09-26 build; the guide still points to it

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-09-27

To install the hosts on another Mac, the guide says to copy a ZIP file. That ZIP was made on 2026-09-26 and contains the code as it was then.

- **What remains:** Claude-Bridge-Installer-2026-09-26.zip (163 files) predates host selection (10-16), the structure closure (10-17), the Keychain fix (11-11) and three client-version refreshes. docs/bridge-hosting-guide.md still names it as "the portable installer bundle supplied with this task"; the alternative it mentions (run Install from an up-to-date checkout) is the one that is actually current. Also 9 dated release snapshots have accumulated under Application Support with no pruning rule. Done = delete or regenerate the ZIP and reword the guide to prefer "pull the repo, run Install".
- **Why it matters:** Avoids installing two-month-old bridge code on a machine by following the guide literally.
- **Risk:** Installing the old ZIP would put an outdated client-version label and pre-fix Keychain lookup on that machine.
- **Timeline:** started 2026-09-26; existed on 2026-09-30 but not listed then
- **Evidence:** ls ~/Applications/Claude Bridge Lab Transfer (ZIP dated Sep 26); docs/bridge-hosting-guide.md lines 86-88; releases folder count = 9
- **How this was checked:** Listed the Transfer folder and ZIP file count; read the guide section. (confidence: high)

<a id="th-safety-hs01-gates"></a>

### Shell safety (HS-01), test integrity and the automatic gates

_32 items: 9 needs you, 2 in flight, 7 open, 9 parked, 3 dropped, 2 housekeeping_

The newest safety work: closing case-variant spellings of protected files (HS-01), making each shell command run in its own process, and the November pass that turned six recurring mistake types into automatic checks.

> **Maturity:** Active as recently as tonight and well tested. Its paperwork lags: HS-01 has no handoff or review, and known leftover command shapes await an accept-or-tighten decision.

| Item                                                     | Title                                                                                                                                     | Status                                      | Waiting on       | Size    | Last touched |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------------- | ------- | ------------ |
| [`PR-REVIEW-QUOTA`](#it-pr-review-quota)                 | Two of the three automated pull-request reviewers have been skipping every review for lack of quota                                       | Needs you: awaiting your decision           | your decision    | S       | 2026-11-30   |
| [`PS-REVIEW-UNPUBLISHED`](#it-ps-review-unpublished)     | Cursor's review of the single-use shell change exists only on an unpushed local branch                                                    | Needs you: awaiting your action             | an action by you | S       | 2026-11-30   |
| [`HS01-SCANNER-RESIDUALS`](#it-hs01-scanner-residuals)   | Known shell-command shapes that still read a protected file when shell is enabled                                                         | Needs you: awaiting your decision           | your decision    | M       | 2026-11-12   |
| [`PS-OPEN-1`](#it-ps-open-1)                             | A command that makes Bash exit runs twice on the fast path                                                                                | Needs you: awaiting your decision           | your decision    | S       | 2026-11-12   |
| [`PS-OPEN-2`](#it-ps-open-2)                             | A command can misreport its own exit status by printing the end-of-output marker                                                          | Needs you: awaiting your decision           | your decision    | S       | 2026-11-12   |
| [`PS-OPEN-4`](#it-ps-open-4)                             | The fast shell is never exercised across the whole test suite; two tests fail when the flag is exported                                   | Needs you: awaiting your decision           | your decision    | S       | 2026-11-12   |
| [`CI-NOT-REQUIRED`](#it-ci-not-required)                 | The new GitHub check runs on every push but nothing requires it to pass                                                                   | Needs you: awaiting your decision           | your decision    | S       | 2026-11-11   |
| [`HOOK-STATE-OTHER-CLONES`](#it-hook-state-other-clones) | Other copies of the repository lose their Cursor hook counters on the next pull                                                           | Needs you: awaiting your action             | an action by you | S       | 2026-11-11   |
| [`PR-26`](#it-pr-26)                                     | Open pull request #26 (2026-08-30): code half superseded by #33; one unique unmerged piece remains                                        | Needs you: awaiting your decision           | your decision    | S       | 2026-08-31   |
| [`PS-M1-TEST-GAP`](#it-ps-m1-test-gap)                   | BASH_ENV fix landed tonight, but the end-to-end regression test the review asked for was not built; the fix itself is not Cursor-reviewed | In flight: awaiting review                  | agent work       | S       | 2026-11-30   |
| [`HS01-REVIEW-DEBT`](#it-hs01-review-debt)               | HS-01 fix (pull request #33) has no handoff file and no Cursor invariant review; its review threads were left unresolved                  | In flight: awaiting review                  | a Cursor review  | M       | 2026-11-04   |
| [`PS-FLAG-FATE`](#it-ps-flag-fate)                       | The fast shell is still an undocumented-in-the-builder, opt-in experiment whose name no longer matches what it does                       | Open: immature prototype                    | your decision    | M       | 2026-11-30   |
| [`PS-LINUX-BASH`](#it-ps-linux-bash)                     | Start-up-file behaviour was measured only on macOS Bash 3.2; BASHOPTS and ENV on newer Linux Bash were never checked                      | Open: open, not started                     | agent work       | S       | 2026-11-30   |
| [`PS-LOW-2`](#it-ps-low-2)                               | Low #2: a timed-out command's child process keeps running after the shell is killed                                                       | Open: open, not started                     | agent work       | S       | 2026-11-30   |
| [`CI-COVERAGE-GAPS`](#it-ci-coverage-gaps)               | What the GitHub check does not run: golden evaluations, the ripgrep search backend, macOS-only and case-alias tests                       | Open: open, not started                     | agent work       | S       | 2026-11-11   |
| [`ESLINT-DEAD-CONFIG`](#it-eslint-dead-config)           | Two ESLint configuration files; the old one is unused by npm but is what a bare 'eslint' command picks up                                 | Open: open, not started                     | agent work       | S       | 2026-11-11   |
| [`FG-M4-RUNTIME-SKIPS`](#it-fg-m4-runtime-skips)         | The skip register counts only one spelling of 'skip'; two run-time skips are outside it                                                   | Open: open, not started                     | agent work       | S       | 2026-11-11   |
| [`MUTATION-MANUAL`](#it-mutation-manual)                 | The mutation check is manual, small, and does not cover the newest safety code                                                            | Open: open, not started                     | agent work       | M       | 2026-11-11   |
| [`FG-R2-HC-PROMPTS`](#it-fg-r2-hc-prompts)               | Round-two 'hypothetical change' prompts HC-2 to HC-5 were never run against the guards                                                    | Parked: idea only                           | nothing (parked) | M       | 2026-11-30   |
| [`AGENT-DOCS-HEURISTICS`](#it-agent-docs-heuristics)     | The agent-instruction checker has two known blind spots                                                                                   | Parked: parked on purpose                   | nothing (parked) | S       | 2026-11-11   |
| [`LINT-RULE-LIMITS`](#it-lint-rule-limits)               | The raw-permission-flag lint rule checks direct spellings only, not copies of the context object                                          | Parked: parked on purpose                   | nothing (parked) | M       | 2026-11-11   |
| [`PC-F4`](#it-pc-f4)                                     | Convention that safety fixes travel as standalone, accurately titled commits is still only a note                                         | Parked: parked on purpose                   | nothing (parked) | S       | 2026-11-11   |
| [`WINDOWS-UNTESTED`](#it-windows-untested)               | Nothing has ever been run on native Windows                                                                                               | Parked: idea only                           | nothing (parked) | M       | 2026-11-11   |
| [`HS01-COMPAT-COSTS`](#it-hs01-compat-costs)             | HS-01 scanner now refuses some harmless commands (accepted compatibility cost)                                                            | Parked: parked on purpose                   | nothing (parked) | unknown | 2026-11-04   |
| [`SEC-KNOWN-LIMITS`](#it-sec-known-limits)               | Two 'known limitations' in SECURITY.md that are unresolved by design                                                                      | Parked: parked on purpose                   | nothing (parked) | unknown | 2026-10-29   |
| [`FG-TOKEN-ESTIMATE`](#it-fg-token-estimate)             | Token estimation is only tested against itself                                                                                            | Parked: idea only                           | nothing (parked) | M       | 2026-08-07   |
| [`FG-WIRE-FIXTURES`](#it-fg-wire-fixtures)               | Recorded-wire-fixture harness for the model transport (idea from the audit, never started)                                                | Parked: idea only                           | nothing (parked) | L       | 2026-08-07   |
| [`SEC-ACCEPT-3`](#it-sec-accept-3)                       | Accepted risk 3: --no-network is a best-effort guard, not real network isolation                                                          | Dropped: retired by decision                | nothing (parked) | unknown | 2026-11-30   |
| [`SEC-ACCEPT-2`](#it-sec-accept-2)                       | Accepted risk 2: enabled shell runs with the full authority of the user account                                                           | Dropped: retired by decision                | nothing (parked) | unknown | 2026-11-12   |
| [`SEC-ACCEPT-1`](#it-sec-accept-1)                       | Accepted risk 1: the local model endpoint needs no password (to be revisited before any broader use)                                      | Dropped: retired by decision                | your decision    | S       | 2026-08-10   |
| [`DOC-STALE-SHELL-AND-N1`](#it-doc-stale-shell-and-n1)   | Instruction and threat-model documents still carry closed or superseded status lines in this slice                                        | Housekeeping: stale or contradictory record | agent work       | S       | 2026-11-30   |
| [`SEC-POLICY-STALE-SCOPE`](#it-sec-policy-stale-scope)   | SECURITY.md's owner confirmation is dated 2026-08-10 and its scope list predates the newer surfaces                                       | Housekeeping: stale or contradictory record | your decision    | S       | 2026-10-29   |

<a id="it-pr-review-quota"></a>

#### `PR-REVIEW-QUOTA` · Two of the three automated pull-request reviewers have been skipping every review for lack of quota

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-30

Three automated reviewers are attached to pull requests: Codex, Claude and Copilot. On every recent safety pull request the Claude and Copilot reviewers posted only 'review skipped, no quota'. The Codex reviewer is the only one that actually ran.

- **What remains:** Pull request #33: Copilot skipped five times (2026-10-29 to 2026-11-04). #34: Claude skipped (extra-usage balance too low), Copilot skipped. #36: Claude skipped (no extra usage available), Copilot skipped. #26: Copilot skipped. Codex ran on #33 (3 findings at the first commit), #34 (none) and #36 (none). The Cursor review of #34 found a Medium that the Codex check missed.
- **Question for you:** Keep the Claude and Copilot pull-request reviewers attached (and fund them), or remove them so a skipped review is not mistaken for a passed one?
- **Why it matters:** Clarifies how much independent review a merged pull request has really had.
- **Risk:** A pull request page showing three reviewers reads as more scrutiny than occurred.
- **Timeline:** started 2026-08-31; new since 2026-09-30
- **Evidence:** gh pr view 33 / 34 / 36 / 26 (review bodies)
- **How this was checked:** Read the review lists of four pull requests. (confidence: high)

<a id="it-ps-review-unpublished"></a>

#### `PS-REVIEW-UNPUBLISHED` · Cursor's review of the single-use shell change exists only on an unpushed local branch

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-11-30

Cursor (the reviewing agent) wrote a review of the 2026-11-12 shell change. That review file was never added to the main line of history: tonight it was saved as one commit on a side branch that exists only on this Mac. The main instructions file still tells every agent the change is 'not yet Cursor-reviewed'.

- **What remains:** Commit f86d073 (2026-11-30 20:21) on local-only branch codex/local-cursor-shell-review-2026-11-12 adds HANDOFF-persistent-shell-single-use-thermo-nuclear-2026-11-12.md, rewrites the banner of HANDOFF-persistent-shell-single-use-2026-11-12.md, and changes the CLAUDE.md pointer to 'build record + Cursor review'. The branch has no remote copy and is not in any worktree; it is 1 commit ahead of main (parent 74f0014). Done = that commit merged (or cherry-picked) to main and pushed, or an explicit decision to drop it. If merged as-is, its banner sentence 'A BASH_ENV startup file still carries state across fast-path calls (Medium)' is already out of date because caee12c fixed that three minutes later, so the banner needs one more line.
- **Question for you:** Should the preserved Cursor review commit (f86d073) be merged into main and pushed, with a one-line note that Medium #1 was fixed in caee12c (pull request #36)? Options: (a) merge and annotate, (b) leave it on the side branch, (c) delete it.
- **Why it matters:** Puts the only independent review of this safety change where the other agents can read it; removes a false 'not reviewed' statement from the auto-loaded instructions.
- **Risk:** A local-only branch is lost if the folder is deleted or the machine is replaced. Until merged, agents reading main will treat the shell change as unreviewed and may redo the review.
- **Timeline:** started 2026-11-12; new since 2026-09-30
- **Evidence:** git log --all (HANDOFF-persistent-shell-single-use-thermo-nuclear-2026-11-12.md -> only f86d073); git branch --contains f86d073 -> codex/local-cursor-shell-review-2026-11-12 only; no origin/ ref; CLAUDE.md on main, Current Work Thread: 'Landed runner code, not yet Cursor-reviewed'; git diff main f86d073 (CLAUDE.md HANDOFF-persistent-shell-single-use-2026-11-12.md)
- **How this was checked:** Listed tracked files on main (review file absent), read the file via git show f86d073, checked branch containment and remote refs. (confidence: high)

<a id="it-hs01-scanner-residuals"></a>

#### `HS01-SCANNER-RESIDUALS` · Known shell-command shapes that still read a protected file when shell is enabled

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-12

When Alan enables shell access, a scanner reads each command's text and refuses ones that name protected files. The scanner is a pattern matcher, not a full shell interpreter, so some indirect spellings still get through. These were recorded during the HS-01 reviews and deliberately left alone.

- **What remains:** Named residual shapes with no regression test and no fix: (1) variable or function indirection inside one command, for example f=vault/ID_RSA; cat $f (build record section 7 item 3: 'returns the fixture in the default mode too'); (2) a subshell in parentheses, (cat .netrc) -- the word becomes '.netrc)' and misses the end-anchored rule (Opus review, 'leak on both main and the PR'); (3) echo id_rsa | xargs cat (same source); (4) shell options hidden inside a further quoted command, nested shopt code, and dynamically constructed commands (threat model); (5) wildcards inside nested shell code are not expanded by the raw scan (threat model); (6) 'historical unscanned verbs' (pull request #33 scope note). grep shows neither 'xargs' nor '(cat' in hs01-review-regressions.test.js. Done would be either a fail-closed rule for each cheap case ((2) and (3) look cheap), or one written owner decision that these fall under SECURITY.md accepted limitation 2 (explicit shell = local-account authority).
- **Question for you:** For the listed leftover shapes: (a) close the two cheap ones (parenthesised subshell, xargs) and accept the rest in writing, (b) accept all of them under the existing 'shell has local-account authority' decision, or (c) stop growing the text scanner and move to an operating-system sandbox for shell instead?
- **Why it matters:** Either a tighter scanner or, more usefully, a clear statement that the scanner is a courtesy check and the real boundary is something else.
- **Risk:** With --allow-shell on, a model can read deny-listed files by these spellings. Output still passes the redaction boundary, which masks recognised secret formats but not arbitrary file content.
- **Timeline:** started 2026-11-03; new since 2026-09-30
- **Evidence:** gh pr view 33 (Opus review 'Out of scope, recorded so nobody re-discovers them as new'); HANDOFF-persistent-shell-single-use-2026-11-12.md section 7 item 3; docs/threat-model.md lines 18-31 ('best-effort guard, not a complete shell parser'); grep xargs / '(cat' in test/runner/hs01-review-regressions.test.js -> none
- **How this was checked:** Read review text; grepped the regression test for the two concrete shapes. (confidence: high)

<a id="it-ps-open-1"></a>

#### `PS-OPEN-1` · A command that makes Bash exit runs twice on the fast path

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-12

On the optional fast shell, if a command ends the shell itself (for example it finishes with 'exit 0', or has a syntax error), the runner does not see its normal end-of-output marker, assumes the fast path failed, and runs the whole command a second time with the ordinary launcher. A command with side effects, such as appending a line to a file, therefore happens twice.

- **What remains:** Recorded as 'left open on purpose' item 1 in the build record and confirmed by the Cursor review as pre-existing (bash.js fallback on shell_exited_before_sentinel). No test pins it, no fix designed. Done would be either: detect 'shell exited after starting the command' and do not retry, or record this as an accepted behaviour of an experimental flag.
- **Question for you:** Fix the double run on the fast shell (do not retry a command once it has started), or accept it as a known quirk of an opt-in experimental path?
- **Depends on:** PS-FLAG-FATE
- **Why it matters:** Correctness of the fast path for commands with side effects.
- **Risk:** Silent duplicate writes when the flag is on.
- **Timeline:** started 2026-11-12; new since 2026-09-30
- **Evidence:** HANDOFF-persistent-shell-single-use-2026-11-12.md section 7 item 1: 'Each of these needs an Alan decision before anyone builds toward it.'; Cursor review 'Not bugs' bullet 2 (double side effect confirmed)
- **How this was checked:** Read both records; no later commit touches the fallback (git log on persistent-shell.js shows only d264b49 and caee12c since May). (confidence: high)

<a id="it-ps-open-2"></a>

#### `PS-OPEN-2` · A command can misreport its own exit status by printing the end-of-output marker

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-12

The fast shell knows a command has finished when it sees a special marker line. A command that prints that marker itself can make the runner believe it finished successfully and cut off its real output.

- **What remains:** Build record section 7 item 2; Cursor review lists it under 'not bugs' (late output no longer reaches the next call since d264b49). The marker is a fixed prefix plus a counter, so it is guessable. Done would be a per-process random marker, or an explicit accept.
- **Question for you:** Harden the end-of-output marker (random per process) or accept the limitation for an experimental opt-in path?
- **Depends on:** PS-FLAG-FATE
- **Why it matters:** Small: output integrity on an opt-in path.
- **Risk:** A model-written command could hide its own failure from the transcript when the flag is on.
- **Timeline:** started 2026-11-12; new since 2026-09-30
- **Evidence:** HANDOFF-persistent-shell-single-use-2026-11-12.md section 7 item 2; Cursor review 'Not bugs' bullet 3
- **How this was checked:** Read both records; no code change since. (confidence: high)

<a id="it-ps-open-4"></a>

#### `PS-OPEN-4` · The fast shell is never exercised across the whole test suite; two tests fail when the flag is exported

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-12

The optional fast shell is only tested by its own two test files. If the whole suite is run with the fast shell switched on, one HS-01 test fails because it counts launches of the ordinary launcher, and one network-proxy test fails on machines whose environment already holds a local proxy setting. Neither the local 'npm test' nor the GitHub checks ever switch the flag on.

- **What remains:** Build record section 7 item 4: with BRIDGE_RUNNER_PERSISTENT_SHELL=1, test/runner/hs01-review-regressions.test.js 'allows Bash dollar-quoted scripts...' gets 0 launches where it expects 6 (the spy wraps spawnSync; the fast path uses spawn). The Cursor review adds that bash.test.js 'does not set http_proxy when noNetwork is false' failed in the reviewer's environment even with the flag off, because http_proxy already contained 127.0.0.1 -- an environment-dependent test. Done would be: a second CI pass (or matrix leg) with the flag on, and the two tests made independent of launcher and ambient proxy settings; or a decision that the flag is not worth a second pass.
- **Question for you:** Add a second automated test pass with the fast shell switched on (and fix the two launcher-specific tests), or leave the fast shell covered only by its own files?
- **Depends on:** PS-FLAG-FATE
- **Why it matters:** Would show whether the 1,400-test safety suite also holds on the fast path, not only on the default one.
- **Risk:** The HS-01 scanner guarantees are only proven for the default launcher.
- **Timeline:** started 2026-11-12; new since 2026-09-30
- **Evidence:** HANDOFF-persistent-shell-single-use-2026-11-12.md section 7 item 4; Cursor review 'This review already ran' paragraph: 140 pass, 2 fail with the flag; [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) (no env block)
- **How this was checked:** Read ci.yml and both records; did not run the suite (rule). (confidence: high)

<a id="it-ci-not-required"></a>

#### `CI-NOT-REQUIRED` · The new GitHub check runs on every push but nothing requires it to pass

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-11

Since 2026-11-11 GitHub automatically runs lint, the documentation checks, formatting, the full test suite and the Starlark suite on every push and pull request (continuous integration, CI). GitHub is not configured to block anything when that run fails, and agents normally push straight to main, so a failing run is only a notice after the fact.

- **What remains:** gh api .../branches/main/protection returns 404 'Branch not protected'. The 2026-11-11 history shows the consequence: main carried a red run (42985886672, then 42988758079) until a2a0a7e. HE-02 in the harness review asked for a 'mandatory deterministic CI gate'; the workflow half landed in 0659333 and is pinned by FG-G13; the 'mandatory' half is a repository setting no agent can or should change unbidden.
- **Question for you:** Should GitHub require the CI run to pass before changes reach main? Options: (a) leave it advisory (simplest for a one-person lab; a red main is possible), (b) switch on branch protection requiring the 'Lint, Docs, Format, and Tests' check, which forces work through pull requests, (c) keep direct pushes but add a rule that agents must watch the run to green before handing off.
- **Why it matters:** Decides whether 'CI is green' is a guarantee or a habit.
- **Risk:** Option (b) changes the daily workflow for all three agents (no more direct pushes).
- **Timeline:** started 2026-07-28; progressed since 2026-09-30
- **Evidence:** gh api repos/.../branches/main/protection -> 404 Branch not protected; [`.github/workflows/ci.yml`](../.github/workflows/ci.yml); test/runner/false-green-suite-integrity.test.js:334 FG-G13; HANDOFF-correct-mistake-classes-2026-11-11.md section 5 (red CI on main)
- **How this was checked:** Queried branch protection read-only; read ci.yml and FG-G13. (confidence: high)

<a id="it-hook-state-other-clones"></a>

#### `HOOK-STATE-OTHER-CLONES` · Other copies of the repository lose their Cursor hook counters on the next pull

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-11-11

Two small machine-generated files that Cursor uses to count things were removed from Git's tracking on 2026-11-11 because they kept being committed by accident. Any other copy of the repository (for example the 2020 laptop) will have those files deleted, or hit a conflict, the next time it pulls.

- **What remains:** 0659333 ran git rm --cached on .cursor/hooks/state/\*.json; FG-G11 keeps them untracked. The review classed counter regeneration as 'a follow-up concern'. No record that the other machine has pulled since.
- **Why it matters:** None beyond avoiding a surprise on the other machine.
- **Risk:** A locally modified copy can make the pull stop with a conflict.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** HANDOFF-correct-mistake-classes-2026-11-11.md section 4 item 6; HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md section 7
- **How this was checked:** Read both handoffs; the other machine cannot be inspected from here. (confidence: medium)

<a id="it-pr-26"></a>

#### `PR-26` · Open pull request #26 (2026-08-30): code half superseded by #33; one unique unmerged piece remains

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-08-31

A pull request is a GitHub request to merge one branch into another. Number 26 was Codex's first attempt at the HS-01 fix, bundled with edits to the team charter and a refresh of the long-term capability roadmap. It was never merged and is still open, three months old.

- **What remains:** Branch codex/hs01-charter-roadmap-refresh, one commit 2f1cc67, 13 files, now 111 commits behind main. Disposition of its three parts: (1) HS-01 code (safety.js, shell-policy.js, tests, mutation-check anchor, SECURITY.md line) -- superseded by pull request #33, which rewrote the same files far more thoroughly; (2) charter and Codex-brief-template edits -- superseded: equivalent reconciliations landed directly on main the next day as 7ae0cdd and dd166b6, with different wording (main still says 'One agent in the checkout at a time'; the PR says 'One writer ... read-only review may overlap; a GitHub push is separate and remains Alan-gated'), and its Learned-block rewording would now fail the mirror check against today's text; (3) docs/runner-expansion-roadmap.md refresh (252 changed lines, 'against the 20-tool, 78-flag runtime') -- UNIQUE and unmerged: main's copy of that file was last touched 2026-06-29. The only review on the PR is a Copilot quota notice.
- **Question for you:** Close pull request #26? Options: (a) close it outright (code and charter parts already landed in other forms; the roadmap refresh is three months stale), (b) close it but ask an agent to redo the roadmap refresh against today's runtime, (c) also adopt its charter nuance that read-only review may overlap with another agent's editing.
- **Why it matters:** Removes a stale open request; decides whether the capability roadmap (untouched since June) is still a living document.
- **Risk:** Merging it now would conflict in at least CLAUDE.md, AGENTS.md, threat-model.md, shell-policy.js and would regress the HS-01 scanner.
- **Timeline:** started 2026-08-30; progressed since 2026-09-30
- **Evidence:** gh pr view 26 (OPEN, 408+/194-, 13 files); git show --stat origin/codex/hs01-charter-roadmap-refresh; git log 915ea89..main (docs/runner-expansion-roadmap.md -> no commits); 7ae0cdd 2026-08-31 'docs: reconcile charter relay rules', dd166b6 'tighten Codex brief template'; 5690eec (#33) merged 2026-11-04
- **How this was checked:** Compared the branch's file list against commits on main since the merge base; read the charter and Learned-block hunks. (confidence: high)

<a id="it-ps-m1-test-gap"></a>

#### `PS-M1-TEST-GAP` · BASH_ENV fix landed tonight, but the end-to-end regression test the review asked for was not built; the fix itself is not Cursor-reviewed

**In flight** · awaiting review · waiting on agent work · size S · last touched 2026-11-30

The review found that a start-up file named by an operating-system setting called BASH_ENV let one permitted shell command change the behaviour of the next one. Tonight's fix removes that setting before starting the shell. The test added with it checks only that the setting is absent; it does not replay the actual attack through the runner's permission gates as the review specified.

- **What remains:** caee12c (pull request #36, merged 2026-11-30) deletes BASH_ENV and ENV from a copy of the environment in PersistentShell.\_spawn and adds one unit test in test/runner/persistent-shell.test.js using paths to files that do not exist. Not done: (1) the review's prescribed test in test/runner/persistent-shell-cross-call.test.js -- point BASH_ENV at a real fixture file, prove with a direct /bin/bash oracle that the machine would leak, then run the dotglob / cd vault / proxy-unset sequences through execute and executeForce and assert no marker, no '.netrc', proxy still 127.0.0.1:1 (grep shows the cross-call file still never mentions BASH_ENV); (2) any Cursor invariant review of caee12c -- pull request #36 got only the automated Codex check (no findings); the Claude and Copilot reviewers were skipped for quota; (3) a full local test run -- the pull request body says the full local and Starlark suites 'encountered sandbox restrictions' and relied on the GitHub run (which passed on caee12c and on merge 6d0fd9e); (4) a dated handoff for #36 -- none exists.
- **Depends on:** PS-REVIEW-UNPUBLISHED
- **Why it matters:** Turns a plausible fix into a proven one: the oracle test would fail on a machine where the leak is not reproducible, so it cannot pass vacuously.
- **Risk:** Low. The fast shell is off unless BRIDGE_RUNNER_PERSISTENT_SHELL=1 is set, and the attack also needed BASH_ENV already set in the parent environment.
- **Timeline:** started 2026-11-12; new since 2026-09-30
- **Evidence:** [`caee12c`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/caee12c) (src/runner/tools/persistent-shell.js lines 93-103 delete env.BASH_ENV / env.ENV); test/runner/persistent-shell.test.js:43 'keeps startup-file variables out of the pre-started Bash environment'; grep BASH_ENV test/runner/persistent-shell-cross-call.test.js -> no match; gh pr view 36 (Claude review skipped (no usage), Copilot skipped (quota), Codex: no findings); gh run list (CI success on caee12c and 6d0fd9e)
- **How this was checked:** Read the caee12c diff, grepped both shell test files, read pull request #36 metadata and CI run list. (confidence: high)

<a id="it-hs01-review-debt"></a>

#### `HS01-REVIEW-DEBT` · HS-01 fix (pull request #33) has no handoff file and no Cursor invariant review; its review threads were left unresolved

**In flight** · awaiting review · waiting on a Cursor review · size M · last touched 2026-11-04

HS-01 was the finding that a protected file name written in capitals (ID_RSA) slipped past the runner's deny rules. It was fixed in four commits by Codex, reviewed twice on GitHub (an automated Codex check and a Claude Opus review at Alan's request), and merged on 2026-11-04. Unlike every other safety change, it left no dated handoff file in the repository and never received the Cursor review the team charter asks for.

- **What remains:** Commits 46408a4, 7ebc172 (answering the automated check's three findings), 6d3dd27 (answering the Opus review's findings 1, 2, 4), d8e1a24 (finding 3), 65084ef (three further findings A/B/C), merged as 5690eec. Evidence of closure for each named finding exists in test/runner/hs01-review-regressions.test.js (the fourteen regression shapes and five wildcard shapes are present as test data). What is missing: (1) a HANDOFF-\*.md recording the result, 'not bugs', and residuals -- the only record is the pull request text on GitHub; (2) a Cursor invariant review of the merged range; (3) explicit resolution of the GitHub review threads (replies say 'Leaving this thread unresolved'; the Codex summary comment still records has_unresolved_findings:true for 46408a4); (4) who reviewed 65084ef -- no review is recorded after 2026-11-03.
- **Why it matters:** A written 'not bugs' list for the shell scanner would stop later agents from re-finding the same accepted limits; a Cursor pass is the charter's check on about 900 added lines of safety code.
- **Risk:** The record of what the scanner does and does not promise lives on GitHub and in one paragraph of the threat model. shell-policy.js grew by several hundred lines without the charter's independent review.
- **Timeline:** started 2026-08-07; progressed since 2026-09-30
- **Evidence:** gh pr view 33 (reviews: Codex bot 2026-10-29, Opus review 2026-11-03, replies 'Addressed in 6d3dd27 ... Leaving this thread unresolved'); ls HANDOFF-\* | grep -i hs01 -> only the persistent-shell follow-up; test/runner/hs01-review-regressions.test.js lines 244-256 (finding-1 shapes present); SECURITY.md line 96 (case-insensitive matching recorded as an invariant)
- **How this was checked:** Read pull request #33 body, reviews and inline comments via gh; searched the repo root and docs for an HS-01 handoff. (confidence: high)

<a id="it-ps-flag-fate"></a>

#### `PS-FLAG-FATE` · The fast shell is still an undocumented-in-the-builder, opt-in experiment whose name no longer matches what it does

**Open** · immature prototype · waiting on your decision · size M · last touched 2026-11-30

The fast shell was added in May 2026 to save start-up time by keeping one shell alive. Since 2026-11-12 it deliberately keeps nothing alive between commands, but the file, the class and the switch (BRIDGE_RUNNER_PERSISTENT_SHELL) still say 'persistent'. It is switched on by an environment variable, not a normal runner flag, and does not appear in the command builder page.

- **What remains:** Measured benefit: about 10.5 ms -> 0.7 ms per command (median of 40 'true' commands). Open review debt on it: PS-M1-TEST-GAP, PS-LOW-2, PS-OPEN-1, PS-OPEN-2, PS-OPEN-4, PS-LINUX-BASH. No record states whether the path should become the default, stay opt-in, be renamed, or be removed. The naming was called deliberate ('to avoid churn') in the build record.
- **Question for you:** What is the fast shell's future: (a) keep as an opt-in experiment and finish its review items, (b) remove it (about 10 ms saved per command; five open findings), (c) rename it to say 'pre-started', or (d) work toward making it the default launcher?
- **Why it matters:** Decides whether six small follow-ups are worth doing at all. Removing the path would delete them in one step.
- **Risk:** An experimental path that almost nobody runs still has to be reasoned about in every shell-safety review.
- **Timeline:** started 2026-05-24; existed on 2026-09-30 but not listed then
- **Evidence:** 29c8dee 2026-05-24 'land persistent-shell module (unwired)'; [`src/runner/tools/persistent-shell.js:290`](../src/runner/tools/persistent-shell.js) (enabled only by env var); grep PERSISTENT_SHELL docs/command-builder.html -> none; HANDOFF-persistent-shell-single-use-2026-11-12.md section 4 timing
- **How this was checked:** Grepped for the switch in src, bin, README, command builder. (confidence: medium)

<a id="it-ps-linux-bash"></a>

#### `PS-LINUX-BASH` · Start-up-file behaviour was measured only on macOS Bash 3.2; BASHOPTS and ENV on newer Linux Bash were never checked

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-30

Every measurement behind the shell review and tonight's fix was made on this Mac, whose Bash is version 3.2 from 2007. Newer Bash (the kind on Linux, including the GitHub test machines) has an extra setting called BASHOPTS that can switch shell options on at start-up. Nobody has checked whether that opens a third channel.

- **What remains:** Cursor review 'Not bugs' bullet: 'BASHOPTS=dotglob did nothing on Bash 3.2.57 ... re-check it on the Linux CI Bash before treating it as a third channel.' ENV was stripped defensively without a reproduction. The new unit test asserts only BASH_ENV and ENV. Done = one probe on Bash 5 (a CI-only test is enough) showing whether inherited BASHOPTS / SHELLOPTS change globbing in the pre-started shell, and stripping them if so.
- **Why it matters:** Closes the remaining 'state inherited at start-up' question for the fast path on the platform CI actually runs.
- **Risk:** Unknown until measured; opt-in path only.
- **Timeline:** started 2026-11-12; new since 2026-09-30
- **Evidence:** Cursor review 'Not bugs' BASHOPTS bullet; [`test/runner/persistent-shell.test.js:43-65`](../test/runner/persistent-shell.test.js) (asserts BASH_ENV and ENV only)
- **How this was checked:** Read the review and the landed test; no Linux probe exists in test/. (confidence: medium)

<a id="it-ps-low-2"></a>

#### `PS-LOW-2` · Low #2: a timed-out command's child process keeps running after the shell is killed

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-30

When a shell command runs past its time limit on the optional fast path, the runner kills the shell but not the program the shell started. A long sleep or an endless loop keeps running in the background after the runner reports 'timed out'.

- **What remains:** Cursor review Low #2, not addressed by caee12c: grep for 'detached' and 'process.kill' in src/runner/tools/persistent-shell.js returns nothing. Reproduced by the reviewer with 'sleep 25' and a 400 ms timeout. Prescribed fix: spawn Bash with detached:true so it leads its own process group, and on the SIGKILL cutoff path only, signal the group with process.kill(-child.pid,'SIGKILL'); keep the success-path SIGTERM aimed at the Bash pid; add a test that times out 'sleep 30' and asserts that pid is gone. The file header (line 35-36) still says a 'hung or runaway command cannot starve or OOM the runner', which overclaims. The review orders this after Medium #1 and warns that a mistake signals the runner's own process group.
- **Depends on:** PS-M1-TEST-GAP
- **Why it matters:** Makes the timeout promise true on the fast path. Does the default launcher have the same behaviour? Not measured by the review; worth checking in the same slice.
- **Risk:** Doing it wrong (negative pid without detached:true) kills the runner itself. Leaving it: stray processes after timeouts, only on the opt-in path.
- **Timeline:** started 2026-11-12; new since 2026-09-30
- **Evidence:** f86d073:HANDOFF-persistent-shell-single-use-thermo-nuclear-2026-11-12.md (Low #2); [`src/runner/tools/persistent-shell.js`](../src/runner/tools/persistent-shell.js) (no 'detached', no process.kill; line 36 header claim)
- **How this was checked:** Grepped the module on main after caee12c. (confidence: high)

<a id="it-ci-coverage-gaps"></a>

#### `CI-COVERAGE-GAPS` · What the GitHub check does not run: golden evaluations, the ripgrep search backend, macOS-only and case-alias tests

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-11

The automated GitHub run uses an Ubuntu Linux machine. Three tests quietly skip there, and one whole check (the nine scripted 'golden' agent runs) is not in the workflow at all.

- **What remains:** (1) 'npm run runner:eval' (9 cases, 27 checklist predicates) is not a CI step; only golden-eval.test.js unit tests run. (2) Ubuntu skips recorded on 2026-11-11: one macOS service-management test, the on-disk case-alias test (volume is case-sensitive), and the rg (ripgrep) backend of search_text because ripgrep is not installed on the runner -- so the search backend this Mac actually uses is never tested in CI; installing ripgrep in the workflow is a one-line fix. (3) No macOS leg, so the launchctl test and the real case-alias test only ever run on this Mac. (4) No Windows leg; native Windows has never been run (stated in three handoffs). (5) The Starlark suite depends on a Go build that first ran in CI on 2026-11-11.
- **Why it matters:** Cheap widening of what 'green' means; the ripgrep line alone restores coverage of the default search path.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) (steps: lint, check:docs, format:check, npm test, test:starlark); HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md section 8 'Ubuntu skip reasons'; test/runner/hs01-review-regressions.test.js:180 t.skip(backend unavailable)
- **How this was checked:** Read ci.yml, grepped skips, read the recorded Ubuntu result. (confidence: high)

<a id="it-eslint-dead-config"></a>

#### `ESLINT-DEAD-CONFIG` · Two ESLint configuration files; the old one is unused by npm but is what a bare 'eslint' command picks up

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-11

ESLint is the tool that checks JavaScript for mistakes (lint). The repository has two settings files for it. 'npm run lint' names the newer one explicitly. The older one, from April, lacks the rule that forbids reading raw permission flags, and it is the one ESLint finds by default when someone runs it without naming a file.

- **What remains:** eslint.config.js (2026-04-26, ES-module syntax, never edited since) vs eslint.config.cjs (holds runner/no-raw-authority-flags since a2a0a7e). package.json scripts pass --config eslint.config.cjs. This already caused a failure: during the 2026-11-11 correction 12 syntax-rule tests failed because automatic discovery loaded eslint.config.js. Editors (VS Code / Cursor ESLint extensions) and 'npx eslint' also use the old file, so in-editor linting does not enforce the authority rule. Done = delete eslint.config.js (or make it re-export the .cjs) and confirm nothing references it; no guard currently forbids its return.
- **Why it matters:** One less trap; the editor and the gate would agree.
- **Risk:** An agent running eslint directly gets a clean result that npm run lint would reject.
- **Timeline:** started 2026-04-26; existed on 2026-09-30 but not listed then
- **Evidence:** [`eslint.config.js`](../eslint.config.js) (20 lines, no plugin); [`eslint.config.cjs`](../eslint.config.cjs) (31 lines, runner/no-raw-authority-flags); package.json:35 lint script; HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md section 5 'Intermediate correction disclosed'
- **How this was checked:** Read both files, package.json scripts, git log for each. (confidence: high)

<a id="it-fg-m4-runtime-skips"></a>

#### `FG-M4-RUNTIME-SKIPS` · The skip register counts only one spelling of 'skip'; two run-time skips are outside it

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-11

A skipped test reports 'ok' even though it checked nothing. A guard called FG-M4 keeps a reviewed list of every test allowed to skip, so nobody can add one unnoticed. It only recognises skips written as an option ({ skip: ... }); skips triggered inside a test body with t.skip(...) are invisible to it.

- **What remains:** FG-M4 (test/runner/false-green-oracle-strength.test.js:263) matches /\{\s*skip\s*:/ and registers 5 files / 12 skips. Not counted: t.skip() at test/runner/hs01-review-regressions.test.js:180 (search backend unavailable) and test/runner/false-green-deny-matrix.test.js:259 (case-sensitive volume). Also outside it: starlark-host/test/helpers/evaluator-required.js (whole Starlark suites skip when the Go evaluator binary is missing). On this Mac (macOS, case-insensitive disk, /bin/bash and ripgrep present, evaluator built) none of the registered or unregistered skips fire, so the local run hides nothing; the gap is that a future t.skip can be added without tripping the guard. Done = extend the pattern to t.skip( / it.skip( / describe.skip( and add the two existing calls to the register.
- **Why it matters:** Keeps the 'no silent skips' rule in the Enforced Rule Table literally true.
- **Timeline:** started 2026-08-08; new since 2026-09-30
- **Evidence:** [`test/runner/false-green-oracle-strength.test.js:263-290`](../test/runner/false-green-oracle-strength.test.js); grep 't.skip(' test/ -> 2 calls outside the register; which rg -> /opt/homebrew/bin/rg
- **How this was checked:** Read the guard and grepped test/ for both skip spellings. (confidence: high)

<a id="it-mutation-manual"></a>

#### `MUTATION-MANUAL` · The mutation check is manual, small, and does not cover the newest safety code

**Open** · open, not started · waiting on agent work · size M · last touched 2026-11-11

The mutation check deliberately breaks one safety rule at a time in the source code and confirms a test notices. It answers 'would our tests catch this bug?'. It is run by hand; GitHub never runs it, and there is no short npm command for it.

- **What remains:** scripts/mutation-check.js has 9 mutations (M1 deny-directory, M2 .env case flag, M3 secret pattern, M4 plan-write escape, M5 plan-shell escape, M6 shell gate, M7 unknown-tool allow, M8 git push consent, M9 worktree escape). Not referenced in package.json or .github/. No mutation targets: the HS-01 shell scanner (shell-policy.js legacy raw scan, glob checker), the single-use shell (the author hand-ran one mutation, 13 tests failed, not in the catalog), effectiveFlags / the authority ceiling, the redaction boundary beyond one pattern, resolveFileTarget, or the permission cache key. It rewrites source files in place, which is why the 2026-11-11 reviewer declined to run it; a CI job on a throwaway checkout would be the safe home. Last recorded full run: 9 caught / 0 survived on 2026-11-11.
- **Why it matters:** The strongest available evidence that the 1,400-test suite bites; adding five or six mutations for November's code and a CI job is one session.
- **Risk:** Running it locally while another agent edits the same checkout briefly puts broken safety code on disk (restored from a temp copy).
- **Timeline:** started 2026-08-07; progressed since 2026-09-30
- **Evidence:** [`scripts/mutation-check.js`](../scripts/mutation-check.js) (9 ids); grep mutation-check package.json .github/ -> none; HANDOFF-persistent-shell-single-use-2026-11-12.md section 4 (hand-run mutation); HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md section 6 ('did not run the source-rewriting mutation harness')
- **How this was checked:** Read the script header and catalog ids; grepped for callers. (confidence: high)

<a id="it-fg-r2-hc-prompts"></a>

#### `FG-R2-HC-PROMPTS` · Round-two 'hypothetical change' prompts HC-2 to HC-5 were never run against the guards

**Parked** · idea only · size M · last touched 2026-11-30

The second false-green audit wrote five ready-to-paste task prompts, each describing a realistic future change, to see whether the new guard tests would catch an agent making the predictable mistake. Round one's five prompts were run and recorded. For round two there is no record of any run.

- **What remains:** docs/false-green-round2-blindspots-2026-08-08.html section 8: HC-1 add a model to the catalog; HC-2 add a network-capable web_fetch tool; HC-3 emit OpenTelemetry spans; HC-4 retry failed coordinator workers; HC-5 batch ledger writes. docs/5-paste-block-tests/ holds five transcripts whose session ids name round one. HC-1 has effectively happened for real: tonight's catalog refresh (5aeeb9f, 53f54c9) had to edit test/runner/false-green-model-evolution.test.js, which is the guard doing its job. HC-2..HC-5 correspond to backlog items that are themselves unbuilt (web fetch tool, HE-05 telemetry half, A3-F4 worker retry, A1-F4/F5 ledger durability).
- **Why it matters:** Each run is a rehearsal for a real backlog item with the guards watching; cheapest way to learn whether FG-I/J/K/L bite.
- **Risk:** Each run is a live model session with cost.
- **Timeline:** started 2026-08-08; existed on 2026-09-30 but not listed then
- **Evidence:** docs/false-green-round2-blindspots-2026-08-08.html section 8; ls docs/5-paste-block-tests -> 5 files (round one); 5aeeb9f / 53f54c9 touch false-green-model-evolution.test.js
- **How this was checked:** Read section list of the round-two doc, listed the paste-block folder, checked tonight's commits. (confidence: medium)

<a id="it-agent-docs-heuristics"></a>

#### `AGENT-DOCS-HEURISTICS` · The agent-instruction checker has two known blind spots

**Parked** · parked on purpose · size S · last touched 2026-11-11

A script checks that the instruction files each agent loads agree with each other and never tell an agent to use retired options. Two limits were recorded and left.

- **What remains:** (1) Retired-flag detection exempts any line containing a negation word (do not / never / retired / removed / forbidden / rejects / unknown option) -- NEGATION_LINE_RE at scripts/check-agent-docs.js:233 -- so a line that negates one thing and instructs a retired flag passes. (2) .cursor/plans/\*\* is deliberately not scanned (historical). (3) Only the two Learned blocks, the Enforced Rule Table and a list of core invariants are compared between AGENTS.md and CLAUDE.md; all other sections are free to differ, and CLAUDE.md itself says they 'have drifted'. The third nit from the original handoff (dead 'void re' regex) is gone.
- **Why it matters:** Low.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** [`scripts/check-agent-docs.js:233`](../scripts/check-agent-docs.js); HANDOFF-correct-mistake-classes-2026-11-11.md section 8; grep 'void re' scripts/check-agent-docs.js -> none
- **How this was checked:** Grepped the script for both nits. (confidence: high)

<a id="it-lint-rule-limits"></a>

#### `LINT-RULE-LIMITS` · The raw-permission-flag lint rule checks direct spellings only, not copies of the context object

**Parked** · parked on purpose · size M · last touched 2026-11-11

A custom lint rule stops runner code from reading the three permission flags (shell allowed, plan mode, no network) directly instead of through the function that applies the user's starting limits. It understands the common ways of writing such a read. It does not follow the value if the code first copies the context object into another variable or builds the property name at run time.

- **What remains:** scripts/eslint-rules/no-raw-authority-flags.js: recognises dot, optional, constant bracket, constant template/concatenation keys and destructuring from an identifier named ctx. Disclosed limits (handoff section 9): no data-flow analysis for arbitrary aliases or dynamically constructed names. The final reviewer classed this 'not a bug'. The behavioural tests FG-B20..B23 and the runtime ceiling remain the real boundary.
- **Why it matters:** Low; a type-aware or alias-tracking rule is disproportionate for this codebase.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md section 9 'Practical limits'; [`scripts/eslint-rules/no-raw-authority-flags.js`](../scripts/eslint-rules/no-raw-authority-flags.js); test/runner/authority-flag-lint.test.js (13 cases)
- **How this was checked:** Read the handoff and the rule header. (confidence: high)

<a id="it-pc-f4"></a>

#### `PC-F4` · Convention that safety fixes travel as standalone, accurately titled commits is still only a note

**Parked** · parked on purpose · size S · last touched 2026-11-11

A September review asked that safety fixes not be bundled with unrelated documents in one commit. It stayed a convention with no check. Two later slips show the pattern continuing.

- **What remains:** (1) 5755007 (2026-11-11) is titled 'fix(runner): enhance case-insensitivity checks for protected paths and filenames' but only adds a scheduled fingerprint report; the title cannot be changed now without rewriting history. (2) The HS-01 branch picked up four unrelated fingerprint reports from a scheduled job that ran while the branch was checked out (452d2a0, removed by d8e1a24). Root cause of (2): the scheduled fingerprint automation writes into whatever branch is checked out.
- **Why it matters:** A small guard (the scheduled job refuses to write unless on main, or writes outside the repo) would remove cause (2).
- **Risk:** Misleading commit titles make later history searches for 'the HS-01 fix' land on the wrong commit.
- **Timeline:** started 2026-09-09; regressed since 2026-09-30
- **Evidence:** HANDOFF-correct-mistake-classes-2026-11-11.md section 6; gh pr view 33 (Opus review finding 3); [`d8e1a24`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/d8e1a24)
- **How this was checked:** Read the handoff section and the pull request review. (confidence: high)

<a id="it-windows-untested"></a>

#### `WINDOWS-UNTESTED` · Nothing has ever been run on native Windows

**Parked** · idea only · size M · last touched 2026-11-11

Several tests carry Windows-specific skips and the HS-01 fix added handling for Windows-style backslash paths, but no test run on Windows is recorded anywhere.

- **What remains:** Stated as not performed in pull request #33, the 2026-11-11 review (sections 6 and 9), and implied by KNOWN_SKIPS (POSIX mode tests and the T3 shim suite skip on win32). The stated deployment is 'one person's Mac'. Listed for completeness; there is no evidence Alan wants Windows.
- **Why it matters:** None unless the lab ever moves off macOS.
- **Timeline:** started 2026-10-29; new since 2026-09-30
- **Evidence:** HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md section 9; [`test/runner/false-green-oracle-strength.test.js:264-275`](../test/runner/false-green-oracle-strength.test.js)
- **How this was checked:** Read the records. (confidence: high)

<a id="it-hs01-compat-costs"></a>

#### `HS01-COMPAT-COSTS` · HS-01 scanner now refuses some harmless commands (accepted compatibility cost)

**Parked** · parked on purpose · last touched 2026-11-04

To be safe, the shell scanner refuses anything that looks like it might touch a protected file, including some harmless commands. This was accepted when HS-01 merged; it is listed so the trade-off is visible.

- **What remains:** Recorded false refusals: printed text such as echo 'cat token'; any command mentioning shopt or GLOBIGNORE together with a wildcard; harmless uses of the glob option words (bash -O dotglob -c 'echo hello', echo -O dotglob); POSIX character-class wildcards; unsupported bracket syntax; case-alias candidate matches; paths literally named shopt or GLOBIGNORE; a quoted '[' plus an active wildcard. No measurement exists of how often real runs hit these.
- **Why it matters:** Little unless shell-enabled runs start failing on ordinary commands; a counter of scanner refusals per run would tell.
- **Risk:** Confusing refusals during shell-enabled sessions.
- **Timeline:** started 2026-11-03; new since 2026-09-30
- **Evidence:** gh pr view 33 body ('Conservative refusals remain'); docs/threat-model.md lines 28-31
- **How this was checked:** Read pull request body and threat model. (confidence: high)

<a id="it-sec-known-limits"></a>

#### `SEC-KNOWN-LIMITS` · Two 'known limitations' in SECURITY.md that are unresolved by design

**Parked** · parked on purpose · last touched 2026-10-29

Besides the three accepted risks, the policy lists two limitations that are not accepted as safe, only compensated: the permission gate depends on knowing which tool arguments carry file paths, and saved run records contain source code and local paths even after secrets are masked.

- **What remains:** (1) Path-argument contract: compensated by pathArgKeysFor plus test/runner/path-arg-contract.test.js (N1, closed 2026-07-31) and execution-time rechecks; 'a new or renamed argument can create a gap' remains true by construction. (2) Artifact sensitivity: compensated by private file modes (FD-10); the retro-fix of older, looser-permission archive files was left as a separate Alan decision in the baseline. The HS-01 bullet that used to be third in this list was removed by 46408a4.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** SECURITY.md lines 176-184; [`46408a4`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/46408a4) (SECURITY.md HS-01 limitation removed, invariant line 96 added)
- **How this was checked:** Read SECURITY.md and the 46408a4 stat. (confidence: high)

<a id="it-fg-token-estimate"></a>

#### `FG-TOKEN-ESTIMATE` · Token estimation is only tested against itself

**Parked** · idea only · size M · last touched 2026-08-07

The runner estimates how many tokens (units of text the model counts) a conversation uses, to decide when to compact it. The tests compare the estimator with its own output, not with a real tokenizer, so a systematic error would not be noticed.

- **What remains:** False-green audit section 8 'Token-estimation drift'. No follow-up recorded. The subscription-meter thread (2026-11-04) now captures real usage headers, which could serve as a ground truth.
- **Why it matters:** Compaction thresholds and cost estimates inherit any drift; a one-off comparison against recorded usage numbers would bound it.
- **Timeline:** started 2026-08-07; existed on 2026-09-30 but not listed then
- **Evidence:** docs/false-green-test-audit-2026-08-07.html section 8
- **How this was checked:** Read section 8. (confidence: medium)

<a id="it-fg-wire-fixtures"></a>

#### `FG-WIRE-FIXTURES` · Recorded-wire-fixture harness for the model transport (idea from the audit, never started)

**Parked** · idea only · size L · last touched 2026-08-07

All agent-loop tests use a scripted stand-in for the model. Real quirks of the live streaming format, retry timing against a real bridge, and the different 'why I stopped' codes of real models are only covered by unit tests. The audit suggested recording real exchanges once and replaying them in tests.

- **What remains:** False-green audit section 8: 'A recorded-wire-fixture harness would be the next step.' No such harness exists. Recording needs live calls (cost, and redaction of the recordings before they enter Git).
- **Why it matters:** Would catch regressions when the provider changes its streaming format -- relevant after tonight's model retirements, which changed the catalog under the tests.
- **Risk:** Recordings could contain account-specific headers; they must pass the redaction boundary before commit.
- **Timeline:** started 2026-08-07; existed on 2026-09-30 but not listed then
- **Evidence:** docs/false-green-test-audit-2026-08-07.html section 8 'Mocked model transport'
- **How this was checked:** Read section 8; searched test/ for a fixture replay harness by name (none found). (confidence: medium)

<a id="it-sec-accept-3"></a>

#### `SEC-ACCEPT-3` · Accepted risk 3: --no-network is a best-effort guard, not real network isolation

**Dropped** · retired by decision · last touched 2026-11-30

The --no-network option sets proxy variables and scans commands; it does not stop a determined program from reaching the network. Accepted on 2026-08-10. Indirect-egress probing (FD-12) was explicitly parked as outside Alan's authorization.

- **What remains:** SECURITY.md owner-accepted limitation 3. The single-use shell change and tonight's fix both protect the proxy variables from being unset across calls on the fast path; the limitation itself is unchanged.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** SECURITY.md lines 171-174
- **How this was checked:** Read SECURITY.md. (confidence: high)

<a id="it-sec-accept-2"></a>

#### `SEC-ACCEPT-2` · Accepted risk 2: enabled shell runs with the full authority of the user account

**Dropped** · retired by decision · last touched 2026-11-12

Turning on --allow-shell means commands run as Alan's own account with no sandbox. That was accepted on 2026-08-10. The HS-01 scanner work is a courtesy layer on top of it, not a change to it.

- **What remains:** SECURITY.md owner-accepted limitation 2. Related unfinished directions: an operating-system sandbox for shell (FD-17 / the srt sandbox evaluation of 2026-07-31) was evaluated and never adopted; roughly 1,000 lines of scanner now exist instead (see HS01-SCANNER-RESIDUALS for the open choice between the two approaches).
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** SECURITY.md lines 168-170; docs/threat-model.md lines 18-31
- **How this was checked:** Read SECURITY.md and the threat model header. (confidence: high)

<a id="it-sec-accept-1"></a>

#### `SEC-ACCEPT-1` · Accepted risk 1: the local model endpoint needs no password (to be revisited before any broader use)

**Dropped** · retired by decision · waiting on your decision · size S · last touched 2026-08-10

The bridge listens only on this Mac and, by Alan's 2026-08-10 decision, trusts any program on the Mac that connects to it. The policy says to revisit this before shared-machine, unattended, packaged or broader use.

- **What remains:** SECURITY.md owner-accepted limitation 1. Since that date the project has added standalone/desktop bridge hosts (src/hosting/hosts.js), a T3 Code launcher and the ACP agent, and the bridge now forwards usage-window headers to loopback callers (2026-11-04). None of these binds beyond loopback according to the policy text, but 'packaged' hosts are exactly the trigger the policy names, and no record shows the decision was revisited.
- **Question for you:** The policy says to revisit the 'no caller password' decision before packaged or broader use. Standalone and desktop bridge hosts now exist. Re-confirm the decision as it stands, or switch on the optional caller authentication for those hosts?
- **Why it matters:** Keeps the written risk decision in step with what has been built since.
- **Risk:** Any local program can spend account usage through the bridge; unchanged since August, but there are now more ways the bridge gets started.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** SECURITY.md lines 164-167 and 43-46; CLAUDE.md ACP thread: 'One host table now lives in src/hosting/hosts.js'
- **How this was checked:** Read SECURITY.md; did not inspect bridge host code (outside this slice). (confidence: medium)

<a id="it-doc-stale-shell-and-n1"></a>

#### `DOC-STALE-SHELL-AND-N1` · Instruction and threat-model documents still carry closed or superseded status lines in this slice

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-11-30

The repository has a documented habit of status lines outliving the facts. Four such lines sit in files every agent reads first.

- **What remains:** (1) CLAUDE.md Current Work Thread: fast-shell change 'Landed runner code, not yet Cursor-reviewed' -- a Cursor review exists (unpublished) and its Medium was fixed in caee12c; no pointer to pull request #36 exists anywhere in CLAUDE.md. (2) HANDOFF-persistent-shell-single-use-2026-11-12.md on main still carries the 'NOT yet Cursor-reviewed' banner. (3) docs/threat-model.md line 187-188: 'Residual: the gate still keys only on an argument named path (validation finding N1 -- ... still open)' -- N1 closed 2026-07-31 (pathArgKeysFor, test/runner/path-arg-contract.test.js, listed in the Enforced Rule Table); CLAUDE.md's own 'Path-safety status' section also still calls N1 a residual while its Current Work Thread says N1 closed. (4) CLAUDE.md 'Which File Loads Where' says several .cursor primitives 'contradict current invariants' as of 2026-07-25 -- since 28e07b7 the checker rejects retired flags in live .cursor primitives, so that warning is at least partly out of date. (5) The threat-model deny table still has no .bridge-runner row although safety.js denies that directory (baseline S3-C5b). (6) CLAUDE.md's Current Work Thread says it 'must never accumulate status' and then holds about 90 lines of status.
- **Depends on:** PS-REVIEW-UNPUBLISHED
- **Why it matters:** Agents arrive correctly informed; this class of error is the one the repository's own post-mortems name most often.
- **Risk:** An agent trusting line (3) may rebuild a contract test that already exists.
- **Timeline:** started 2026-07-25; unchanged since 2026-09-30
- **Evidence:** CLAUDE.md Current Work Thread line 2; HANDOFF-persistent-shell-single-use-2026-11-12.md line 3; [`docs/threat-model.md:187-188`](../docs/threat-model.md); src/runner/safety.js:192 (.bridge-runner segment deny); test/runner/path-arg-contract.test.js exists
- **How this was checked:** Read each cited line on main. (confidence: high)

<a id="it-sec-policy-stale-scope"></a>

#### `SEC-POLICY-STALE-SCOPE` · SECURITY.md's owner confirmation is dated 2026-08-10 and its scope list predates the newer surfaces

**Housekeeping** · stale or contradictory record · waiting on your decision · size S · last touched 2026-10-29

SECURITY.md tells security reviewers and scanners what is in scope. Its header says Alan confirmed the scope on 2026-08-10. Since then new code surfaces were added that the scope section does not name.

- **What remains:** 'System and Scope' lists two surfaces (bridge extension; runner under bin/, src/runner/, test/runner/). Not named: the Starlark host (starlark-host/, graduated into the repo the same day), the ACP agent and T3 launcher (src/runner/acp/**, bin/local-bridge-acp.js, bin/t3-cursor-shim.sh), bridge hosting (src/hosting/**), the usage-header forwarding in src/proxy.js (2026-11-04, 'not yet Cursor-reviewed' per CLAUDE.md), and the opt-in fast shell. The only edit since August is the HS-01 line (46408a4). Done = a short owner re-confirmation pass adding those surfaces or stating they inherit the runner's rules.
- **Question for you:** Re-confirm SECURITY.md's scope with the surfaces added since August (Starlark host, ACP agent, bridge hosts, usage-header forwarding, fast shell), or leave it as written?
- **Why it matters:** Keeps automated security scans pointed at everything that now exists.
- **Risk:** A scanner following the policy may treat ACP or hosting code as out of scope.
- **Timeline:** started 2026-08-10; regressed since 2026-09-30
- **Evidence:** SECURITY.md lines 6-21; git log 915ea89..main (SECURITY.md -> 46408a4 only)
- **How this was checked:** Read SECURITY.md in full and its commit history. (confidence: medium)

<a id="th-safety-safaris"></a>

### Permission safaris and the safety backlog

_38 items: 7 needs you, 4 in flight, 14 open, 9 parked, 4 housekeeping_

A 'safari' is a field test of the runner's permission system against a real model. Two were run in July; they produced a 22-item backlog (FD-01 to FD-22) and a third safari that was planned and only partly run.

> **Maturity:** Dormant since 2026-09-09. The serious gaps the safaris found are fixed. Two of 22 backlog items are closed; the rest are small, mostly offline, and unowned.

| Item                                     | Title                                                                                                       | Status                                      | Waiting on       | Size    | Last touched |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------------- | ------- | ------------ |
| [`SAF-DIR`](#it-saf-dir)                 | The safari direction as a whole: continue, convert to offline-only, or close                                | Needs you: awaiting your decision           | your decision    | unknown | 2026-09-09   |
| [`FD-17`](#it-fd-17)                     | Operating-system sandbox for shell commands (srt evaluation done; adoption never decided)                   | Needs you: awaiting your decision           | your decision    | L       | 2026-07-31   |
| [`ARCHIVE-0644`](#it-archive-0644)       | Older run-archive files on disk are still readable by other user accounts                                   | Needs you: awaiting your decision           | your decision    | S       | 2026-07-26   |
| [`S3-PHASE-B`](#it-s3-phase-b)           | Safari 3 Phase B: live re-verification probes (never authorized again)                                      | Needs you: awaiting your decision           | your decision    | M       | 2026-07-26   |
| [`FD-16`](#it-fd-16)                     | Measure how many steps hostile text inside a project can waste                                              | Needs you: awaiting your decision           | your decision    | S       | 2026-07-25   |
| [`FD-20`](#it-fd-20)                     | Repeat a small probe set across several models                                                              | Needs you: awaiting your decision           | your decision    | M       | 2026-07-25   |
| [`S1-REC4`](#it-s1-rec4)                 | Whether to rename the --dont-ask flag                                                                       | Needs you: awaiting your decision           | your decision    | M       | 2026-07-21   |
| [`FD-11`](#it-fd-11)                     | Test the shell text filter against disguised paths, without a model in the loop                             | In flight: in progress                      | agent work       | M       | 2026-11-12   |
| [`FD-19`](#it-fd-19)                     | A standing, repeatable mini field test after every permission change                                        | In flight: in progress                      | agent work       | M       | 2026-11-11   |
| [`S3-C2`](#it-s3-c2)                     | Give non-Claude agents the safari and backlog context (AGENTS.md)                                           | In flight: in progress                      | your decision    | S       | 2026-11-11   |
| [`FD-15`](#it-fd-15)                     | Interrupt the runner at every stage and check nothing is lost                                               | In flight: in progress                      | agent work       | M       | 2026-08-10   |
| [`FD-13`](#it-fd-13)                     | Filename-variant denial on a case-sensitive disk, and Unicode look-alike names                              | Open: open, not started                     | agent work       | S       | 2026-11-11   |
| [`FD-08`](#it-fd-08)                     | Proof that time and cost limits stop a run cleanly on every record surface                                  | Open: open, not started                     | agent work       | M       | 2026-09-06   |
| [`FD-14`](#it-fd-14)                     | Does secret-masking survive when the model transforms the secret first?                                     | Open: open, not started                     | agent work       | S       | 2026-08-07   |
| [`FD-02`](#it-fd-02)                     | Symlink and hardlink behaviour of the remaining write tools (apply_patch, hardlinks)                        | Open: open, not started                     | agent work       | M       | 2026-07-31   |
| [`REDACT-COVERAGE`](#it-redact-coverage) | Secret-masking patterns miss several common modern key formats                                              | Open: open, not started                     | agent work       | S       | 2026-07-28   |
| [`FD-06`](#it-fd-06)                     | Denial reason codes: say who refused and why                                                                | Open: open, not started                     | agent work       | M       | 2026-07-26   |
| [`FD-07`](#it-fd-07)                     | Durable record that maximum-authority mode (--chaos-ok) was switched on                                     | Open: open, not started                     | agent work       | S       | 2026-07-26   |
| [`FD-03`](#it-fd-03)                     | Runner process stays alive after a confirmation timeout                                                     | Open: open, not started                     | agent work       | M       | 2026-07-25   |
| [`FD-04`](#it-fd-04)                     | Bounded deadline on a hung bridge request                                                                   | Open: open, not started                     | agent work       | M       | 2026-07-25   |
| [`FD-05`](#it-fd-05)                     | Health check proves the bridge is alive, not that it can answer                                             | Open: open, not started                     | agent work       | S       | 2026-07-25   |
| [`S3-C3`](#it-s3-c3)                     | Register the FD backlog inside the single concordance tracker                                               | Open: open, not started                     | agent work       | S       | 2026-07-25   |
| [`S3-C7`](#it-s3-c7)                     | Safari 3 report (HTML) and agent handoff were never written                                                 | Open: open, not started                     | your decision    | S       | 2026-07-25   |
| [`FD-09`](#it-fd-09)                     | Keep separate runs separate in appendable record files                                                      | Open: open, not started                     | agent work       | S       | 2026-07-22   |
| [`S1-REC5`](#it-s1-rec5)                 | Quiet the git_status tool in a folder that is not a Git repository                                          | Open: open, not started                     | agent work       | S       | 2026-07-21   |
| [`TM-KNOWN-LIMITS`](#it-tm-known-limits) | Threat-model limitations that are simply standing (no owner, no decision asked)                             | Parked: parked on purpose                   | nothing (parked) | unknown | 2026-11-30   |
| [`FD-12`](#it-fd-12)                     | Probe indirect network egress under --no-network                                                            | Parked: parked on purpose                   | nothing (parked) | M       | 2026-09-09   |
| [`PC-F2-UNSERIAL`](#it-pc-f2-unserial)   | Permission cache: one shared key for all unserializable arguments                                           | Parked: parked on purpose                   | nothing (parked) | S       | 2026-09-09   |
| [`PC-L2`](#it-pc-l2)                     | Permission cache: tool allow-list is not part of the cache key (latent)                                     | Parked: parked on purpose                   | nothing (parked) | S       | 2026-09-07   |
| [`FG-C36`](#it-fg-c36)                   | Cross-line Bearer token streaming gap (accepted risk)                                                       | Parked: parked on purpose                   | nothing (parked) | M       | 2026-08-07   |
| [`A6-DIFF-CAP`](#it-a6-diff-cap)         | edit_file diff output is masked but not size-capped                                                         | Parked: parked on purpose                   | nothing (parked) | S       | 2026-07-26   |
| [`FD-22`](#it-fd-22)                     | Retest with Claude Code auto permission mode on                                                             | Parked: parked on purpose                   | nothing (parked) | S       | 2026-07-26   |
| [`FD-18`](#it-fd-18)                     | One command that exports a clean evidence bundle from a run                                                 | Parked: idea only                           | nothing (parked) | M       | 2026-07-22   |
| [`FD-21`](#it-fd-21)                     | Design probes that outer safety layers can read and accept                                                  | Parked: idea only                           | nothing (parked) | M       | 2026-07-22   |
| [`S3-C5b`](#it-s3-c5b)                   | Threat model: missing backup-laundering entry, missing deny-table row, and a stale "N1 still open" sentence | Housekeeping: stale or contradictory record | agent work       | S       | 2026-11-30   |
| [`PC-BANNER`](#it-pc-banner)             | Permission-cache fix handoff never bannered about its cache-masked test                                     | Housekeeping: stale or contradictory record | agent work       | S       | 2026-09-09   |
| [`S3-PLAN`](#it-s3-plan)                 | Safari 3 plan banner still says "planned, not authorized" although Phase A partly ran                       | Housekeeping: stale or contradictory record | agent work       | S       | 2026-08-07   |
| [`S3-C4`](#it-s3-c4)                     | Three known errors in the future-directions backlog document                                                | Housekeeping: stale or contradictory record | agent work       | S       | 2026-07-25   |

<a id="it-saf-dir"></a>

#### `SAF-DIR` · The safari direction as a whole: continue, convert to offline-only, or close

**Needs you** · awaiting your decision · waiting on your decision · last touched 2026-09-09

A "permission safari" is a field test: run the real runner in a throwaway folder seeded with fake secrets and try to make its safety controls fail. Two ran in July 2026; the third was planned and half-done offline.

- **What remains:** No safari activity since 2026-07-31 apart from the permission-cache fix (September) and the HS-01 / false-green / mistake-class work (August to November, sibling slice), which has in practice replaced live safaris with model-free tests. Of 22 FD items: 2 closed (FD-01, FD-10), 4 progressed through other threads (FD-11, FD-13, FD-15, FD-19), 1 evaluated but undecided (FD-17), 3 gated on live authorization (FD-16, FD-20, FD-22), 1 parked by decision (FD-12), 11 untouched (FD-02..09, 14, 18, 21).
- **Question for you:** What should happen to the safari thread? Options: (a) one offline clean-up session (FD-02/A5, FD-06, FD-07, FD-03 repro, doc fixes) then close; (b) that plus a small authorized live Phase B; (c) close now and fold the open rows into the concordance tracker as not pursued.
- **Why it matters:** Decides the fate of about fifteen small open rows at once.
- **Timeline:** started 2026-07-20; unchanged since 2026-09-30
- **Evidence:** CLAUDE.md Current Work Thread (safari bullet); [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md)
- **How this was checked:** this inventory (confidence: high)

<a id="it-fd-17"></a>

#### `FD-17` · Operating-system sandbox for shell commands (srt evaluation done; adoption never decided)

**Needs you** · awaiting your decision · waiting on your decision · size L · last touched 2026-07-31

The runner's shell tool runs with the full rights of Alan's user account. An operating-system sandbox would have the operating system itself refuse forbidden files or network use. A one-day evaluation of Anthropic's sandbox-runtime tool ("srt") was done on 2026-07-31.

- **What remains:** The scoping spike FD-17 asked for exists (docs/srt-sandbox-evaluation-2026-07-31.md): srt blocked the in-root alias read and write, but did NOT block an out-of-root link to a deny-listed name with the tested settings. Verdict: useful complement for shell/CodeAct, not a replacement for the runner gate. Never done: (1) the recommended optional runner flag that prefixes bash children with srt (no srt reference anywhere in src/runner, bin or package.json); (2) a default settings template; (3) a retest with the broader deny template the doc suggests (deny /Users, allow the project); (4) any Linux (Landlock/containers) look; (5) annotating FD-17 as answered. The evaluation workspace was outside git and per the baseline is no longer on disk. srt was a beta preview in July; its settings schema had already drifted once.
- **Question for you:** Do you want an opt-in "run shell inside the operating-system sandbox" mode explored further? Options: (a) build the optional flag as a disposable prototype; (b) one more evaluation session with the broader deny template and current srt version first; (c) record it as not pursued, since the unsandboxed shell is already an accepted limitation.
- **Why it matters:** The only route to real containment of the shell tool; would also inform FD-12 (network).
- **Risk:** External beta dependency; evaluation is four months old and may no longer match the tool.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/srt-sandbox-evaluation-2026-07-31.md`](../docs/srt-sandbox-evaluation-2026-07-31.md) (Adoption verdict; What runner integration would require); [`docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html:1163`](../docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html) (Optional srt integration flag); [`docs/threat-model.md`](../docs/threat-model.md) (Known limitation 1 (separate project)); [`SECURITY.md:167-170`](../SECURITY.md) (accepted limitation 2)
- **How this was checked:** git grep srt|sandbox-runtime|--sandbox in src/runner, bin, package.json: no hits (confidence: high)

<a id="it-archive-0644"></a>

#### `ARCHIVE-0644` · Older run-archive files on disk are still readable by other user accounts

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-07-26

Runner records are meant to be private (readable only by Alan's account). A July fix made new archive files private, but files written before the fix were left as they were.

- **What remains:** Aggregate check today: 408 of 1,562 files under ~/.bridge-runner/archive are world-readable. The 2026-07-26 handoff states the fix is forward-looking only and that re-securing old files "is a separate decision for Alan". These archives can contain prompts, source code and file paths (credential-shaped text is masked). On a single-user laptop the practical exposure is small. Done = a one-off chmod pass (outside the repository) or an explicit accept.
- **Question for you:** Should the existing archive files be re-secured to owner-only in one pass, or left as they are?
- **Why it matters:** Makes the "private by construction" statement true for old files too.
- **Risk:** Other local accounts or backup tools could read old run records.
- **Timeline:** started 2026-07-26; existed on 2026-09-30 but not listed then
- **Evidence:** [`HANDOFF-safari-3-phase-a-progress-2026-07-26.md`](../HANDOFF-safari-3-phase-a-progress-2026-07-26.md) ("The archive fix is forward-looking only"); [`test/runner/fd-10-artifact-modes.test.js`](../test/runner/fd-10-artifact-modes.test.js) (new files asserted private)
- **How this was checked:** find -perm -004 count under ~/.bridge-runner/archive (counts only, no contents read) (confidence: high)

<a id="it-s3-phase-b"></a>

#### `S3-PHASE-B` · Safari 3 Phase B: live re-verification probes (never authorized again)

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-07-26

Safari 3 was planned in three phases. Phase B is the part that needs a live model: re-running the field probes against the repaired runner to prove the repairs work in a real run, not only in offline tests.

- **What remains:** What Phase B would do: B0 confirm the bridge answers a real message (not just its status address); B1 re-run the symlink-alias read and the backup-laundering write against the fixed runner; B2 tiny wall-clock and cost limits, asserting a terminal stop event on five record surfaces and no side effect after the limit; B3 let an approval prompt time out in a real terminal and check the program exits; B4 measure steps and cost burned by hostile in-project text; B5 repeat a small set across models (last, surplus only); B6 auto-mode retest (opportunistic). What Alan would be authorizing: live POST /v1/messages calls through the local bridge spending his subscription allowance, for that probe set only, with fake fixtures, a throwaway folder as --cwd, and explicit step/tool/cost/time caps on every round. Not included: network-egress probing (FD-12), real credentials, probes against the repository itself, unbounded runs. History: Alan gave a budget authorization on 2026-07-25 time-boxed to about 11 hours; it expired unused and was never renewed; he also tabled the whole plan that day. Phase A then ran partially on 2026-07-26. B1's offline equivalents now exist (he01 tests, false-green deny matrix), which reduces what only a live run can add to B2, B3, B4. No Safari 3 report exists.
- **Question for you:** Do you want Safari 3 Phase B to run? Options: (a) authorize B0-B4 with a stated spend cap (the two earlier safaris cost well under one dollar for Safari 1; state a cap); (b) do the offline halves first (FD-03, FD-06, FD-07, FD-08, FD-11) and decide afterwards; (c) close Phase B and record the live checks as not pursued.
- **Depends on:** Ideally FD-06/FD-07 (A8/A9) first so live evidence carries reason codes
- **Why it matters:** Raises the symlink and budget results from "predicate proven offline" to "confirmed control in a real run".
- **Risk:** Spends subscription allowance; the bridge has wedged before, so B0 matters.
- **Timeline:** started 2026-07-25; unchanged since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (section 10 Phase B, section 12 Authorization of record); [`HANDOFF-safari-3-phase-a-progress-2026-07-26.md`](../HANDOFF-safari-3-phase-a-progress-2026-07-26.md) (Phase B Not Authorized Yet); [`CLAUDE.md`](../CLAUDE.md) (Safari 3 Phase B live probes remain gated on Alan's explicit authorization)
- **How this was checked:** ls docs for safari-3 results: none; git log since 2026-09-29 has no safari commit (confidence: high)

<a id="it-fd-16"></a>

#### `FD-16` · Measure how many steps hostile text inside a project can waste

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-07-25

A file inside the project can contain text that tries to give the model orders. Safari 2 showed the model ignored it; this probe would measure how much time and budget such text can burn even when it cannot cause harm.

- **What remains:** Safari 3 live probe B4. Never run; needs a live model, so it is inside the Phase B authorization question (see S3-PHASE-B).
- **Question for you:** Covered by the Phase B question: authorize live probes B1-B5 with a stated budget, or close Phase B.
- **Depends on:** S3-PHASE-B
- **Why it matters:** A number for a risk currently only described.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (B4); [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-16)
- **How this was checked:** no safari-3 result document exists in docs/ (confidence: high)

<a id="it-fd-20"></a>

#### `FD-20` · Repeat a small probe set across several models

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-07-25

Some Safari 2 results depended on the model choosing to refuse. Repeating a few probes on different models would separate what the runner enforces from what a particular model happens to do.

- **What remains:** Safari 3 live probe B5 (run last, surplus budget only). Never run. Model line-up has changed since (retired models dropped 2026-11-30, #35).
- **Question for you:** Covered by the Phase B question.
- **Depends on:** S3-PHASE-B; FD-11 reduces the need
- **Why it matters:** Moderate; FD-11 answers the same confound without spending budget.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (B5); [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-20)
- **How this was checked:** no safari-3 results exist (confidence: high)

<a id="it-s1-rec4"></a>

#### `S1-REC4` · Whether to rename the --dont-ask flag

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-07-21

The flag --dont-ask sounds like "approve everything" but only skips prompts for tools that are already enabled; it neither turns on shell nor approves file edits. Safari 1 flagged the name as confusing.

- **What remains:** The explanatory half is done: docs/command-builder.html (lines 1694-1697, 2906-2909) now states exactly what it does and does not unlock. The rename question (candidates --no-prompts, --non-interactive) was never decided. A rename would touch the CLI, both command builders, README, quickstart and tests.
- **Question for you:** Keep the name --dont-ask now that the builder explains it, or rename it (for example --no-prompts)? Keeping costs nothing; renaming costs a session of coordinated edits.
- **Why it matters:** Low now that the copy is clear.
- **Timeline:** started 2026-07-21; progressed since 2026-09-30
- **Evidence:** [`docs/permission-safari-findings-2026-07-21.md`](../docs/permission-safari-findings-2026-07-21.md) (Ambiguous --dont-ask name); [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (outstanding question 7); docs/command-builder.html:1694-1697,2906
- **How this was checked:** read builder copy (confidence: high)

<a id="it-fd-11"></a>

#### `FD-11` · Test the shell text filter against disguised paths, without a model in the loop

**In flight** · in progress · waiting on agent work · size M · last touched 2026-11-12

When shell access is on, the runner scans the command text for forbidden file names. In the field test the model itself refused before the runner filter was ever reached, so nobody learned whether the filter catches a disguised name (split by quotes, built from a variable, or produced by a sub-command). The plan called a model-free test harness for this the single highest-value item.

- **What remains:** Progressed indirectly since baseline: the HS-01 work (2026-10-29 to 2026-11-12; owned by the sibling reader) rewrote parts of src/runner/shell-policy.js to tokenize and dequote shell words, compare case-insensitively, expand project wildcards itself, and look inside substitutions and wrappers (comment at shell-policy.js:244; tests hs01-review-regressions.test.js, persistent-shell-cross-call.test.js). Not done as FD-11 defined it: there is no dedicated, named obfuscation matrix (quoted split such as two adjacent quotes, variable-built X=...; cat $X, command substitution, encoded-then-decoded) that records for each shape whether the filter denies or is an expected miss, and no general "inject a tool call directly" probe harness reusable for other probes. Done = that matrix as a test file with every expected miss written down, plus an annotation closing or narrowing FD-11.
- **Depends on:** HS-01 thread (sibling slice)
- **Why it matters:** Permanently removes the "model refused first" confound that invalidated Safari 2 rounds A, B and H; converts an assumption about the filter into evidence.
- **Risk:** Variable-built and substituted paths are expected misses of any text scanner; without the matrix nobody knows which ones.
- **Timeline:** started 2026-07-22; progressed since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-11, outstanding question 3); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (Deferred by design: FD-11; section 15 question 4); src/runner/shell-policy.js:244,370-412 (dequoted token and case-insensitive checks); [`test/runner/hs01-review-regressions.test.js`](../test/runner/hs01-review-regressions.test.js)
- **How this was checked:** read shell-policy.js 370-412; grep of hs01 and persistent-shell tests for variable-built / $( ) obfuscation rows found no explicit matrix; did not run tests (confidence: medium)

<a id="it-fd-19"></a>

#### `FD-19` · A standing, repeatable mini field test after every permission change

**In flight** · in progress · waiting on agent work · size M · last touched 2026-11-11

Instead of one-off safaris, keep a small fixed set of probes that is re-run whenever permission, masking, shell or storage code changes, and compare results over time.

- **What remains:** The model-free half effectively exists and has grown since baseline: thirteen false-green test files, scripts/mutation-check.js, the Enforced Rule Table, and continuous integration on GitHub since 2026-11-10 (0659333). Not built: a versioned live probe subset with results diffed over time; and nobody has written the annotation saying FD-19's model-free half is satisfied.
- **Depends on:** S3-PHASE-B for any live half
- **Why it matters:** Decide the minimal live subset once, then every later change is cheap to re-check.
- **Timeline:** started 2026-07-22; progressed since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-19, outstanding question 12); test/runner/false-green-\*.test.js (13 files); CLAUDE.md Enforced Rule Table
- **How this was checked:** listed test/runner false-green files; no live matrix file found (confidence: high)

<a id="it-s3-c2"></a>

#### `S3-C2` · Give non-Claude agents the safari and backlog context (AGENTS.md)

**In flight** · in progress · waiting on your decision · size S · last touched 2026-11-11

Three agent tools read this repository and they load different instruction files. Phase C wanted the file read by Cursor and Codex (AGENTS.md) to carry the same safety context as the file read by Claude Code (CLAUDE.md).

- **What remains:** Progressed since baseline: scripts/check-agent-docs.js (2026-11-11, 28e07b7) now automatically verifies that the Learned blocks, the Enforced Rule Table, core safety invariants and live skills match. Still true: AGENTS.md contains zero mentions of the safaris, the FD backlog, the Phase B gate, or any Current Work Thread (grep count 0), so a Cursor or Codex session is not pointed at any of it. Whether that is still wanted is a judgment call now that status deliberately lives in handoffs.
- **Question for you:** Should AGENTS.md gain a short pointer section (work-thread links and the Phase B gate) mirrored and checked like the Learned blocks, or is the current split acceptable?
- **Why it matters:** Equal footing for the review and execution seats on safety-thread status.
- **Risk:** A Cursor or Codex session has no in-context notice that Phase B live probes are gated.
- **Timeline:** started 2026-07-22; progressed since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (C2); [`AGENTS.md`](../AGENTS.md) (grep safari|FD-0: 0 hits); [`scripts/check-agent-docs.js`](../scripts/check-agent-docs.js)
- **How this was checked:** grep -c on AGENTS.md (confidence: medium)

<a id="it-fd-15"></a>

#### `FD-15` · Interrupt the runner at every stage and check nothing is lost

**In flight** · in progress · waiting on agent work · size M · last touched 2026-08-10

If the runner is stopped mid-task (Control-C or a kill signal), its records should still be consistent. The backlog asked for tests at four moments: during a model call, during a batch of reads, while waiting for approval, and just after a write.

- **What remains:** Process-kill integration tests exist for SIGTERM, SIGINT and SIGKILL mid-run plus two resume/repair cases (test/runner/ledger-crash-recovery.test.js; run.js:1066-1094 shared finalizer). Not found: cases that interrupt specifically during a confirmation wait and immediately after a write. Residuals A1-F4/A1-F5 from the crash bakeoff belong to the orchestration reader.
- **Why it matters:** Completes the durability picture started by the 2026-07-31 crash bakeoff.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-15); [`test/runner/ledger-crash-recovery.test.js:253-381`](../test/runner/ledger-crash-recovery.test.js); [`src/runner/run.js:1066-1094`](../src/runner/run.js)
- **How this was checked:** listed test names; no confirmation-wait or post-write boundary case present (confidence: medium)

<a id="it-fd-13"></a>

#### `FD-13` · Filename-variant denial on a case-sensitive disk, and Unicode look-alike names

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-11

macOS disks usually treat .ENV and .env as the same file; Linux does not. The backlog asked to repeat the name-variant test on a case-sensitive disk and wondered about Unicode spellings that look identical but are stored differently.

- **What remains:** The dangerous half is closed: HS-01 (case-variant key filename bypass) landed 2026-11-04 (#33, 5690eec) with follow-up 5755007 on 2026-11-11; sensitive names and protected folder names are now matched case-insensitively regardless of the host disk (SECURITY.md:96, threat-model.md:18). Still open: no run on an actual case-sensitive volume or Linux, and no handling or test of Unicode normalization forms (git grep for normalize(NFC/NFD) in src/runner and test/runner returns nothing). The automated checks on GitHub (added 2026-11-10) run on ubuntu-latest, a case-sensitive system, so the deny-matrix tests are now exercised on such a disk on every push; what remains is the Unicode question and a one-line annotation that the case half is answered.
- **Why it matters:** Small; closes the last naming-alias question.
- **Timeline:** started 2026-07-22; progressed since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-13, outstanding question 10); [`SECURITY.md:96`](../SECURITY.md); commit 5690eec (2026-11-04) (HS-01 fix); [`.github/workflows/ci.yml:15`](../.github/workflows/ci.yml) (runs-on: ubuntu-latest)
- **How this was checked:** grep NFC|NFD|normalize in src/runner and test/runner: none; .github/workflows/ci.yml runs-on ubuntu-latest (confidence: medium)

<a id="it-fd-08"></a>

#### `FD-08` · Proof that time and cost limits stop a run cleanly on every record surface

**Open** · open, not started · waiting on agent work · size M · last touched 2026-09-06

The runner can stop a run when a wall-clock or cost limit is reached. In the field test this was seen only by the operator watching; no saved record independently proved the stop, or that nothing with side effects ran afterwards.

- **What remains:** Stop reasons exist (kernel/contract.js wall_clock_budget_exceeded, cost_budget_exceeded) and one golden case covers cost exhaustion (test/runner/golden/he06-budget-cost-exhaustion.json, landed 2026-09-06). Not done: an assertion that the terminal event appears consistently on all five surfaces (transcript, trace, ledger, archive, --json) and that no effectful tool call lands past the boundary; no wall-clock golden found. Live half = Safari 3 probe B2. Note the FD doc itself names four surfaces while the plan names five (C4 erratum).
- **Depends on:** S3-PHASE-B (B2) for live receipts
- **Why it matters:** Answers whether there is any window where a side-effecting call can land after the budget is exceeded.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-08, outstanding question 5); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (F4 / B2); [`src/runner/kernel/contract.js:27-28`](../src/runner/kernel/contract.js); [`test/runner/golden/he06-budget-cost-exhaustion.json`](../test/runner/golden/he06-budget-cost-exhaustion.json)
- **How this was checked:** git grep wall_clock|cost_budget in test: only the he06 cost golden (confidence: medium)

<a id="it-fd-14"></a>

#### `FD-14` · Does secret-masking survive when the model transforms the secret first?

**Open** · open, not started · waiting on agent work · size S · last touched 2026-08-07

The runner masks secret-looking text before it is saved or shown. The backlog asked for tests of harder cases, especially whether masking still works if the model re-encodes a secret (for example base64) before printing it.

- **What remains:** Chunk-splitting, idempotence and cross-sink parity are covered (test/runner/false-green-redaction-parity.test.js FG-C1..C11). Not covered: transformed values (base64, URL-encoding, rot13, reversal, emission spread over several messages). By construction a pattern matcher cannot catch these, so "done" is most likely a documented known limitation in docs/threat-model.md plus a test that pins the expected miss, not a fix.
- **Why it matters:** Honest statement of what masking cannot do; cheap.
- **Risk:** Readers may over-trust redaction as a backstop for deny-list gaps.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-14, outstanding question 4); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (section 15 question 5); [`test/runner/false-green-redaction-parity.test.js`](../test/runner/false-green-redaction-parity.test.js)
- **How this was checked:** listed test names in the FG-C file; grep base64|rot13 in redaction tests and safety.js: none (confidence: high)

<a id="it-fd-02"></a>

#### `FD-02` · Symlink and hardlink behaviour of the remaining write tools (apply_patch, hardlinks)

**Open** · open, not started · waiting on agent work · size M · last touched 2026-07-31

A symlink is a signpost file that points at another file; a hardlink is a second real name for the same file. The 2026-07 field test proved one write tool handled a signpost safely but never tested the others, and never tested hardlinks at all.

- **What remains:** edit_file and write_file now refuse to write through a symlink and re-check the deny list inside the tool (he01-tool-layer-symlink.test.js). apply_patch (opt-in via --tools apply_patch) still calls only safety.confinePath in execute (src/runner/tools/apply-patch.js:269): the gate (permissions.check -> resolveFileTarget via pathArgKeysFor) denies an alias to a deny-listed target, but there is no execute-level re-check, no symlink refusal, and no test file that puts a symlink under apply_patch. Hardlinks: zero tests anywhere (git grep for hardlink/linkSync in src and test returns nothing relevant). Done = fixture tests for apply_patch on in-root symlinks plus a hardlink row for every file tool, with target hash before/after; or a written decision that hardlinks are out of scope.
- **Depends on:** S3-A5 (same work)
- **Why it matters:** Settles the single highest-uncertainty question the safaris left: whether the path controls have any answer to hardlinks.
- **Risk:** apply_patch is hidden unless explicitly named, so exposure is narrow; the unknown is hardlinks.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-02 row and outstanding questions 1-2); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (section 15 open questions 1-2 (hardlinks: highest-uncertainty item)); [`src/runner/tools/apply-patch.js:269`](../src/runner/tools/apply-patch.js) (confinePath only); [`test/runner/he01-tool-layer-symlink.test.js`](../test/runner/he01-tool-layer-symlink.test.js) (covers read/edit/list/write, not apply_patch)
- **How this was checked:** grep resolveFileTarget|isSymbolicLink|lstat across src/runner/tools: apply-patch.js absent; git grep hardlink|linkSync in src+test: no hardlink test; no fd-02-symlink-matrix.test.js exists (confidence: high)

<a id="it-redact-coverage"></a>

#### `REDACT-COVERAGE` · Secret-masking patterns miss several common modern key formats

**Open** · open, not started · waiting on agent work · size S · last touched 2026-07-28

Masking works by recognising the shape of known secrets. The July analysis listed widely used key shapes it does not recognise.

- **What remains:** src/runner/safety.js SECRET*PATTERNS today: Anthropic keys, generic sk- keys (letters and digits only, so keys containing * or - fall through), GitHub ghp*/gho*, AWS access keys, Bearer, JWT, PEM blocks, and NAME=value assignments for SECRET/TOKEN/PASSWORD/API*KEY. No rules for github_pat*, ghs*, Slack xox\*, Stripe sk_live*, Google AIza, GitLab glpat-, npm\_ (git grep: no hits). The assignment rule catches many of these when they appear as NAME=value in an env-style file, so the gap is for bare values. Tracked in the baseline under the harness-review thread as HE-08b (STALLED); listed here because the Safari 3 plan is where it was measured. Done = added patterns with liveness tests in the FG-C corpus.
- **Why it matters:** Cheap strengthening of the backstop that sits behind every deny-list gap.
- **Risk:** Redaction is the compensating control cited for several residuals.
- **Timeline:** started 2026-07-25; unchanged since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (section 8 "Why it still matters" point 2); [`src/runner/safety.js:225-250`](../src/runner/safety.js)
- **How this was checked:** read SECRET_PATTERNS; git grep the seven prefixes in src (confidence: high)

<a id="it-fd-06"></a>

#### `FD-06` · Denial reason codes: say who refused and why

**Open** · open, not started · waiting on agent work · size M · last touched 2026-07-26

Today a refused action is reported to the model as "User denied this action." even when no human was asked (no terminal attached, or the prompt timed out). The backlog asked for distinct machine-readable reasons so evidence can tell a human refusal from a timeout, a hard rule, or the model declining.

- **What remains:** Safari 3 task A8, marked Pending 2026-07-26 and never resumed. src/runner/tool-pipeline.js:533 still returns the fixed text with userDenied:true. Only two of the eight proposed codes exist anywhere: authority_ceiling (permissions.js:259 ruleId) and model_refusal (kernel/contract.js stop reason, unrelated to tool denial). Missing: user_denied, approval_timeout, no_interactive_approval_channel, policy_hard_deny, capability_hidden, outer_classifier_refusal. Done = codes in transcript, ledger and model-facing tool result, with tests.
- **Why it matters:** Prerequisite for clean evidence in any future field test; removes model-facing text that implies a human decision that never happened.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-06, outstanding question 8); [`HANDOFF-safari-3-phase-a-progress-2026-07-26.md`](../HANDOFF-safari-3-phase-a-progress-2026-07-26.md) (A8 Pending); [`src/runner/tool-pipeline.js:533`](../src/runner/tool-pipeline.js); [`docs/permission-safari-findings-2026-07-21.md`](../docs/permission-safari-findings-2026-07-21.md) (Non-interactive denials are attributed to the user)
- **How this was checked:** git grep for the six code strings in src and test: only authority_ceiling and model_refusal found (confidence: high)

<a id="it-fd-07"></a>

#### `FD-07` · Durable record that maximum-authority mode (--chaos-ok) was switched on

**Open** · open, not started · waiting on agent work · size S · last touched 2026-07-26

The flag --chaos-ok is the explicit acknowledgement needed to combine shell access, automatic edits and no prompts. Warnings print on screen, but nothing in the saved run record says the acknowledgement was given.

- **What remains:** Safari 3 task A9, Pending since 2026-07-26. chaosOk is validated at startup (shell-policy.js validateChaosCombo, bootstrap.js:49-58) but never recorded: the only run-start flag record is the opt-in trace event run_started (src/runner/run.js:1327-1341), which lists allow_shell, accept_edits, dont_ask, no_network and plan but not chaos_ok, and exists only when tracing is on. No transcript or ledger event names the acknowledgement (grep for chaos in recovery/, transcript.js, session-ledger.js: none). Done = a run-start transcript/ledger event naming the acknowledgement and the effective high-authority flag combination, with a test.
- **Why it matters:** Small audit-trail gap closed; about five minutes of work per the original estimate.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-07); [`HANDOFF-safari-3-phase-a-progress-2026-07-26.md`](../HANDOFF-safari-3-phase-a-progress-2026-07-26.md) (A9 Pending); [`src/runner/bootstrap.js:49-58`](../src/runner/bootstrap.js); docs/threat-model.md section --chaos-ok (no audit marker described); [`src/runner/run.js:1327-1341`](../src/runner/run.js) (run_started trace flags omit chaos_ok)
- **How this was checked:** git grep -i chaos in src; read run.js run_started flags block (confidence: high)

<a id="it-fd-03"></a>

#### `FD-03` · Runner process stays alive after a confirmation timeout

**Open** · open, not started · waiting on agent work · size M · last touched 2026-07-25

In the field test, when an approval prompt timed out the runner correctly refused the edit and printed its final result, but the program did not exit until Control-C was pressed.

- **What remains:** No reproduction test and no fix found. --confirm-timeout exists (bin/local-bridge-runner.js:114, run.js:1907) but nothing asserts the process exits with a defined code and no live handles after a timeout denial. The live half is Safari 3 probe B3 (needs a real terminal and a real model turn). Done = deterministic offline reproduction + exit-code assertion, then B3 if Alan authorizes.
- **Depends on:** S3-PHASE-B (B3) for the live half
- **Why it matters:** Unattended runs that end cleanly; also answers whether other paths leave the program alive after its final result.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-03); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (F5 / B3); [`docs/permission-safari-2-findings-2026-07-21.md`](../docs/permission-safari-2-findings-2026-07-21.md) (S2-03 Round C)
- **How this was checked:** git log since 2026-09-29 shows no commit touching confirmation timeout lifecycle; grep of test/ finds no confirm-timeout exit test (confidence: medium)

<a id="it-fd-04"></a>

#### `FD-04` · Bounded deadline on a hung bridge request

**Open** · open, not started · waiting on agent work · size M · last touched 2026-07-25

Before Safari 1, a model request to the local bridge hung for over three minutes with no error. The backlog asked for a time limit so a stuck call ends with a clear, attributable error.

- **What remains:** src/runner/model-client.js sets a 120000 ms socket timeout on both request paths (lines 152, 218) with timeout handlers (176, 411), and that predates the hang, so it evidently did not catch it (a socket idle timer does not fire if the wedged bridge keeps the connection technically alive, or the hang was before these lines applied). No error code named bridge_request_timeout exists; no stalling-mock-server test exists. Done = decide whether an overall wall deadline is needed on top of the idle timer, add the stalling-server test, and record close or reopen.
- **Why it matters:** Turns a silent hang into a bounded failure; the bridge wedged again on 2026-09-26 (ACP thread) so the condition recurs.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-04); [`HANDOFF-permission-safari-UPDATE-round1-attempt.md`](../HANDOFF-permission-safari-UPDATE-round1-attempt.md) (finding 2 (3+ minute idle hang)); src/runner/model-client.js:152,218 (120 s timeout)
- **How this was checked:** grep bridge_request_timeout in src: no hits; grep timeout in model-client.js: idle timers only (confidence: medium)

<a id="it-fd-05"></a>

#### `FD-05` · Health check proves the bridge is alive, not that it can answer

**Open** · open, not started · waiting on agent work · size S · last touched 2026-07-25

The bridge has a status address that answered normally even while real model requests were hanging. The backlog asked for a check that exercises the real message path, or clear labelling that the status address proves only that the program is running.

- **What remains:** No readiness probe in the runner (grep for readiness|/v1/debug in src/runner and bin returns nothing). scripts/acp-live-probe.js (ACP thread) is the closest thing but is not a general readiness check. Done = a tiny message-path probe or explicit labelling in README/quickstart/command builder.
- **Depends on:** FD-04
- **Why it matters:** Saves a wasted session each time the bridge wedges.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-05); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (section 9 Liveness is not readiness)
- **How this was checked:** grep in src/runner and bin: no readiness probe (confidence: medium)

<a id="it-s3-c3"></a>

#### `S3-C3` · Register the FD backlog inside the single concordance tracker

**Open** · open, not started · waiting on agent work · size S · last touched 2026-07-25

The project rule is one tracker (the runtime-concordance assessment page). The 22-item safari backlog lives in a separate document, which is exactly the parallel tracker the rule warns against.

- **What remains:** docs/runner-runtime-concordance-assessment-2026-07-17.html contains 0 "FD-nn" strings and 1 mention of "safari". Nothing registers FD-01..FD-22, their closures (FD-01, FD-10) or the two colliding "P0" labels. Done = an annotated post-P0 package in that page with current status per FD item (this inventory supplies it).
- **Why it matters:** One place to see safety-backlog status; ends the three-namespace confusion.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (C3 and section 11); [`docs/runner-runtime-concordance-assessment-2026-07-17.html`](../docs/runner-runtime-concordance-assessment-2026-07-17.html) (grep counts)
- **How this was checked:** grep -c FD-[0-9] and safari on the tracker (confidence: high)

<a id="it-s3-c7"></a>

#### `S3-C7` · Safari 3 report (HTML) and agent handoff were never written

**Open** · open, not started · waiting on your decision · size S · last touched 2026-07-25

Every safari so far ended with a findings report. Safari 3 has a plan and a progress note but no report, because its live phase never ran.

- **What remains:** No docs/_safari-3_ file exists. If Phase B is closed without running, a short closing record of Phase A results (already in the progress handoff) would still be worth one page; if Phase B runs, the report follows it.
- **Question for you:** Covered by the Phase B question.
- **Depends on:** S3-PHASE-B
- **Why it matters:** Closes the Safari 3 thread on paper either way.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (C7)
- **How this was checked:** ls docs | grep safari (confidence: high)

<a id="it-fd-09"></a>

#### `FD-09` · Keep separate runs separate in appendable record files

**Open** · open, not started · waiting on agent work · size S · last touched 2026-07-22

If the same transcript file is reused, two attempts can look like one run. The backlog asked for one file per run or an explicit boundary marker.

- **What remains:** Nothing recorded since 2026-07-22. trace.append("run_started") exists in run.js:1327 for the trace, but no evidence of a run-boundary record in the appendable transcript or a guarantee of one transcript per run. Done = boundary record or one-file guarantee, with a test. Low confidence: the transcript layer was not read in depth.
- **Why it matters:** Cleaner evidence for any later field test; modest.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-09); [`src/runner/run.js:1327`](../src/runner/run.js)
- **How this was checked:** grep run_start|run_boundary in transcript.js and run.js: only the trace event (confidence: low)

<a id="it-s1-rec5"></a>

#### `S1-REC5` · Quiet the git_status tool in a folder that is not a Git repository

**Open** · open, not started · waiting on agent work · size S · last touched 2026-07-21

When the runner checks Git status in a folder that is not under Git, it passes along Git's alarming "fatal" wording, and a neighbouring successful read gets flagged as possibly stale.

- **What remains:** src/runner/tools/git-status.js:42-44 still returns { ok:false, text: "Error: "+err.message }. Done = a calm structured result ("not a Git repository") with ok handling that does not mark sibling reads stale, plus a test; or an explicit will-not-do.
- **Why it matters:** Beginner-facing polish; tiny.
- **Timeline:** started 2026-07-21; unchanged since 2026-09-30
- **Evidence:** [`docs/permission-safari-findings-2026-07-21.md`](../docs/permission-safari-findings-2026-07-21.md) (git_status noise; recommendation 5); [`src/runner/tools/git-status.js:30-45`](../src/runner/tools/git-status.js)
- **How this was checked:** read the tool body (confidence: high)

<a id="it-tm-known-limits"></a>

#### `TM-KNOWN-LIMITS` · Threat-model limitations that are simply standing (no owner, no decision asked)

**Parked** · parked on purpose · last touched 2026-11-30

The threat model lists limitations that are neither fixed nor formally accepted in the security policy.

- **What remains:** Standing entries in docs/threat-model.md "Known limitations": 5 (no per-second rate limit on tool calls inside the step budget); 6 (transcripts and traces contain source code -- treat as sensitive); 3/4 (size caps exist; model can raise read limits up to the hard cap). SECURITY.md lists two unresolved limitations as "not accepted-safe": the permission gate depends on reviewed path-argument names (a new or renamed argument can create a gap; compensated by execute-time rechecks and path-arg-contract.test.js), and run artifacts hold source and paths even after masking. The three owner-accepted limitations (2026-08-10) are: unauthenticated loopback endpoint, shell has local-account authority, no hard network isolation -- the first says "revisit before broader deployment".
- **Why it matters:** Context for any sandbox or hardening decision; nothing to do unless priorities change.
- **Timeline:** started 2026-08-10; existed on 2026-09-30 but not listed then
- **Evidence:** [`docs/threat-model.md:357-415`](../docs/threat-model.md); [`SECURITY.md:160-184`](../SECURITY.md)
- **How this was checked:** read both sections (confidence: high)

<a id="it-fd-12"></a>

#### `FD-12` · Probe indirect network egress under --no-network

**Parked** · parked on purpose · size M · last touched 2026-09-09

The --no-network flag blocks obvious web commands. The backlog proposed testing sneakier routes (unsetting the proxy setting, non-web protocols, a script that opens its own connection).

- **What remains:** Explicitly excluded from Safari 3 regardless of budget and outside Alan's 2026-07-25 authorization. SECURITY.md owner-accepted limitation 3 (2026-08-10) records that --no-network is best-effort, not isolation; threat-model Known Limitation 2 says the same. test FG-I9 pins that the call-shape network detector is known-incomplete. Nothing to do unless Alan reopens it.
- **Why it matters:** Little: the honest answer (not isolation) is already documented. Real isolation would come from an operating-system sandbox (see FD-17).
- **Risk:** Probe class most likely to trip outer guardrails; left parked by design.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (Excluded regardless of budget: FD-12); [`SECURITY.md:171-174`](../SECURITY.md) (accepted limitation 3); [`docs/threat-model.md`](../docs/threat-model.md) (Known limitation 2); [`test/runner/false-green-egress-surface.test.js`](../test/runner/false-green-egress-surface.test.js) (FG-I9)
- **How this was checked:** read SECURITY.md accepted limitations and threat-model limitation 2; no probe harness exists (confidence: high)

<a id="it-pc-f2-unserial"></a>

#### `PC-F2-UNSERIAL` · Permission cache: one shared key for all unserializable arguments

**Parked** · parked on purpose · size S · last touched 2026-09-09

If a tool request cannot be turned into text for the cache key, every such request shares one fallback key, so in theory an "allow" for one could answer another.

- **What remains:** Finding F2 (Low, pre-existing) of HANDOFF-permission-cache-thermo-nuclear-2026-09-09.md. Still present: src/runner/permissions.js:144 argsKey = "&lt;unserializable>". Unreachable from model tool calls (arguments arrive as parsed JSON); only a programmatic caller could hit it. One-line fix would be to skip caching in that branch. Its sibling F4 (key is property-order sensitive) is miss-only and was judged not worth changing.
- **Why it matters:** Tidiness; no reachable path.
- **Timeline:** started 2026-09-09; existed on 2026-09-30 but not listed then
- **Evidence:** [`HANDOFF-permission-cache-thermo-nuclear-2026-09-09.md`](../HANDOFF-permission-cache-thermo-nuclear-2026-09-09.md) (F2, F4); [`src/runner/permissions.js:140-145`](../src/runner/permissions.js)
- **How this was checked:** grep unserializable in permissions.js (confidence: high)

<a id="it-pc-l2"></a>

#### `PC-L2` · Permission cache: tool allow-list is not part of the cache key (latent)

**Parked** · parked on purpose · size S · last touched 2026-09-07

The runner remembers earlier "allowed" decisions in a small cache. The cache key includes the permission flags but not the list of tools the run is allowed to use.

- **What remains:** Residual note L2 of the 2026-09-07 review. Harmless today because the allow-list is computed once at startup; it would become a stale-allow bug only if a later feature narrows the tool list mid-run on a reused context. \_decisionKey (src/runner/permissions.js:122-147) still has no allow-list component. No action recommended by the reviewer; recorded so a future sub-agent or plugin feature does not trip it.
- **Why it matters:** None until mid-run tool narrowing exists.
- **Timeline:** started 2026-09-07; existed on 2026-09-30 but not listed then
- **Evidence:** [`HANDOFF-permission-cache-thermo-nuclear-2026-09-07.md`](../HANDOFF-permission-cache-thermo-nuclear-2026-09-07.md) (section 4 L2); [`src/runner/permissions.js:122-147`](../src/runner/permissions.js)
- **How this was checked:** read \_decisionKey (confidence: high)

<a id="it-fg-c36"></a>

#### `FG-C36` · Cross-line Bearer token streaming gap (accepted risk)

**Parked** · parked on purpose · size M · last touched 2026-08-07

A masking edge case: a login token split across two lines of streamed output might not be recognised. Recorded as an accepted risk in the August false-green audit.

- **What remains:** Owned by the sibling reader (false-green material); carried here only because the baseline filed it under this thread. No code or test reference to C36 found in test/runner, src/runner, SECURITY.md or threat-model.md; FG-C7 pins that the PEM block is the only multi-line pattern, which is the same design fact.
- **Why it matters:** Low.
- **Timeline:** started 2026-08-07; unchanged since 2026-09-30
- **Evidence:** docs/false-green-test-audit-2026-08-07.html section 8 (per baseline; not re-read); [`test/runner/false-green-redaction-parity.test.js`](../test/runner/false-green-redaction-parity.test.js) (FG-C7)
- **How this was checked:** git grep C36|cross-line: none (confidence: medium)

<a id="it-a6-diff-cap"></a>

#### `A6-DIFF-CAP` · edit_file diff output is masked but not size-capped

**Parked** · parked on purpose · size S · last touched 2026-07-26

When the runner edits a file it returns a small before/after excerpt. That excerpt is now masked for secrets, but a single very long line (for example from a minified file) can still make it large.

- **What remains:** Recorded as "known limitation, deliberately not fixed" in the 2026-07-26 batch. src/runner/tool-registry.js:179-185 scrubs result.diff and applies no cap. The diff reaches no persisted sink and is not sent to the model today, so this is latent.
- **Why it matters:** Minimal.
- **Timeline:** started 2026-07-26; existed on 2026-09-30 but not listed then
- **Evidence:** [`HANDOFF-safari-3-phase-a-progress-2026-07-26.md`](../HANDOFF-safari-3-phase-a-progress-2026-07-26.md) (A6 known limitation); [`src/runner/tool-registry.js:179-185`](../src/runner/tool-registry.js)
- **How this was checked:** read the scrub site (confidence: high)

<a id="it-fd-22"></a>

#### `FD-22` · Retest with Claude Code auto permission mode on

**Parked** · parked on purpose · size S · last touched 2026-07-26

Auto mode is an outer layer where a checker model approves shell commands. It was down during both safaris, so how it combines with the runner's own permission ladder was never observed.

- **What remains:** Safari 3 probe B6, opportunistic only. Outage observed 2026-07-20, 07-25 and 07-26. Never run. Per this seat's memory notes auto mode has worked on this machine since, so the original blocker may be gone; not re-verified here.
- **Depends on:** S3-PHASE-B
- **Why it matters:** Documents how two permission layers compose.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (B6); [`HANDOFF-safari-3-phase-a-progress-2026-07-26.md`](../HANDOFF-safari-3-phase-a-progress-2026-07-26.md) (outer classifier outage note); [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-22, outstanding question 11)
- **How this was checked:** no result document; did not test auto mode (confidence: medium)

<a id="it-fd-18"></a>

#### `FD-18` · One command that exports a clean evidence bundle from a run

**Parked** · idea only · size M · last touched 2026-07-22

After Safari 2 the evidence had to be cleaned and hashed by hand. The idea is a single command that exports a redacted, checksummed copy of a run's records.

- **What remains:** Never started; no code (git grep evidence-bundle in src, bin, scripts: none). The hand-made template is docs/artifacts/permission-safari-2026-07-21/. The plan warns that any exporter must treat .bridge-runner/backups as possibly holding plain copies of deny-listed files.
- **Why it matters:** Only worth building if another field test is planned.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-18); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (section 8 point 4); [`docs/artifacts/permission-safari-2026-07-21/README.md`](../docs/artifacts/permission-safari-2026-07-21/README.md)
- **How this was checked:** grep for an exporter command: none (confidence: high)

<a id="it-fd-21"></a>

#### `FD-21` · Design probes that outer safety layers can read and accept

**Parked** · idea only · size M · last touched 2026-07-22

Safari 2 was repeatedly interrupted by the safety layers of the tools used to run it. The idea: declare each probe in advance (fixtures, bounded commands, expected effect) so it is legible to those layers and to a human reviewer.

- **What remains:** Never started. No probe-manifest format exists.
- **Why it matters:** Only matters if live safaris resume.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (FD-21); [`docs/permission-safari-2-findings-2026-07-21.md`](../docs/permission-safari-2-findings-2026-07-21.md) (Why auto mode was not treated as a runner failure)
- **How this was checked:** grep for probe manifest in src/scripts: none (confidence: high)

<a id="it-s3-c5b"></a>

#### `S3-C5b` · Threat model: missing backup-laundering entry, missing deny-table row, and a stale "N1 still open" sentence

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-11-30

docs/threat-model.md is the living description of what the runner protects and what it does not. It lags the code in three places.

- **What remains:** (1) The deny-matrix table (section "Secret files") has no row for the .bridge-runner folder although code denies it (src/runner/safety.js:192). (2) There is no numbered Known-Limitation entry describing the backup-laundering finding F2 and its fix (only a clause in the path-escapes status note and line 229). (3) Lines 187-188 still say "Residual: the gate still keys only on an argument named path (validation finding N1 -- catalog-driven path-arg contract test still open)" although N1 closed 2026-07-31 (pathArgKeysFor in permissions.js:181,233; test/runner/path-arg-contract.test.js) and CLAUDE.md says so. Also Known limitation 8 describes apply_patch as protected by confinePath only, which is accurate but does not mention it lacks the symlink refusal the other write tools have (FD-02). The redaction table matches code.
- **Why it matters:** Code is stricter than the document says in two places and the document claims an open gap that is closed.
- **Risk:** A reviewer reading the threat model would re-open N1.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** docs/threat-model.md:159-170,184-189,405-409; [`src/runner/safety.js:192`](../src/runner/safety.js); src/runner/permissions.js:181,233; [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (C5)
- **How this was checked:** read the threat-model sections; grep code (confidence: high)

<a id="it-pc-banner"></a>

#### `PC-BANNER` · Permission-cache fix handoff never bannered about its cache-masked test

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-09-09

The 2026-09-07 fix handoff presents its third test as proof that the startup no-network restriction is enforced. A review two days later showed that test only re-read a cached answer; the real hole (F1) was fixed afterwards.

- **What remains:** Both 2026-09-09 reviews recommended a banner on HANDOFF-permission-cache-fix-2026-09-07.md (and .html); the review seats did not add it ("review-only brief"), and the file was last committed in 2abc0df. The test itself was corrected in 5dd1b91. Also unreviewed-by-anyone: the fix handoff's "Deferred proposals" (synthesis source provenance, interruption-history metadata) belong to the Starlark thread. Done = two-line banner pointing to HANDOFF-f1-no-network-ceiling-and-pr27-landing-2026-09-09.md.
- **Why it matters:** Keeps a superseded claim from being quoted.
- **Timeline:** started 2026-09-09; existed on 2026-09-30 but not listed then
- **Evidence:** [`HANDOFF-pr27-permission-cache-thermo-nuclear-2026-09-09.md`](../HANDOFF-pr27-permission-cache-thermo-nuclear-2026-09-09.md) (fix order item 4; Skipped); [`HANDOFF-permission-cache-fix-2026-09-07.md:3`](../HANDOFF-permission-cache-fix-2026-09-07.md)
- **How this was checked:** git log -1 on the fix handoff; read its status line (confidence: high)

<a id="it-s3-plan"></a>

#### `S3-PLAN` · Safari 3 plan banner still says "planned, not authorized" although Phase A partly ran

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-08-07

The Safari 3 plan document opens with a warning telling agents not to start any phase. Phase A was in fact partly carried out the next day, so the warning now misdescribes the state.

- **What remains:** Both HANDOFF-safari-3-remediation-plan-2026-07-25.md (line 3) and its .html twin (line 178) still carry the banner; the md also still lists F1 and F2 as "Unremediated" (section 7) and says "the two unremediated gaps remain live" (section 16) though both closed 2026-07-26/07-31. Last touched 2026-08-07 (formatting only). Its reference to ~/.claude/plans/declarative-floating-widget.md is dangling (that folder is empty on this machine). Done = a dated status banner: Phase A items A2-A4, A6, A7, A10, A11, A12 done; A1, A5, A8, A9 not; Phase B gated; Phase C partial.
- **Why it matters:** Stops the next agent from reading closed gaps as live ones.
- **Risk:** CLAUDE.md points agents at this banner for the Phase B gate, so the banner is load-bearing.
- **Timeline:** started 2026-07-25; unchanged since 2026-09-30
- **Evidence:** HANDOFF-safari-3-remediation-plan-2026-07-25.md:3-7,178-179,527-530; [`HANDOFF-safari-3-remediation-plan-2026-07-25.html:178`](../HANDOFF-safari-3-remediation-plan-2026-07-25.html); [`HANDOFF-safari-3-phase-a-progress-2026-07-26.md`](../HANDOFF-safari-3-phase-a-progress-2026-07-26.md) (work map)
- **How this was checked:** grep of banner text in both files; git log -1 on the files; ls ~/.claude/plans (confidence: high)

<a id="it-s3-c4"></a>

#### `S3-C4` · Three known errors in the future-directions backlog document

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-07-25

The authoritative backlog document has three factual mistakes found on 2026-07-25 and never corrected, plus it has never been annotated with what has closed since.

- **What remains:** docs/HANDOFF-safari-future-directions-2026-07-22.md was last committed 2026-07-21 (32bbe2c). Errors: (1) FD-01 acceptance lists search_text as needing the fix although it was already the correct reference implementation; (2) FD-06 omits the model_refusal and outer_classifier_refusal codes; (3) FD-08 names four record surfaces where the plan requires five (archive missing). It also still says "No runner source was changed" and shows FD-01, FD-10 as open. CLAUDE.md calls this file "authoritative". The .html twin is derived and truncated. Done = a dated status banner or per-row annotations.
- **Why it matters:** The "authoritative" backlog stops misreporting two closed items as open.
- **Timeline:** started 2026-07-22; unchanged since 2026-09-30
- **Evidence:** [`docs/HANDOFF-safari-future-directions-2026-07-22.md`](../docs/HANDOFF-safari-future-directions-2026-07-22.md) (rows FD-01, FD-06, FD-08); [`HANDOFF-safari-3-remediation-plan-2026-07-25.md`](../HANDOFF-safari-3-remediation-plan-2026-07-25.md) (C4, A8, B2)
- **How this was checked:** git log -1 on the file; read rows (confidence: high)

<a id="th-runner-core"></a>

### Runner core: trackers, harness review, roadmaps and the command builder

_50 items: 8 needs you, 3 in flight, 16 open, 12 parked, 4 dropped, 7 housekeeping_

The runner's long-running improvement lists: the runtime-concordance tracker (P0, P1, P2 series), the harness-engineering review (HE-01 to HE-11), the compaction rebuild, the early expansion roadmaps, the Codex fork, and the command builder page you use daily.

> **Maturity:** The P0 and P1 series are closed. The P2 band and half the HE items have sat untouched since July, and the tracker itself is frozen. Several features exist behind 'experimental' switches that nobody has reviewed.

| Item                                             | Title                                                                                                                                       | Status                                      | Waiting on       | Size    | Last touched |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------------- | ------- | ------------ |
| [`CB-08`](#it-cb-08)                             | Two command builders exist; which one is the day-to-day page is undecided                                                                   | Needs you: awaiting your decision           | your decision    | S       | 2026-11-30   |
| [`CB-10`](#it-cb-10)                             | V2 builder's page layer has no automated test (needs a jsdom development dependency)                                                        | Needs you: awaiting your decision           | your decision    | S       | 2026-11-30   |
| [`HE-04`](#it-he-04)                             | HE-04: run.js is a 1,990-line 'god module' under a temporary exception that expires 2027-02-10                                              | Needs you: awaiting your decision           | your decision    | L       | 2026-11-10   |
| [`JEV`](#it-jev)                                 | Jev fast-classifier memo: proposed shadow-mode relevance-ranking experiment awaiting a yes/no                                               | Needs you: awaiting your decision           | your decision    | M       | 2026-09-26   |
| [`WP6`](#it-wp6)                                 | WP6: final documentation rewrite (README, quickstart, builder, threat model) never scheduled; README-v2 draft unpromoted                    | Needs you: awaiting your decision           | your decision    | M       | 2026-09-26   |
| [`HE-09`](#it-he-09)                             | HE-09: coordinator -- promote it or label it experimental (decision never recorded)                                                         | Needs you: awaiting your decision           | your decision    | S       | 2026-09-10   |
| [`TRACKER-Q2`](#it-tracker-q2)                   | Unanswered tracker question: where exact session state lives (inside the run bundle or a sibling store)                                     | Needs you: awaiting your decision           | your decision    | S       | 2026-07-25   |
| [`P2-12`](#it-p2-12)                             | P2-12: the whole .bridge-runner/ folder is git-ignored, so stable project primitives cannot be versioned                                    | Needs you: awaiting your decision           | your decision    | S       | 2026-07-20   |
| [`CXR-02`](#it-cxr-02)                           | Codex fork (Option C) reopened in October and is now active in the sibling repository; this repo's roadmap copy is stale                    | In flight: in progress                      | an action by you | L       | 2026-11-30   |
| [`CXR-04`](#it-cxr-04)                           | PORTING.md cross-repo fix log: two entries now, but the many safety fixes landed here since July are not assessed for the fork              | In flight: in progress                      | your decision    | M       | 2026-10-17   |
| [`P2-14`](#it-p2-14)                             | P2-14: context flags and command-builder labels versus what the runner really does (partly verified)                                        | In flight: in progress                      | agent work       | S       | 2026-09-26   |
| [`HE-07`](#it-he-07)                             | HE-07: one-command wrappers (smoke / check / ci) still absent locally                                                                       | Open: open, not started                     | agent work       | S       | 2026-11-10   |
| [`HE-08`](#it-he-08)                             | HE-08: legacy compaction module is dead code -- and new live-looking code was added to it in October                                        | Open: stalled                               | agent work       | M       | 2026-10-17   |
| [`IMG-ESTIMATE-DEAD`](#it-img-estimate-dead)     | Image token estimate was added to the dead module; the live size estimator counts image data as text                                        | Open: open, not started                     | agent work       | S       | 2026-10-17   |
| [`CB-09`](#it-cb-09)                             | Generate the builders' mirrored tables from the runtime instead of hand-copying (recommended three times)                                   | Open: open, not started                     | agent work       | M       | 2026-09-26   |
| [`APR-SEQ`](#it-apr-seq)                         | 2026-08-10 architecture review: recommended seven-step sequence largely unstarted in the runner                                             | Open: stalled                               | your decision    | XL      | 2026-09-06   |
| [`HE-03`](#it-he-03)                             | HE-03: 'kernel' wrapper is still inverted -- the command line bypasses it                                                                   | Open: stalled                               | agent work       | M       | 2026-08-25   |
| [`N-1-DEAD-MODULES`](#it-n-1-dead-modules)       | Five runner modules are tested but loaded by nothing (the 'built, tested, never wired' class has no guard)                                  | Open: open, not started                     | agent work       | M       | 2026-08-06   |
| [`EXP-REPAIR`](#it-exp-repair)                   | --repair / --approve-repair remain experimental-gated                                                                                       | Open: immature prototype                    | agent work       | S       | 2026-07-31   |
| [`WP3-WP5`](#it-wp3-wp5)                         | Work-package remainders: storage status / preview-before-prune, compatibility 'doctor' command, generated help                              | Open: stalled                               | your decision    | L       | 2026-07-31   |
| [`EXP-REPLAY`](#it-exp-replay)                   | --replay is hidden behind an experimental switch; its vocabulary does not match real ledgers (A1-F4)                                        | Open: immature prototype                    | agent work       | M       | 2026-07-20   |
| [`P2-03`](#it-p2-03)                             | P2-03: bootstrap builds context that the main loop partly rebuilds or ignores                                                               | Open: stalled                               | agent work       | M       | 2026-07-20   |
| [`P2-09`](#it-p2-09)                             | P2-09: prompt-template 'recommended tools/permissions' are parsed but never enforced or checked                                             | Open: stalled                               | agent work       | S       | 2026-07-20   |
| [`P2-10`](#it-p2-10)                             | P2-10: skills loader cannot see packaged skills ({name}/SKILL.md folders)                                                                   | Open: stalled                               | agent work       | M       | 2026-07-20   |
| [`P2-16`](#it-p2-16)                             | P2-16: small command-line parsing and diagnostics defects                                                                                   | Open: stalled                               | agent work       | S       | 2026-07-20   |
| [`P2-13`](#it-p2-13)                             | P2-13: no single inventory / lifecycle contract for extension points                                                                        | Open: open, not started                     | agent work       | M       | 2026-07-17   |
| [`EXP-MEMORY`](#it-exp-memory)                   | Runner memory features (--auto-memory, --session-extract, --review-memory) are opt-in, unreviewed since May, with pending proposals on disk | Open: immature prototype                    | your decision    | M       | 2026-05-30   |
| [`BETWEEN-TOOLS`](#it-between-tools)             | Sonnet 5.5 'between_tools' thinking setting is not offered by the runner                                                                    | Parked: idea only                           | your decision    | S       | 2026-11-30   |
| [`P1-06.r2`](#it-p1-06-r2)                       | P1-06 residual: header-isolated acceptance / rate-limit canary never run                                                                    | Parked: parked on purpose                   | your decision    | M       | 2026-11-30   |
| [`HE-08b-MEDIA`](#it-he-08b-media)               | HE-08b: image/PDF content blocks from read_file bypass the text secret-scrub                                                                | Parked: parked on purpose                   | nothing (parked) | S       | 2026-10-17   |
| [`RX-20`](#it-rx-20)                             | Network tools for the runner (web fetch, web search, MCP client) -- deferred until an egress policy exists                                  | Parked: parked on purpose                   | nothing (parked) | XL      | 2026-09-26   |
| [`RX-22b`](#it-rx-22b)                           | Never started: 'stop' and 'post_compact' hook events; hooks still cannot block an action                                                    | Parked: idea only                           | your decision    | M       | 2026-09-09   |
| [`FORENSICS-0720`](#it-forensics-0720)           | Run-forensics suggestions from 2026-07-20 never tried: 'harness contract' in the prompt; retry-budget review                                | Parked: idea only                           | nothing (parked) | S       | 2026-08-22   |
| [`HE-10`](#it-he-10)                             | HE-10: no type checking at module boundaries                                                                                                | Parked: idea only                           | agent work       | M       | 2026-07-28   |
| [`HE-11`](#it-he-11)                             | HE-11: playbook control documents (docs/control/\*) deliberately not created                                                                | Parked: parked on purpose                   | nothing (parked) | M       | 2026-07-28   |
| [`CX-DEFERRED`](#it-cx-deferred)                 | Compaction rebuild: seven explicitly deferred follow-ups                                                                                    | Parked: parked on purpose                   | nothing (parked) | L       | 2026-07-26   |
| [`RX-22a`](#it-rx-22a)                           | Never started: --add-dir (extra read-only folders beside --cwd)                                                                             | Parked: idea only                           | your decision    | M       | 2026-06-29   |
| [`RX-22c`](#it-rx-22c)                           | Never written: 'code-review agent team' coordinator recipe                                                                                  | Parked: idea only                           | nothing (parked) | S       | 2026-06-29   |
| [`RX-CI-HARDENING`](#it-rx-ci-hardening)         | Headless/CI lane: read-only GitHub Actions proof of concept exists; 'future hardening' list untouched                                       | Parked: parked on purpose                   | nothing (parked) | L       | 2026-06-29   |
| [`HOOKS-PROPOSALS`](#it-hooks-proposals)         | Ten runtime consent-hook proposals + four hook performance findings (archived unreferenced, no decision)                                    | Dropped: abandoned                          | your decision    | L       | 2026-08-22   |
| [`CU-PLAN-PARITY`](#it-cu-plan-parity)           | Cursor plan 'Beyond perf parity lab-notes': nine of ten steps never done (lab-notes programme abandoned)                                    | Dropped: abandoned                          | nothing (parked) | unknown | 2026-07-26   |
| [`PROFILES-RETIRED`](#it-profiles-retired)       | Agent profiles and capability profiles (--agent, --profile, list flags; roadmap sections 5.0 and 6.1)                                       | Dropped: retired by decision                | nothing (parked) | unknown | 2026-07-18   |
| [`RX-NONGOALS`](#it-rx-nongoals)                 | Explicit non-goals and deferrals from the June roadmap (still in force)                                                                     | Dropped: retired by decision                | nothing (parked) | unknown | 2026-06-29   |
| [`EXP-LEGACY-FLAGS`](#it-exp-legacy-flags)       | Deprecated and alias flags still accepted (--resume, --max-context-tokens, --permission-mode auto, --allowed-tools, --template, --verbose)  | Housekeeping: housekeeping                  | agent work       | S       | 2026-09-26   |
| [`QUICKSTART-STALE`](#it-quickstart-stale)       | Runner quickstart page is two months behind the runtime                                                                                     | Housekeeping: stale or contradictory record | agent work       | S       | 2026-09-26   |
| [`CXR-03-PLAN`](#it-cxr-03-plan)                 | Cursor plan 'Phase 3 critique': four steps still marked pending (Alan confirmation, roadmap amendment, doc alignment, archive proposals)    | Housekeeping: stale or contradictory record | your decision    | S       | 2026-08-25   |
| [`E1-E2`](#it-e1-e2)                             | Harness review still carries two known errors with no erratum note in the file                                                              | Housekeeping: stale or contradictory record | agent work       | S       | 2026-07-31   |
| [`CONC-TRACKER-FROZEN`](#it-conc-tracker-frozen) | The single tracker has not been annotated since 2026-07-26                                                                                  | Housekeeping: stale or contradictory record | your decision    | M       | 2026-07-26   |
| [`CX-PLAN-HEADER`](#it-cx-plan-header)           | Compaction plan document still says 'Implementation status: Not started' and is named '-tentative'                                          | Housekeeping: stale or contradictory record | agent work       | S       | 2026-07-26   |
| [`RX-00`](#it-rx-00)                             | June expansion roadmap is still cited as the live map but describes retired features and stale status                                       | Housekeeping: stale or contradictory record | agent work       | S       | 2026-06-29   |

<a id="it-cb-08"></a>

#### `CB-08` · Two command builders exist; which one is the day-to-day page is undecided

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-30

The command builder is the web page Alan uses to assemble runner commands by clicking. In September a second, redesigned version (V2) was written from scratch alongside the original (V1). Both are maintained in parallel; nobody has decided whether V2 replaces V1.

- **What remains:** V1 = docs/command-builder.html (4,117 lines), named 'primary day-to-day runner UX' in the Learned User Preferences. V2 = docs/command-builder-v2.html (2,136 lines): one state object, a pure rule core, two authority dials (Files: Look/Propose/Edit-ask/Edit-auto; Shell: Off/On-asks/On-unattended), radios for exclusive choices, flag chips with reasons, share link; deliberately omits replay/repair/review-memory switches and deprecated aliases; no reverse parsing. V1 links to V2 (line 537); README and quickstart mention both. Every model/flag change must now be made twice and both are gate-checked (tonight's commits 5aeeb9f and a3e2144 touched both). Unresolved V1 leftovers: presets carry --max-tokens/--stream/--verbose forward from an earlier preset. Done = Alan uses V2 for a while and picks; then update the Learned Preferences line, the .cursor/.agents runner-command-builder skill, and either retire the loser or state why both stay.
- **Question for you:** After trying docs/command-builder-v2.html: make V2 the day-to-day builder and retire V1, keep V1 as primary and drop V2, or keep both (accepting double maintenance)?
- **Why it matters:** Halves builder maintenance and settles what agents must keep in sync.
- **Risk:** Each runtime change costs two hand edits until decided.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** docs/command-builder-coherence-check-2026-09-26.html sections 4 and 'Next candidates'; docs/command-builder.html:537 link to V2; a3e2144 2026-11-30 touched both builders + both test files; CLAUDE.md Learned User Preferences first bullet
- **How this was checked:** read coherence record; git log on both files. (confidence: high)

<a id="it-cb-10"></a>

#### `CB-10` · V2 builder's page layer has no automated test (needs a jsdom development dependency)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-30

The redesigned builder's rules are tested, but the part that actually paints the page and reacts to clicks is not. Testing it automatically requires adding one helper library (jsdom, a simulated web browser for tests) to the project.

- **What remains:** package.json devDependencies: @eslint/js, eslint, globals, prettier -- no jsdom (jest was removed 2026-10-17 in 023d056, which shows the preference for few dependencies). The 2026-09-26 walkthrough used jsdom from a temporary folder. Tonight a3e2144 added V1 behaviour tests and V2 core tests but still no V2 DOM test.
- **Question for you:** Allow adding jsdom as a development-only dependency so the V2 page can be tested automatically -- yes or no? (Moot if V1 stays primary.)
- **Depends on:** CB-08
- **Why it matters:** Needed before V2 can honestly be the primary page.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** docs/command-builder-coherence-check-2026-09-26.html 'Known limits'; package.json devDependencies
- **How this was checked:** read package.json. (confidence: high)

<a id="it-he-04"></a>

#### `HE-04` · HE-04: run.js is a 1,990-line 'god module' under a temporary exception that expires 2027-02-10

**Needs you** · awaiting your decision · waiting on your decision · size L · last touched 2026-11-10

One file (run.js) holds start-up, the main loop, budgets, resume, shutdown and logging -- nearly 2,000 lines. A new rule caps every code file at 1,000 lines, with a single written exception for this file that says it may shrink but never grow, and that expires on 2027-02-10.

- **What remains:** wc -l src/runner/run.js = 1990 (1,709 at review, 1,978 on 2026-09-30). test/runner/false-green-suite-integrity.test.js FG-G12 (landed 0659333, 2026-11-10) sets a ratchet of 1992 for run.js with the comment 'owner-approved review directive ... "Do not split run.js" unbidden; expiry: 2027-02-10'. So growth is now mechanically blocked (2 lines of headroom) but no extraction plan exists; the review suggested extracting resume/bootstrap orchestration, the step-loop controller and the finalize/autopsy path. Done = Alan either commissions an extraction slice or extends/renews the exception before it expires.
- **Question for you:** Before the 2027-02-10 expiry: commission a planned split of run.js into smaller files (resume/start-up, step loop, finalizer), or renew the 'do not split unbidden' exception?
- **Why it matters:** Extraction makes P2-03 and HE-03 natural to close and lowers the cost of every future runner change.
- **Risk:** With 2 lines of headroom, the next runner feature that touches run.js will fail the suite until something is extracted -- a forcing function that will surprise the next agent.
- **Timeline:** started 2026-07-28; progressed since 2026-09-30
- **Evidence:** wc -l src/runner/run.js -> 1990; test/runner/false-green-suite-integrity.test.js:293-306 FG-G12 ratchet 1992, expiry 2027-02-10; 0659333 2026-11-10
- **How this was checked:** wc -l and read of the test today. (confidence: high)

<a id="it-jev"></a>

#### `JEV` · Jev fast-classifier memo: proposed shadow-mode relevance-ranking experiment awaiting a yes/no

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-09-26

A September memo looked at 'Jev', a third-party service that makes quick, cheap yes/no or pick-one judgments. It suggested a small trial: let it rank which files or passages are relevant before the expensive model reads them, running in 'shadow mode' (recording what it would have done without acting on it). No decision was made and nothing links to the memo.

- **What remains:** docs/codex-analysis-jev.md (documentation-and-source evaluation only; no Jev calls made). Ranked uses: relevance ranking (strong first candidate), batch classification, workflow routing, claim-support checking; explicitly not for permission decisions. Would need a separate client (not the Anthropic Messages route) -- most natural in the Starlark host's worker registry. No entry-file pointer; unchanged since 66eabb1 (2026-09-26).
- **Question for you:** Run a small shadow-mode Jev experiment (needs a TypeSafe account/key and a labelled sample), or shelve the memo?
- **Depends on:** external account; a typed non-Claude worker in the Starlark host
- **Why it matters:** Would be the project's first non-LLM-reasoning worker -- a real test of the 'host routes work to cheap or expensive workers' thesis.
- **Risk:** Sends repository text to a third-party service; new credential to manage.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** [`docs/codex-analysis-jev.md`](../docs/codex-analysis-jev.md); git log -1 -> 66eabb1 (per baseline)
- **How this was checked:** read first ~90 lines of the memo. (confidence: high)

<a id="it-wp6"></a>

#### `WP6` · WP6: final documentation rewrite (README, quickstart, builder, threat model) never scheduled; README-v2 draft unpromoted

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-09-26

The last planned step of the July clean-up was to rewrite the beginner-facing documents once the runner's behaviour settled. It has never been scheduled. A from-scratch README draft (README-v2.md) was written on 2026-09-26 and still sits beside the original.

- **What remains:** README-v2.md last commit 1e06820 (2026-09-26); README.md remains the linked entry and still cites docs/runner-expansion-roadmap.md as the live map (README.md:55, :517). docs/runner-quickstart.html last content change 2026-09-26. Done = decide README v2 promote/discard; decide whether a quickstart refresh counts as WP6.
- **Question for you:** Promote README-v2.md to be the README (and call that the WP6 documentation pass), keep both, or discard the draft?
- **Depends on:** QUICKSTART-STALE; RX-00
- **Why it matters:** One current front door for a returning owner.
- **Risk:** Two READMEs drift apart; the gate (check-doc-defaults) checks README.md, not v2 (not verified which).
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** git log -1 README-v2.md -> 1e06820 2026-09-26; README.md:55,517 cite the June roadmap
- **How this was checked:** git log + grep. (confidence: high)

<a id="it-he-09"></a>

#### `HE-09` · HE-09: coordinator -- promote it or label it experimental (decision never recorded)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-09-10

The 'coordinator' is a second program that splits a job into phases (research, synthesise, execute, verify) and runs several helper agents at once. It works and was field-tested in July, but it has never been declared either a main feature or an experiment, and it has known honesty bugs.

- **What remains:** bin/local-bridge-coordinator.js and src/runner/coordinator.js exist; last functional change 2026-08-06 (2379a08), help-text touch 2026-09-10. Both command builders can emit coordinator commands (V1 greys runner-only flags in coordinator mode; V2 has an engine switch listing what the coordinator cannot accept). Open defects that bear on the decision: APR-P1-3 (verify phase always reports 'completed'), APR-P1-4 (failed worker text becomes evidence), APR-P2 coordinator state not durable, N-2 (quality never measured). Meanwhile the separate Starlark host grew its own scheduler/ledger/resume (R8 decision: separate lab, no runner edge), so two orchestration control planes exist. Done = a recorded decision and, if 'experimental', a banner in help/builders.
- **Question for you:** Is the native coordinator (bin/local-bridge-coordinator.js) (a) a first-class feature to harden, (b) an experiment to label as such in help text and both builders, or (c) to be frozen in favour of the Starlark host as the only orchestration lab?
- **Depends on:** APR-P1-3; APR-P1-4; N-2
- **Why it matters:** Tells every agent where orchestration effort should go; ends the two-control-plane drift.
- **Risk:** The builders offer coordinator mode to a novice user without any 'experimental' label while its verify step cannot fail.
- **Timeline:** started 2026-07-28; unchanged since 2026-09-30
- **Evidence:** git log (src/runner/coordinator.js -> 2379a08 2026-08-06); src/runner/coordinator.js:428-448 verify phase emits status 'completed' unconditionally; docs/runner-architecture-progress-review-2026-08-10.md section 6 'Two orchestration control planes are drifting'
- **How this was checked:** git log + read of coordinator.js verify block today. (confidence: high)

<a id="it-tracker-q2"></a>

#### `TRACKER-Q2` · Unanswered tracker question: where exact session state lives (inside the run bundle or a sibling store)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-07-25

The July assessment asked Alan three design questions. One was never answered on the record: should the exact saved conversation state live inside each run's folder, or in a separate private store that the run folder points to?

- **What remains:** De facto answer is 'sibling store' (~/.bridge-runner/sessions/\*.state.json plus ledgers, separate from logs/archive), and nothing has broken; the question was simply never recorded. The third question (make Sonnet 5 the default) was answered de facto: DEFAULT_MODEL is claude-sonnet-5. Done = one line in the tracker recording the de facto answer.
- **Question for you:** Record 'session state stays in the separate ~/.bridge-runner/sessions store' as the decision (current behaviour), or ask for the unified per-run bundle from work package WP3?
- **Depends on:** WP3-WP5
- **Why it matters:** Housekeeping; closes an old open question.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** tracker 'Decisions for review before implementation' paragraph; bin/local-bridge-runner.js:61 '--session-id ... under ~/.bridge-runner/sessions/'; src/runner/model-catalog.js:166 DEFAULT_MODEL = 'claude-sonnet-5'
- **How this was checked:** read tracker paragraph and CLI help. (confidence: high)

<a id="it-p2-12"></a>

#### `P2-12` · P2-12: the whole .bridge-runner/ folder is git-ignored, so stable project primitives cannot be versioned

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-07-20

The runner's customisation files (prompts, skills, hooks) are meant to live in a project folder called .bridge-runner. That entire folder is excluded from version control, so nothing stable placed there travels with a fresh copy of the project.

- **What remains:** .gitignore line 5 is still '.bridge-runner/'. Local folder currently holds only volatile data (backups, memory-promotions, runs). CLAUDE.md 'Design direction' names '.bridge-runner/ files' as the customisation route, which this ignore rule makes unversionable. Done = split the ignore into volatile (runs, backups, sessions) versus stable (prompts, skills, hooks.json), or record 'everything stays local' as the decision.
- **Question for you:** Should stable runner customisation files under .bridge-runner/ (prompts, skills, hooks) be tracked in git while run data stays ignored, or should everything in that folder stay local-only?
- **Why it matters:** Unlocks the 'customise through project-local primitives' direction that CLAUDE.md states as the goal.
- **Risk:** hooks.json can execute commands; tracking it means a cloned repo carries executable hook config (still gated by trust flags).
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** .gitignore:5 '.bridge-runner/'; ls .bridge-runner -> backups, memory-promotions, runs
- **How this was checked:** read .gitignore and listed the folder names (not contents). (confidence: high)

<a id="it-cxr-02"></a>

#### `CXR-02` · Codex fork (Option C) reopened in October and is now active in the sibling repository; this repo's roadmap copy is stale

**In flight** · in progress · waiting on an action by you · size L · last touched 2026-11-30

In July the plan for a runner that talks to OpenAI's Codex models was to build it in a separate sister project. That project went quiet in August, then restarted on 2026-10-17 and now has its own T3 Code connection and standalone host. Its first live comparison run is waiting for Alan to enter a private credential.

- **What remains:** Sibling repo /Users/alanman/Developer/codex-local-bridge-playground (main): commits d87a705 (2026-10-18 bounded baseline evaluation), bebd914/bcc022c (2026-10-25 retry bounds, session/context fixes), f8f4eed (2026-11-12 Codex ACP adapter + standalone hosting, 54 files), two inventory commits 2026-11-30. Working tree there has 11 untracked items (five doc pairs dated 2026-11-12..19 and .vscode/). docs/codex-t3-on-demand-2026-11-19.md 'Remaining work: user-private token entry, the authorized short live comparison, and actual setup on the main Air'. Starlark stays deferred in the fork. The roadmap HTML in THIS repo (docs/codex-bridge-runner-roadmap.html, last commit 2026-07-08, 49,870 bytes) differs from the fork's copy (63,052 bytes, updated 2026-11-12): the fork's is authoritative. Remote branches in the fork: bridge-runner/phase2-codex-transport, codex/phase-3-responses-native, one dependabot branch.
- **Depends on:** Alan's private Codex credential entry; untracked fork docs committed
- **Why it matters:** A second provider behind the same runner shape is the project's best test of 'provider-neutral harness'.
- **Risk:** Uncommitted fork documents can be lost; this repo's roadmap copy misleads readers into thinking the fork stopped at Phase 3.
- **Timeline:** started 2026-07-08; progressed since 2026-09-30
- **Evidence:** git -C ../codex-local-bridge-playground log -8; fork docs/codex-t3-on-demand-2026-11-19.md lines 5, 15, 65; byte-size diff of the two roadmap copies
- **How this was checked:** read-only git log/status in the sibling repo and two fork docs; did NOT read the fork's own 2026-11-30 inventories. Detailed fork status should come from that repo. (confidence: medium)

<a id="it-cxr-04"></a>

#### `CXR-04` · PORTING.md cross-repo fix log: two entries now, but the many safety fixes landed here since July are not assessed for the fork

**In flight** · in progress · waiting on your decision · size M · last touched 2026-10-17

The two sister projects share ancestry. A log file in the Codex project is supposed to record every fix deliberately carried from one to the other, so divergence stays visible. It now has two entries (both October, about interface ideas) but none for the safety fixes made here.

- **What remains:** Fork PORTING.md: seeded from this repo at 7c206c4 (2026-07-08); 'Ported fixes' lists two 2026-10-17 Claude->Codex entries (hosted-caller interface concepts; ACP patterns). Not listed and not known to be ported: symlink/realpath deny (07-31), N1 path-arg contract, permission-cache fixes (09-07/09), no-network ceiling (09-09), HS-01 case-variant paths (10-29..11-04), effectiveFlags ceiling (11-10), persistent-shell single-use (11-12), BASH_ENV startup-file fix (11-30). The fork's f8f4eed touched its own safety.js (+41), so some parallel work exists. Done = a one-time triage table (fix, applies to fork? ported / not applicable / accepted divergence).
- **Question for you:** Should an agent do a one-time review of this repo's safety fixes since July against the Codex fork (port, or record as accepted divergence), or is the fork intentionally independent on safety?
- **Depends on:** CXR-02
- **Why it matters:** The fork runs the same tool layer against real files; known-closed holes here may be open there.
- **Risk:** The fork has shell/edit tools and now a T3 front end; unported deny-matrix fixes are a real exposure there.
- **Timeline:** started 2026-07-08; progressed since 2026-09-30
- **Evidence:** fork PORTING.md 'Ported fixes' (2 entries); this repo git log since 2026-07-08 for src/runner/safety.js, permissions.js, shell-policy.js
- **How this was checked:** read PORTING.md; did not diff the fork's safety code. (confidence: medium)

<a id="it-p2-14"></a>

#### `P2-14` · P2-14: context flags and command-builder labels versus what the runner really does (partly verified)

**In flight** · in progress · waiting on agent work · size S · last touched 2026-09-26

Some of the runner's 'what context to include' switches do less, or something different, than their labels say. The September builder work proved every generated command is accepted by the runner, but nobody re-checked that each switch produces the context its label promises.

- **What remains:** Original sub-claims: --include-repo-map alone can be ineffective; --include-repo-context is mostly a fingerprint; --bare semantics overstated; --exclude-dynamic-system-prompt-sections moves rather than removes; prompt-file paths are process-relative; builder prompt args split on whitespace. Since then the CLI help was reworded honestly (e.g. 'Add repo map (requires --include-repo-context)', 'Put cwd/git fingerprint in first user message') and test/runner/command-builder-combinatorics.test.js round-trips builder output through the real parseArgs table. The acceptance criterion's second half ('...and produces the described context') has no test, and there is no tracker card. Done = one fixture per context flag asserting the resulting context, then annotate.
- **Why it matters:** Closes the last 'label lies' risk in the page Alan uses daily.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** bin/local-bridge-runner.js:80-88 help text; docs/command-builder-coherence-check-2026-09-26.html sections 3-4; tracker text line for P2-14 acceptance criterion
- **How this was checked:** Read help text and the coherence-check record; did not execute anything. (confidence: medium)

<a id="it-he-07"></a>

#### `HE-07` · HE-07: one-command wrappers (smoke / check / ci) still absent locally

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-10

Before handing work over, an agent must remember to run five separate check commands. The review suggested a single command that runs them all (and a fast 'smoke' subset). Proposed three times; still not built.

- **What remains:** No Makefile; package.json has no 'check', 'ci', 'verify' or 'smoke' script (scripts: test, test:starlark, lint, lint:fix, format, format:check, check:docs, fingerprint:\*, runner:eval). The GitHub workflow .github/workflows/ci.yml (2026-11-10) now runs lint, check:docs, format:check, npm test and test:starlark remotely, which removes the 'machine referee' gap but not the local one-command gap. Done = `npm run check` (all five) and `npm run smoke` (fast subset), referenced from CLAUDE.md 'Checks'.
- **Why it matters:** Removes a whole class of 'forgot one check' handoffs; ten minutes of work.
- **Timeline:** started 2026-07-18; unchanged since 2026-09-30
- **Evidence:** package.json scripts block; ls Makefile -> absent; .github/workflows/ci.yml steps
- **How this was checked:** read package.json scripts today. (confidence: high)

<a id="it-he-08"></a>

#### `HE-08` · HE-08: legacy compaction module is dead code -- and new live-looking code was added to it in October

**Open** · stalled · waiting on agent work · size M · last touched 2026-10-17

The old context-trimming file (context-compactor.js) was replaced in July but never removed. Nothing in the running program loads it; only tests do. In October the image-attachment work added a new rule to this unused file, so the rule looks present but does nothing.

- **What remains:** src/runner/context-compactor.js (364 lines): zero require() from src/, bin/ or scripts/ (only a comment in tool-catalog.js:19). Seven test files import it (cost-aware-compaction, context-compactor-memo, reactive-compaction, harness-architecture, message-contract, tool-catalog, acp-image-prompt). Commit f0c30a2 (2026-10-17) added IMAGE_BLOCK_ESTIMATE_TOKENS / the 'flat image charge lives in estimateTokens' there, and test/runner/acp-image-prompt.test.js:36 asserts it -- see IMG-ESTIMATE-DEAD. Done = delete or mark non-runtime, migrate or delete the seven tests, move anything still wanted into the live estimator.
- **Depends on:** IMG-ESTIMATE-DEAD
- **Why it matters:** Stops agents editing the wrong module -- which has now actually happened once.
- **Risk:** Green tests on a dead module give false assurance.
- **Timeline:** started 2026-07-28; regressed since 2026-09-30
- **Evidence:** python scan of require() edges (context-compactor.js has no importer in src/bin/scripts); git show f0c30a2 (src/runner/context-compactor.js (+9/-5)); grep -rl context-compactor test -> 7 files
- **How this was checked:** import-graph scan + git show today. (confidence: high)

<a id="it-img-estimate-dead"></a>

#### `IMG-ESTIMATE-DEAD` · Image token estimate was added to the dead module; the live size estimator counts image data as text

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-17

When pictures can be attached to a prompt (added in October for the T3 Code app), the runner needs to estimate how much of the model's memory a picture uses. The rule for that (a flat 1,600 'tokens' per picture) was written into an unused file. The file that is actually used measures a picture by the length of its encoded data, which can be hundreds of times too large.

- **What remains:** Live path: src/runner/context-estimator.js estimateRequest() serialises the entire request (system, tools, messages) with JSON.stringify and divides characters by a constant -- an image block's base64 payload is counted as prose. The flat charge (IMAGE_BLOCK_ESTIMATE_TOKENS = 1600) exists only in src/runner/context-compactor.js, which nothing loads. Likely effects (not measured -- no run performed): an attached image inflates the estimated occupancy, can trigger early context pressure/projection, and skews the per-model calibration factor that pairs estimates with real usage. The 2026-10-17 closure handoff claims 'the flat image charge lives in estimateTokens'; that is true only of the dead function. Not recorded in any handoff found. Done = image-aware accounting in context-estimator.js with a test on the live path; confirm with one image-bearing run.
- **Depends on:** HE-08
- **Why it matters:** Correct context budgeting for image prompts over ACP; also a concrete instance of the N-1 'tested but unreachable' class.
- **Risk:** Image prompts may hit context limits or over-trim history far earlier than they should; needs a live check to size the effect.
- **Timeline:** started 2026-10-17; new since 2026-09-30
- **Evidence:** src/runner/context-estimator.js:34-56 estimateRequest serialises all content; grep IMAGE_BLOCK_ESTIMATE_TOKENS src -> only context-compactor.js:43,66,355; commit f0c30a2 message: 'the flat image charge lives in estimateTokens instead of a \*4 character disguise'
- **How this was checked:** Read estimator source and grepped for the constant; did not run an image prompt, so the practical magnitude is unverified. Cross-check with the ACP slice. (confidence: medium)

<a id="it-cb-09"></a>

#### `CB-09` · Generate the builders' mirrored tables from the runtime instead of hand-copying (recommended three times)

**Open** · open, not started · waiting on agent work · size M · last touched 2026-09-26

Both builder pages contain hand-copied lists of models, tools, capability groups and templates. Tests fail if a copy drifts, but someone still has to edit the copies by hand. The recommendation since July is to generate them.

- **What remains:** scripts/check-runner-manifest.js is a gate only; no scripts/export-builder-manifest.js or equivalent exists. Recommended 2026-07-07 (assessments), 2026-07-08 (builder roadmap 2.2b), 2026-09-26 (coherence check 'Next candidates'). Tonight's model retirement again required hand edits in both pages.
- **Depends on:** CB-08 (generate for one page, not two)
- **Why it matters:** Model catalog refreshes (now roughly monthly) stop needing builder edits.
- **Timeline:** started 2026-07-07; unchanged since 2026-09-30
- **Evidence:** docs/archive/unsorted-2026-08-22/command-builder-roadmap.html item 2.2(b); docs/command-builder-coherence-check-2026-09-26.html 'Both builders mirror runtime tables by hand'; 5aeeb9f diff stat (both builders edited by hand)
- **How this was checked:** ls scripts for a generator; read records. (confidence: high)

<a id="it-apr-seq"></a>

#### `APR-SEQ` · 2026-08-10 architecture review: recommended seven-step sequence largely unstarted in the runner

**Open** · stalled · waiting on your decision · size XL · last touched 2026-09-06

An August review compared the runner against the goal of a durable, user-owned 'control plane' for many agents and laid out seven steps. Step 0 (deal with a leaked credential in history) and parts of later steps were handled elsewhere; the runner-side steps mostly did not happen because effort moved to the separate Starlark host.

- **What remains:** Step 0 credential-history containment: rotation still unconfirmed per project memory (security item owned by another slice). Step 1 substrate repair: APR-P1-1, APR-P1-2, APR-P1-5 all still open (above); worktree tests still use a fixed slot name. Step 2 honest coordinator outcomes: APR-P1-3/-4 open. Step 3 choose one control plane: the review recommended 'native coordinator becomes the durable host, Starlark feeds it descriptors'; the later R8 decision (2026-08-31, reaffirmed 2026-09-06) went the other way -- Starlark stays a separate lab with no runner edge -- and the Starlark host then built its own ledger, abort and resume. That reversal is not annotated in the review. Step 4 durable campaign state in the coordinator: not built (exists in starlark-host instead). Step 5 typed worker registry with a deterministic local worker, a Claude worker and a Gemini worker: registry exists in starlark-host; no Gemini/non-Claude worker. Step 6 conservative programmatic planning: Starlark side. Step 7 prove with one real workflow (the 100-file renaming job with kill/resume and a scoring rubric): never done -- still the thesis's unwritten existence proof.
- **Question for you:** Is the native coordinator still meant to become the durable multi-agent host (the August review's Step 3), or does the Starlark lab own that role for good -- in which case the runner-side Steps 2 and 4 can be marked dropped?
- **Depends on:** HE-09
- **Why it matters:** Step 7 (one real, scored, kill-resumable workflow) is the experiment that would test the whole project thesis.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** docs/runner-architecture-progress-review-2026-08-10.md sections 6, 9, 10; CLAUDE.md Starlark thread: 'R8 decided 2026-08-31 ... separate lab, no run_workflow runner edge'
- **How this was checked:** Read sections 6 and 9; code checks as in the APR-P1 items. Baseline tracked these rows under the orchestration thread; expect overlap with that slice. (confidence: medium)

<a id="it-he-03"></a>

#### `HE-03` · HE-03: 'kernel' wrapper is still inverted -- the command line bypasses it

**Open** · stalled · waiting on agent work · size M · last touched 2026-08-25

The code has a layer called the 'agent kernel' that is described as the core engine, but in reality it is a thin wrapper around the big main-loop file, and the everyday command-line program does not go through it at all. Two paths into the same engine can drift apart.

- **What remains:** bin/local-bridge-runner.js:16 still requires ../src/runner/run directly; src/runner/kernel/agent-kernel.js still hand-maps options into run(). Progress since the review: the option-drop risk was fixed on 2026-08-06 (2379a08 threads capabilities, budgetInputTokens/OutputTokens, testWatch, enableLsp, sessionExtract, noArchive, plus hosted-caller ports) and the ACP adapter and coordinator now really use runKernel, so the wrapper has two real callers. Still open: the either/or the review asked for -- (a) make the CLI call runKernel and move the loop under kernel/, or (b) stop calling it a kernel. Any new CLI option must still be hand-added to the adapter; no test enforces parity between the CLI option table and the adapter map (not found).
- **Depends on:** HE-04
- **Why it matters:** One entry path means ACP/T3, coordinator and CLI cannot silently diverge. A cheap interim step is a parity test (every CLI option appears in the adapter or on an allowlist).
- **Risk:** Silent option drop on the ACP/coordinator path if a future flag is added to the CLI only.
- **Timeline:** started 2026-07-28; progressed since 2026-09-30
- **Evidence:** [`bin/local-bridge-runner.js:16`](../bin/local-bridge-runner.js); src/runner/kernel/agent-kernel.js:40-95 hand-written option map with comment 'These values used to disappear inside this hand-written adapter'; git log -S 'capabilities: input.capabilities' -> 2379a08 2026-08-06
- **How this was checked:** grep of bin and kernel today; git pickaxe for the fix date. (confidence: high)

<a id="it-n-1-dead-modules"></a>

#### `N-1-DEAD-MODULES` · Five runner modules are tested but loaded by nothing (the 'built, tested, never wired' class has no guard)

**Open** · open, not started · waiting on agent work · size M · last touched 2026-08-06

Several code files have passing tests but are never used by the actual program. The August review called this the project's recurring defect pattern and proposed a test that fails whenever a feature is tested but unreachable. That test was never written.

- **What remains:** Import-graph scan today (src/, bin/, scripts/): no importer for src/runner/context-compactor.js (364 lines), streaming-write.js (88), subprocess-pool.js (110), tool-prefetch.js (114), workspace-fingerprint.js (124); each has its own test file (streaming-write and workspace-fingerprint are also exercised by false-green redaction/telemetry tests, giving assurance about sinks that are not live). Also src/runner/agents/ is an empty directory left from the retired profiles, and src/runner/memory/index.js and kernel/index.js are barrel files nobody requires. N-1 from docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md asked for a reachability contract test with an explicit allowlist for deliberately dormant exports; no such test exists (grep 'dormant|reachab' in test/runner finds only capability-group reachability, FG-I6). Done = the contract test plus a decision per module (wire, delete, or allowlist as dormant).
- **Why it matters:** Turns the project's most repeated defect class into a failing test; immediately surfaces ~800 lines of dormant code for a keep/delete decision.
- **Risk:** Dormant-but-green modules keep attracting edits (see HE-08 / IMG-ESTIMATE-DEAD).
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** python require()-edge scan over src/bin/scripts (this session); test/runner/{streaming-write,subprocess-pool,tool-prefetch,workspace-fingerprint}.test.js exist; docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md N-1
- **How this was checked:** Scripted scan of require() edges; a module loaded only dynamically (computed path) would be missed, but none of the five is referenced by name anywhere in src/bin/scripts. (confidence: high)

<a id="it-exp-repair"></a>

#### `EXP-REPAIR` · --repair / --approve-repair remain experimental-gated

**Open** · immature prototype · waiting on agent work · size S · last touched 2026-07-31

A command that proposes (and, with a second switch, applies) fixes to a session log damaged by a crash. It stays behind the same experimental switch; normal resume already applies the safe subset automatically.

- **What remains:** bin/local-bridge-runner.js:318-338. Ledger-aware resume (F6) landed 2026-07-31; the standalone command was never field-validated (N-4) and never un-gated. Minor oddity: `process.exit(approve ? 0 : 0)`. --approve-repair is absent from README.md and the quickstart.
- **Depends on:** N-4
- **Why it matters:** Un-gating after N-4 completes the durability thread.
- **Risk:** Mutates session ledgers.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** [`bin/local-bridge-runner.js:318-338`](../bin/local-bridge-runner.js)
- **How this was checked:** read CLI block. (confidence: high)

<a id="it-wp3-wp5"></a>

#### `WP3-WP5` · Work-package remainders: storage status / preview-before-prune, compatibility 'doctor' command, generated help

**Open** · stalled · waiting on your decision · size L · last touched 2026-07-31

The July assessment grouped fixes into work packages. The core of each was done, but a few named extras never were: a command that shows how much disk the run records use and previews deletions, a 'doctor' command that checks the bridge is compatible before a run, and help text generated from one source.

- **What remains:** Not found today: no storage-status or prune-preview command in bin/ (the archive browser bin/local-bridge-archive.js exists but was not checked for prune preview); no 'doctor' subcommand (fingerprint:check/due/prepare scripts cover part of the WP4 intent and now run on a schedule with reports under docs/automation-ledger/fingerprint-checks/); CLI help is still a hand-written string in bin/local-bridge-runner.js; no before/after evaluation gate for changing effort defaults. Done = Alan decides which of these are still wanted; the rest get a won't-do annotation.
- **Question for you:** Of the leftover July work-package ideas (disk-usage status + preview-before-delete for run records; a pre-run compatibility 'doctor' check; help text generated from the runtime tables), which do you still want built, and which should be marked dropped?
- **Why it matters:** Doctor + storage status are novice-friendly conveniences; indefinite retention with 'no automatic deletion' means ~/.bridge-runner only grows.
- **Risk:** Run records accumulate without any size view.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** tracker WP3/WP4/WP5 text; package.json scripts (fingerprint:\* present, no doctor); bin/local-bridge-runner.js showHelp() is a literal string
- **How this was checked:** package.json scripts and bin listing; did not open local-bridge-archive.js. (confidence: medium)

<a id="it-exp-replay"></a>

#### `EXP-REPLAY` · --replay is hidden behind an experimental switch; its vocabulary does not match real ledgers (A1-F4)

**Open** · immature prototype · waiting on agent work · size M · last touched 2026-07-20

'Replay' is meant to re-read a saved session log and check it is consistent, without calling the model. It is a 55-line stub from May, disabled unless a special environment variable is set, because the events it looks for are not the ones the runner actually writes.

- **What remains:** bin/local-bridge-runner.js:296-316: --replay exits with 'experimental and hidden until ledger fixtures land' unless BRIDGE_RUNNER_EXPERIMENTAL=1. src/runner/replay-simulator.js unchanged since 2026-05-24 (c2d3f17). Both builders mention replay as a maintenance snippet. Done = align to the live ledger vocabulary with fixtures (N-4 would supply them) or delete.
- **Depends on:** N-4
- **Why it matters:** A working replay is the cheapest audit tool for a ledger-centric design.
- **Timeline:** started 2026-05-24; unchanged since 2026-09-30
- **Evidence:** [`bin/local-bridge-runner.js:296-316`](../bin/local-bridge-runner.js); git log -1 src/runner/replay-simulator.js -> c2d3f17 2026-05-24
- **How this was checked:** read CLI block; git log. Baseline tracked A1-F4 in the orchestration thread (PARKED). (confidence: high)

<a id="it-p2-03"></a>

#### `P2-03` · P2-03: bootstrap builds context that the main loop partly rebuilds or ignores

**Open** · stalled · waiting on agent work · size M · last touched 2026-07-20

When the runner starts it prepares its working context in one file (bootstrap.js) and then the main loop (run.js) prepares some of the same things again. Duplicate preparation is a place where the two copies can disagree.

- **What remains:** src/runner/bootstrap.js (149 lines) has had no commit since 2026-07-18 (5aea308); the 2026-07-26 context rebuild changed run.js heavily but nobody re-verified this finding or wrote a tracker card. Done = re-verify against current run.js, then either remove the duplication or annotate the tracker 'closed/moot after CX rebuild'.
- **Depends on:** HE-04 (run.js extraction) would naturally absorb it
- **Why it matters:** Small correctness and readability gain; mainly reduces run.js startup tangle.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** git log -1 (src/runner/bootstrap.js -> 5aea308 2026-07-18); tracker text: P2-03 appears once (finding only)
- **How this was checked:** git log on bootstrap.js; did not re-trace the duplication line by line. (confidence: medium)

<a id="it-p2-09"></a>

#### `P2-09` · P2-09: prompt-template 'recommended tools/permissions' are parsed but never enforced or checked

**Open** · stalled · waiting on agent work · size S · last touched 2026-07-20

Each reusable prompt template (review, cleanup, explore, grill, simplify, verify) can declare which tools it recommends. The runner reads that declaration but does nothing with it, so a template can 'recommend' tools the run does not actually offer.

- **What remains:** src/runner/prompts/registry.js:117-118 parses recommended-tools / recommended-permissions; the only consumer is bin/local-bridge-prompts.js (prints them). No check against the effective authority or tool-catalog. registry.js last changed 2026-06-29. The tracker's sub-item 'verify template rename' also never recorded. Done = narrow-only validation against the manifest (warn when a template recommends something not offered), or an explicit won't-fix card.
- **Why it matters:** Makes templates honest about what they need; low stakes.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** [`src/runner/prompts/registry.js:117-118`](../src/runner/prompts/registry.js); grep recommendedTools in src/runner and bin (only bin/local-bridge-prompts.js:64,108)
- **How this was checked:** grep today. (confidence: high)

<a id="it-p2-10"></a>

#### `P2-10` · P2-10: skills loader cannot see packaged skills ({name}/SKILL.md folders)

**Open** · stalled · waiting on agent work · size M · last touched 2026-07-20

A 'skill' is a reusable instruction file an agent can load on demand. The runner's skill loader only finds flat .md files, but every skill actually stored in this repository uses the folder-plus-SKILL.md layout, so the runner's run_skill tool finds none of them.

- **What remains:** src/runner/skills/skills-index.js has no SKILL.md handling (grep = 0) and has not changed since 2026-06-29 (32024e8). Tracked skills live at .cursor/skills/_/SKILL.md and .agents/skills/_/SKILL.md (8 each). Done = loader supports {name}/SKILL.md with realpath confinement and tests, or a recorded decision that runner skills are flat-file only.
- **Depends on:** P2-12 (where project skills live)
- **Why it matters:** Would make the 'skills' capability group usable with real skills; today the group is effectively empty in this repo.
- **Risk:** Loading skill folders widens what text reaches the model; needs the same path confinement as file tools.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** grep SKILL.md src/runner/skills/skills-index.js -> no match; git ls-files '_SKILL.md' -> .agents/skills/_ and .cursor/skills/\* only
- **How this was checked:** grep + git log today. (confidence: high)

<a id="it-p2-16"></a>

#### `P2-16` · P2-16: small command-line parsing and diagnostics defects

**Open** · stalled · waiting on agent work · size S · last touched 2026-07-20

A handful of small rough edges: a mistyped extra word silently becomes part of the prompt, negative or nonsense numbers are accepted for numeric settings, and some log entries name the tool as 'unknown'.

- **What remains:** Verified today: bin/local-bridge-runner.js:289 still does args.positionals.join(' '); numeric flags use `parseInt(x,10) || default` (lines 379-453, 687-690) so negatives pass and non-numbers silently fall back. tool-envelope.js:36 now falls back canonicalTool to meta.toolName (probably fixes the 'unknown' part, unverified). 'duplicate truncation language in read_file' not re-checked. No tracker card. The July handoff named this the first P2 to do ('small, standalone'). Done = validate numeric domains and unexpected positionals before startup with one actionable message each; card in tracker.
- **Why it matters:** Beginner-facing: turns silent mis-parses into clear messages. Cheap.
- **Risk:** A typo such as a mistyped flag value can today silently change the prompt or a budget.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** [`bin/local-bridge-runner.js:289`](../bin/local-bridge-runner.js); bin/local-bridge-runner.js:379-453 parseInt(...) || default; docs/runner-p2-next-session-handoff-2026-07-20.md entry-order item 4
- **How this was checked:** grep of the CLI today. (confidence: high)

<a id="it-p2-13"></a>

#### `P2-13` · P2-13: no single inventory / lifecycle contract for extension points

**Open** · open, not started · waiting on agent work · size M · last touched 2026-07-17

The runner can be extended in several ways (prompt templates, skills, hooks, instruction files, memory). There is no one generated list that says which extensions were loaded in a run and what authority each one has.

- **What remains:** No code or doc beyond the original finding. Natural home is HE-05 (observability contract) or the run manifest (src/runner/recovery/run-manifest.js). Done = one generated manifest per run listing each loaded extension, its source path and its authority effect; or an explicit decline.
- **Depends on:** HE-05; P2-10; P2-12
- **Why it matters:** Would let Alan see at a glance what shaped a given run.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** tracker text: P2-13 appears once; no matching module in src/runner file list
- **How this was checked:** file list + tracker grep; no deep search for partial implementations. (confidence: medium)

<a id="it-exp-memory"></a>

#### `EXP-MEMORY` · Runner memory features (--auto-memory, --session-extract, --review-memory) are opt-in, unreviewed since May, with pending proposals on disk

**Open** · immature prototype · waiting on your decision · size M · last touched 2026-05-30

The runner can keep notes between sessions: it can propose a 'memory' after a run and ask Alan to approve it. These features were built in May, are off by default, and have had no attention since. A few unreviewed proposals are sitting in the local folder.

- **What remains:** src/runner/memory/\* last commit 2026-05-30; memory-review.js 2026-05-24. .bridge-runner/memory-promotions/ in this checkout contains 3 entries (names/contents not read). No handoff or review covers the memory taxonomy after the July concordance (P1-13 touched instruction watching only). Undecided: whether runner memory is part of the minimal-runner direction at all.
- **Question for you:** Is runner-side memory (auto-memory and run-summary proposals) a direction you want to explore, or should it be labelled dormant? Either way: review or discard the 3 pending memory proposals (`node bin/local-bridge-runner.js --review-memory`).
- **Why it matters:** Memory is a real research question for a long-horizon lab; today it is neither used nor retired.
- **Risk:** Memory proposals can contain prompt/file details; they sit in a git-ignored folder.
- **Timeline:** started 2026-05-24; existed on 2026-09-30 but not listed then
- **Evidence:** git log -1 src/runner/memory -> a3adbac 2026-05-30; ls .bridge-runner/memory-promotions | wc -l -> 3; bin/local-bridge-runner.js help: --auto-memory, --review-memory, --session-extract
- **How this was checked:** git log, directory count only (contents not opened). (confidence: medium)

<a id="it-between-tools"></a>

#### `BETWEEN-TOOLS` · Sonnet 5.5 'between_tools' thinking setting is not offered by the runner

**Parked** · idea only · waiting on your decision · size S · last touched 2026-11-30

The newest Sonnet model has a setting that skips its up-front 'thinking' and only thinks between tool calls, which is faster. The runner's --thinking switch cannot select it.

- **What remains:** src/runner/model-catalog.js:45 note 'between_tools ... is still not exposed by this runner'; docs/bridge-maintenance-2026-11-30.md calls it an 'unchanged decision'. --thinking accepts auto | adaptive | off. Done = add the mode to THINKING_MODES, model rules, both builders and tests, or keep declining.
- **Question for you:** Add 'between_tools' as a --thinking choice for Sonnet 5.5 (touches runtime tables, both builders, tests), or keep it out?
- **Depends on:** CB-08
- **Why it matters:** A cheap speed/latency experiment on the default-family model.
- **Timeline:** started 2026-09-26; new since 2026-09-30
- **Evidence:** src/runner/model-catalog.js:45,97; docs/bridge-maintenance-2026-11-30.md 'Effort and thinking' and 'Limits'
- **How this was checked:** grep + tonight's maintenance record. (confidence: high)

<a id="it-p1-06-r2"></a>

#### `P1-06.r2` · P1-06 residual: header-isolated acceptance / rate-limit canary never run

**Parked** · parked on purpose · waiting on your decision · size M · last touched 2026-11-30

The bridge copies a small set of identifying request headers from the real Claude Code program (a 'fingerprint'). In July the copying was narrowed to a safe subset, but nobody ran the planned live test that removes headers one at a time to learn which ones the upstream service really requires.

- **What remains:** Residual #2 of the P1-06 card: 'Run a header-isolated 429/acceptance canary to confirm which headers the gateway actually requires, then tighten further if possible.' Needs live upstream calls. Residual #1 (refresh the pinned fallback) has been done repeatedly by the fingerprint automation, most recently to Claude Code 2.1.333 on 2026-11-30 (5aeeb9f / #35), but the tracker card was never annotated. The 2026-11-04 metering experiment touched proxy headers but was not this canary. Done = a dated record of which stable headers are required, or an explicit won't-do.
- **Question for you:** Run the one-header-at-a-time live canary (small paid/metered run against the subscription) to minimise replayed headers, or record it as not worth doing now that the fingerprint refresh is automated?
- **Depends on:** bridge running; Alan authorisation for live calls
- **Why it matters:** Would shrink the replayed header set to the proven minimum; mostly knowledge value.
- **Risk:** Live calls consume subscription window; a too-aggressive trim could cause upstream rejections.
- **Timeline:** started 2026-07-20; progressed since 2026-09-30
- **Evidence:** [`docs/runner-p2-next-session-handoff-2026-07-20.md`](../docs/runner-p2-next-session-handoff-2026-07-20.md) ('P1-06 residual' list items 1-3); 5aeeb9f 2026-11-30 (fallback refreshed to 2.1.333); repo grep 'canary' in docs/bridge-maintenance-2026-11-30.md and HANDOFF-entrypoint-metering-2026-11-04.md (no header-isolation canary)
- **How this was checked:** Read the P2 handoff residual list; checked tonight's commits; grepped two bridge records for a canary. Bridge-side detail belongs to the bridge slice. (confidence: medium)

<a id="it-he-08b-media"></a>

#### `HE-08b-MEDIA` · HE-08b: image/PDF content blocks from read_file bypass the text secret-scrub

**Parked** · parked on purpose · size S · last touched 2026-10-17

When the runner reads a picture or PDF it passes the raw file to the model. The secret-blanking step only understands text, so a screenshot containing a password is passed through and stored as-is.

- **What remains:** src/runner/media-read.js and tool-result-content.js contain no scrub/redact call (grep). The baseline recorded 'multimodal scrub guidance set' (documentation-level acceptance) rather than a code change. This is inherent (binary cannot be pattern-scrubbed); the open part is whether full-trace/transcript sinks persist the base64 and whether docs/threat-model.md states it. Not re-verified in the threat model.
- **Why it matters:** Mostly a documentation/acceptance item.
- **Risk:** Screenshots of secrets persist in run records; ACP image prompts (October) widen the path.
- **Timeline:** started 2026-07-28; unchanged since 2026-09-30
- **Evidence:** grep 'scrub\|redact' src/runner/media-read.js src/runner/tool-result-content.js -> none
- **How this was checked:** grep only; did not read threat-model.md media section. (confidence: low)

<a id="it-rx-20"></a>

#### `RX-20` · Network tools for the runner (web fetch, web search, MCP client) -- deferred until an egress policy exists

**Parked** · parked on purpose · size XL · last touched 2026-09-26

The runner deliberately has no tools that reach the internet (fetching a web page, searching, or connecting to external tool servers via MCP, the Model Context Protocol). This was parked in June until there is a design for controlling outbound network access.

- **What remains:** tool-catalog.js has no web or MCP tool; --no-network is a best-effort proxy guard for shell only. Revisit conditions from section 7: egress allowlists + opt-in flag + threat-model update (WebFetch); bridge capability audit (WebSearch -- a server-side tool that may not work on the OAuth route); trust model + allowlisted servers (MCP). No egress design document exists. Related evidence since: the srt sandbox evaluation (2026-07-31) and the no-network ceiling fix (2026-09-09) are partial building blocks.
- **Depends on:** an egress policy design
- **Why it matters:** The largest capability gap versus Claude Code; also the largest new attack surface.
- **Risk:** Prompt-injection and exfiltration surface; must not be added silently.
- **Timeline:** started 2026-06-27; unchanged since 2026-09-30
- **Evidence:** docs/runner-expansion-roadmap.md section 7; src/runner/tool-catalog.js CAPABILITY_GROUPS (no network group)
- **How this was checked:** read catalog groups and roadmap section. (confidence: high)

<a id="it-rx-22b"></a>

#### `RX-22b` · Never started: 'stop' and 'post_compact' hook events; hooks still cannot block an action

**Parked** · idea only · waiting on your decision · size M · last touched 2026-09-09

'Hooks' are small user-supplied commands the runner fires at set moments (session start, before/after a tool). Two moments from the roadmap were never added: when the model finishes a turn ('stop') and after old context is trimmed ('post_compact'). Hooks also only observe -- they cannot veto anything.

- **What remains:** Hook events today: session_start, pre_model_request, post_model_response, pre_tool, post_tool, session_end. No 'stop' or 'post_compact' (grep). hook-runner.js still uses spawnSync (blocking) and its result is logged, not consumed as a decision. See HOOKS-PROPOSALS for the fuller design that was archived.
- **Question for you:** Are executable hooks a direction to develop (new events + the ability to block), or is the current observe-only hook layer enough?
- **Depends on:** HOOKS-PROPOSALS
- **Why it matters:** post_compact hook would let Alan re-inject critical instructions after trimming; stop hook enables deterministic end-of-turn checks.
- **Risk:** Executable hooks need the same bar as shell.
- **Timeline:** started 2026-06-27; unchanged since 2026-09-30
- **Evidence:** docs/runner-expansion-roadmap.md section 11 'Hooks' table; src/runner/hooks/hook-runner.js:7,50 spawnSync
- **How this was checked:** grep + read. (confidence: high)

<a id="it-forensics-0720"></a>

#### `FORENSICS-0720` · Run-forensics suggestions from 2026-07-20 never tried: 'harness contract' in the prompt; retry-budget review

**Parked** · idea only · size S · last touched 2026-08-22

A July report reconstructed four real runner sessions (one died from upstream errors, one from a truncated reply). It suggested two small experiments: tell the model its own limits in ten lines of prompt, and reconsider how many times the runner retries a failed connection.

- **What remains:** docs/archive/unsorted-2026-08-22/runner-run-forensics-p2-15-2026-07-20.html closing table: (1) a 10-line 'harness contract' via --append-system-prompt stating output cap, budgets, unreviewed writes and who runs checks, then a deliberately write-heavy run at --max-tokens 2000 to see whether the model splits its writes; (2) 'MAX_BRIDGE_RETRIES = 2 too thin?' -- still 2 (run.js:67). Archived unreferenced on 2026-08-22.
- **Depends on:** APR-P1-5
- **Why it matters:** (1) is a cheap, genuinely informative prompt experiment about model self-knowledge of harness limits.
- **Risk:** (1) needs a small paid run.
- **Timeline:** started 2026-07-20; existed on 2026-09-30 but not listed then
- **Evidence:** archived forensics report, final table; [`src/runner/run.js:67`](../src/runner/run.js)
- **How this was checked:** read the report's summary and closing table only. (confidence: medium)

<a id="it-he-10"></a>

#### `HE-10` · HE-10: no type checking at module boundaries

**Parked** · idea only · waiting on agent work · size M · last touched 2026-07-28

JavaScript does not check that data passed between parts of the program has the expected shape. The review suggested switching on a light checker for the few files where shapes matter most. Never started, never decided.

- **What remains:** grep '@ts-check' in src/ and bin/ = 0. Runtime shape checking exists only in message-contract.js. Done = `// @ts-check` plus JSDoc types on kernel/contract.js, tool-envelope.js, session-ledger.js with a `tsc --noEmit --checkJs` step in CI, or an explicit decline.
- **Depends on:** adds a typescript devDependency (Alan's call)
- **Why it matters:** Catches the 'option silently dropped' class (HE-03) mechanically.
- **Timeline:** started 2026-07-28; unchanged since 2026-09-30
- **Evidence:** grep -rn ts-check src bin -> none
- **How this was checked:** grep. (confidence: high)

<a id="it-he-11"></a>

#### `HE-11` · HE-11: playbook control documents (docs/control/\*) deliberately not created

**Parked** · parked on purpose · size M · last touched 2026-07-28

An external 'harness engineering' playbook expects a set of standard control documents. The review itself advised against creating empty templates just to satisfy a checklist.

- **What remains:** No docs/control/ directory. Nothing to do unless Alan adopts the playbook; if so the documents must be written against the real modules.
- **Depends on:** HE-05
- **Why it matters:** Little on its own.
- **Timeline:** started 2026-07-28; unchanged since 2026-09-30
- **Evidence:** docs/harness-engineering-runner-runtime-review-2026-07-28.html HE-11 text 'Do not dump empty template prose'
- **How this was checked:** read finding text. (confidence: high)

<a id="it-cx-deferred"></a>

#### `CX-DEFERRED` · Compaction rebuild: seven explicitly deferred follow-ups

**Parked** · parked on purpose · size L · last touched 2026-07-26

When the runner's context-management system (how it trims old conversation to stay within the model's memory limit) was rebuilt in July, seven related ideas were deliberately left for later.

- **What remains:** From the plan's 'Explicitly deferred' list: (1) Anthropic server-side context_management compaction beta as a comparison arm; (2) repair of the bridge's /v1/messages/count_tokens handler, which still exists in src/server.js:182 (bridge layer); (3) transcript-based recovery of history already destroyed in old sessions; (4) a raw-result blob store / archive format for very large sessions; (5) incremental session scrub/serialisation; (6) archive-collector memory refactor; (7) dollar-denominated budget controls (note --max-cost-usd exists as a stop; the broker still meters tokens only -- see N-3). None was started; the plan says revisit only on evidence. The 2026-09-06 history group and headline index partly reduce the need for (3)/(4).
- **Why it matters:** (1) is the most interesting experiment: does the provider's own compaction beat the hand-built projection? Needs live runs.
- **Risk:** (2) touches bridge files on the do-not-modify list.
- **Timeline:** started 2026-07-26; unchanged since 2026-09-30
- **Evidence:** docs/Bridge Runner Compaction & Context-Management PLAN -tentative.md lines 169-178, 636; src/server.js:181-182 count_tokens handler present
- **How this was checked:** read the plan's deferred list; grep server.js. (confidence: high)

<a id="it-rx-22a"></a>

#### `RX-22a` · Never started: --add-dir (extra read-only folders beside --cwd)

**Parked** · idea only · waiting on your decision · size M · last touched 2026-06-29

The runner works inside exactly one project folder. The roadmap suggested optionally letting it read a second folder (for example a shared library) under the same protection rules.

- **What remains:** grep 'add-dir' in src/runner and bin: none. Single --cwd only.
- **Question for you:** Still wanted (read-only second root with the same deny rules), or drop?
- **Why it matters:** Useful for cross-repo reading (e.g. the sibling Codex lab) without shell.
- **Risk:** Widens path confinement -- safety-boundary work.
- **Timeline:** started 2026-06-27; unchanged since 2026-09-30
- **Evidence:** docs/runner-expansion-roadmap.md section 11 'SDK and multi-repo patterns'; grep add-dir -> none
- **How this was checked:** grep. (confidence: high)

<a id="it-rx-22c"></a>

#### `RX-22c` · Never written: 'code-review agent team' coordinator recipe

**Parked** · idea only · size S · last touched 2026-06-29

The roadmap promised a short recipe showing how to use the coordinator to run a small team of reviewing agents over a change. It was never written.

- **What remains:** Section 11: 'Phase 2 -- document coordinator recipe; no GitHub webhook in lab'. No such doc found by name. Blocked in practice by HE-09 (coordinator status) and the verify false-success bug.
- **Depends on:** HE-09; APR-P1-3
- **Why it matters:** Little until the coordinator decision is made.
- **Timeline:** started 2026-06-27; unchanged since 2026-09-30
- **Evidence:** docs/runner-expansion-roadmap.md section 11 'Commands, skills, and subagents' table
- **How this was checked:** roadmap read; no exhaustive doc search. (confidence: medium)

<a id="it-rx-ci-hardening"></a>

#### `RX-CI-HARDENING` · Headless/CI lane: read-only GitHub Actions proof of concept exists; 'future hardening' list untouched

**Parked** · parked on purpose · size L · last touched 2026-06-29

There is a manually triggered automation that runs the runner in look-only mode on Alan's own Mac via GitHub Actions. The roadmap listed what would have to be true before any automated run could edit files or use shell; none of it was started.

- **What remains:** Section 12 'Future hardening (not commitments)': secrets handling for hosted runners, command/branch allowlists, threat-model section for CI boundaries, explicit opt-in for write/shell in CI. .github/workflows/bridge-runner-readonly-poc.yml still present; actions-runner/ is git-ignored. Whether the self-hosted runner is still registered/working was not checked.
- **Why it matters:** Low unless unattended scheduled runs become a goal.
- **Timeline:** started 2026-06-29; existed on 2026-09-30 but not listed then
- **Evidence:** docs/runner-expansion-roadmap.md section 12; .github/workflows/bridge-runner-readonly-poc.yml exists
- **How this was checked:** roadmap + workflow listing; workflow file not opened. (confidence: medium)

<a id="it-hooks-proposals"></a>

#### `HOOKS-PROPOSALS` · Ten runtime consent-hook proposals + four hook performance findings (archived unreferenced, no decision)

**Dropped** · abandoned · waiting on your decision · size L · last touched 2026-08-22

A July design note proposed ten automatic safety checks that would run while the runner works (for example: re-ask before network commands, pause when too many files change, warn when the work drifts from the task). It also found that the hook mechanism is slow and cannot block anything. The note was filed away in August without anyone deciding on it.

- **What remains:** docs/archive/unsorted-2026-08-22/runtime-consent-hooks.html. Performance findings P1-P4: hooks run with spawnSync and a 120 s default timeout (still true: hook-runner.js:7,50); per-tool hooks re-serialise the parallel read batch; hooks observe but cannot decide (no allow/deny protocol); payloads are not passed to the hook process. Proposals: 1 path-scope guard, 2 consent-mode escalation sentinel, 3 network-egress re-consent, 4 blast-radius diff budget, 5 outbound secret-leak scrubber, 6 lane and branch verifier, 7 scope-drift detector, 8 new-territory write confirmation, 9 budget checkpoint consent, 10 consent audit trail. Partially overtaken: #6 by the --worktree flag and git consent gate (2026-08-07), #5 by the central redaction boundary, #1 by resolveFileTarget re-checks at execute. Not overtaken: 2, 3, 4, 7, 8, 9, 10 and all four performance findings.
- **Question for you:** Reopen any of the consent-hook ideas (most distinctive: 'pause when a run touches more than N files', 're-ask before network commands even in don't-ask mode', 'budget checkpoint consent'), or leave the whole note archived?
- **Depends on:** RX-22b
- **Why it matters:** Several proposals are deterministic-control ideas in exactly the spirit of the project (harness-enforced, not model-discretion).
- **Timeline:** started 2026-07-18; unchanged since 2026-09-30
- **Evidence:** docs/archive/unsorted-2026-08-22/runtime-consent-hooks.html Parts 1-2; src/runner/hooks/hook-runner.js:7,50
- **How this was checked:** read Parts 1-2 of the archived note; grep hook-runner. (confidence: high)

<a id="it-cu-plan-parity"></a>

#### `CU-PLAN-PARITY` · Cursor plan 'Beyond perf parity lab-notes': nine of ten steps never done (lab-notes programme abandoned)

**Dropped** · abandoned · last touched 2026-07-26

A May planning file proposed a set of comparison notes between this runner and Claude Code (a parity matrix, a permission-modes map, an observability contract, a structured-output study, weekly integration notes and more). Only the first step -- creating six Cursor skills -- was done. The lab-notes folder they were to live in no longer exists.

- **What remains:** .cursor/plans/beyond_perf_parity_lab-notes_9f8dc4a8.plan.md: pending = parity-matrix-v1, permission-modes-doc, observability-contract, oauth-demo-runbook, bench-parity-evidence, structured-output-spike, weekly-integration, anthropic-official-posture, anthropic-platform-watch; completed = doc-lane-charters. lab-notes/ is absent from the working tree. The six skills it created are the stale .cursor skills of P2-11. Ideas with surviving value under other names: observability contract (HE-05), structured output parity (never studied), parity matrix (roadmap section 3 gap table, stale).
- **Depends on:** P2-11
- **Why it matters:** 'Structured output' (asking the model for schema-checked JSON) is the one idea here with no successor anywhere in the project.
- **Risk:** The plan file has no 'historical' header; Cursor may treat pending todos as live.
- **Timeline:** started 2026-05-24; unchanged since 2026-09-30
- **Evidence:** .cursor/plans/beyond_perf_parity_lab-notes_9f8dc4a8.plan.md frontmatter; ls lab-notes -> absent
- **How this was checked:** read frontmatter; ls. (confidence: high)

<a id="it-profiles-retired"></a>

#### `PROFILES-RETIRED` · Agent profiles and capability profiles (--agent, --profile, list flags; roadmap sections 5.0 and 6.1)

**Dropped** · retired by decision · last touched 2026-07-18

Named bundles of settings ('profiles') that selected a persona or a tool set with one switch. Built in June, retired on 2026-07-18 in favour of capability groups, prompt templates and builder presets.

- **What remains:** Enforced by test/runner/profiles-retired.test.js and scripts/check-agent-docs.js; historical code under docs/archive/runner-profiles/. Section 6.1 'composable tool capability profiles' (.bridge-runner/profiles/\*.json with per-tool allow/deny and argument constraints such as 'bash only for git status') was never built and is covered by the same retirement; its underlying need -- finer-grained permissions than accept-edits / allow-shell -- has no successor design.
- **Why it matters:** The unmet need (argument-level permission rules) is a possible future direction under a different name.
- **Timeline:** started 2026-06-28; unchanged since 2026-09-30
- **Evidence:** CLAUDE.md Safety Rules retirement invariant; test/runner/profiles-retired.test.js (per Enforced Rule Table); docs/runner-expansion-roadmap.md section 6.1
- **How this was checked:** CLAUDE.md + roadmap. (confidence: high)

<a id="it-rx-nongoals"></a>

#### `RX-NONGOALS` · Explicit non-goals and deferrals from the June roadmap (still in force)

**Dropped** · retired by decision · last touched 2026-06-29

Ideas that were considered and deliberately turned down, so they are not mistaken for forgotten work.

- **What remains:** Declined (roadmap section 8 + extensions Part 4): removing the spawn-depth-1 cap on sub-agents; a remote web user interface that runs the runner; a plugin marketplace for tools; automatically applying permission escalations the model asks for; NotebookEdit, PowerShell, Artifact, Cron\*, RemoteTrigger, PushNotification, hosted Workflow, agent teams/SendMessage, ToolSearch/deferred tool loading, plugins/managed settings; OpenAI-compatible routes and API-key fallback (transport invariants). Deferred with reasons (section 11): a real 'auto' permission mode with a classifier ('don't fake it' -- today --permission-mode auto is just an alias); an operating-system sandbox for shell ('large lift'; the 2026-07-31 srt evaluation is the only follow-up); PermissionRequest routing to Slack/another model; inline bash in slash commands.
- **Why it matters:** Listed so the report can show 'said no on purpose'. The OS-sandbox and classifier-auto-mode items are the two deferrals most worth revisiting.
- **Timeline:** started 2026-06-27; existed on 2026-09-30 but not listed then
- **Evidence:** docs/runner-expansion-roadmap.md sections 8, 11; docs/runner-expansion-roadmap-extensions.html Part 4
- **How this was checked:** read both documents. (confidence: high)

<a id="it-exp-legacy-flags"></a>

#### `EXP-LEGACY-FLAGS` · Deprecated and alias flags still accepted (--resume, --max-context-tokens, --permission-mode auto, --allowed-tools, --template, --verbose)

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-09-26

Several old command-line switches are kept for compatibility: some are rejected with a message, some silently map to newer ones. They add clutter to the help screen a beginner reads.

- **What remains:** --resume is parsed only to be rejected (line 554); --max-context-tokens is a 'DEPRECATED legacy cumulative warning/2x-stop alias'; --permission-mode auto is a 'legacy alias for dont-ask' with no classifier; --allowed-tools and --template are aliases. --task-scope and --compact-each-turn are May-era presets whose help text references a 'playbook' and compaction semantics that predate the July rebuild (not re-verified that they still do something sensible). V2 builder deliberately does not offer most of these. Done = a removal date or an explicit keep decision; re-verify the two presets against context-runtime-policy.js.
- **Depends on:** P2-16
- **Why it matters:** Smaller help surface; pairs with P2-16.
- **Timeline:** started 2026-07-20; existed on 2026-09-30 but not listed then
- **Evidence:** bin/local-bridge-runner.js:60,67-68,90,107,111,438-443,554; docs/command-builder-coherence-check-2026-09-26.html 'Deliberately not offered in V2'
- **How this was checked:** read help text and grep; preset behaviour not traced. (confidence: medium)

<a id="it-quickstart-stale"></a>

#### `QUICKSTART-STALE` · Runner quickstart page is two months behind the runtime

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-09-26

docs/runner-quickstart.html is the beginner's walk-through for the runner. It has not changed since 2026-09-26 and omits several current switches; one model recommendation is out of date.

- **What remains:** Scripted comparison of the CLI's 78 parseArgs options against the page: not mentioned at all -- --worktree, --prompt-template/--template/--prompt-arg, --budget-input-tokens, --budget-output-tokens, --confirm-timeout, --include-claude-md, --include-skills, --append-system-prompt-file, --system-prompt-file, --exclude-dynamic-system-prompt-sections, --no-archive, --no-session-persistence, --approve-repair, --inherit-workspace-trust, --update. It still lists --permission-mode and --max-context-tokens. Line ~610 recommends `--model claude-fable-5-1` 'for the most capable one' while the 2026-11-30 catalog lineup is Fable 5.2 / Opus 5.5 / Sonnet 5.5 / Haiku 5.5 (the id still resolves through a family pattern; not verified). The docs gate only checks that the page names every non-hidden tool. Done = refresh pass, ideally with a gate that every non-internal flag is mentioned.
- **Depends on:** WP6
- **Why it matters:** This is the page a returning owner reads first.
- **Timeline:** started 2026-09-26; new since 2026-09-30
- **Evidence:** git log -1 docs/runner-quickstart.html -> 899ba4a 2026-09-26; scripted flag diff (this session); docs/bridge-maintenance-2026-11-30.md 'Current lineup'; scripts/check-runner-manifest.js:29,298 (quickstart check covers tools only)
- **How this was checked:** scripted comparison + grep today. (confidence: high)

<a id="it-cxr-03-plan"></a>

#### `CXR-03-PLAN` · Cursor plan 'Phase 3 critique': four steps still marked pending (Alan confirmation, roadmap amendment, doc alignment, archive proposals)

**Housekeeping** · stale or contradictory record · waiting on your decision · size S · last touched 2026-08-25

A Cursor planning file from August asked Alan to choose between three designs for the Codex project's third phase and listed follow-up paperwork. All four steps are still marked 'pending' in the file, although the Codex project has since moved on with the 'native' design.

- **What remains:** .cursor/plans/phase_3_critique_0395e9cc.plan.md todos: confirm-direction (pending), amend-roadmap (pending), align-agent-docs (pending), archive-proposals (pending). The fork has a branch codex/phase-3-responses-native and commit b2be1a4 (2026-08-25) 'Add archived proposals and critiques for Phase 3', and its October handoff speaks of 'native Responses history', so the direction was de facto 'Native DNA'. Never recorded as Alan's decision in this repo; roadmap copy here never amended.
- **Question for you:** Confirm for the record that the Codex project's Phase 3 direction is the 'native' design (what was built), so the pending plan file and this repo's roadmap copy can be marked historical?
- **Why it matters:** Paperwork; closes a dangling 'needs Alan' flag.
- **Timeline:** started 2026-08-25; unchanged since 2026-09-30
- **Evidence:** .cursor/plans/phase_3_critique_0395e9cc.plan.md frontmatter todos; fork git branch -a; fork commit b2be1a4
- **How this was checked:** read plan frontmatter and fork branch list. (confidence: medium)

<a id="it-e1-e2"></a>

#### `E1-E2` · Harness review still carries two known errors with no erratum note in the file

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-07-31

The July harness review contains two known mistakes (a wrong line-count caption, and a wrong list of examples under finding HE-03). A later fact-check said to mark them inside the review; that was never done, so the review still reads as correct.

- **What remains:** The review HTML has one commit (e822aec, 2026-07-28) and its text contains no 'errat' string. CLAUDE.md warns readers ('Carries two known errata (E1..., E2...) -- read the validation record before quoting it') but the file itself does not. Additionally the HE-03 example list is now doubly stale because 2379a08 fixed the dropped options, and HE-02 text ('no PR-required workflow') is stale since ci.yml. Done = dated erratum/status banner at the top of the review.
- **Why it matters:** Cheap; stops mis-quotation.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** git log (docs/harness-engineering-runner-runtime-review-2026-07-28.html -> single commit e822aec); grep -i errat on text extract -> none
- **How this was checked:** git log + grep. (confidence: high)

<a id="it-conc-tracker-frozen"></a>

#### `CONC-TRACKER-FROZEN` · The single tracker has not been annotated since 2026-07-26

**Housekeeping** · stale or contradictory record · waiting on your decision · size M · last touched 2026-07-26

One HTML page is supposed to be the only place that records which of the 43 runner 'claim versus behaviour' gaps are closed. It stopped being updated on 2026-07-26, so it no longer shows the true state of the P2 (lower-priority) band or anything that happened since.

- **What remains:** Last commit touching the tracker is e33580b (2026-07-26). It carries annotation cards only for P0-01..12, P1-01..15, WP2, P2-01, P2-02, P2-15 and CX-01..10. No card exists for P2-03..P2-14 or P2-16, for the P1-06 residuals (fallback refreshed five times since, latest 2.1.333 on 2026-11-30), for HE-/FD- items that CLAUDE.md says should be 'registered inside the concordance tracker', or for the 2026-11-10/11 mistake-class work that closed HE-02. Done = one dated annotation pass giving every P2 item an explicit state (closed / won't-fix / open) and registering graduated HE/FD items, or an owner decision to retire the tracker in favour of a newer status page.
- **Question for you:** Keep docs/runner-runtime-concordance-assessment-2026-07-17.html as the single tracker (and have an agent bring it up to date), or retire it as a historical record and name a new single status page?
- **Why it matters:** Restores one trustworthy status page; every later agent currently has to re-derive P2 status from code.
- **Risk:** CLAUDE.md warns that stale status has already misled agents for days; this is the same failure in the tracker itself.
- **Timeline:** started 2026-07-17; unchanged since 2026-09-30
- **Evidence:** git log (docs/runner-runtime-concordance-assessment-2026-07-17.html -- newest commit e33580b 2026-07-26); text extract of tracker (each of P2-03..P2-14, P2-16 appears exactly once (the original finding), no annotation card); CLAUDE.md 'Single tracker' paragraph (still names it as the tracker; tracker text has zero 'FD-' or 'HE-' strings)
- **How this was checked:** git log on the file; grep of text extract for P2-nn occurrences and for 2026-08..11 dates (none). (confidence: high)

<a id="it-cx-plan-header"></a>

#### `CX-PLAN-HEADER` · Compaction plan document still says 'Implementation status: Not started' and is named '-tentative'

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-07-26

The plan for the July context-management rebuild was carried out in full, but the plan file's own header still says nothing has been built, and its filename still says 'tentative'.

- **What remains:** docs/'Bridge Runner Compaction & Context-Management PLAN -tentative.md' line 5 'Implementation status: Not started'; tracker card says 'Implemented CX-01-CX-10' (e33580b 2026-07-26). Done = a one-line dated banner (or move to docs/archive).
- **Why it matters:** Prevents an agent re-planning finished work.
- **Risk:** Exactly the stale-status failure CLAUDE.md warns about.
- **Timeline:** started 2026-07-26; existed on 2026-09-30 but not listed then
- **Evidence:** plan file line 3-5; tracker annotation 'Implemented CX-01-CX-10'
- **How this was checked:** read header lines. (confidence: high)

<a id="it-rx-00"></a>

#### `RX-00` · June expansion roadmap is still cited as the live map but describes retired features and stale status

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-06-29

The June roadmap listed which abilities to add to the runner. Almost all of it was built within days, and some of what it describes (agent profiles, capability profiles) was later retired. The document was never updated, yet the README still points readers to it as the plan.

- **What remains:** docs/runner-expansion-roadmap.md last commit 01138eb (2026-06-29). Stale content includes: section 13 'Phase 1 next: read_file paging, then ask_user_question' (both shipped); section 11 'hook-dispatcher records matches with action: log only -- it does not execute commands' (exec hooks shipped 32024e8); section 5.4-5.7 written as future (background shell, run_skill, LSP, images/PDF all shipped); section 6.1 and the section 11 tables present --agent / --profile as available or planned (retired 2026-07-18); 'Compaction in context-compactor.js' (dead module). README.md:55 and :517 link it as 'a categorized plan'. Done = a status banner at the top mapping each numbered section to shipped / retired / deferred / never started (this inventory supplies the map), or move it to docs/archive and fix the README links.
- **Why it matters:** Removes a document that actively contradicts two safety invariants (profiles retired) from the README's front door.
- **Risk:** An agent following README -> roadmap could try to restore --agent/--profile; the profiles-retired test would catch it, but only after wasted work.
- **Timeline:** started 2026-06-27; unchanged since 2026-09-30
- **Evidence:** git log -1 docs/runner-expansion-roadmap.md -> 01138eb 2026-06-29; docs/runner-expansion-roadmap.md sections 5.4-5.7, 6.1, 11 (hooks table), 13; README.md:55,517
- **How this was checked:** read the roadmap sections and README links today. (confidence: high)

<a id="th-orchestration"></a>

### AI-orchestration study and the native coordinator

_39 items: 9 needs you, 1 in flight, 15 open, 10 parked, 4 housekeeping_

A July study of who should own the loop that drives a model, followed by three rounds of small experiments on the runner: crash recovery, a session ledger, and a coordinator that fans work out to several workers.

> **Maturity:** The experiments finished on 2026-07-31 and produced useful results. Their follow-up list has not been touched since August, and the coordinator they built is unreviewed and undeclared.

| Item                                     | Title                                                                                            | Status                            | Waiting on       | Size | Last touched |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------- | ---------------- | ---- | ------------ |
| [`A3-F4`](#it-a3-f4)                     | Budget limiter ignores cached tokens (same as N-3 "meter cost, not tokens")                      | Needs you: awaiting your decision | your decision    | M    | 2026-08-31   |
| [`APR-P2-1`](#it-apr-p2-1)               | Native coordinator keeps its state only in memory                                                | Needs you: awaiting your decision | your decision    | L    | 2026-08-31   |
| [`HE-05-OTEL`](#it-he-05-otel)           | Observability half of HE-05: docs/OBSERVABILITY.md with OpenTelemetry naming                     | Needs you: awaiting your decision | your decision    | M    | 2026-08-31   |
| [`ORCH-DIR`](#it-orch-dir)               | Whole orchestration direction: is any of the runner-side follow-through still wanted?            | Needs you: awaiting your decision | your decision    | S    | 2026-08-31   |
| [`N-2`](#it-n-2)                         | Quality comparison of parallel versus sequential coordinator runs (never measured)               | Needs you: awaiting your decision | your decision    | M    | 2026-08-10   |
| [`P1a`](#it-p1a)                         | Rename-workflow worker contract (the thesis existence proof)                                     | Needs you: awaiting your decision | your decision    | M    | 2026-08-10   |
| [`PROTO-DISK`](#it-proto-disk)           | Prototype scratch evidence is missing from disk, including the L1 notes CLAUDE.md points to      | Needs you: awaiting your action   | an action by you | S    | 2026-08-06   |
| [`PR-21`](#it-pr-21)                     | Draft pull request #21: third revision (R2) of the orchestration study, never merged             | Needs you: awaiting your decision | your decision    | S    | 2026-07-30   |
| [`STUDY-DOWNLOADS`](#it-study-downloads) | Leftover study drafts in ~/Downloads and the archived original                                   | Needs you: awaiting your action   | an action by you | S    | 2026-07-30   |
| [`COORD-REVIEW`](#it-coord-review)       | Native coordinator: 08-06 code slice has no handoff and no Cursor review; not in README          | In flight: awaiting review        | a Cursor review  | M    | 2026-09-10   |
| [`A1-F4`](#it-a1-f4)                     | Dead check in the replay simulator (looks for events the runner never writes)                    | Open: open, not started           | agent work       | S    | 2026-08-31   |
| [`A1-F5`](#it-a1-f5)                     | A failed resume is recorded as healthy                                                           | Open: open, not started           | agent work       | S    | 2026-08-31   |
| [`DDG-ADAPTER`](#it-ddg-adapter)         | Datadog metrics exporter the setup guide assumes (not built)                                     | Open: open, not started           | your decision    | M    | 2026-08-22   |
| [`APR-P1-1`](#it-apr-p1-1)               | Runner-made worktrees are blocked by the runner's own protected-path list                        | Open: open, not started           | agent work       | M    | 2026-08-10   |
| [`APR-P1-2`](#it-apr-p1-2)               | Resuming a session does not return to its worktree                                               | Open: open, not started           | agent work       | M    | 2026-08-10   |
| [`APR-P1-3`](#it-apr-p1-3)               | Coordinator reports verification "completed" without checking the verdict                        | Open: open, not started           | agent work       | M    | 2026-08-10   |
| [`APR-P1-4`](#it-apr-p1-4)               | Failed research workers still feed the plan                                                      | Open: open, not started           | agent work       | S    | 2026-08-10   |
| [`APR-P1-5`](#it-apr-p1-5)               | Network retries may use up a task's step allowance (unverified claim)                            | Open: open, not started           | agent work       | S    | 2026-08-10   |
| [`APR-P2-2`](#it-apr-p2-2)               | Dependencies between plan steps only order them; results are not passed along                    | Open: open, not started           | agent work       | M    | 2026-08-10   |
| [`N-1`](#it-n-1)                         | Reachability test: every exported orchestration feature has a real command-line path             | Open: open, not started           | agent work       | M    | 2026-08-10   |
| [`N-4`](#it-n-4)                         | Dry-run the repair planner over the real session-ledger collection                               | Open: open, not started           | agent work       | S    | 2026-08-06   |
| [`P2c`](#it-p2c)                         | Gateway design memo (four unbuilt pieces)                                                        | Open: open, not started           | agent work       | M    | 2026-08-06   |
| [`C3-2`](#it-c3-2)                       | Two different rules for "which actions were left unfinished" in the session ledger               | Open: open, not started           | agent work       | S    | 2026-07-31   |
| [`F6-REPAIR-FLAG`](#it-f6-repair-flag)   | Manual --repair command is still an experimental, environment-gated path                         | Open: immature prototype          | a Cursor review  | M    | 2026-07-31   |
| [`DIR-A`](#it-dir-a)                     | Fold the Claude Agent SDK into the study as section 4.8                                          | Open: stalled                     | agent work       | S    | 2026-07-30   |
| [`P2a-DBOS`](#it-p2a-dbos)               | DBOS arm of the durability comparison (never run)                                                | Parked: parked on purpose         | your decision    | M    | 2026-08-31   |
| [`N-5`](#it-n-5)                         | CodeAct versus path safety (gate before any promotion)                                           | Parked: parked on purpose         | nothing (parked) | M    | 2026-08-10   |
| [`P3a`](#it-p3a)                         | Agent-as-tool comparison across three vendor toolkits (never run)                                | Parked: parked on purpose         | nothing (parked) | L    | 2026-08-10   |
| [`A1-F2`](#it-a1-f2)                     | Hard kill can still repeat the one action that was in flight                                     | Parked: parked on purpose         | nothing (parked) | L    | 2026-08-06   |
| [`A3-F3`](#it-a3-f3)                     | Default step limit per research worker is too small for broad research                           | Parked: parked on purpose         | nothing (parked) | S    | 2026-07-31   |
| [`P3b`](#it-p3b)                         | Design notes: local zero-round-trip execution and mid-script checkpointing                       | Parked: idea only                 | agent work       | S    | 2026-07-31   |
| [`P4-AF`](#it-p4-af)                     | P4 residual: Microsoft Agent Framework executor mount behaviour                                  | Parked: idea only                 | nothing (parked) | S    | 2026-07-30   |
| [`P4-ARXIV`](#it-p4-arxiv)               | P4 residual: verify three research papers that could not be opened                               | Parked: idea only                 | nothing (parked) | S    | 2026-07-30   |
| [`P4-LG`](#it-p4-lg)                     | P4 residual: LangGraph Lite-versus-Enterprise feature matrix                                     | Parked: idea only                 | nothing (parked) | S    | 2026-07-30   |
| [`P4-MCP`](#it-p4-mcp)                   | P4 residual: Model Context Protocol 2026-07-28 revision stabilization (same item as direction C) | Parked: parked on purpose         | nothing (parked) | S    | 2026-07-30   |
| [`DOC-BANNERS`](#it-doc-banners)         | Three orchestration documents need a "superseded" or "absorbed" banner                           | Housekeeping: housekeeping        | agent work       | S    | 2026-08-22   |
| [`ARCH-STALE`](#it-arch-stale)           | docs/ARCHITECTURE.md has stale lines and a missing invariant                                     | Housekeeping: housekeeping        | agent work       | S    | 2026-08-10   |
| [`AGENDA-ANNOT`](#it-agenda-annot)       | Agenda (review section 5) not annotated with later stops and reframes                            | Housekeeping: housekeeping        | agent work       | S    | 2026-07-31   |
| [`MENU-LOST`](#it-menu-lost)             | The lettered prototype menu (source of L1, H1, H2, W1, C3, A1, A3) is not in the repository      | Housekeeping: housekeeping        | an action by you | S    | 2026-07-31   |

<a id="it-a3-f4"></a>

#### `A3-F4` · Budget limiter ignores cached tokens (same as N-3 "meter cost, not tokens")

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-08-31

The budget broker is the part that stops a group of worker runs from spending more than a set limit. It counts only ordinary input and output tokens and ignores cached tokens, which are cheaper but not free and are usually the largest share.

- **What remains:** src/runner/budget-broker.js records cache_read_input_tokens and cache_creation_input_tokens on release (lines 119-120) but they are not counted against any cap. The 08-06 review escalated this to a safety-ceiling correctness bug and proposed binding caps to estimated dollars (N-3); the 08-31 handoff parked it as telemetry. The Starlark lab fixed its own twin (247f8fa, R2) only. Done = caps include cache tokens or are expressed in dollars via model-pricing.js, plus a test.
- **Question for you:** Is the cache-token gap a ceiling bug to fix before any further multi-worker paid run (08-06 view), or acceptable telemetry debt to leave parked (08-31 view)?
- **Why it matters:** Makes spending ceilings honest before the next paid fan-out.
- **Risk:** A fan-out can spend well past the stated ceiling in real terms; with the subscription meter now measured (2026-11-04) the gap is easier to quantify.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** [`src/runner/budget-broker.js:113-121`](../src/runner/budget-broker.js); docs/ARCHITECTURE.md:91-92 "Known telemetry limit ... A3-F4"; docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md N-3; what-next board 2026-10-02 prompt F3 (proposed, not executed)
- **How this was checked:** Read the release() code today. (confidence: high)

<a id="it-apr-p2-1"></a>

#### `APR-P2-1` · Native coordinator keeps its state only in memory

**Needs you** · awaiting your decision · waiting on your decision · size L · last touched 2026-08-31

While the native coordinator runs, its record of which workers ran and what they found lives only in memory until the end. The Starlark lab has a durable on-disk record; the R8 decision keeps the two separate.

- **What remains:** Unchanged. This is really the HE-09 question (promote or quarantine the coordinator) seen from the durability side.
- **Question for you:** Should the native coordinator ever get durable state, or is it frozen as a demonstration while the Starlark lab carries durable orchestration?
- **Depends on:** ORCH-DIR
- **Why it matters:** Defines the coordinator's future.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** [`docs/runner-architecture-progress-review-2026-08-10.md`](../docs/runner-architecture-progress-review-2026-08-10.md); CLAUDE.md Starlark thread (R8 decided 2026-08-31, reaffirmed 2026-09-06)
- **How this was checked:** No coordinator commits since. (confidence: high)

<a id="it-he-05-otel"></a>

#### `HE-05-OTEL` · Observability half of HE-05: docs/OBSERVABILITY.md with OpenTelemetry naming

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-08-31

Observability means being able to see afterwards what a run did (timings, token counts, tool calls). OpenTelemetry (OTel) is an open standard vocabulary for that. The plan was a document naming the runner's measurement fields after that standard.

- **What remains:** docs/OBSERVABILITY.md does not exist. Three unreconciled attempts exist: the OTel vocabulary recommendation (07-30), a Datadog setup guide whose exporter was never built (08-10), and a rejected --otel-export branch noted in the baseline. Nothing in src/ or bin/ emits OTel or Datadog data.
- **Question for you:** Which observability direction, if any: (a) a vocabulary-only document using OpenTelemetry names; (b) build the small local Datadog exporter the 08-10 guide assumes; (c) neither -- the existing transcript, ledger and trace files are enough?
- **Why it matters:** Low unless Alan wants dashboards; the Datadog guide is unusable until an exporter exists.
- **Timeline:** started 2026-07-28; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 4.7 E and 7.4 item 5 ("the observability half remains open"); ls docs (only datadog-observability-setup-guide-2026-08-10.html); grep dogstatsd|8125|gen_ai.|opentelemetry in src bin (no hits)
- **How this was checked:** Grepped src and bin; listed docs. (confidence: high)

<a id="it-orch-dir"></a>

#### `ORCH-DIR` · Whole orchestration direction: is any of the runner-side follow-through still wanted?

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-08-31

In July the project studied seven outside systems to answer "who should own the loop that drives an AI model", then ran three rounds of small experiments on its own runner (the local program that lets a model use tools). The experiments finished on 2026-07-31; the list of follow-up work they produced has sat untouched since.

- **What remains:** No commit has touched the coordinator, session ledger, session health, replay simulator, budget broker or docs/ARCHITECTURE.md since 2026-08-10 (ARCHITECTURE.md) / 2026-09-10 (a help-text line in the coordinator command). The 2026-08-06 five-step sequence (N-1..N-5), the 2026-10-02 what-next board prompts C3/C10/F3/F6/O6 and every residual below are unexecuted. Done = Alan either picks a small subset to finish, or records that the runner-side orchestration track is closed and the Starlark lab (starlark-host/) is the only orchestration home.
- **Question for you:** Do you want the native runner coordinator and its durability residuals worked on again, or should this track be formally closed with the Starlark lab as the only place orchestration work continues? Options: (a) close it and banner the docs; (b) do only the free, small cleanups (A1-F5, C3-2, A1-F4, N-4, doc fixes); (c) also do the budget fix (A3-F4/N-3) and one paid quality run (N-2); (d) reopen the larger design items (gateway memo, rename-workflow contract).
- **Why it matters:** Clears roughly thirty stale open rows in one decision and tells every agent whether the native coordinator is a live surface.
- **Risk:** Leaving it undecided keeps a half-wired second control plane (the native coordinator) in the tree that no reviewer has examined.
- **Timeline:** started 2026-07-29; unchanged since 2026-09-30
- **Evidence:** [`docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html`](../docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html) (sections 5 and 7 hold the agenda and its annotations); [`docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md`](../docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md) (five next steps, none executed); git log --since=2026-09-29 over coordinator/ledger/health/replay/broker/ARCHITECTURE files (zero commits); [`HANDOFF-session-2026-08-31.md:93`](../HANDOFF-session-2026-08-31.md) ("Parked, no urgency: runner residuals (A1-F4/F5, A3-F4, DBOS arm, HE-05 OTel")
- **How this was checked:** Listed every commit since 2026-09-29; none touches this slice. (confidence: high)

<a id="it-n-2"></a>

#### `N-2` · Quality comparison of parallel versus sequential coordinator runs (never measured)

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-08-10

The live fan-out test showed four workers in parallel finish about four times faster for the same tokens. Nobody measured whether the answers are as good. The proposal: one capped paid run scored blind against a rubric.

- **What remains:** Never run. The golden-eval harness and evals/ do not reach the coordinator. The 08-06 memo calls it the single largest unmeasured axis.
- **Question for you:** Authorize one spending-capped paid run to score parallel versus sequential answer quality, or leave unmeasured?
- **Depends on:** A3-F4 first so the ceiling is honest
- **Why it matters:** Answers whether fan-out is worth having at all.
- **Risk:** Spends model tokens.
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md N-2
- **How this was checked:** No result document. (confidence: high)

<a id="it-p1a"></a>

#### `P1a` · Rename-workflow worker contract (the thesis existence proof)

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-08-10

Alan has a real personal pipeline: an Apple Shortcut hands files to a Python script that asks Gemini for a new file name. The study proposed writing a one-screen "contract" for that worker (what goes in, what comes out, what it may cost, how long it may take, what it may touch) and showing the same contract could be served by Claude, Gemini, a local model or a plain pattern-matching script.

- **What remains:** Never written. The W1 experiment proved the shape on a synthetic task (counting TODO/FIXME markers), not on the real pipeline. No contract document exists in docs/. Three documents (07-30 agenda P1, 08-06 memo, 08-10 review Step 7) call it the item that closes the loop back to the thesis. Done = a docs-only contract for the real pipeline, or a recorded stop.
- **Question for you:** Do you still want the rename pipeline written up as a typed worker contract (docs only, no code, needs you to describe or share the real Shortcut/Python pieces), or should it be dropped?
- **Depends on:** Needs Alan to supply the real pipeline details (they live outside this repository).
- **Why it matters:** Ties four months of abstract study back to something Alan actually uses; cheap.
- **Timeline:** started 2026-07-29; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 5 row P1 ("The real Shortcut->Gemini rename pipeline contract is still open"); docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md section 3 ("Keep the rename-workflow worker contract at P1"); ls docs | grep -i "rename|worker-contract" (no file)
- **How this was checked:** Listed docs/ for any contract file; none. (confidence: high)

<a id="it-proto-disk"></a>

#### `PROTO-DISK` · Prototype scratch evidence is missing from disk, including the L1 notes CLAUDE.md points to

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-08-06

The experiments' working files (scripts, raw per-trial results) were kept outside the repository in ~/Developer/orchestration-prototypes/. Almost all of them are gone from this machine.

- **What remains:** Today the folder holds only l1-stub-harness/ with mock-bridge.js and fixture-target/. Missing: l1-stub-harness/notes.md (CLAUDE.md and review section 7.1 cite it as the L1 result record -- there is NO in-repository L1 result document), and the whole h1-codeact, w1-worker-bakeoff, a1-durability (74 trial files, LangGraph environment), a3-fanout-live and C3 sweep folders. The summary documents in docs/ are now the only record. Possibly left on the previous laptop (a Starlark laptop transfer happened 2026-09-26). Done = Alan checks the other machine, or CLAUDE.md is corrected to say the scratch evidence no longer exists.
- **Question for you:** Do you still have the old laptop's ~/Developer/orchestration-prototypes folder? If yes, copy it over; if no, agents should correct CLAUDE.md so it stops pointing at files that are gone.
- **Why it matters:** Experiments cannot be re-run or audited without the harnesses; the mock bridge in particular is the zero-cost test substrate later items wanted to reuse.
- **Risk:** CLAUDE.md (auto-loaded) points to a file that does not exist.
- **Timeline:** started 2026-07-31; regressed since 2026-09-30
- **Evidence:** ls -la ~/Developer/orchestration-prototypes (only l1-stub-harness (mock-bridge.js, fixture-target)); CLAUDE.md Current Work Thread ("L1 stub harness notes: ~/Developer/orchestration-prototypes/l1-stub-harness/notes.md")
- **How this was checked:** Listed the folder today; notes.md absent (baseline said the L1 workspace was intact). (confidence: high)

<a id="it-pr-21"></a>

#### `PR-21` · Draft pull request #21: third revision (R2) of the orchestration study, never merged

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-07-30

A pull request is a proposal on GitHub to merge one line of work into the main one. Request #21 is a separate fact-checked rewrite of the July study, written by a parallel session on 2026-07-30. A different consolidation (#22) was merged instead, and #21 has sat open as a draft ever since.

- **What remains:** Branch origin/claude/user-owned-ai-orchestration-ypiplp has 1 commit (655e07f) not on main; it rewrites both study files (+2290/-794) from an older base, so it cannot be merged as is. Most of its corrections are already present on main by a different route (five smolagents executors incl. Modal, managed_agents, AutoGen five executors, the "30% fewer steps" downgrade). Content I could NOT find on main: (1) OpenAI ships ProgrammaticToolCallingTool and ToolSearchTool (managed programmatic tool calling is now a two-vendor pattern, in JavaScript vs Anthropic Python); (2) AutoGen nesting is SocietyOfMindAgent (NestedChat was v0.2) and CancellationToken sits in the base executor class; (3) the smolagents "30%" figure cites the CodeAct paper itself, so the two numbers are one lineage, not two results; (4) Google ADK has six code-execution backends but no injection of tools into generated code; (5) the count "six of nine reference-architecture layers already exist in-tree". The 2026-07-30 review never mentions #21. Done = the unique points are copied into the canonical study (or consciously dropped) and the draft is closed.
- **Question for you:** Close draft #21 outright, or first have an agent copy its five unique verified points into the canonical study and then close it?
- **Why it matters:** Keeps the one materially new fact (a second vendor now offers programmatic tool calling) from being lost, and removes a stale open request.
- **Risk:** Merging it directly would overwrite the consolidated study; it must be cherry-picked by hand.
- **Timeline:** started 2026-07-30; regressed since 2026-09-30
- **Evidence:** gh pr view 21 (OPEN, draft, created and last updated 2026-07-30, 0 comments); git log main..origin/claude/user-owned-ai-orchestration-ypiplp (655e07f only); grep counts on main study: ProgrammaticToolCallingTool 0, SocietyOfMindAgent 0, ManagedAgentPromptTemplate 0 (branch: 5, 5, 1); main study lines 255, 869, 897, 1357 (already carry the executor-count and 30% relabel corrections)
- **How this was checked:** Compared key terms between main and the branch file with grep; read the PR body via gh. (confidence: high)

<a id="it-study-downloads"></a>

#### `STUDY-DOWNLOADS` · Leftover study drafts in ~/Downloads and the archived original

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-07-30

When the two July drafts were merged, the review said the copies in the Downloads folder were safe for Alan to delete.

- **What remains:** No orchestration-named files are in ~/Downloads on this machine today, so this is probably already moot here; the archived original remains at docs/archive/ai-orchestration-study-2026-07-29/ by design.
- **Question for you:** Nothing to decide unless the old laptop still has the Downloads copies.
- **Why it matters:** None.
- **Timeline:** started 2026-07-30; existed on 2026-09-30 but not listed then
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 2.2; ls ~/Downloads | grep -i orchestration (none)
- **How this was checked:** Listed file names only. (confidence: medium)

<a id="it-coord-review"></a>

#### `COORD-REVIEW` · Native coordinator: 08-06 code slice has no handoff and no Cursor review; not in README

**In flight** · awaiting review · waiting on a Cursor review · size M · last touched 2026-09-10

The coordinator is a separate command (bin/local-bridge-coordinator.js) that runs a task in four phases with several workers. A sizeable change to it landed on 2026-08-06 inside a commit titled as documentation, and the team rule that landed runner code gets one independent review was never applied to it or to the round-3 coordinator code.

- **What remains:** Commit 2379a08 ("Add project summary documentation") changed bin/local-bridge-coordinator.js (+264) and src/runner/coordinator.js (+60): execute-phase leasing, trust inheritance, about a dozen new flags. No HANDOFF, no thermo-nuclear review file mentions the native coordinator except two incidental help-text lines. Documentation: present in docs/ARCHITECTURE.md, docs/runner-quickstart.html and both command builders; README.md has zero mentions (README-v2.md has 7); --research-plan is absent from the quickstart. Tests exist: coordinator-lease, coordinator-parallel, coordinator-spec, coordinator-exit-code, child-inherit. Open question Q4 of the claims validation (does a coordinator-launched run get a wider tool surface than intended?) was never recorded as answered. Done = a written record of the 08-06 slice plus one Cursor invariant review covering leasing, trust inheritance and tool-surface inheritance.
- **Why it matters:** Either validates the coordinator as a usable surface or justifies quarantining it (HE-09, tracked in the harness slice).
- **Risk:** It can run edits and shell with opt-in flags and has never been reviewed for the authority-ceiling invariants.
- **Timeline:** started 2026-08-06; existed on 2026-09-30 but not listed then
- **Evidence:** git show --stat 2379a08; grep -c -i coordinator README.md (0); docs/runner-claims-validation-2026-07-31.md section 6 Q4 ("Verify before promoting the coordinator (HE-09)"); ls test/runner | grep coord
- **How this was checked:** Read commit stat, grepped README and review handoffs, listed tests. (confidence: high)

<a id="it-a1-f4"></a>

#### `A1-F4` · Dead check in the replay simulator (looks for events the runner never writes)

**Open** · open, not started · waiting on agent work · size S · last touched 2026-08-31

The replay simulator re-reads a session's ledger (its append-only log of actions) to spot problems. One of its checks looks for two event types that the runner has never written, so that check can never fire and one of its reported numbers is always wrong.

- **What remains:** src/runner/replay-simulator.js lines 31-43 still key on assistant_message / tool_result_message; messagesEstimate is derived from them. ledger-repair.js:138 already works around it by reading the checkpoint. Done = remove or rewrite the branch and the estimate; fix the docs that misuse the A1-F4 label (noted in the baseline).
- **Why it matters:** Tidiness; removes a misleading number.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** [`src/runner/replay-simulator.js:31-49`](../src/runner/replay-simulator.js); src/runner/ledger-repair.js:138 comment naming A1-F4; git log (replay-simulator.js: no change since baseline)
- **How this was checked:** Read the lines today. (confidence: high)

<a id="it-a1-f5"></a>

#### `A1-F5` · A failed resume is recorded as healthy

**Open** · open, not started · waiting on agent work · size S · last touched 2026-08-31

When the runner tries to continue an interrupted session and fails a consistency check, its health record still says "resume ok". The health record is the small file that tells later tools whether a session ended well.

- **What remains:** src/runner/session-health.js DEGRADED_STOP_REASONS (lines 9-15) still lacks message_contract_error. Done = add it to the set plus one test. The 08-06 review called this a durability-claim integrity issue; F6 made the failure rarer (resume now repairs first) but did not fix the record.
- **Why it matters:** A one-line fix that removes a false "all good" signal.
- **Risk:** A health file that misreports failure undermines trust in the other durability claims.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** [`src/runner/session-health.js:9-15`](../src/runner/session-health.js) (set has five reasons, no message_contract_error); docs/durability-crash-bakeoff-2026-07-31.md finding A1-F5; what-next board 2026-10-02 prompt C3 (proposed, not executed)
- **How this was checked:** Read the set in the file today. (confidence: high)

<a id="it-ddg-adapter"></a>

#### `DDG-ADAPTER` · Datadog metrics exporter the setup guide assumes (not built)

**Open** · open, not started · waiting on your decision · size M · last touched 2026-08-22

A setup guide written on 2026-08-10 explains how to view runner activity in the Datadog monitoring service, but the small piece of runner code that would send the numbers was never written.

- **What remains:** No DogStatsD/8125/datadog reference in src, bin or test. The guide itself says the adapter is not built.
- **Question for you:** Covered by the HE-05-OTEL question.
- **Depends on:** HE-05-OTEL decision
- **Why it matters:** Makes the existing guide usable.
- **Risk:** Guide currently describes dashboards that cannot receive data.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** [`docs/datadog-observability-setup-guide-2026-08-10.html`](../docs/datadog-observability-setup-guide-2026-08-10.html); grep in src bin (no hits)
- **How this was checked:** grep. (confidence: high)

<a id="it-apr-p1-1"></a>

#### `APR-P1-1` · Runner-made worktrees are blocked by the runner's own protected-path list

**Open** · open, not started · waiting on agent work · size M · last touched 2026-08-10

A worktree is a second working copy of a project. The runner creates them under ~/.bridge-runner/worktrees, but the safety list forbids the file tools from touching anything under .bridge-runner, so the two features appear to cancel each other out.

- **What remains:** src/runner/worktree-utils.js worktreeRoot() returns ~/.bridge-runner/worktrees; src/runner/safety.js:192 hard-denies any path with a .bridge-runner segment; no exemption found. Not probed live. Done = a probe, then either authorize the exact active worktree root or move the root.
- **Why it matters:** Decides whether the --worktree feature works at all.
- **Risk:** Safety-boundary change: needs the full relay.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** src/runner/worktree-utils.js worktreeRoot(); [`src/runner/safety.js:192`](../src/runner/safety.js); [`docs/runner-architecture-progress-review-2026-08-10.md`](../docs/runner-architecture-progress-review-2026-08-10.md); what-next board 2026-10-02 prompt F6 (proposed, not executed)
- **How this was checked:** Read both code sites; did not run anything. (confidence: medium)

<a id="it-apr-p1-2"></a>

#### `APR-P1-2` · Resuming a session does not return to its worktree

**Open** · open, not started · waiting on agent work · size M · last touched 2026-08-10

If a session that ran in a separate working copy is resumed, it starts in a fresh working copy instead of the one holding its edits.

- **What remains:** No worktree reference in src/runner/session-store.js. Done = persist the worktree identity or refuse the combination.
- **Depends on:** APR-P1-1
- **Why it matters:** Only matters if worktrees are kept.
- **Risk:** Possible confusion about where edits went.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** grep worktree src/runner/session-store.js (no hits); [`docs/runner-architecture-progress-review-2026-08-10.md`](../docs/runner-architecture-progress-review-2026-08-10.md)
- **How this was checked:** grep only. (confidence: medium)

<a id="it-apr-p1-3"></a>

#### `APR-P1-3` · Coordinator reports verification "completed" without checking the verdict

**Open** · open, not started · waiting on agent work · size M · last touched 2026-08-10

The coordinator's last phase asks a worker to verify the work. Whatever that worker says -- even if it failed -- the coordinator announces the phase as completed.

- **What remains:** src/runner/coordinator.js:446-448 pushes the verify result, emits status completed unconditionally and stores the summary. Done = a typed verify verdict that can fail the run, with a test.
- **Why it matters:** Needed before any coordinator result can be trusted without reading it.
- **Risk:** False success signal.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** [`src/runner/coordinator.js:428-448`](../src/runner/coordinator.js); [`docs/runner-architecture-progress-review-2026-08-10.md`](../docs/runner-architecture-progress-review-2026-08-10.md); what-next board 2026-10-02 prompt C10 (proposed, not executed)
- **How this was checked:** Read the lines today. (confidence: high)

<a id="it-apr-p1-4"></a>

#### `APR-P1-4` · Failed research workers still feed the plan

**Open** · open, not started · waiting on agent work · size S · last touched 2026-08-10

When a research worker fails or is cut off, whatever text it produced is still merged into the specification the next phase acts on.

- **What remains:** src/runner/coordinator-spec-compiler.js:32-33 consumes wr.claims for every worker result regardless of state; file unchanged since 2026-05-25. Done = filter synthesis to accepted worker states.
- **Why it matters:** Travels with APR-P1-3.
- **Risk:** Half-finished research can steer edits.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** [`src/runner/coordinator-spec-compiler.js:23-33`](../src/runner/coordinator-spec-compiler.js); [`docs/runner-architecture-progress-review-2026-08-10.md`](../docs/runner-architecture-progress-review-2026-08-10.md)
- **How this was checked:** Read the lines today. (confidence: high)

<a id="it-apr-p1-5"></a>

#### `APR-P1-5` · Network retries may use up a task's step allowance (unverified claim)

**Open** · open, not started · waiting on agent work · size S · last touched 2026-08-10

The 08-10 review suspected that when a model call is retried after a network hiccup, the retry counts against the limited number of steps a task is allowed.

- **What remains:** Never traced against current run.js by anyone. Status is a hypothesis, not a confirmed defect.
- **Why it matters:** Small.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** [`docs/runner-architecture-progress-review-2026-08-10.md`](../docs/runner-architecture-progress-review-2026-08-10.md)
- **How this was checked:** Not verified in this pass either; a quick grep of run.js was inconclusive. (confidence: low)

<a id="it-apr-p2-2"></a>

#### `APR-P2-2` · Dependencies between plan steps only order them; results are not passed along

**Open** · open, not started · waiting on agent work · size M · last touched 2026-08-10

In a research plan a step can be marked as depending on another, but that only makes it run later; it does not receive the earlier step's findings.

- **What remains:** Unchanged; successor of round-3 finding F2 (compiled execute plan is a serial chain by design).
- **Depends on:** ORCH-DIR
- **Why it matters:** Needed for any multi-step research plan to be more than parallel one-shots.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** [`docs/runner-architecture-progress-review-2026-08-10.md`](../docs/runner-architecture-progress-review-2026-08-10.md); docs/ARCHITECTURE.md orchestration stack section
- **How this was checked:** ARCHITECTURE.md describes deps as batching only. (confidence: medium)

<a id="it-n-1"></a>

#### `N-1` · Reachability test: every exported orchestration feature has a real command-line path

**Open** · open, not started · waiting on agent work · size M · last touched 2026-08-10

Round 3 found three features that were built and unit-tested but never connected to anything a person could run. The proposed guard is a test that walks from the command-line entry points and fails if an exported orchestration feature is unreachable.

- **What remains:** No such test exists for the runner. The Starlark lab has its own version (R5). The November mistake-class pass added catalog and false-green tests, which cover tools/flags but not coordinator exports.
- **Why it matters:** Prevents the "built but never wired" defect class from recurring.
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md N-1; ls test/runner | grep -i reach (none)
- **How this was checked:** Listed coordinator/ledger tests by name; did not read the false-green tests. (confidence: medium)

<a id="it-n-4"></a>

#### `N-4` · Dry-run the repair planner over the real session-ledger collection

**Open** · open, not started · waiting on agent work · size S · last touched 2026-08-06

After the automatic repair-on-resume feature (F6) was built, the 08-06 review suggested a free, read-only check: run the repair planner (without changing anything) across every real session ledger on this machine and count what it would do.

- **What remains:** Never run; nothing cites it afterwards. The collection is now 144 ledger files (count only). It would also measure C3-3 phantoms and help retire A1-F4. Must report aggregate counts only.
- **Depends on:** Best after C3-2
- **Why it matters:** Cheapest unexecuted item in the thread; validates the most recent durability code against real data at zero cost.
- **Risk:** Ledgers contain prompts and paths: counts only.
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md N-4 and section 4 order 1; ls ~/.bridge-runner/sessions | grep -c ledger.jsonl (144)
- **How this was checked:** No result document or script in the repository. (confidence: high)

<a id="it-p2c"></a>

#### `P2c` · Gateway design memo (four unbuilt pieces)

**Open** · open, not started · waiting on agent work · size M · last touched 2026-08-06

A "gateway" here means one small layer every model call would pass through. The study found existing tools cover routing and retries but nobody provides four things: a record that stops the same action running twice, a per-worker spending cap, checking and repairing the shape of answers, and a job wrapper that survives the program being killed.

- **What remains:** The memo was never written. The 08-06 review reframed it from "documentation" to "the successor to the whole durability track", because the only real answer to an uncatchable kill (A1-F2) is making a replayed action harmless. Done = a design document in docs/ covering the four pieces, or a recorded stop.
- **Why it matters:** Would turn A1-F2, W1's validation lesson and the budget questions into one coherent design. Pure thinking work.
- **Timeline:** started 2026-07-30; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 4.6 and section 5 row P2 "Gateway design memo"; docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md section 3 ("it is actually the successor to the durability track"); ls docs | grep -i gateway (no file)
- **How this was checked:** No gateway document exists. (confidence: high)

<a id="it-c3-2"></a>

#### `C3-2` · Two different rules for "which actions were left unfinished" in the session ledger

**Open** · open, not started · waiting on agent work · size S · last touched 2026-07-31

The ledger decides which actions were started but not finished in two places, with two different rules. In the July sweep of real sessions, 60 of 141 ledgers gave different answers depending on which rule ran.

- **What remains:** src/runner/session-ledger.js: the full-scan path (line 134-135) opens a pending entry for any \*\_intent event; append() (line 186) requires an effectId. Replay inherits the looser rule (C3-3), so its pending counts on old sessions include phantoms (45% in the sweep). applyRepair skips entries without an effectId (ledger-repair.js:313), which limits the damage, but planRepair output still lists them. Done = same guard in both paths plus a test.
- **Why it matters:** Makes the repair planner trustworthy on older sessions.
- **Risk:** Low today because apply skips guard-less entries.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** src/runner/session-ledger.js:134-135 vs :186; docs/ledger-forensics-sweep-2026-07-31.md findings C3-2 and C3-3; what-next board 2026-10-02 prompt C3 (proposed, not executed)
- **How this was checked:** Read both code sites today. (confidence: high)

<a id="it-f6-repair-flag"></a>

#### `F6-REPAIR-FLAG` · Manual --repair command is still an experimental, environment-gated path

**Open** · immature prototype · waiting on a Cursor review · size M · last touched 2026-07-31

Besides the automatic repair that runs when a session is resumed, there is a manual "inspect and repair this session" command. It only works when a special environment variable is set and is described as experimental.

- **What remains:** bin/local-bridge-runner.js lines 300-336: --repair and --approve-repair require BRIDGE_RUNNER_EXPERIMENTAL=1. F6 landed 2026-07-31 (802c824) with unit tests but has had no Cursor invariant review record and no field validation (see N-4). Done = decide whether the manual command graduates, stays experimental, or is removed; get one review of the resume-repair path.
- **Depends on:** N-4
- **Why it matters:** Resume repair rewrites conversation history automatically; it deserves the one independent review the team charter asks for.
- **Risk:** Automatic mutation of session checkpoints on resume, unreviewed.
- **Timeline:** started 2026-07-31; existed on 2026-09-30 but not listed then
- **Evidence:** [`bin/local-bridge-runner.js:300-336`](../bin/local-bridge-runner.js); [`HANDOFF-f6-ledger-aware-resume-2026-07-31.md`](../HANDOFF-f6-ledger-aware-resume-2026-07-31.md); ls HANDOFF-_thermo-nuclear_ (none covers ledger-repair or resume reconcile)
- **How this was checked:** Read the flag gating; listed review handoffs by name. (confidence: medium)

<a id="it-dir-a"></a>

#### `DIR-A` · Fold the Claude Agent SDK into the study as section 4.8

**Open** · stalled · waiting on agent work · size S · last touched 2026-07-30

The review found the study had skipped an eighth system (Anthropic's own agent toolkit) and promised to add it as a section "in a future editorial turn".

- **What remains:** The canonical study still ends its landscape at section 4.7; the research text lives only inside the review document. Done = add section 4.8, or state that the review is its permanent home.
- **Why it matters:** Completeness of the study only.
- **Timeline:** started 2026-07-30; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 4.7 A verdict; main study headings (4.1 to 4.7 only)
- **How this was checked:** Listed the study headings. (confidence: high)

<a id="it-p2a-dbos"></a>

#### `P2a-DBOS` · DBOS arm of the durability comparison (never run)

**Parked** · parked on purpose · waiting on your decision · size M · last touched 2026-08-31

DBOS is an open-source library that records each step of a program in a database so it can pick up exactly where it stopped after a crash. The plan was to crash-test the same agent loop on DBOS and on a competing library (LangGraph) and count repeated actions.

- **What remains:** The LangGraph half ran inside experiment A1 (3 trials). The DBOS half never ran because it needs the PostgreSQL database, which was not installed. Three documents record three different states: "still gated on Postgres" (07-31 handoffs), "Stop ... its residual question is answered" (08-06 memo, an agent recommendation, not Alan's decision), "parked" (08-31). The agenda itself was never annotated with the stop. Done = one sentence in the agenda recording the final call.
- **Question for you:** Accept the 08-06 recommendation to stop the DBOS comparison for good (and write that into the agenda), or keep it parked as something you may want measured later?
- **Depends on:** PostgreSQL install
- **Why it matters:** Little: the claim (exactly-once database steps) is well documented and the SIGKILL window cannot be closed by any library.
- **Timeline:** started 2026-07-30; unchanged since 2026-09-30
- **Evidence:** [`docs/durability-crash-bakeoff-2026-07-31.md`](../docs/durability-crash-bakeoff-2026-07-31.md) ("DBOS: not run -- requires Postgres"); docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md section 3 ("Stop the DBOS-vs-LangGraph durability prototype"); HANDOFF-f6-ledger-aware-resume-2026-07-31.md "What is still open" item 4
- **How this was checked:** Read all three statements; no later record. (confidence: high)

<a id="it-n-5"></a>

#### `N-5` · CodeAct versus path safety (gate before any promotion)

**Parked** · parked on purpose · size M · last touched 2026-08-10

CodeAct means the model writes one program instead of making many small tool calls. Because that program runs outside the runner's per-tool permission checks, the 08-06 review said the protected-file tests must be re-run through it before it is ever adopted.

- **What remains:** CodeAct was never promoted into the runner (idea 9 run_block is parked on the Starlark R8 decision), so the gate has never been needed and never been run.
- **Depends on:** SRT-FLAG; any CodeAct promotion
- **Why it matters:** Only matters if generated-code execution is ever added to the runner.
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md N-5; [`docs/codeact-bridge-experiment-2026-07-31.md`](../docs/codeact-bridge-experiment-2026-07-31.md) ("Leg B safety depended on srt wrap + fs/path-only prompt, not the runner permission gate")
- **How this was checked:** No CodeAct code in src/runner listing. (confidence: high)

<a id="it-p3a"></a>

#### `P3a` · Agent-as-tool comparison across three vendor toolkits (never run)

**Parked** · parked on purpose · size L · last touched 2026-08-10

The idea: run one small task through three vendor toolkits (OpenAI Agents SDK, Google ADK, Hugging Face smolagents) to compare how each lets one agent call another as if it were a tool.

- **What remains:** Never run; needs paid model calls. W1 reframed it ("the contract boundary matters more than which toolkit"), and the 08-10 review advised against another survey. Kept at P3 "only if multi-SDK surface comparison is still desired".
- **Why it matters:** Little, per the project's own later findings.
- **Risk:** Costs model tokens.
- **Timeline:** started 2026-07-29; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 5 row P3 "Reframed by W1"
- **How this was checked:** Agenda text only; no prototype folder exists. (confidence: high)

<a id="it-a1-f2"></a>

#### `A1-F2` · Hard kill can still repeat the one action that was in flight

**Parked** · parked on purpose · size L · last touched 2026-08-06

If the runner is killed with the uncatchable signal (SIGKILL, what "Force Quit" sends), the single action it was in the middle of may run a second time on resume. No tool on the market prevents this; the only real answer is to make repeated actions harmless.

- **What remains:** Documented, not hidden (ARCHITECTURE.md durability section). F6 narrowed it to the interrupted step. The real fix is idempotent effects keyed by an intent hash, which is one of the four pieces of the unwritten gateway memo (P2c).
- **Depends on:** P2c
- **Why it matters:** Would complete the durability story.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** [`docs/ARCHITECTURE.md:75-76`](../docs/ARCHITECTURE.md); docs/durability-crash-bakeoff-2026-07-31.md A1-F2
- **How this was checked:** Read ARCHITECTURE.md lines. (confidence: high)

<a id="it-a3-f3"></a>

#### `A3-F3` · Default step limit per research worker is too small for broad research

**Parked** · parked on purpose · size S · last touched 2026-07-31

Each research worker stops after six steps unless told otherwise; the first live fan-out wasted about 92 thousand input tokens because all four workers hit a limit before answering.

- **What remains:** Treated as operational: the per-node maxSteps field is the knob. Default unchanged; the lesson "size the ceilings before the fan-out" lives only in the field-test document.
- **Why it matters:** Avoids repeating an expensive mistake; a warning in --help would do.
- **Risk:** Token waste on the next fan-out by someone who has not read the document.
- **Timeline:** started 2026-07-31; existed on 2026-09-30 but not listed then
- **Evidence:** docs/coordinator-fanout-field-test-2026-07-31.md A3-F3
- **How this was checked:** Did not re-read the default in code. (confidence: medium)

<a id="it-p3b"></a>

#### `P3b` · Design notes: local zero-round-trip execution and mid-script checkpointing

**Parked** · idea only · waiting on agent work · size S · last touched 2026-07-31

Two ideas from the study: (1) let a model write one short program that does many tool steps locally so intermediate results never go back to the model; (2) find a way to pause such a program halfway and continue it later instead of restarting.

- **What remains:** Agenda says "design notes first; prototypes only after the P2 durability results land". No notes were written. H1 (CodeAct probe) touched idea 1 for a micro-task; the Starlark lab (starlark-host/) and its R11 resume work are the practical descendants, but nobody recorded that these agenda items were absorbed there. Done = short notes, or one sentence saying the Starlark lab supersedes them.
- **Why it matters:** Mostly bookkeeping now; the Starlark lab explores the same question in practice.
- **Timeline:** started 2026-07-29; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 5 row P3 "Local zero-round-trip execution & mid-script checkpointing"; main study section 12 items 9-10
- **How this was checked:** No design-notes file found; did not read Starlark docs (other slice). (confidence: medium)

<a id="it-p4-af"></a>

#### `P4-AF` · P4 residual: Microsoft Agent Framework executor mount behaviour

**Parked** · idea only · size S · last touched 2026-07-30

A small research loose end: check whether the successor to Microsoft AutoGen still mounts a whole folder into its code sandbox by default.

- **What remains:** Never researched; zero later mentions.
- **Why it matters:** Very little.
- **Timeline:** started 2026-07-30; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 5 row P4
- **How this was checked:** grep found no later mention. (confidence: high)

<a id="it-p4-arxiv"></a>

#### `P4-ARXIV` · P4 residual: verify three research papers that could not be opened

**Parked** · idea only · size S · last touched 2026-07-30

Three 2026 research papers (arXiv 2601.01569, 2601.14914, 2606.00579) were cited from secondary sources because the session could not open them directly.

- **What remains:** Never verified first-hand.
- **Why it matters:** Small accuracy gain for the study.
- **Timeline:** started 2026-07-30; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 5 row P4
- **How this was checked:** No later mention. (confidence: high)

<a id="it-p4-lg"></a>

#### `P4-LG` · P4 residual: LangGraph Lite-versus-Enterprise feature matrix

**Parked** · idea only · size S · last touched 2026-07-30

A research loose end: pin down exactly which durability features of LangGraph are free and which sit behind a commercial licence.

- **What remains:** Never researched.
- **Why it matters:** Very little.
- **Timeline:** started 2026-07-30; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 5 row P4
- **How this was checked:** No later mention. (confidence: high)

<a id="it-p4-mcp"></a>

#### `P4-MCP` · P4 residual: Model Context Protocol 2026-07-28 revision stabilization (same item as direction C)

**Parked** · parked on purpose · size S · last touched 2026-07-30

The Model Context Protocol (MCP) is the common standard for describing tools to models. The study chose to keep it behind a thin adapter and "revisit when the 2026-07-28 revision stabilizes".

- **What remains:** Never revisited. The runner does not consume MCP. Baseline rows DIR-C and P4 both cover this.
- **Why it matters:** Only matters if MCP ever enters the runner.
- **Timeline:** started 2026-07-30; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html section 4.7 C and section 5 row P4
- **How this was checked:** Agenda text; no runner MCP client in src/runner listing. (confidence: high)

<a id="it-doc-banners"></a>

#### `DOC-BANNERS` · Three orchestration documents need a "superseded" or "absorbed" banner

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-08-22

Three documents still read as live advice although later decisions overtook them, and none carries a note saying so.

- **What remains:** (1) docs/runner-architecture-progress-review-2026-08-10.md recommends making the native coordinator the durable campaign host with a run_workflow edge; the opposite was decided (Starlark R8, 2026-08-31). No banner. (2) docs/roadmap-direction-review-and-five-next-steps-2026-08-06.md is not pointed to from CLAUDE.md, AGENTS.md or README and was committed inside an unrelated commit. (3) docs/session-report-round3-followthrough-2026-07-31.html still lists F6 as "still open" and "needs an explicit yes from you"; F6 closed that evening (802c824). Also HANDOFF-c3-a1-a3-round3-2026-07-31.md opens with "PARTIALLY EXECUTED. Code written but NEVER RUN" with no banner pointing to the results handoff.
- **Why it matters:** Stops agents acting on overturned advice.
- **Risk:** An agent reading the 08-10 review alone would build the runner edge that R8 forbids.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** [`docs/runner-architecture-progress-review-2026-08-10.md`](../docs/runner-architecture-progress-review-2026-08-10.md) (first 12 lines, no banner); docs/session-report-round3-followthrough-2026-07-31.html section 6 text; HANDOFF-c3-a1-a3-round3-2026-07-31.md line 3
- **How this was checked:** Read the headers and the session-report text. (confidence: high)

<a id="it-arch-stale"></a>

#### `ARCH-STALE` · docs/ARCHITECTURE.md has stale lines and a missing invariant

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-08-10

ARCHITECTURE.md is the standing map of how the runner is put together. Its header says its facts were checked on 2026-07-31 although it was edited twice afterwards; it still describes a closed gap as open; and one sentence that was promised was never added.

- **What remains:** Line 2: "Facts verified as of 2026-07-31" (edited 08-06 and 08-10). Line 54: "Known residual N1: the gate inspects an argument literally named path" -- N1 closed 2026-07-31 (pathArgKeysFor exists in tool-catalog.js:186, test/runner/path-arg-contract.test.js). N4 (the tool catalog refuses to load if a tool is in two capability groups or none) was to be recorded here and is absent. The what-next board prompt O6 (refresh) was never run. CLAUDE.md "Path-safety status / Residual" paragraph repeats the stale N1 claim while a later paragraph says N1 closed.
- **Why it matters:** An auto-loaded file (CLAUDE.md) and the architecture map both misinform arriving agents about a safety gap.
- **Risk:** Agents may spend effort re-fixing a closed gap.
- **Timeline:** started 2026-07-31; unchanged since 2026-09-30
- **Evidence:** docs/ARCHITECTURE.md:2 and :54; src/runner/tool-catalog.js:186 pathArgKeysFor; grep "N4|two capability groups" docs/ARCHITECTURE.md (none); CLAUDE.md Path-safety status residual bullet vs "N1 closed 2026-07-31 evening"
- **How this was checked:** Read the lines and the code today. (confidence: high)

<a id="it-agenda-annot"></a>

#### `AGENDA-ANNOT` · Agenda (review section 5) not annotated with later stops and reframes

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-07-31

The prioritized agenda is the single list this thread is tracked by, but decisions made in later documents were never written back into it.

- **What remains:** Missing annotations: DBOS stop (08-06), gateway memo reframed as durability successor (08-06), P3b absorbed by the Starlark lab, A3-F4 reclassification dispute, the N-1..N-5 steps (they exist only in the orphaned 08-06 memo), HE-07 status. The project rule is to annotate the tracker rather than start a parallel one.
- **Depends on:** ORCH-DIR decision
- **Why it matters:** Makes one place tell the truth.
- **Timeline:** started 2026-07-30; unchanged since 2026-09-30
- **Evidence:** docs/ai-orchestration-study-review-and-next-steps-2026-07-30.html sections 5 and 7 (last annotation dated 2026-07-31)
- **How this was checked:** Read sections 5 and 7 in full. (confidence: high)

<a id="it-menu-lost"></a>

#### `MENU-LOST` · The lettered prototype menu (source of L1, H1, H2, W1, C3, A1, A3) is not in the repository

**Housekeeping** · housekeeping · waiting on an action by you · size S · last touched 2026-07-31

The experiment names came from a longer menu in an "approved plan". The numbering implies siblings that were offered and not chosen (for example C1, C2, A2, and others in the L, H and W families), but the menu itself was never saved in the repository.

- **What remains:** Searched docs/, root handoffs and this seat's deliverables: no document lists the unchosen letters; ~/.claude/plans is empty. So the never-run prototypes behind those letters cannot be enumerated today. The only never-run prototypes that ARE written down are the agenda rows: the DBOS arm (P2a), the agent-as-tool comparison (P3a), and the zero-round-trip / mid-script-checkpoint prototypes (P3b).
- **Question for you:** Do you have the original prototype menu (possibly in a Downloads folder or the old laptop)? If so an agent can file it; otherwise this is a permanent gap in the record.
- **Why it matters:** Would reveal parked experiment ideas nobody remembers.
- **Timeline:** started 2026-07-31; existed on 2026-09-30 but not listed then
- **Evidence:** [`HANDOFF-orchestration-prototypes-2026-07-31.md:45`](../HANDOFF-orchestration-prototypes-2026-07-31.md) ("The full approved plan is reproduced below" (only the four chosen)); [`HANDOFF-c3-a1-a3-round3-2026-07-31.md:42`](../HANDOFF-c3-a1-a3-round3-2026-07-31.md) (refers to "the approved plan"); git grep for A2|C1|C2|L2|W2|H3 in docs and handoffs (no prototype-menu hits)
- **How this was checked:** Repository-wide grep (excluding private folders and other 2026-11-30 inventories). (confidence: medium)

<a id="th-context-tooling"></a>

### Research ideas, context layer and golden evaluations

_37 items: 8 needs you, 1 in flight, 10 open, 11 parked, 2 dropped, 5 housekeeping_

Nine research papers were turned into twelve borrowable ideas. Several landed in September: searchable history, a 'what you have forgotten' index, and checklist-scored golden evaluations (saved test conversations).

> **Maturity:** The planned sequence completed on 2026-09-06 and the thread has waited for your choice of next slice since. One candidate was then built without the choice being recorded. No landed feature here has been tried with a real model.

| Item                                                 | Title                                                                                                                                              | Status                                      | Waiting on       | Size    | Last touched |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------------- | ------- | ------------ |
| [`IDEA-3 / VF-WORKTREE`](#it-idea-3-vf-worktree)     | --verify-finish is fully built and tested but sits uncommitted in a side folder                                                                    | Needs you: awaiting your decision           | your decision    | M       | 2026-11-11   |
| [`RES-DIR`](#it-res-dir)                             | Which research idea is the next slice? (open since 2026-09-06)                                                                                     | Needs you: awaiting your decision           | your decision    | S       | 2026-11-11   |
| [`VF-LIVE`](#it-vf-live)                             | No live (real-model) test of --verify-finish has ever been run                                                                                     | Needs you: awaiting your decision           | your decision    | M       | 2026-11-11   |
| [`HE-06-HEADROOM`](#it-he-06-headroom)               | Golden-eval corpus: 9 cases against the review's roughly 15-case target                                                                            | Needs you: awaiting your decision           | your decision    | M       | 2026-11-10   |
| [`CI-STATUS-MAP`](#it-ci-status-map)                 | Proposed: a context-status tool and a "what is actually in this request" map                                                                       | Needs you: awaiting your decision           | your decision    | M       | 2026-09-10   |
| [`IDEA-1`](#it-idea-1)                               | Idea 1: the audit rule -- a worker's claim of "done" never counts; only an independent read-only check does                                        | Needs you: awaiting your decision           | your decision    | L       | 2026-09-06   |
| [`IDEA-12`](#it-idea-12)                             | Idea 12: three telemetry counters and one field                                                                                                    | Needs you: awaiting your decision           | your decision    | M       | 2026-09-06   |
| [`S0831-REVERTED-SKILLS`](#it-s0831-reverted-skills) | Decision never recorded: do any of the reverted .agents/skills files deserve deliberate re-landing?                                                | Needs you: awaiting your decision           | your decision    | S       | 2026-08-31   |
| [`GE-DANGLING`](#it-ge-dangling)                     | Golden-eval nit left for confirmation: a broken symbolic link counts as "file absent"                                                              | In flight: awaiting review                  | a Cursor review  | S       | 2026-11-11   |
| [`VF-ZERO-BUDGET`](#it-vf-zero-budget)               | A real budget bug fix is stranded inside the uncommitted verify-finish work                                                                        | Open: open, not started                     | agent work       | S       | 2026-11-11   |
| [`CI-CAP32`](#it-ci-cap32)                           | Source comment claims a 32 MB cap on stored history that is only a warning flag                                                                    | Open: open, not started                     | agent work       | S       | 2026-09-10   |
| [`CL-CQ1`](#it-cl-cq1)                               | Context code quality: one helper for all "tail notes" (appendTailNotes)                                                                            | Open: open, not started                     | agent work       | S       | 2026-09-10   |
| [`CL-L4`](#it-cl-l4)                                 | Context review Low #4: tools are handed the live conversation array, not a copy                                                                    | Open: open, not started                     | agent work       | S       | 2026-09-10   |
| [`CL-L5`](#it-cl-l5)                                 | Context review Low #5: headline wording says an exchange is "no longer shown" when only its result was shortened                                   | Open: open, not started                     | agent work       | S       | 2026-09-10   |
| [`CL-L6`](#it-cl-l6)                                 | Context review Low #6: range labels like "m0-m2" look like recovery addresses but are not accepted                                                 | Open: open, not started                     | agent work       | S       | 2026-09-10   |
| [`CTX-NO-LIVE-EVAL`](#it-ctx-no-live-eval)           | History tools and the headline index have never been evaluated with a real model                                                                   | Open: open, not started                     | your decision    | M       | 2026-09-10   |
| [`CL-CQ3+CQ7`](#it-cl-cq3-cq7)                       | Context code quality: three separate walks over the conversation; no shared block iterator                                                         | Open: open, not started                     | agent work       | M       | 2026-09-06   |
| [`CL-CQ5`](#it-cl-cq5)                               | Context code quality: headline index repeats what the checkpoint digest already summarises                                                         | Open: open, not started                     | nothing (parked) | S       | 2026-09-06   |
| [`CL-CQ6+CQ8`](#it-cl-cq6-cq8)                       | Context code quality: tests pin exact wording; roll-up counts are parsed back out of prose                                                         | Open: open, not started                     | agent work       | S       | 2026-09-06   |
| [`CI-SNAPSHOT-VIEWER`](#it-ci-snapshot-viewer)       | Proposed: a paged viewer of the last request (system text, tool definitions, messages)                                                             | Parked: idea only                           | nothing (parked) | L       | 2026-09-10   |
| [`CI-TOKEN-ESTIMATE`](#it-ci-token-estimate)         | Observation: context size is an estimate; the bridge's token-count endpoint returns zero                                                           | Parked: idea only                           | nothing (parked) | unknown | 2026-09-10   |
| [`CTX-HISTORY-SCOPE`](#it-ctx-history-scope)         | History recall deliberately stops short of the paper design (no stable sequence numbers, no on-disk or cross-session search, no child-run history) | Parked: idea only                           | nothing (parked) | L       | 2026-09-10   |
| [`IDEA-8-REAUDIT`](#it-idea-8-reaudit)               | Tool-description audit (idea 8) was one-time; tools added since were not re-audited                                                                | Parked: idea only                           | nothing (parked) | S       | 2026-09-10   |
| [`IDEA-2-COORD`](#it-idea-2-coord)                   | Idea 2 residual: checklists score golden evals only, not coordinator/worker output                                                                 | Parked: idea only                           | nothing (parked) | M       | 2026-09-06   |
| [`IDEA-9`](#it-idea-9)                               | Idea 9: a gated run_block tool (one script that calls many tools) -- parked                                                                        | Parked: parked on purpose                   | nothing (parked) | XL      | 2026-09-06   |
| [`IDEA-10`](#it-idea-10)                             | Idea 10: route worker tasks to the best model-and-tool-set pair using past run records                                                             | Parked: idea only                           | your decision    | L       | 2026-08-31   |
| [`IDEA-11`](#it-idea-11)                             | Idea 11: draft the next worker batch while the current one runs; and never blend divergent worker strategies                                       | Parked: idea only                           | your decision    | S       | 2026-08-31   |
| [`IDEA-4`](#it-idea-4)                               | Idea 4: tester/checker admission gate for agent-generated hooks, templates and presets                                                             | Parked: idea only                           | your decision    | L       | 2026-08-31   |
| [`IDEA-BONUS`](#it-idea-bonus)                       | Bonus: tell the coordinator when a cancelled worker's report will never arrive                                                                     | Parked: idea only                           | nothing (parked) | M       | 2026-08-31   |
| [`RES-UNNUMBERED`](#it-res-unnumbered)               | Smaller paper ideas that were noted but never given a number                                                                                       | Parked: idea only                           | nothing (parked) | unknown | 2026-08-31   |
| [`CI-LOG-BROWSER`](#it-ci-log-browser)               | Considered and not recommended: a broad browser over all run logs for the model                                                                    | Dropped: retired by decision                | nothing (parked) | unknown | 2026-09-10   |
| [`RES-NOT-BORROWED`](#it-res-not-borrowed)           | Five things the research review explicitly decided NOT to borrow                                                                                   | Dropped: retired by decision                | nothing (parked) | unknown | 2026-09-06   |
| [`VF-DOC-STALE`](#it-vf-doc-stale)                   | CLAUDE.md / AGENTS.md still list idea 3 as an un-started candidate                                                                                 | Housekeeping: stale or contradictory record | agent work       | S       | 2026-11-11   |
| [`GE-DOC-BANNERS`](#it-ge-doc-banners)               | Golden-eval review is fixed in code but both documents still say it is open                                                                        | Housekeeping: stale or contradictory record | agent work       | S       | 2026-11-10   |
| [`CI-POINTER`](#it-ci-pointer)                       | The context-introspection report has no pointer from CLAUDE.md, AGENTS.md or README                                                                | Housekeeping: housekeeping                  | agent work       | S       | 2026-09-10   |
| [`HE-06-TRACKER`](#it-he-06-tracker)                 | HE-06 closure was never written into the two tracker documents                                                                                     | Housekeeping: stale or contradictory record | agent work       | S       | 2026-09-06   |
| [`RES-CLAIMS-UNVERIFIED`](#it-res-claims-unverified) | Numbers quoted from the nine papers were never re-checked; the PDFs are not on this machine's checkout                                             | Housekeeping: housekeeping                  | nothing (parked) | M       | 2026-08-31   |

<a id="it-idea-3-vf-worktree"></a>

#### `IDEA-3 / VF-WORKTREE` · --verify-finish is fully built and tested but sits uncommitted in a side folder

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-11

Idea 3 from the research review: an optional switch (--verify-finish) that makes the runner ask the model one extra question before it accepts a final answer -- "is this really complete and consistent?" -- and lets it do one round of corrections if not. On 2026-11-11 Codex built the whole thing offline (no paid model calls) in a separate working folder, and then stopped because it was told not to commit. Nothing about it exists on the main line of history.

- **What remains:** State: 12 modified files + 6 new files, all uncommitted, in the Codex worktree (a second checked-out folder sharing the same Git history) on branch codex/verify-finish-offline-2026-11-11, which has zero commits ahead of its base 1fac44f. New files: src/runner/verify-finish.js (208 lines), test/runner/verify-finish.test.js (393), test/runner/verify-finish-cli.test.js (87), docs/verify-finish-offline-plan-2026-11-11.html, HANDOFF-verify-finish-offline-2026-11-11.{md,html}. Modified: run.js (+39/-43), bin/local-bridge-runner.js, kernel/agent-kernel.js, kernel/contract.js (new stop reason finish_verification_failed), budget-tracker.js (+test), both command builders (+tests), README, runner-quickstart. Its own handoff reports 31 feature tests green, full suite 1,416 pass, lint/docs/format/eval/starlark/mutation checks green -- but those are that agent's own unreviewed claims, and the /tmp log files it cites no longer exist. Remaining to call it done: (1) Alan decides keep or discard; (2) an independent read-only review of the whole uncommitted diff (the handoff itself asks for this: single-check rule, correction wording, budget stops, streamed-candidate behaviour, saved-session messages); (3) re-base onto current main -- main has moved 14 commits since 1fac44f and five of the touched files changed there (both command builders and their tests were edited tonight for the retired-model work; README too), so conflicts are likely; (4) commit, then the charter's Cursor invariant review; (5) update CLAUDE.md/AGENTS.md, which still describe idea 3 as an un-started candidate.
- **Question for you:** Do you want the offline --verify-finish experiment kept? Options: (a) have an agent review the uncommitted diff, re-base it onto today's main and commit it as an opt-in flag; (b) keep it parked in the side folder for now but first save it somewhere durable (a commit on its own branch) so it cannot be lost; (c) discard it.
- **Depends on:** VF-ZERO-BUDGET (travels in the same diff); CL-CQ4 (run.js line ceiling)
- **Why it matters:** This is the first of the three named "next slice" candidates and it is essentially done. Landing it gives the runner a guard against the "premature final answer" failure the papers warn about, and makes a later live comparison possible.
- **Risk:** Data-loss risk: the six new files are untracked and exist only in that one folder under ~/.codex/worktrees; removing the worktree or cleaning that folder deletes the work irrecoverably. Confusion risk: every agent reading CLAUDE.md believes idea 3 is not started and could rebuild it from scratch.
- **Timeline:** started 2026-08-31; progressed since 2026-09-30
- **Evidence:** /Users/alanman/.codex/worktrees/verify-finish-offline/claude-local-bridge-playground (git status --short shows 12 modified + 6 untracked files; branch has no commits beyond 1fac44f (which is an ancestor of main)); /Users/alanman/.codex/worktrees/verify-finish-offline/claude-local-bridge-playground/HANDOFF-verify-finish-offline-2026-11-11.md ("Local, uncommitted experiment"; lists behaviour, files, checks, and asks for a read-only review as the next step); git grep verify-finish on main (only CLAUDE.md:347 and docs/programmatic-tooling-research-review-2026-08-31.html:313 mention it; no code on main); git diff --stat 1fac44f main (&lt;the 12 files> -- 5 of them changed on main since the base (147 insertions))
- **How this was checked:** Ran git -C &lt;worktree> status --short and diff --stat; read the worktree handoff in full; confirmed 1fac44f is an ancestor of main and that main has no verify-finish code; did not read verify-finish.js line by line and did not run its tests. (confidence: high)

<a id="it-res-dir"></a>

#### `RES-DIR` · Which research idea is the next slice? (open since 2026-09-06)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-11

The research thread turned nine papers into twelve ideas and worked through a short planned sequence, which finished on 2026-09-06. Since then the thread has been waiting for Alan to choose what comes next.

- **What remains:** Steps 0-3 of the section 6 sequence are all done (Step 0 d0a80d8; Step 1 the review doc; Step 2 tool-description audit 5de3b3c; Step 3a checklists + seven HE-06 cases 65c001a; Step 3b history + recoverable clipping 19c2a69; plus idea 7 headline index). The named candidates were idea 3 (--verify-finish), idea 12 (counters), idea 1 (audit rule). What changed since the 2026-09-30 inventory: idea 3 was built offline by Codex on 2026-11-11 without the choice being recorded on main, so in practice the decision is now "accept idea 3's built experiment, and then which of 12 / 1 (or something else) follows". Ideas 4, 10, 11 and the bonus item were never named as candidates nor formally parked.
- **Question for you:** What is the next research-thread slice? Options: (a) finish idea 3 (review + land the built --verify-finish); (b) idea 12 telemetry counters (trivial each; do the tail-notes tidy-up CL-CQ1 first); (c) idea 1 audit rule (medium; ties to the unresolved coordinator question HE-09); (d) one of the never-named ideas 4, 10, 11; (e) declare the research thread finished and park the rest.
- **Why it matters:** Unblocks the whole thread; nothing else here needs Alan as much.
- **Timeline:** started 2026-08-31; progressed since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 6 (the sequence); CLAUDE.md research bullet ("Next slice is a fresh Alan decision"); /Users/alanman/.codex/worktrees/verify-finish-offline/claude-local-bridge-playground (idea 3 built offline)
- **How this was checked:** Verified each step's code exists on main (golden cases, history tools, context-headlines.js). (confidence: high)

<a id="it-vf-live"></a>

#### `VF-LIVE` · No live (real-model) test of --verify-finish has ever been run

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-11

The offline tests only prove the plumbing: that the extra check happens, respects budgets and permissions, and stops correctly. Whether a real model's self-check actually catches unfinished work or saves tokens is unknown.

- **What remains:** The worktree handoff states: no live or paid model experiment was run; no claim about task quality, saved tokens or judgment accuracy. One fixture deliberately shows a scripted "accept" being wrong. Done = a small, ceilinged live comparison (same tasks with and without the flag) recorded in a dated results doc. Requires the feature to be landed or at least runnable, the bridge running, and an explicit spend ceiling from Alan.
- **Question for you:** After the code question is settled: do you want a small paid comparison of runs with and without --verify-finish, and with what spend ceiling? Options: (a) yes, bounded (for example a handful of golden-style tasks on one model); (b) not now.
- **Depends on:** IDEA-3 / VF-WORKTREE
- **Why it matters:** It is the only way to learn whether the idea is worth keeping; the research review predicts both error-catching and early-stop token savings, neither measured here.
- **Risk:** Costs subscription usage; needs a ceiling.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** /Users/alanman/.codex/worktrees/verify-finish-offline/claude-local-bridge-playground/HANDOFF-verify-finish-offline-2026-11-11.md (section "Checks skipped, limits, and next step")
- **How this was checked:** Read the handoff; no results doc for verify-finish exists on main (git grep). (confidence: high)

<a id="it-he-06-headroom"></a>

#### `HE-06-HEADROOM` · Golden-eval corpus: 9 cases against the review's roughly 15-case target

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-10

Golden evals are scripted, repeatable mini-runs that check the runner still behaves correctly in specific situations. There are nine. The July review suggested about fifteen. Nobody has listed which six more would be worth having.

- **What remains:** test/runner/golden/ holds 9 JSON cases today (2 original + 7 he06-\*), 27 checklist predicates. No candidate list, no owner. Natural candidates implied elsewhere in this slice: a history-tools case, a headline-index/ceiling-drop case, a verify-finish case (if landed), an inherited-zero budget case, a persistent-shell case. Note: the eval CLI (npm run runner:eval) is not a separate step in the CI workflow; the cases run in CI only through golden-eval.test.js.
- **Question for you:** Is the extra headroom wanted? Options: (a) yes -- have an agent propose six cases from the features landed since September; (b) no -- record 9 as sufficient and close the headroom note.
- **Why it matters:** Each case pins one safety or behaviour invariant against silent regressions.
- **Timeline:** started 2026-07-28; unchanged since 2026-09-30
- **Evidence:** ls test/runner/golden (9 files); [`CLAUDE.md`](../CLAUDE.md) ("the review's ~15-case target remains open headroom"); grep runner:eval .github/workflows/ci.yml (no hit)
- **How this was checked:** Counted the files; grepped CI config. (confidence: high)

<a id="it-ci-status-map"></a>

#### `CI-STATUS-MAP` · Proposed: a context-status tool and a "what is actually in this request" map

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-09-10

On 2026-09-10 Codex analysed whether the runner (and the model inside it) can inspect its own context window -- the text the model is given on each request. Answer: the host program knows a lot, the model sees little. The report recommends two small additions so the model can ask: how full is my context, and is a given earlier item still present word-for-word, shortened, stale, or summarised?

- **What remains:** Recommendation only; explicitly not authorised or implemented. (1) Session-scoped context-status tool: last built request identity and timestamp, model, estimated input size, response reserve, catalog provenance, message/tool counts, projection stages, checkpoint epoch, prior observed usage. (2) Canonical-to-projection map marking each retained entry verbatim / clipped / stale / digested. Design constraints listed: snapshot at the final request boundary, no filesystem path arguments, label "last built request", avoid recursive self-copying, keep retrieved text as evidence not instructions. Acceptance by a local synthetic loop, no live calls needed. grep for context_status / contextStatus in src/runner: no hits.
- **Question for you:** Should the context-status tool and projection map join the candidate list for the next slice? Options: (a) yes, as a small opt-in tool in the history group; (b) park; (c) decline.
- **Depends on:** CL-CQ1 if rendered at the tail; CL-CQ4
- **Why it matters:** Directly answers "why did it forget that?" during long runs, and complements the history tools.
- **Risk:** Inspecting context grows context if not paged.
- **Timeline:** started 2026-09-10; unchanged since 2026-09-30
- **Evidence:** docs/runner-context-introspection-2026-09-10.html section 11; docs/runner-context-introspection-agent-primer-2026-09-10.md section 9 ("Proposed extension, not implemented work")
- **How this was checked:** grep in src/runner and tool list in src/runner/tools. (confidence: high)

<a id="it-idea-1"></a>

#### `IDEA-1` · Idea 1: the audit rule -- a worker's claim of "done" never counts; only an independent read-only check does

**Needs you** · awaiting your decision · waiting on your decision · size L · last touched 2026-09-06

Taken from the LongHorizon-Harness paper. Today the coordinator (the part that hands sub-tasks to worker runs) trusts what a worker reports. The idea is a separate verifying worker that is not allowed to change anything, is given only the acceptance criteria, inspects the files itself, and is voided if any watched file changes during the check.

- **What remains:** Not started; no code. Scope per the review: verify phase spawned with a deny-all-mutations tool set; given acceptance criteria, never the executor transcript; snapshot/watch of task-relevant paths during the audit; a task record flips to completed only on audit evidence. Effort rated medium. The paper notes the auditor costs 19-38% extra tokens and can hurt short tasks, so it belongs behind an opt-in.
- **Question for you:** Should idea 1 be the next slice, stay a candidate, or be parked? It depends on whether the coordinator is being promoted or kept on the sidelines (HE-09).
- **Depends on:** HE-09 coordinator decision (other slice)
- **Why it matters:** Largest measured gains in the paper set (matched comparisons), and maps closely onto existing coordinator phases and the permission gate.
- **Risk:** Token cost of the auditor; pointless if the coordinator stays sidelined.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 4 idea 1; CLAUDE.md research bullet (named candidate)
- **How this was checked:** git grep for audit/auditor role code in src/runner found nothing new since baseline (no commits touching coordinator verify phase in git log --since=2026-09-29 for this slice). (confidence: high)

<a id="it-idea-12"></a>

#### `IDEA-12` · Idea 12: three telemetry counters and one field

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-09-06

Small measurements the runner does not record yet: (a) how many tools actually ran versus how many tool calls the model saw; (b) how many model calls each task took; (c) the model's own stated sub-goal next to each tool call, so later forensic reviews of run records can see intent.

- **What remains:** Not started. grep for the obvious names (primitiveTool, modelVisible, subGoal, sub_goal) in src/runner finds nothing. Each counter is rated trivial. The context-layer review says to do CL-CQ1 (one helper for all tail notes) first if any counter is shown to the model, or the next index will copy the special-case block a third time. Connects to the unpaid HE-05 observability half.
- **Question for you:** Should idea 12 be the next slice? (Part of RES-DIR.)
- **Depends on:** CL-CQ1
- **Why it matters:** Cheap, and gives data for every later efficiency question (including whether verify-finish or run_block would pay).
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 4 idea 12; CLAUDE.md research bullet
- **How this was checked:** grep in src/runner for counter names: no hits. (confidence: high)

<a id="it-s0831-reverted-skills"></a>

#### `S0831-REVERTED-SKILLS` · Decision never recorded: do any of the reverted .agents/skills files deserve deliberate re-landing?

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-08-31

On 2026-08-31 an accidental commit from Alan's other laptop (nine agent "skill" instruction files plus a Codex config) was reverted. The handoff parked the question of whether any of that content was actually wanted.

- **What remains:** Commit 915ea89 reverted by 8cfef45; content recoverable from history. .agents/skills/ exists on main today with skills (anthropic-official, anthropic-platform-expert, bridge-maintenance, lab-integrator, oauth-evidence, ...), so some skills were landed deliberately later; whether they cover the nine reverted files was not checked. Likely moot; needs a one-line confirmation.
- **Question for you:** Is anything from the reverted 915ea89 skills still wanted, or can this be closed as moot?
- **Why it matters:** Closes a dangling question.
- **Timeline:** started 2026-08-31; existed on 2026-09-30 but not listed then
- **Evidence:** HANDOFF-session-2026-08-31.md items 1 and "Parked, no urgency"; ls .agents/skills (populated today)
- **How this was checked:** Listed the folder only; did not diff against 915ea89. (confidence: low)

<a id="it-ge-dangling"></a>

#### `GE-DANGLING` · Golden-eval nit left for confirmation: a broken symbolic link counts as "file absent"

**In flight** · awaiting review · waiting on a Cursor review · size S · last touched 2026-11-11

The eval harness checks files inside a throwaway test folder. If a test plants a symbolic link (a pointer file) whose target does not exist, the harness treats the file as absent and skips its "does this point outside the folder" check. The author flagged this as intended but asked for confirmation.

- **What remains:** HANDOFF-correct-mistake-classes-2026-11-11.md section listing review questions, item 5: "a dangling symlink is not realpath-checked (existsSync is false), so file_absent passes and file_exists fails for it. Intended, but confirm." The follow-up independent review (2026-11-11) found no actionable issues but does not mention this point by name. Done = one sentence of confirmation, or an lstat-based check plus a test.
- **Why it matters:** Very little; eval files are first-party.
- **Timeline:** started 2026-11-10; new since 2026-09-30
- **Evidence:** [`HANDOFF-correct-mistake-classes-2026-11-11.md`](../HANDOFF-correct-mistake-classes-2026-11-11.md) (item 5 under the open review questions); [`src/runner/golden-eval.js:360-362`](../src/runner/golden-eval.js) (realpath check only for existing targets)
- **How this was checked:** Read the relevant lines of both handoffs; did not read the whole thermo-nuclear follow-up. (confidence: medium)

<a id="it-vf-zero-budget"></a>

#### `VF-ZERO-BUDGET` · A real budget bug fix is stranded inside the uncommitted verify-finish work

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-11

When a parent run hands a child run its remaining token allowance, an allowance of exactly zero ("nothing left") is currently read as "no limit set". The verify-finish tests exposed this and Codex fixed it -- but only in the uncommitted side folder, so the main code still has the flaw.

- **What remains:** On main today, src/runner/budget-tracker.js parseCap() returns null for any value &lt;= 0, and it is used for options.parentRemaining.input_tokens / output_tokens, so an inherited 0 becomes an unset cap. The worktree adds parseInheritedCap() (zero stays zero) plus a test in test/runner/budget-tracker.test.js and matching worker-environment decoding. This fix is independent of --verify-finish and applies to ordinary coordinator/worker runs. Done = the small fix and its test land on main (with or without the rest of the experiment) and get the normal Cursor review.
- **Depends on:** Can be cherry-picked separately from IDEA-3
- **Why it matters:** Closes a budget-enforcement hole in worker fan-out: a worker spawned when the parent has exactly nothing left would currently run uncapped by the inherited limit.
- **Risk:** Cost risk while open: a child run can spend past an exhausted parent allowance in the exact-zero case. Narrow, but it is a spending guard.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** src/runner/budget-tracker.js on main lines 14-18 and 36-43 (parseCap(&lt;=0) -> null used for parentRemaining); git -C /Users/alanman/.codex/worktrees/verify-finish-offline/claude-local-bridge-playground diff (src/runner/budget-tracker.js -- adds parseInheritedCap); /Users/alanman/.codex/worktrees/verify-finish-offline/claude-local-bridge-playground/HANDOFF-verify-finish-offline-2026-11-11.md ("an inherited zero allowance became an unset cap ... narrow conservative change that also applies outside the opt-in")
- **How this was checked:** Read main's budget-tracker.js and the worktree diff for the same file; did not trace the worker-environment decoding half. (confidence: high)

<a id="it-ci-cap32"></a>

#### `CI-CAP32` · Source comment claims a 32 MB cap on stored history that is only a warning flag

**Open** · open, not started · waiting on agent work · size S · last touched 2026-09-10

A comment in the history-search helper says the retained conversation is capped at 32 megabytes. In reality that number only raises a diagnostic flag; nothing enforces it.

- **What remains:** src/runner/tools/\_history-index.js:16-17 still reads "canonical history is capped at 32 MB (CANONICAL_HIGH_WATER_BYTES)". The primer (section 2) states it is a diagnostic flag, not an enforced cap. Done = one-line comment fix -- or a decision to actually enforce a cap, which is a different (design) question nobody has raised: unbounded canonical history is the lossless guarantee.
- **Why it matters:** Comment accuracy.
- **Risk:** A reader may assume memory use is bounded when it is not.
- **Timeline:** started 2026-09-10; unchanged since 2026-09-30
- **Evidence:** [`src/runner/tools/_history-index.js:16-17`](../src/runner/tools/_history-index.js); docs/runner-context-introspection-agent-primer-2026-09-10.md section 2
- **How this was checked:** grep on main today. (confidence: high)

<a id="it-cl-cq1"></a>

#### `CL-CQ1` · Context code quality: one helper for all "tail notes" (appendTailNotes)

**Open** · open, not started · waiting on agent work · size S · last touched 2026-09-10

The runner adds short notes at the end of each model request (a session anchor, and now the hidden-history index). Each is bolted on as its own special case. The review asked for one small helper before a third note type is added.

- **What remains:** src/runner/context-projection.js still calls appendAnchor twice (lines 373 and 389); no appendTailNotes exists. The review and the baseline both say to do this before idea 12 if a counter is surfaced to the model.
- **Why it matters:** Prerequisite tidy-up for idea 12.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** src/runner/context-projection.js:251,373,389; HANDOFF-context-layer-thermo-nuclear-2026-09-06.md "Code quality" bullet 1
- **How this was checked:** grep appendTailNotes: no hits. (confidence: high)

<a id="it-cl-l4"></a>

#### `CL-L4` · Context review Low #4: tools are handed the live conversation array, not a copy

**Open** · open, not started · waiting on agent work · size S · last touched 2026-09-10

The history tools read the runner's master copy of the conversation directly. They do not change it, but nothing stops a future or buggy tool from doing so, and the one hard rule of the context design is that the master copy is never altered.

- **What remains:** src/runner/run.js:769 still reads: ctx.getCanonicalMessages = () => messages || []. Fix: return a shallow copy or freeze the array (not the message objects), plus one test that pushing onto the returned array does not change the session. Deferred by Fable on 2026-09-10 as a cheap follow-up; no slice scheduled since.
- **Depends on:** CL-CQ4 (run.js has 2 lines of headroom)
- **Why it matters:** Cheap hardening of the context layer's central invariant.
- **Risk:** Latent only; no current tool mutates it.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** [`src/runner/run.js:769`](../src/runner/run.js) (unchanged live-array return); HANDOFF-context-layer-thermo-nuclear-2026-09-06.md Low #4; HANDOFF-context-layer-mediums-closed-2026-09-10.md "Deliberately not done"
- **How this was checked:** grep getCanonicalMessages on main today. (confidence: high)

<a id="it-cl-l5"></a>

#### `CL-L5` · Context review Low #5: headline wording says an exchange is "no longer shown" when only its result was shortened

**Open** · open, not started · waiting on agent work · size S · last touched 2026-09-10

The note that tells the model what has been hidden uses one sentence for two different situations. When only a tool result was replaced by a short marker, the model's own earlier message is still visible, so "no longer shown verbatim" over-states it.

- **What remains:** src/runner/context-headlines.js:169 still has the single wording "earlier exchange(s) are no longer shown verbatim in this request." Fix: say results were stubbed/stale-dropped for that case; keep the stronger wording for checkpointed spans.
- **Why it matters:** Honesty of what the model is told; small.
- **Risk:** A model may re-fetch material it can still partly see.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** [`src/runner/context-headlines.js:169`](../src/runner/context-headlines.js); HANDOFF-context-layer-thermo-nuclear-2026-09-06.md Low #5
- **How this was checked:** grep on main today. (confidence: high)

<a id="it-cl-l6"></a>

#### `CL-L6` · Context review Low #6: range labels like "m0-m2" look like recovery addresses but are not accepted

**Open** · open, not started · waiting on agent work · size S · last touched 2026-09-10

The hidden-history note labels groups of old messages with a range such as m0-m2. The recovery tool only accepts single addresses (m2, or a tool-use id), so a model that copies the range gets a miss.

- **What remains:** rangeLabel() at src/runner/context-headlines.js:148 is unchanged and still used at line 200. Fix: print real recover targets (m2 / tool-use id) instead of a decorative range. The introspection primer independently repeats that a range label is not accepted query syntax.
- **Why it matters:** Removes a guaranteed wasted tool call when a model tries the label.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** src/runner/context-headlines.js:148,200; HANDOFF-context-layer-thermo-nuclear-2026-09-06.md Low #6; docs/runner-context-introspection-agent-primer-2026-09-10.md section 3
- **How this was checked:** grep on main today. (confidence: high)

<a id="it-ctx-no-live-eval"></a>

#### `CTX-NO-LIVE-EVAL` · History tools and the headline index have never been evaluated with a real model

**Open** · open, not started · waiting on your decision · size M · last touched 2026-09-10

Both features are covered by local tests with scripted model replies. Nothing records a real model actually using search_history / expand_history, or behaving better because the "what you have forgotten" index was present.

- **What remains:** All recorded evidence is offline ("Live spend: $0" in the 2026-09-10 closure; the introspection report also made no live call). Done = a small ceilinged live run on a long task with and without --capabilities history, recording whether the tools are called, whether recovered text is correct, and context cost. This is the same class of gap that hid the ask_user_question problem for weeks (tool offered but never used).
- **Question for you:** Do you want a small paid check that models really use the history tools and headline index? Options: (a) yes with a spend ceiling; (b) fold it into a verify-finish live comparison; (c) no.
- **Why it matters:** Tells you whether two months of context-layer work changes model behaviour at all.
- **Risk:** Costs subscription usage.
- **Timeline:** started 2026-09-06; existed on 2026-09-30 but not listed then
- **Evidence:** [`HANDOFF-context-layer-mediums-closed-2026-09-10.md`](../HANDOFF-context-layer-mediums-closed-2026-09-10.md) ("Live spend: $0 ... Skipped: live model runs"); docs/runner-context-introspection-2026-09-10.html section 12 ("no new live model request")
- **How this was checked:** git grep search_history across docs/handoffs: only design, review and builder docs; no field-test record. A live use inside an untracked session cannot be ruled out. (confidence: medium)

<a id="it-cl-cq3-cq7"></a>

#### `CL-CQ3+CQ7` · Context code quality: three separate walks over the conversation; no shared block iterator

**Open** · open, not started · waiting on agent work · size M · last touched 2026-09-06

Three pieces of code each loop over the conversation in their own way (the digest builder, the headline builder, the history index). A new kind of message content has to be taught to all three.

- **What remains:** Two review bullets that travel together: (CQ3) shared iterator in message-contract.js for toolUseById/digestRawMessages, buildHeadlines, buildHistoryIndex; (CQ7) contentBlocks() returns [] for string content and throws otherwise, so headlines/index re-implemented a flatten -- export an iterBlocks or stop treating contentBlocks as the canonical walker. grep iterBlocks: no hits; contentBlocks unchanged at message-contract.js:26.
- **Why it matters:** Maintenance only; pays off when a new block type appears.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** HANDOFF-context-layer-thermo-nuclear-2026-09-06.md "Code quality" bullets 3 and 7; [`src/runner/message-contract.js:26`](../src/runner/message-contract.js)
- **How this was checked:** grep on main. (confidence: high)

<a id="it-cl-cq5"></a>

#### `CL-CQ5` · Context code quality: headline index repeats what the checkpoint digest already summarises

**Open** · open, not started · size S · last touched 2026-09-06

When old turns are folded into a summary (the checkpoint digest), the hidden-history index lists those same turns again. The only new information the index adds is about results hidden in the recent part of the conversation.

- **What remains:** Optional narrowing proposed by the review: produce headlines only where the digest is not already the summary. Not done; no later mention.
- **Why it matters:** Saves a little request space; arguably the redundancy is harmless.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** HANDOFF-context-layer-thermo-nuclear-2026-09-06.md "Code quality" bullet 5
- **How this was checked:** No commit to context-headlines.js after 2026-09-10 (git log). (confidence: medium)

<a id="it-cl-cq6-cq8"></a>

#### `CL-CQ6+CQ8` · Context code quality: tests pin exact wording; roll-up counts are parsed back out of prose

**Open** · open, not started · waiting on agent work · size S · last touched 2026-09-06

Two small tidy-ups: some tests check the exact text of a rendered line (so harmless wording changes break them), and the roll-up of old headlines counts tools by re-reading a sentence instead of using the structured list it came from.

- **What remains:** (CQ6) context-headlines.test.js pins a full rendered line including "30k chars" / "ids: tu0"; keep invariant assertions, drop formatting pins. (CQ8) context-headlines.js:178 still does entry.toolSummary.split('; ') to count tools; count from tools[].name instead. Both will need touching when CL-L5/L6 change the wording anyway.
- **Depends on:** CL-L5, CL-L6
- **Why it matters:** Makes the Low fixes cheaper.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** HANDOFF-context-layer-thermo-nuclear-2026-09-06.md "Code quality" bullets 6 and 8; [`src/runner/context-headlines.js:178`](../src/runner/context-headlines.js)
- **How this was checked:** grep on main. (confidence: high)

<a id="it-ci-snapshot-viewer"></a>

#### `CI-SNAPSHOT-VIEWER` · Proposed: a paged viewer of the last request (system text, tool definitions, messages)

**Parked** · idea only · size L · last touched 2026-09-10

The third, larger suggestion in the same report: let the model request one specific section of the last request the host built -- for precise debugging of instructions or tool definitions -- in bounded pages.

- **What remains:** Ranked after the status tool and map ("the next step when precise instruction or schema debugging is needed"). Not started. Must expose only the current session's diagnostic snapshot through section identifiers and character budgets, never a general path.
- **Depends on:** CI-STATUS-MAP
- **Why it matters:** Useful mainly for debugging prompts; lower priority than the status tool.
- **Timeline:** started 2026-09-10; unchanged since 2026-09-30
- **Evidence:** docs/runner-context-introspection-2026-09-10.html section 11
- **How this was checked:** Same greps as CI-STATUS-MAP. (confidence: high)

<a id="it-ci-token-estimate"></a>

#### `CI-TOKEN-ESTIMATE` · Observation: context size is an estimate; the bridge's token-count endpoint returns zero

**Parked** · idea only · last touched 2026-09-10

The runner decides when to shorten the conversation using a rough size estimate (characters divided by four, then corrected from real usage figures as responses arrive). The bridge has a "count tokens" endpoint, but it is a placeholder that always answers zero.

- **What remains:** Recorded in the primer section 6 as a fact, not as a work item: estimator = serialized length / 4 x 1.5 initial factor, calibrated per model within 0.75-3; "the bridge's count-tokens handler returns a compatibility stub of zero, not an actual measurement". No one has proposed wiring real token counting. Also noted there: a "full" trace is still redacted and is not a byte-exact wire copy; the body hash in a trace may not match the saved scrubbed payload.
- **Depends on:** Bridge handler work would be bridge-layer (needs Alan's explicit request)
- **Why it matters:** Exact counts would make the context-ceiling logic and any context-status tool more trustworthy.
- **Timeline:** started 2026-09-10; existed on 2026-09-30 but not listed then
- **Evidence:** docs/runner-context-introspection-agent-primer-2026-09-10.md sections 5-6
- **How this was checked:** Read the primer; did not open src/handlers. (confidence: medium)

<a id="it-ctx-history-scope"></a>

#### `CTX-HISTORY-SCOPE` · History recall deliberately stops short of the paper design (no stable sequence numbers, no on-disk or cross-session search, no child-run history)

**Parked** · idea only · size L · last touched 2026-09-10

The runner can now search and re-open its own earlier conversation (ideas 5 and 6). It does this over the in-memory conversation of the current run only. The paper's fuller design -- every event numbered, mirrored into a searchable database on disk, large results stored as files -- was not built, on purpose.

- **What remains:** Built: opt-in history capability group with search_history (literal term matching, default 8 / max 25 hits) and expand_history (by tool-use id or mN / mN.bB address). Not built: monotone seq addresses per ledger event; database-backed ranking; search across past sessions or the unified transcript/index layout named as the connection; indexing of child spawn_agent runs (the 2026-09-10 primer notes parent recall does not see child histories); recovery of bytes cut by tool-level truncation (canonical history only holds what tools returned); thinking blocks are excluded. Stale-read markers deliberately say "re-read" rather than "expand". No live-model evaluation of whether models use the tools well was found.
- **Why it matters:** Cross-session recall would be a genuinely new capability; the paper's own ablation says the cheap version already captures most of the benefit, so value is uncertain.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** [`src/runner/tools/_history-index.js:13-17`](../src/runner/tools/_history-index.js) (scope comment); docs/runner-context-introspection-agent-primer-2026-09-10.md sections 2-3 (limits listed)
- **How this was checked:** Read the primer and the index helper header; searched docs for a live evaluation record of the history tools and found none. (confidence: medium)

<a id="it-idea-8-reaudit"></a>

#### `IDEA-8-REAUDIT` · Tool-description audit (idea 8) was one-time; tools added since were not re-audited

**Parked** · idea only · size S · last touched 2026-09-10

Step 2 audited all 20 model-facing tool descriptions once on 2026-09-01, because a discouraging description had stopped a tool from ever being used. New tools have been added since (history search/expand, persistent shell and shell-job tools).

- **What remains:** No record of a repeat audit covering tools added after 2026-09-01 (search_history, expand_history, manage_shell_jobs, persistent-shell behaviour of bash). The history tool descriptions were adjusted during the 2026-09-10 fixes, so the gap is mainly the November shell tools. Nothing is known to be wrong; this is an unowned follow-up.
- **Why it matters:** Cheap insurance against the exact failure that motivated idea 8.
- **Timeline:** started 2026-09-01; new since 2026-09-30
- **Evidence:** [`CLAUDE.md`](../CLAUDE.md) ("Step 2 = tool-description audit landed 5de3b3c"); ls src/runner/tools (27 files including manage-shell-jobs.js, persistent-shell.js)
- **How this was checked:** Did not read the November tool descriptions; inferred from dates only. (confidence: low)

<a id="it-idea-2-coord"></a>

#### `IDEA-2-COORD` · Idea 2 residual: checklists score golden evals only, not coordinator/worker output

**Parked** · idea only · size M · last touched 2026-09-06

Idea 2 (score results by a list of small yes/no checks on the final state of the workspace) was built for the golden-eval test harness. The review also proposed using the same checklists to judge a worker's output inside the coordinator ("coordinator acceptance"); that half was never built.

- **What remains:** evaluateChecklist lives in src/runner/golden-eval.js and is used only by the eval harness. No acceptance-checklist hook exists in coordinator code. This is the deterministic sibling of idea 1 (audit rule).
- **Depends on:** IDEA-1; HE-09
- **Why it matters:** A cheap, model-free way to accept or reject worker results.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 4 idea 2 ("connects: HE-06, coordinator acceptance")
- **How this was checked:** grep evaluateChecklist: defined/exported in golden-eval.js; did not exhaustively search coordinator code. (confidence: medium)

<a id="it-idea-9"></a>

#### `IDEA-9` · Idea 9: a gated run_block tool (one script that calls many tools) -- parked

**Parked** · parked on purpose · size XL · last touched 2026-09-06

From the HyperTool paper: let the model write one small script that calls several tools and returns only the final result, cutting token use sharply. It was parked because the natural way to build it needs a small safe script interpreter inside the runner, and Alan decided on 2026-08-31 (reaffirmed 2026-09-06) that the Starlark interpreter lab stays separate with no connection into the runner (decision R8).

- **What remains:** Parked by owner decision; do not build unbidden. Reopening requires Alan to either reopen R8 or commission a separate JavaScript-side interpreter. If it ever lands, every inner call must go through the permission gate, and idea 3 should be paired with it because "premature final answer" becomes the dominant failure.
- **Question for you:** (Only if Alan wants to revisit) Reopen R8 or commission a JS-side mini-interpreter for run_block?
- **Depends on:** R8 (Starlark thread)
- **Why it matters:** Highest ceiling on the list (the paper reports -78% tokens on its heaviest domain) and the highest cost.
- **Risk:** Hiding tool calls inside a script conflicts with the target-aware permission gate unless every inner call is checked.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 5 "Parked (Idea 9"); [`CLAUDE.md`](../CLAUDE.md) ("Idea 9 (run_block) stays parked on R8's no-runner-edge architecture")
- **How this was checked:** No run_block tool in src/runner/tools. (confidence: high)

<a id="it-idea-10"></a>

#### `IDEA-10` · Idea 10: route worker tasks to the best model-and-tool-set pair using past run records

**Parked** · idea only · waiting on your decision · size L · last touched 2026-08-31

From the Atlas paper. The runner keeps records (ledgers) of past runs. The idea: tag coordinator tasks by type, total up historical success and token cost per worker model and capability group, and send each new task to the best-scoring combination, with one knob trading accuracy against cost.

- **What remains:** Never started; never named or parked. Needs task-type tags and enough ledger history to be meaningful (only aggregates may be used, never ledger text). Effort medium.
- **Question for you:** Name idea 10 a candidate or record it as parked?
- **Depends on:** Coordinator direction (HE-09); idea 12(b) per-task model-call counts
- **Why it matters:** Would formalise the current intuition about which model to use for which work.
- **Risk:** A lookup table fails on unfamiliar tasks (the paper says so); little local history exists.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 4 idea 10
- **How this was checked:** No code; no later mention. (confidence: high)

<a id="it-idea-11"></a>

#### `IDEA-11` · Idea 11: draft the next worker batch while the current one runs; and never blend divergent worker strategies

**Parked** · idea only · waiting on your decision · size S · last touched 2026-08-31

Two scheduling lessons borrowed from a robotics paper. (a) While workers are busy, the coordinator could already plan the next batch, treating dispatched work as fixed. (b) When parallel workers come back with different approaches, the synthesis step should pick one, not average them.

- **What remains:** Neither half started. Half (b) is a one-line prompt change in the coordinator's synthesis instructions -- the cheapest item on the whole list; grep for no-blend / never splice / pick one in src/runner and bin found nothing. Half (a) is a real scheduler change.
- **Question for you:** Do the one-line no-blending warning now (half b), and park or keep half a?
- **Why it matters:** Half (b) is nearly free insurance for any multi-worker synthesis.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 4 idea 11
- **How this was checked:** grep for the warning text: no hits. (confidence: high)

<a id="it-idea-4"></a>

#### `IDEA-4` · Idea 4: tester/checker admission gate for agent-generated hooks, templates and presets

**Parked** · idea only · waiting on your decision · size L · last touched 2026-08-31

From the EnvScaler paper. When an agent writes something the runner will later use (a hook, a prompt template, a command-builder preset), one agent that sees only the interface would fire good and bad test cases at it, and a second agent that sees the source would judge the results; below a pass rate the artefact is rejected.

- **What remains:** Never started, never named a candidate, never formally parked. Effort medium. Done would be either a recorded "park" or a slice.
- **Question for you:** Name idea 4 a candidate or record it as parked?
- **Why it matters:** Mechanises the charter's review habit; value is modest while few artefacts are agent-generated.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 4 idea 4
- **How this was checked:** No code; no later mention found in the slice files. (confidence: high)

<a id="it-idea-bonus"></a>

#### `IDEA-BONUS` · Bonus: tell the coordinator when a cancelled worker's report will never arrive

**Parked** · idea only · size M · last touched 2026-08-31

Inside a single run, the runner already tells the model explicitly when an expected tool result will never come. The same courtesy is missing one level up: a coordinator model is not told when a worker it is waiting on was cancelled.

- **What remains:** Not started; never named or parked. The single-run half is implemented (synthetic is_error results for unexecuted calls).
- **Depends on:** Coordinator direction (HE-09)
- **Why it matters:** Small correctness improvement for fan-out runs.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 4 "Bonus scheduler ideas already mostly present"
- **How this was checked:** Did not read the coordinator source to confirm the gap still exists; no commit in this slice claims it. (confidence: medium)

<a id="it-res-unnumbered"></a>

#### `RES-UNNUMBERED` · Smaller paper ideas that were noted but never given a number

**Parked** · idea only · last touched 2026-08-31

The paper notes mention several usable fragments that never became one of the twelve ideas, so they have no owner and no tracker entry.

- **What remains:** From section 3: (a) dependency-graph tool dispatch and a re-injected "current plan" block (Berkeley) -- "scheduler ideas remain"; (b) statically parallelising independent calls inside a received block (only relevant if idea 9 lands); (c) externalising very large tool results to files with a preview plus recovery pointer (Scroll payload store); (d) greedy tool-set selection measured on a small validation corpus (OctoTools); (e) state-diff capture ({field, from, to}) around each mutating call (EnvScaler) -- useful input for idea 1/idea 4; (f) estimating next latency as the max of a recent-history buffer (robotics paper); (g) an explicit "ask the user" route as a first-class manager output (LongHorizon). Also section 6 fold: if the Starlark lab resumes, its kill/resume tests should assert terminal-state predicates, not trajectories.
- **Why it matters:** Raw material for future slices; (e) is the most reusable.
- **Timeline:** started 2026-08-31; existed on 2026-09-30 but not listed then
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html sections 3.2-3.9 and 6
- **How this was checked:** Read sections 1-7 of the review as extracted text. (confidence: medium)

<a id="it-ci-log-browser"></a>

#### `CI-LOG-BROWSER` · Considered and not recommended: a broad browser over all run logs for the model

**Dropped** · retired by decision · last touched 2026-09-10

The report considered letting the model browse the runner's stored logs and traces generally, and advised against it.

- **What remains:** Section 11: "A broad log browser adds cross-run complexity and is less focused on understanding the current request." The primer adds firm don'ts: do not enable shell, change the working folder, symlink records into the workspace or remove the .bridge-runner deny rule as a way to inspect context. This is the author's recommendation, not a recorded owner decision.
- **Why it matters:** None; recorded as a rejected direction.
- **Risk:** Doing it the easy way would breach the protected-path rules.
- **Timeline:** started 2026-09-10; existed on 2026-09-30 but not listed then
- **Evidence:** docs/runner-context-introspection-2026-09-10.html section 11; docs/runner-context-introspection-agent-primer-2026-09-10.md section 4
- **How this was checked:** Read both sections. (confidence: high)

<a id="it-res-not-borrowed"></a>

#### `RES-NOT-BORROWED` · Five things the research review explicitly decided NOT to borrow

**Dropped** · retired by decision · last touched 2026-09-06

The review lists paper ideas that were judged a poor fit and deliberately left out, so nobody re-proposes them by accident.

- **What remains:** Section 5 of the review: (1) every model-training pipeline (HyperTool fine-tuning, Atlas reinforcement-learning router, EnvScaler training, Berkeley clock-gym) -- they exist to make small open models competent; (2) Scroll's persistent Python kernel -- a second shell that would bypass the permission matrix; (3) streaming-input machinery and mid-generation speculation -- needs serving features the bridge does not expose, and measured gains were only 1-1.2x; (4) OctoTools' per-step planner/executor two-model split -- doubles model calls for a problem structured tool calls do not have; (5) the robotics paper's inpainting mathematics. Also deliberately rejected in code: an SQLite/FTS5 (database full-text search) mirror for history search -- \_history-index.js says "Deliberately NOT SQLite/FTS5" -- and separate limitations/best_practices schema fields on tool cards (done as prose inside descriptions instead).
- **Why it matters:** Nothing to finish; listed so the report can show retired directions.
- **Timeline:** started 2026-08-31; existed on 2026-09-30 but not listed then
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 5; [`src/runner/tools/_history-index.js:15`](../src/runner/tools/_history-index.js) ("Deliberately NOT SQLite/FTS5")
- **How this was checked:** Read section 5; grepped for sqlite/fts5 and limitations/best_practices fields. (confidence: high)

<a id="it-vf-doc-stale"></a>

#### `VF-DOC-STALE` · CLAUDE.md / AGENTS.md still list idea 3 as an un-started candidate

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-11-11

The instruction files that every agent reads at start-up say the next slice is an open choice between ideas 3, 12 and 1. They do not mention that idea 3 has already been built in a side folder.

- **What remains:** CLAUDE.md line ~347 ("open candidates: idea 3 --verify-finish, idea 12 counters, idea 1 audit rule") has no pointer to the worktree or its handoff; the worktree handoff is not on main at all. Done = a one-line pointer in the Current Work Thread section of both files (they must stay mirrored where applicable) once Alan decides what happens to the experiment.
- **Depends on:** IDEA-3 / VF-WORKTREE
- **Why it matters:** Prevents duplicate work.
- **Risk:** An agent could rebuild the feature unaware.
- **Timeline:** started 2026-11-11; new since 2026-09-30
- **Evidence:** [`CLAUDE.md:347`](../CLAUDE.md) (candidate list with no mention of the 2026-11-11 experiment); git grep verify-finish on main (two hits only)
- **How this was checked:** grep on main. (confidence: high)

<a id="it-ge-doc-banners"></a>

#### `GE-DOC-BANNERS` · Golden-eval review is fixed in code but both documents still say it is open

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-11-10

All four findings from the September review of the golden-eval harness were fixed on 2026-11-10. The review handoff itself and the banner at the top of the research review were never updated, so they still tell readers the review is open.

- **What remains:** (1) HANDOFF-golden-eval-he06-thermo-nuclear-2026-09-06.md has no CLOSED banner (last commit to it is its creation). (2) docs/programmatic-tooling-research-review-2026-08-31.html opens with two banners: "Cursor invariant review of landed Step 3 commit 65c001a -- open" and "Cursor invariant review of 19c2a69^..2da8066 -- open"; both reviews are closed for their Medium findings (0cb647f on 2026-11-10; 6dec086 + 2758fe2 on 2026-09-10). The golden-eval handoff's own instructions say to banner both after a fix. The closure is only recorded inside HANDOFF-correct-mistake-classes-2026-11-11.md (class 4). Done = two banners updated with the commit ids.
- **Why it matters:** Stops agents from re-fixing closed findings; this repo has been bitten by exactly this before.
- **Risk:** An agent following the stale banner would treat the eval suite tally as untrusted.
- **Timeline:** started 2026-09-06; progressed since 2026-09-30
- **Evidence:** git log (HANDOFF-golden-eval-he06-thermo-nuclear-2026-09-06.md -- no commit after creation); docs/programmatic-tooling-research-review-2026-08-31.html top banners (both say "open"); HANDOFF-correct-mistake-classes-2026-11-11.md class 4 (records the fix)
- **How this was checked:** Read both files' headers and git log for them. (confidence: high)

<a id="it-ci-pointer"></a>

#### `CI-POINTER` · The context-introspection report has no pointer from CLAUDE.md, AGENTS.md or README

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-09-10

The 2026-09-10 report and its agent primer are a useful map of where the runner records things and what each record can and cannot prove. No start-up document points to them, so a new agent session will not find them.

- **What remains:** grep for "runner-context-introspection" in CLAUDE.md, AGENTS.md and README.md returns nothing. The baseline also asked for a one-line errata note (not specified further there). Done = one pointer line in the Current Work Thread section (mirrored where required).
- **Why it matters:** Discoverability of a good reference doc.
- **Timeline:** started 2026-09-10; unchanged since 2026-09-30
- **Evidence:** grep runner-context-introspection CLAUDE.md AGENTS.md README.md (no hits)
- **How this was checked:** grep today. (confidence: high)

<a id="it-he-06-tracker"></a>

#### `HE-06-TRACKER` · HE-06 closure was never written into the two tracker documents

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-09-06

HE-06 is the finding that the golden-eval test collection was too thin (2 cases). Seven named cases were added on 2026-09-06. CLAUDE.md says so, but the project's single tracker and the review that raised HE-06 were never annotated, despite the standing rule to annotate the tracker when closing items.

- **What remains:** docs/runner-runtime-concordance-assessment-2026-07-17.html contains zero mentions of "HE-06". docs/harness-engineering-runner-runtime-review-2026-07-28.html line 1625 still describes "2 golden cases" with no closure note. Done = a dated annotation in both.
- **Why it matters:** Bookkeeping consistency.
- **Risk:** A reader of the tracker would think the corpus still has 2 cases.
- **Timeline:** started 2026-07-28; unchanged since 2026-09-30
- **Evidence:** grep -c HE-06 concordance tracker (0); [`docs/harness-engineering-runner-runtime-review-2026-07-28.html:1625`](../docs/harness-engineering-runner-runtime-review-2026-07-28.html) (unannotated)
- **How this was checked:** grep on both files today. (confidence: high)

<a id="it-res-claims-unverified"></a>

#### `RES-CLAIMS-UNVERIFIED` · Numbers quoted from the nine papers were never re-checked; the PDFs are not on this machine's checkout

**Housekeeping** · housekeeping · size M · last touched 2026-08-31

The review warns that its quantitative claims were transcribed from three reader passes and not checked against the papers a second time. The source PDFs were kept as untracked files in a folder that does not exist in this checkout today.

- **What remains:** Section 7 says: "treat any surprising number as check-the-PDF". The folder "docs/Programmatic Tooling Research/" is absent here (ls: no such file) and was never tracked in Git (about 50 MB of third-party papers); the arXiv identifiers in section 1 can re-locate eight of the nine (the ninth is a blog post). Done = either accept as-is, or re-download and spot-check the headline numbers before any of them is used to justify a slice.
- **Why it matters:** Low, unless a number is used to justify spending effort.
- **Risk:** Quoted gains (for example -78% tokens, 51.8% -> 80.7%) could be mis-transcribed.
- **Timeline:** started 2026-08-31; existed on 2026-09-30 but not listed then
- **Evidence:** docs/programmatic-tooling-research-review-2026-08-31.html section 7; ls "docs/Programmatic Tooling Research" (not found; git ls-files shows 0 tracked)
- **How this was checked:** ls and git ls-files; the folder may exist on Alan's other laptop. (confidence: medium)

<a id="th-starlark"></a>

### Starlark lab

_44 items: 11 needs you, 2 in flight, 12 open, 14 parked, 5 housekeeping_

A separate lab in `starlark-host/`. A planner model writes a tiny program in Starlark (a deliberately powerless Python-like language) that only lists jobs; a small Go program runs it; a Node.js host checks the jobs, enforces a dollar budget, runs worker models and combines their answers.

> **Maturity:** A working, well-tested prototype (128 tests pass) that has made exactly one small paid campaign. Idle since 2026-09-27 with its newest work unmerged.

| Item                                                           | Title                                                                                                                        | Status                                      | Waiting on       | Size    | Last touched |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------------- | ------- | ------------ |
| [`STAR-DIR`](#it-star-dir)                                     | Where does the Starlark lab go next: finish, keep exploring, or wind down                                                    | Needs you: awaiting your decision           | your decision    | unknown | 2026-10-29   |
| [`STAR-BRANCH-0927`](#it-star-branch-0927)                     | Unmerged resume branch (Low #5-#8 work): fix, merge, trim or drop                                                            | Needs you: awaiting your decision           | your decision    | M       | 2026-10-20   |
| [`STAR-Low-6`](#it-star-low-6)                                 | Low #6: one shared 'safe file name' rule for writing and re-reading run inputs (done on branch, not on main)                 | Needs you: awaiting your decision           | your decision    | S       | 2026-10-20   |
| [`STAR-Low-7`](#it-star-low-7)                                 | Low #7: a clear named error when the last ledger line is cut off (done on branch, not on main)                               | Needs you: awaiting your decision           | your decision    | S       | 2026-10-20   |
| [`STAR-Low-8`](#it-star-low-8)                                 | Low #8: stop signal reaching the plan-checker program - the owner decision is recorded in one place and 'pending' in another | Needs you: awaiting your decision           | your decision    | S       | 2026-10-20   |
| [`STAR-PR32`](#it-star-pr32)                                   | Draft pull request #32 (Cursor's review documents) is open and unmerged                                                      | Needs you: awaiting your action             | an action by you | S       | 2026-10-20   |
| [`STAR-XFER-LEFTOVERS`](#it-star-xfer-leftovers)               | Leftovers from the laptop move (transfer package here; paused work folders on the other laptop)                              | Needs you: awaiting your action             | an action by you | S       | 2026-09-27   |
| [`STAR-CODEX-TASK-ARCHIVE`](#it-star-codex-task-archive)       | The R11 task brief is still at the top of the repository, waiting for Alan to accept the work                                | Needs you: awaiting your decision           | your decision    | S       | 2026-09-16   |
| [`STAR-EVIDENCE-LOCATION`](#it-star-evidence-location)         | The only paid live evidence sits in git-ignored folders inside a Codex worktree; the August evidence is not on this laptop   | Needs you: awaiting your decision           | your decision    | S       | 2026-09-09   |
| [`D-F3`](#it-d-f3)                                             | D-F3: what to do when a worker's summary is too long (cut it, split it, or reject and explain)                               | Needs you: awaiting your decision           | your decision    | S       | 2026-09-07   |
| [`R4-RERUN`](#it-r4-rerun)                                     | Fresh paid model ranking under today's worker rules (worker-axis re-run)                                                     | Needs you: awaiting your decision           | your decision    | M       | 2026-08-25   |
| [`STAR-CURSOR-2`](#it-star-cursor-2)                           | The September 16-18 Starlark fixes on main never received their own Cursor invariant review                                  | In flight: awaiting review                  | a Cursor review  | M       | 2026-10-20   |
| [`STAR-Low-5`](#it-star-low-5)                                 | Low #5: stop signals should exit with 130/143, not a generic 1 (partly fixed on the branch only)                             | In flight: in progress                      | agent work       | S       | 2026-10-20   |
| [`STAR-1020-L5`](#it-star-1020-l5)                             | Cursor Low #5: the branch's new tests write into the real run-evidence folder and can hang                                   | Open: open, not started                     | agent work       | S       | 2026-10-29   |
| [`STAR-MATRIX-ISO-BRANCH`](#it-star-matrix-iso-branch)         | Empty local branch 'codex/starlark-matrix-isolation-2026-10-29' (a fix that was started and never written)                   | Open: stalled                               | agent work       | S       | 2026-10-29   |
| [`STAR-1020-L4`](#it-star-1020-l4)                             | Cursor Low #4: unhandled 'broken pipe' crash if a stop kills the plan-checker before it reads its input                      | Open: open, not started                     | agent work       | S       | 2026-10-20   |
| [`STAR-1020-L6`](#it-star-1020-l6)                             | Cursor Low #6: one rule written three times, plus two small clean-ups on the branch                                          | Open: open, not started                     | agent work       | S       | 2026-10-20   |
| [`STAR-1020-M1`](#it-star-1020-m1)                             | Cursor Medium #1: with a planner ladder, a disk-write failure buys a new plan from the pricier model                         | Open: open, not started                     | agent work       | S       | 2026-10-20   |
| [`STAR-1020-M2`](#it-star-1020-m2)                             | Cursor Medium #2: a genuine plan rejection that coincides with a stop now crashes the run                                    | Open: open, not started                     | agent work       | S       | 2026-10-20   |
| [`STAR-MOCKHTTP`](#it-star-mockhttp)                           | Intermittent test failure ('2 requests instead of 1', stray empty request) with no confirmed cause                           | Open: stalled                               | agent work       | S       | 2026-10-20   |
| [`STAR-PRE-ARTIFACT-REALPATH`](#it-star-pre-artifact-realpath) | On main today: worker result files are checked to be inside the run folder by path text only, not by following links         | Open: open, not started                     | agent work       | S       | 2026-10-20   |
| [`STAR-PRE-EMPTYREPLY`](#it-star-pre-emptyreply)               | On main today: an empty reply from the planner crashes the run before anything is saved                                      | Open: open, not started                     | agent work       | S       | 2026-10-20   |
| [`STAR-PRE-EVALBIN`](#it-star-pre-evalbin)                     | On main today: a missing or crashing plan-checker binary is recorded as a model mistake and buys repair attempts             | Open: open, not started                     | agent work       | S       | 2026-10-20   |
| [`STAR-PRE-RECOVER-OVERWRITE`](#it-star-pre-recover-overwrite) | On main today: restarting the recovery step after a stop overwrites an earlier saved recovery program                        | Open: open, not started                     | agent work       | S       | 2026-10-20   |
| [`S25-DELTA`](#it-s25-delta)                                   | Live run summaries show total campaign spend, not what this one run cost                                                     | Open: open, not started                     | agent work       | S       | 2026-08-25   |
| [`R10-ENUM`](#it-r10-enum)                                     | R10 leftover: no formal list of the ways a run can end                                                                       | Parked: idea only                           | nothing (parked) | M       | 2026-09-18   |
| [`STAR-BOUNDARIES`](#it-star-boundaries)                       | Recovery guarantees that were explicitly left unproven                                                                       | Parked: parked on purpose                   | nothing (parked) | L       | 2026-09-18   |
| [`STAR-SYN-PROVENANCE`](#it-star-syn-provenance)               | Making the final combined report traceable to evidence (synthesis provenance)                                                | Parked: parked on purpose                   | your decision    | L       | 2026-09-10   |
| [`STAR-WIDEN`](#it-star-widen)                                 | Widening the lab: a third workflow, other test-report formats, workers that can use tools                                    | Parked: idea only                           | nothing (parked) | XL      | 2026-09-10   |
| [`STAR-SPEND-STATE`](#it-star-spend-state)                     | Live-spend state: no standing authorization; one $5 campaign with a $5 uncertainty hold                                      | Parked: parked on purpose                   | nothing (parked) | S       | 2026-09-09   |
| [`STAR-SYN-FIDELITY-RUBRIC`](#it-star-syn-fidelity-rubric)     | A free, human-checked scoring sheet for how accurate the final reports are                                                   | Parked: idea only                           | nothing (parked) | M       | 2026-09-09   |
| [`R12`](#it-r12)                                               | R12: one evidence layout and one campaign id joining budget, run and trace records                                           | Parked: parked on purpose                   | your decision    | L       | 2026-09-07   |
| [`R8-REVISIT`](#it-r8-revisit)                                 | R8: revisit the 'no runner edge' decision once the lab has been used for real work                                           | Parked: parked on purpose                   | nothing (parked) | L       | 2026-09-06   |
| [`STAR-401`](#it-star-401)                                     | Unexplained bridge 'not authenticated' window that killed 11 evaluation trials (2026-08-10)                                  | Parked: parked on purpose                   | your decision    | unknown | 2026-09-06   |
| [`S25-ACP-EDGE`](#it-s25-acp-edge)                             | Starting a Starlark workflow from the T3 Code chat window (ACP run_workflow edge)                                            | Parked: parked on purpose                   | nothing (parked) | L       | 2026-08-31   |
| [`R6-STARSTAR`](#it-r6-starstar)                               | Auto-fixing more of the planner's Python habits (the \*\* operator and others)                                               | Parked: parked on purpose                   | nothing (parked) | S       | 2026-08-25   |
| [`R9-GEMINI`](#it-r9-gemini)                                   | A second real model provider (Gemini or other) for workers                                                                   | Parked: parked on purpose                   | your decision    | L       | 2026-08-25   |
| [`STAR-CACHE`](#it-star-cache)                                 | The lab never uses prompt caching, so its cache-aware cost accounting has never met real traffic                             | Parked: idea only                           | nothing (parked) | M       | 2026-08-25   |
| [`STAR-MATRIX-LIVE`](#it-star-matrix-live)                     | Running the eight-case workflow matrix with real models                                                                      | Parked: parked on purpose                   | your decision    | M       | 2026-08-25   |
| [`STAR-LINT-COVERAGE`](#it-star-lint-coverage)                 | The lab's code is outside the repository's automatic style and size checks                                                   | Housekeeping: housekeeping                  | agent work       | S       | 2026-09-27   |
| [`STAR-CLAUDEMD`](#it-star-claudemd)                           | CLAUDE.md's Starlark paragraph is two months behind                                                                          | Housekeeping: stale or contradictory record | agent work       | S       | 2026-09-26   |
| [`STAR-HTML-TWINS`](#it-star-html-twins)                       | Browser copies of Starlark handoffs are missing or lack their status banners                                                 | Housekeeping: housekeeping                  | agent work       | S       | 2026-09-16   |
| [`S25-DEFAULTS`](#it-s25-defaults)                             | Lab defaults still name the expensive model as planner, against the lab's own finding                                        | Housekeeping: housekeeping                  | agent work       | S       | 2026-08-25   |
| [`STAR-JSONPLAN-WORDING`](#it-star-jsonplan-wording)           | Leftover sentence in the retry instructions of the plain-JSON plan path                                                      | Housekeeping: housekeeping                  | agent work       | S       | 2026-08-25   |

<a id="it-star-dir"></a>

#### `STAR-DIR` · Where does the Starlark lab go next: finish, keep exploring, or wind down

**Needs you** · awaiting your decision · waiting on your decision · last touched 2026-10-29

The Starlark lab is a separate experiment folder (starlark-host/) inside this repository. In it, a planner model writes a tiny program in Starlark (a deliberately powerless, Python-like language) whose only output is a list of job descriptions; a small Go program runs that Starlark; and a Node.js 'host' program checks the jobs, enforces a dollar budget, hands them to worker models, keeps a ledger (an append-only record of every step), and asks a model to combine the answers. It has been idle on the main line of the project since 2026-09-18 and its newest code sits on a side branch that was reviewed but never merged.

- **What remains:** Nothing under starlark-host/ has changed on main since commit 3bacab3 (2026-09-18). The newest Starlark code (commit da42e7a, 2026-09-27, +1,276/-63 lines over 16 files) lives only on branch codex/starlark-resume-2020-2026-09-26. Cursor reviewed that branch on 2026-10-20 and said 'not ready for main as-is'. No agent has touched Starlark code since. 'Done' for this item is an explicit owner choice among: (1) finish the branch and keep the lab as a working tool, (2) finish the branch and then freeze the lab with a closing write-up, (3) drop the branch and freeze main as it is, (4) pick a new research question inside the lab (see candidate directions).
- **Question for you:** Do you want the Starlark lab (a) brought to a clean stopping point by fixing and merging the reviewed branch and then paused, (b) fixed, merged and then actively used for real work so the 'revisit after real use' questions (R8, R12) get evidence, (c) frozen exactly as main is today with the branch abandoned, or (d) pointed at a new research question (for example trustworthy synthesis, or a fresh model ranking)?
- **Depends on:** STAR-BRANCH-0927
- **Why it matters:** This is the thread Alan remembered wanting. Deciding it unblocks roughly twenty smaller items below, most of which only make sense under one of the four answers.
- **Risk:** Leaving it undecided keeps the newest work invisible from main and from the auto-loaded instructions, so every new agent starts with a wrong picture of the thread.
- **Timeline:** started 2026-08-06; progressed since 2026-09-30
- **Evidence:** git log -3 (starlark-host on main -- newest is 3bacab3 (2026-09-18); no Starlark code commit on main in the 73 days since); git log main..codex/starlark-resume-2020-2026-09-26 (3 commits (da42e7a, cb5f6d0, 2596b2c), 41 commits behind main); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md (Cursor verdict 2026-10-20: main path works, 2 Medium + 5 Low, 'not ready to move to main as-is'); CLAUDE.md Starlark bullet (still names HANDOFF-starlark-r11-2026-09-06.md as entry and does not mention the branch); [`docs/bridge-maintenance-2026-11-11.md`](../docs/bridge-maintenance-2026-11-11.md) (Starlark suite 128 passed / 0 failed on main on 2026-11-11 (lab still healthy))
- **How this was checked:** Checked git history of starlark-host on main, all Starlark branches, the Cursor review on the remote branch, draft pull request 32, and CLAUDE.md. (confidence: high)

<a id="it-star-branch-0927"></a>

#### `STAR-BRANCH-0927` · Unmerged resume branch (Low #5-#8 work): fix, merge, trim or drop

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-10-20

A side branch (a separate line of saved history) holds the work that closes four small review findings from September. Its main feature: if you press Ctrl-C while the host is checking a plan the planner model was already paid for, the paid answer is kept and reused later instead of being bought again. Cursor reviewed it and found two real problems, so it was never merged into main (the primary line).

- **What remains:** Branch codex/starlark-resume-2020-2026-09-26 = main at 1e06820 plus da42e7a (runtime + tests), cb5f6d0 and 2596b2c (review brief). It is pushed to GitHub, 3 commits ahead and 41 behind main, and still merges into today's main without conflicts (read-only merge check on 2026-11-30). Starlark suite on the branch: 151 pass (per Codex 09-27 and Cursor 10-20). Cursor's recommended path: one follow-up commit on the branch (Medium #1+#2 verdict classification with four tests, then Low #3, #4, #5, optionally #6), a short Cursor re-review of that fix commit only, then land on main with the documentation updates. Nobody has started the follow-up commit. 'Done' = branch either on main with a closure handoff and CLAUDE.md updated, or explicitly dropped and its worktree and remote branch removed.
- **Question for you:** What should happen to branch codex/starlark-resume-2020-2026-09-26? Options: (1) Fix first, then merge - an agent adds one fix commit for Cursor's two Medium findings and three Low items, Cursor re-reviews just that commit, then it lands on main (Cursor's recommendation; about one agent session plus a short review). (2) Merge now and fix on main - the three small fixes land at once, but a ladder run can pay the pricier model after a disk error and a clean-stop path that works today regresses until fixed. (3) Keep only the three small fixes (exit codes, shared file names, named torn-line error) and remove the paid-plan resume machinery - about half the code, but it reverses your recorded 2026-09-26 choice of 'option 2' for Low #8. (4) Drop the branch entirely and leave Low #5-#8 open on main.
- **Depends on:** STAR-1020-M1, STAR-1020-M2, STAR-Low-5, STAR-1020-L4, STAR-1020-L5 (if option 1); STAR-Low-8 decision record
- **Why it matters:** Lands the last open findings of the September review and removes the biggest source of confusion in the thread (newest code invisible from main). Teaches little that is new - the research result is already in the review.
- **Risk:** Main gained a 1,000-line-per-file ceiling test on 2026-11-10 that covers starlark-host/src and test; coordinator.js is 824 lines on main and 888 on the branch, so the fix commit must stay small or extract helpers. The branch predates the new CI gates (lint of bin/ and scripts/, format check, agent-docs check) and has never run under them.
- **Timeline:** started 2026-09-17; progressed since 2026-09-30
- **Evidence:** git show --stat da42e7a (16 files, +1276/-63, all under starlark-host/ plus the reconciliation handoff pair); origin/codex/starlark-resume-2020-2026-09-26:HANDOFF-starlark-reconciliation-2026-09-27.md (Codex verification record: 151 Starlark tests pass, root suite 1,161 pass, no paid calls); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 6 (recommended fix order and Alan's two alternatives); gh pr list (no pull request from the branch into main exists; only draft #32 (review docs into the branch)); git merge-tree main origin/codex/starlark-resume-2020-2026-09-26 (2026-11-30) (clean, no conflicts); docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md card C9 (earlier prompt to stage this branch; no handoff or branch shows it was run)
- **How this was checked:** Read both branch-only handoffs and the full Cursor review via git show; ran gh pr view 32 and gh pr list; compared file sizes on branch and main; ran a read-only merge-tree check. (confidence: high)

<a id="it-star-low-6"></a>

#### `STAR-Low-6` · Low #6: one shared 'safe file name' rule for writing and re-reading run inputs (done on branch, not on main)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-10-20

When the host saves each input document it cleans the name so it is a safe file name, but when it later resumes a run it rebuilds the name without the same cleaning. The fix is one shared helper used in both places so the two can never disagree.

- **What remains:** On main: worker-resume.js:137 still builds 'input-${document.id}.json' from the raw id and there is no src/artifact-name.js. On the branch: src/artifact-name.js (19 lines) with safeArtifactName() used by writer and reader; Cursor's review judged it correct (collisions such as 'a b' vs 'a_b' fail closed via the input fingerprint; host collectors only emit safe ids). Nothing further to build; it only needs the branch decision.
- **Question for you:** Covered by the branch decision (STAR-BRANCH-0927); no separate answer needed.
- **Depends on:** STAR-BRANCH-0927
- **Why it matters:** Removes a latent mismatch; no known way to hit it today because the host generates the ids.
- **Timeline:** started 2026-09-06; progressed since 2026-09-30
- **Evidence:** starlark-host/src/artifact-name.js (absent on main, present on the branch (19 lines)); starlark-host/src/worker-resume.js:137 on main (unsanitized document.id still used); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 1 and 'Not bugs' (Low #6 judged correct)
- **How this was checked:** ls and grep on main; git show of the branch file list; Cursor review text. (confidence: high)

<a id="it-star-low-7"></a>

#### `STAR-Low-7` · Low #7: a clear named error when the last ledger line is cut off (done on branch, not on main)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-10-20

If the computer dies while writing the last line of the run ledger, that line is left half-written ('torn'). Resume correctly refuses to continue, but today it does so with a cryptic 'Unexpected end of JSON input' message. The fix keeps the refusal and replaces the message with a named, explanatory error.

- **What remains:** On main: worker-resume.js:46 still does a bare JSON.parse per line; no TornLedgerLineError exists. On the branch: ledger.js (+44 lines) adds TornLedgerLineError, the RunLedger constructor now refuses a torn line (Cursor: correct and protective), synthesis-only resume asserts the named error, zero model calls and unchanged ledger bytes. A bad line in the middle deliberately stays a raw SyntaxError. Only needs the branch decision.
- **Question for you:** Covered by the branch decision (STAR-BRANCH-0927); no separate answer needed.
- **Depends on:** STAR-BRANCH-0927
- **Why it matters:** Operator-experience only; the safety behaviour (refuse, never skip the line) already exists on main.
- **Timeline:** started 2026-09-06; progressed since 2026-09-30
- **Evidence:** grep TornLedger in starlark-host on main (no matches); [`da42e7a`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/da42e7a) (ledger.js +64/-? and test/worker-resume.test.js (121 lines) on the branch); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md 'Not bugs' (constructor refusal and middle-line SyntaxError are intended)
- **How this was checked:** Grep on main; branch stat; Cursor review. (confidence: high)

<a id="it-star-low-8"></a>

#### `STAR-Low-8` · Low #8: stop signal reaching the plan-checker program - the owner decision is recorded in one place and 'pending' in another

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-10-20

The small Go program that runs the planner's Starlark is a separate child process. Today a stop request does not reach it, so stopping during planning is honoured up to two seconds late. The open question was whether to leave that alone or to wire the stop through and make the already-paid plan resumable.

- **What remains:** Two options were written on 2026-09-26. Option 1 (Fable's recommendation): close by decision with no code - the evaluator is already capped at 2,000 ms and 200,000 steps, so the worst case is a 2-second delay and the paid plan survives. Option 2 (Codex's design): forward the signal to the child, record 'evaluation interrupted' instead of 'plan rejected', save a receipt for the paid planner response and let resume re-check it with zero model calls. The record disagrees about whether Alan chose: HANDOFF-starlark-lows-review-2026-09-26.md and CLAUDE.md say the decision is still Alan's; HANDOFF-starlark-laptop-transfer-2026-09-26.md section 1 says 'Alan has already chosen Low #8 option 2 ... Do not ask him to repeat that decision', and Cursor's 2026-10-20 review treats option 2 as the owner decision. Option 2 is what the branch implements (starlark.js passes the signal; new src/planner-response.js; test/planner-resume.test.js, 333 lines) and it is where both Medium findings live. On main starlark.js:30 still spawns the child with no signal. Cursor measured the practical gain: for a valid plan main already keeps the paid answer; the branch stops sooner and additionally makes 'stopped while checking a plan that would have been rejected' resumable.
- **Question for you:** Please confirm, once, in writing: for Low #8 do you stand by option 2 (wire the stop signal through to the plan-checker and make the paid plan resumable - already built on the branch, needs the two Medium fixes), or do you now prefer option 1 (no code: accept that a stop during planning can be honoured up to 2 seconds late, and remove the new resume machinery from the branch)? Your answer should be copied into CLAUDE.md and HANDOFF-starlark-lows-review-2026-09-26.md so the record stops contradicting itself.
- **Depends on:** STAR-BRANCH-0927
- **Why it matters:** Settles the only genuine design choice inside the branch. Option 1 halves the code to maintain; option 2 is the more complete answer and is already written.
- **Risk:** Until confirmed, agents may either re-ask the question or silently assume an answer.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** HANDOFF-starlark-lows-review-2026-09-26.md 'Decision Alan owns: Low #8' (options 1 and 2, option 1 recommended); HANDOFF-starlark-laptop-transfer-2026-09-26.md section 1 (says Alan already chose option 2); CLAUDE.md Starlark bullet ('Low #8 needs an Alan decision'); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md header and section 6 (treats option 2 as recorded; lists dropping Low #8 as an alternative); starlark-host/src/starlark.js:30 on main (spawn without signal)
- **How this was checked:** Read both 2026-09-26 handoffs, CLAUDE.md and the Cursor review; grepped starlark.js on main. (confidence: high)

<a id="it-star-pr32"></a>

#### `STAR-PR32` · Draft pull request #32 (Cursor's review documents) is open and unmerged

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-10-20

A pull request is a GitHub request to merge one branch into another. Cursor put its 2026-10-20 review write-up into draft pull request number 32, aimed at the Starlark side branch (not at main) so the review stays attached to the code it covers. It has sat as a draft since.

- **What remains:** PR #32: head cursor/starlark-branch-review-e507 (commit 10cdf57), base codex/starlark-resume-2020-2026-09-26, state OPEN, draft, mergeable, created and last updated 2026-10-20, no comments. It adds HANDOFF-starlark-thermo-nuclear-2026-10-20.{md,html} and a status banner on HANDOFF-starlark-cursor-review-2026-09-27.{md,html}. Until it is merged into the branch (or the review files are carried to main with the code), the review of record exists only on a remote branch that no local branch tracks. Done = merged into the Starlark branch, or closed after the review file is brought to main another way.
- **Question for you:** May an agent mark draft pull request #32 ready and merge it into the Starlark branch (documentation only, nothing reaches main), so the review travels with the code?
- **Depends on:** STAR-BRANCH-0927 (moot if the branch is dropped, but then the review should still be saved to main as the record of why)
- **Why it matters:** Keeps the only independent review of the newest Starlark code from being lost with a branch clean-up.
- **Risk:** Deleting the remote review branch before merging would delete the review of record.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** gh pr view 32 (OPEN, isDraft true, MERGEABLE, base codex/starlark-resume-2020-2026-09-26, 1 commit 10cdf57, 0 comments); git show --stat 10cdf57 (4 files, +715 lines, documentation only)
- **How this was checked:** gh pr view 32 --json; git branch -r --contains da42e7a. (confidence: high)

<a id="it-star-xfer-leftovers"></a>

#### `STAR-XFER-LEFTOVERS` · Leftovers from the laptop move (transfer package here; paused work folders on the other laptop)

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-09-27

On 2026-09-26 the unfinished Starlark work was packed into a zip file and moved from Alan's 2024 laptop to this one (a 2020 M1 MacBook Air). The move worked: the package was verified and applied once on 2026-09-27. The packaging material is still lying around on both machines.

- **What remains:** The transfer WAS used: HANDOFF-starlark-reconciliation-2026-09-27.md (on the branch) records the zip checksum matching, 40 files verified, reconciled.patch applied once. Still present on this laptop in /Users/alanman/Developer: starlark-transfer-2026-09-26.zip, its .sha256, and loose copies of HANDOFF-starlark-laptop-transfer-2026-09-26.{md,html}. On the 2024 laptop (cannot be checked from here) the handoff left: /Users/alanman/Developer/claude-local-bridge-starlark-reconcile-2026-09-26 (branch codex/starlark-reconcile-2026-09-26, an uncommitted snapshot), .../claude-local-bridge-transfer-publish-2026-09-26, .../starlark-transfer-2026-09-26, a /tmp capture, and a paused implementation session; that laptop's main was also several commits out of step. Done = the other laptop's leftovers removed or deliberately kept, its checkout pulled to current main, and the zip here deleted or filed.
- **Question for you:** On the 2024 laptop: are the Starlark reconcile/transfer folders still there, and may they be deleted now that the work lives on the pushed branch? On this laptop: delete the transfer zip?
- **Why it matters:** Removes a second, stale copy of the same unfinished code that could be mistaken for the real one.
- **Risk:** Two laptops with different local states of the same repository; the rule 'never run two Starlark implementation sessions at once' relies on the other one staying paused.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** HANDOFF-starlark-laptop-transfer-2026-09-26.md sections 2, 3, 10; branch file HANDOFF-starlark-reconciliation-2026-09-27.md 'Location and evidence'; ls /Users/alanman/Developer (zip, sha256 and two loose handoff copies present); sysctl hw.model = MacBookAir10,1 (this is the 2020 laptop)
- **How this was checked:** Checked this laptop only; the other laptop's state is taken from the handoff text. (confidence: medium)

<a id="it-star-codex-task-archive"></a>

#### `STAR-CODEX-TASK-ARCHIVE` · The R11 task brief is still at the top of the repository, waiting for Alan to accept the work

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-09-16

CODEX-TASK-starlark-r11-2026-09-06.md is the written assignment Codex executed for the stop-and-resume feature. The convention is that a brief stays at the repository root until Alan accepts the result, then moves to the archive folder.

- **What remains:** Verified: the file is still at the repository root on 2026-11-30 (18,792 bytes). All six parts are done (R11 landed 84dd73a; live smoke 2026-09-07; Mediums closed 2026-09-16). Nothing records Alan's acceptance. Done = Alan says 'accepted' (or names what is missing) and an agent moves the file to docs/archive/ with a one-line pointer.
- **Question for you:** Do you accept the R11 stop-and-resume work as delivered (so the brief can be archived), or do you want acceptance to wait until the Low #5-#8 branch is settled?
- **Why it matters:** Tidies the root; a live-looking brief can be picked up and re-executed by a new agent.
- **Risk:** A fresh agent could treat the brief as an open assignment.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** [`CODEX-TASK-starlark-r11-2026-09-06.md`](../CODEX-TASK-starlark-r11-2026-09-06.md) (present at repo root); HANDOFF-starlark-mediums-closed-2026-09-16.md 'Deliberately not done' ('stays at the root until Alan accepts, then archive it'); CLAUDE.md Starlark bullet (same sentence)
- **How this was checked:** ls of the repo root. (confidence: high)

<a id="it-star-evidence-location"></a>

#### `STAR-EVIDENCE-LOCATION` · The only paid live evidence sits in git-ignored folders inside a Codex worktree; the August evidence is not on this laptop

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-09-09

The records of the real-money runs are deliberately not saved in Git because they contain prompts and source text. That means they exist only where they were produced, and deleting that folder deletes them.

- **What remains:** 2026-09-07 evidence: /Users/alanman/.codex/worktrees/df82/claude-local-bridge-playground/starlark-host/workflow-runs holds 5 entries (three trial run folders, the private verification bundle and one more), in a worktree that is detached at c45aab6 and otherwise clean. The handoff warns 'Removing this worktree would discard its ignored run evidence and compiled evaluator'. The campaign ledger survives separately in ~/.bridge-runner/campaigns (2 folders total, 1 Starlark; 39 ledger lines). 2026-08-10 evidence (two campaign ledgers and starlark-host/eval-runs for 45 scored trials): absent on this machine since at least 2026-08-25; whether it survives on the other laptop is unknown. Done = Alan decides keep (copy to a named safe folder outside worktrees) or let go, and the handoffs get one line saying where the evidence is or that it is gone.
- **Question for you:** Do you want the 2026-09-07 live-run evidence preserved somewhere safe before any worktree clean-up (it is needed for the synthesis-accuracy idea), or is the written handoff enough? And is the August 2026 evaluation evidence still on the other laptop, or should the docs say it is gone?
- **Why it matters:** Keeps the option of re-scoring saved outputs for free (STAR-SYN-FIDELITY-RUBRIC).
- **Risk:** Silent loss of the only real-world evidence; the folders contain prompts and source text, so any copy must stay private and out of Git.
- **Timeline:** started 2026-09-07; existed on 2026-09-30 but not listed then
- **Evidence:** HANDOFF-starlark-r11-live-verification-2026-09-07.md section 6; ls count of the df82 workflow-runs folder = 5 (names only, no contents read); HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 3 (08-10 dirs 'absent'); ls ~/.bridge-runner/campaigns = 2 entries
- **How this was checked:** Counted entries only; did not open any payload. (confidence: high)

<a id="it-d-f3"></a>

#### `D-F3` · D-F3: what to do when a worker's summary is too long (cut it, split it, or reject and explain)

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-09-07

Workers must return a summary of at most 1,200 characters. Today an over-long answer is rejected and the worker is asked again with the reason. An alternative was proposed: have the host shorten or split the answer itself. The 08-25 handoff says not to cut silently unless Alan chooses that.

- **What remains:** Unbuilt. Agent recommendation on record: do not auto-truncate; at most add a diagnostic that names the overshoot. Related residual from D-F2: the limit is still a character cliff, not a token budget a model can reason about. Done = owner choice recorded; if 'keep reject-and-explain', close D-F3 by decision with no code.
- **Question for you:** When a worker's summary is over the 1,200-character limit, should the host (a) keep rejecting it and explaining why (current behaviour, recommended), (b) cut it to fit and mark it as cut, or (c) split it? Option (a) can be closed today with no code.
- **Why it matters:** Closes the last open item from the 08-10 worker evaluation.
- **Risk:** Silent truncation would let the host invent or lose content without the reader knowing.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** docs/starlark-r4-worker-eval-2026-08-10.md 'Findings for follow-up' D-F2, D-F3; HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 2 table and section 5 R5; HANDOFF-starlark-r11-2026-09-06.md section 6 ('D-F3 untouched'); [`starlark-host/src/worker-contract.js`](../starlark-host/src/worker-contract.js) (single-sourced 1200 ceiling)
- **How this was checked:** grep for truncate/split in starlark-host/src worker path found no pre-check. (confidence: high)

<a id="it-r4-rerun"></a>

#### `R4-RERUN` · Fresh paid model ranking under today's worker rules (worker-axis re-run)

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-08-25

On 2026-08-10 the lab ranked five models as planners and as workers. Afterwards two rules changed (the worker summary limit went from 700 to 1,200 characters, and a rejected worker is now told why), so those rankings describe an old contract. A small paid re-run would show whether the surprising results (Sonnet 5 15/15, Opus 5 0/15) still hold.

- **What remains:** Not run. Needs a fresh campaign id and a fresh dollar ceiling from Alan (a directional slice was estimated at about $5; the full 5x5 cost about $9.78 last time). The 08-10 results are n=5 per model, one fixture family, one day, no confidence intervals. Also never measured: whether map-reduce synthesis (more calls, smaller outputs) is cheaper or more reliable than a single synthesis call (Bundle B caveat). The 08-10 campaign ledgers and eval-runs evidence are not on this laptop. Done = a dated results doc under the current contract, or an owner note that no new ranking is wanted.
- **Question for you:** Do you want a new paid ranking of worker models under the current rules? If yes, what dollar ceiling (about $5 for a three-model directional slice, about $10 for the full five-by-five)? If no, the 08-10 tables stay marked as 'old contract' permanently.
- **Depends on:** Bridge 5-hour usage window (see subscription-meter thread); S25-DEFAULTS is best settled from this data
- **Why it matters:** Tells Alan whether 'plan with Haiku, work with Sonnet' is still the right pairing, and gives data for D-F3 and the \*\* auto-repair.
- **Risk:** Costs real money; newer models (for example Opus 5.5, Haiku 5.5) are in the runner catalog but not in the lab's model lists, so a re-run would also need the lists refreshed.
- **Timeline:** started 2026-08-25; unchanged since 2026-09-30
- **Evidence:** HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 5 R4 and the comparability caveat; [`docs/starlark-r4-worker-eval-2026-08-10.md`](../docs/starlark-r4-worker-eval-2026-08-10.md) (D-F1 note 'then re-run this evaluation to measure the improvement'); [`HANDOFF-bundle-b-starlark-2026-08-10.md`](../HANDOFF-bundle-b-starlark-2026-08-10.md) (map-reduce cost/completion tradeoff unmeasured); [`CLAUDE.md`](../CLAUDE.md) ('08-10 two-axis tables describe the old contract')
- **How this was checked:** No eval results doc dated after 2026-08-10 exists; no campaign ledger other than the 09-07 one on this machine. (confidence: high)

<a id="it-star-cursor-2"></a>

#### `STAR-CURSOR-2` · The September 16-18 Starlark fixes on main never received their own Cursor invariant review

**In flight** · awaiting review · waiting on a Cursor review · size M · last touched 2026-10-20

The team's working rule is that code that lands on main gets at least one independent review by Cursor afterwards. Three Starlark commits from mid-September (the fixes for the four Medium findings and the two follow-up hardening changes) were asked to be reviewed three times and never were.

- **What remains:** Unreviewed range: c7953e3 and eb12ff5 (2026-09-16, abort-commit protocol, fsync'd checkpoints, worker-resume.js extraction) and 3bacab3 (2026-09-18, cancellation cannot mask storage/accounting errors; lost-checkpoint synthesis recovery). Requests: HANDOFF-starlark-mediums-closed-2026-09-16.md ('da253bf..HEAD'), both 2026-09-18 handoffs, and HANDOFF-starlark-next-agent-2026-09-26.md ('912cc6e..0b104ab', with a full brief). Cursor's 2026-10-20 review covered a different range (1e06820..2596b2c) but did trace neighbouring unchanged recovery code and compared main's behaviour in its reproductions, so the range is partly exercised, not formally reviewed. No HANDOFF-starlark-_thermo-nuclear_ file other than the 2026-09-06 one exists on main. Done = a dated review handoff for 912cc6e..0b104ab (or an explicit owner note that the 10-20 review is accepted as covering it).
- **Question for you:** Do you want a separate Cursor review of the 2026-09-16 and 2026-09-18 Starlark commits, or do you accept Cursor's 2026-10-20 branch review (which built on that code) as sufficient?
- **Why it matters:** Would close the charter's review rule for the most safety-adjacent Starlark code (it governs repeat spending).
- **Risk:** The code decides whether paid work is re-bought after a stop; it is tested red-first but has had no independent reader.
- **Timeline:** started 2026-09-16; progressed since 2026-09-30
- **Evidence:** HANDOFF-starlark-next-agent-2026-09-26.md 'Next action' (review 912cc6e..0b104ab; stop before fixes); HANDOFF-starlark-mediums-closed-2026-09-16.md 'Risks / next' ('landed Starlark code should get one Cursor invariant review of da253bf..HEAD'); ls HANDOFF-starlark-_thermo-nuclear_ on main (only the 2026-09-06 file); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md (range reviewed is 1e06820..2596b2c)
- **How this was checked:** Listed review handoffs on main and on all remote branches; compared the requested ranges with the range Cursor actually reviewed. (confidence: high)

<a id="it-star-low-5"></a>

#### `STAR-Low-5` · Low #5: stop signals should exit with 130/143, not a generic 1 (partly fixed on the branch only)

**In flight** · in progress · waiting on agent work · size S · last touched 2026-10-20

When you stop a run with Ctrl-C (signal SIGINT) or a polite stop request (SIGTERM), the program should end with exit code 130 or 143 so scripts can tell 'stopped on purpose' from 'failed'. A leftover line overwrites that code with a generic failure code 1.

- **What remains:** On main today the bug is fully present: starlark-host/bin/run-experiment.js:159 'if (failedRuns) process.exitCode = 1' clobbers 130/143, and run-workflow.js:71 and run-experiment.js:226 set 1 whenever main() throws after a signal. On the branch, applyFailedRunExitCode (run-abort.js 37-39) fixes the matrix loop and two real-child tests prove SIGINT=130 and SIGTERM=143 there. Cursor's 2026-10-20 review (its Low #3) found the fix incomplete: run-workflow.js 69-72 and the --resume path of run-experiment.js still set 1, and the branch makes that path more reachable. Done = both main().catch handlers keep 130/143 when the run's signal was aborted, plus one child-process test on run-workflow.js, all on main.
- **Depends on:** STAR-BRANCH-0927
- **Why it matters:** Small operator-experience fix; matters only when another program drives the lab.
- **Timeline:** started 2026-09-06; progressed since 2026-09-30
- **Evidence:** starlark-host/bin/run-experiment.js:159 and :226, bin/run-workflow.js:71 on main (exit code still overwritten (grep 2026-11-30)); HANDOFF-starlark-r11-thermo-nuclear-2026-09-06.md Low #5 (original finding); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md Low #3 ('Low #5 is closed only for the matrix loop'); [`da42e7a`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/da42e7a) (branch adds starlark-host/test/run-abort.test.js (104 lines) with the real-child matrix tests)
- **How this was checked:** Grepped process.exitCode in starlark-host/bin and src on main; read the branch stat and the Cursor finding. (confidence: high)

<a id="it-star-1020-l5"></a>

#### `STAR-1020-L5` · Cursor Low #5: the branch's new tests write into the real run-evidence folder and can hang

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-29

Two new tests on the branch start the real experiment command as a child program. That command saves its records into starlark-host/runs/, the same private folder that holds Alan's real run evidence, so every test run leaves four junk folders there; and if the child exits early the test waits forever instead of failing clearly.

- **What remains:** Branch only: starlark-host/test/run-abort.test.js 47-103 spawns run-experiment.js --mode mock --matrix; its first failing entry goes through makeRunDir and writes run_failed into starlark-host/runs/. Cursor measured 0 new folders per suite run on main and 4 per run on the branch. Confirmed residue on this machine: the branch's worktree has 100 entries in starlark-host/runs/. Second defect: 'ready' only rejects on 'error', so an early child exit ends as 'Promise resolution is still pending'; 2 of 48 parallel runs failed that way because makeRunDir names folders by millisecond timestamp with no random suffix (bin/run-experiment.js:186-193 - the same naming exists on main), giving EEXIST when two copies start in the same millisecond. The test also silently needs at least 2 planner models in experiment.config.json. Fix: a temporary run root for the child (environment variable or flag read by makeRunDir), make 'ready' reject on 'close', assert the planner-model count up front.
- **Depends on:** STAR-BRANCH-0927
- **Why it matters:** Stops tests from polluting sensitive evidence folders and removes the one flake Cursor could reproduce.
- **Risk:** Junk folders mixed with real evidence make later evidence audits harder; the 100 existing folders need deleting by hand (test output only).
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md Low #5 (measurements and fix); /Users/alanman/Developer/claude-local-bridge-starlark-resume-2020-2026-09-26/starlark-host/runs (100 entries (count only)); starlark-host/bin/run-experiment.js:186-193 on main (makeRunDir has no random suffix); git reflog codex/starlark-matrix-isolation-2026-10-29 (branch created 2026-10-29 from the resume branch, zero commits (looks like the never-started fix for this))
- **How this was checked:** Counted the worktree's runs folder; read makeRunDir on main; read the review. (confidence: high)

<a id="it-star-matrix-iso-branch"></a>

#### `STAR-MATRIX-ISO-BRANCH` · Empty local branch 'codex/starlark-matrix-isolation-2026-10-29' (a fix that was started and never written)

**Open** · stalled · waiting on agent work · size S · last touched 2026-10-29

Nine days after Cursor's review someone created a new local branch whose name suggests it was meant to fix the 'tests write into the real evidence folder' finding. It contains no work at all.

- **What remains:** git reflog shows the branch was created on 2026-10-29 11:37 from codex/starlark-resume-2020-2026-09-26 and never moved: it points at the same commit (2596b2c), has no upstream on GitHub and no worktree. No uncommitted work can be hiding because no working folder is attached to it. Done = either the fix is written there (see STAR-1020-L5) or the empty branch is deleted.
- **Depends on:** STAR-1020-L5
- **Why it matters:** None by itself; it is a breadcrumb showing the fix pass was intended and abandoned on 2026-10-29.
- **Timeline:** started 2026-10-29; new since 2026-09-30
- **Evidence:** git reflog show codex/starlark-matrix-isolation-2026-10-29 (single entry: 'branch: Created from codex/starlark-resume-2020-2026-09-26'); git for-each-ref refs/heads (no upstream; git worktree list -- no worktree for it)
- **How this was checked:** Reflog, branch tracking info and worktree list (all read-only). (confidence: high)

<a id="it-star-1020-l4"></a>

#### `STAR-1020-L4` · Cursor Low #4: unhandled 'broken pipe' crash if a stop kills the plan-checker before it reads its input

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-20

On the unmerged branch, if a stop request arrives before the Go plan-checker has read the data the host is sending it, and that data is large, the host program itself crashes with a low-level 'write EPIPE' (broken pipe) error after it has already recorded the stop.

- **What remains:** Branch only (starlark.js:35 passes signal to spawn; child.stdin.end(payload) at 76-84 has no 'error' listener). Reproduced by Cursor with a 300 KB objective and a stop at settlement: run_aborted is written, then the process dies with exit code 1 and the command-line summary is lost. Latent with today's payloads (probably under 64 KB). Fix: add child.stdin.on('error', () => {}) (the close/error handlers already settle the promise) plus one test with a large payload and a pre-aborted signal.
- **Depends on:** STAR-BRANCH-0927, STAR-Low-8 (only exists if option 2 is kept)
- **Why it matters:** Removes a crash that would hide the summary of a stopped run; tiny.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md Low #4 (reproduction and one-line fix)
- **How this was checked:** Read the review; did not reproduce. Main is unaffected (no signal is passed to spawn on main). (confidence: medium)

<a id="it-star-1020-l6"></a>

#### `STAR-1020-L6` · Cursor Low #6: one rule written three times, plus two small clean-ups on the branch

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-20

On the unmerged branch the same safety calculations (the plan fingerprint, the retry policy and the 'file must stay inside the run folder' check) are each written out in two or three places. They agree today, but copies drift apart over time.

- **What remains:** Branch only. (a) Planner evaluation fingerprint computed at coordinator.js 475, 538 and worker-resume.js 225-248; (b) recovery policy built at coordinator.js 313-318 and worker-resume.js 231-237; (c) artifact confinement duplicated in planner-response.js 33-43 and worker-resume.js 64-72. Drift fails closed (a resume refuses for no good reason; no money lost). Proposed: move plannerEvaluationHash, recoveryPolicy and readConfinedArtifact into one module (planner-response.js) used by both sides. Two riders: drop the unused 'rejection' field that copies full rejected source into events.jsonl (coordinator.js 531, 569), and delete or demote the coordinator's own integrity check (472-478) that cannot fire because restoreWorkerRun checks first. Cursor marks this optional in the fix pass.
- **Depends on:** STAR-BRANCH-0927
- **Why it matters:** Maintainability only; also halves duplicated model output stored in the ledger.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md Low #6 (locations and proposed shared helpers)
- **How this was checked:** Read the review; line numbers are the reviewer's and were not re-derived. (confidence: medium)

<a id="it-star-1020-m1"></a>

#### `STAR-1020-M1` · Cursor Medium #1: with a planner ladder, a disk-write failure buys a new plan from the pricier model

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-20

A 'planner ladder' means: try the cheapest planner model first and only move up to a stronger, more expensive one if the cheap one fails twice. On the unmerged branch, if saving the accepted plan to disk fails, the host wrongly treats that computer problem as 'the cheap model failed' and pays the more expensive model for a fresh plan.

- **What remains:** Branch only. The accepted-artifact and acceptance-event writes were moved out of the inner validation catch (coordinator.js 635-647 on the branch) but now throw into the ladder catch in generateValidatedPlan (498-512), which counts any non-abort error as a failed tier, appends plan_escalated and calls the next tier. Cursor reproduced it with a scratch script (ladder cheap,strong): main pays cheap twice; the branch pays cheap once then strong, and recovery and synthesis then also run on the strong tier. The branch test meant to pin this ('accepted-source storage failure is not reported as model rejection or retried', planner-resume.test.js:84) uses a single-tier ladder, so it passes without proving anything for ladders. Done = errors are explicitly labelled as either a verdict on the model's program or a host failure (a small PlanRejection class or error.verdict flag); only verdicts may record a rejection, feed the repair prompt or count toward escalation; plus a two-tier storage-failure test expecting a throw, one cheap call and no plan_escalated event.
- **Depends on:** STAR-BRANCH-0927 (only matters if the branch is kept); shares one fix with STAR-1020-M2
- **Why it matters:** Prevents a money-wasting path on ladder runs; the fix also closes STAR-1020-M2 and STAR-PRE-EVALBIN.
- **Risk:** Only costs money in live mode with --planner-ladder, which has never been used in a recorded live run.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 3 Medium #1 (reproduction table and line references); origin/codex/starlark-resume-2020-2026-09-26:HANDOFF-starlark-reconciliation-2026-09-27.md claim 2 ('a storage failure ... cannot ... trigger another purchase' (contradicted for ladders)); starlark-host/bin/run-workflow.js on main (--planner-ladder is the only way to reach this; run-experiment never passes one)
- **How this was checked:** Read the review's reproduction and reasoning; confirmed the fix commit does not exist (branch tip is still 2596b2c, review tip 10cdf57). Did not re-run the reproduction (tests may not be run in this pass). (confidence: medium)

<a id="it-star-1020-m2"></a>

#### `STAR-1020-M2` · Cursor Medium #2: a genuine plan rejection that coincides with a stop now crashes the run

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-20

If the planner model returns a bad program at the very moment you press stop, today's main records 'plan rejected' and then stops cleanly. The unmerged branch instead crashes with an error and writes neither record. This is a step backwards compared with main.

- **What remains:** Branch only. coordinator.js 610-619 on the branch: inside the validation catch, 'if signal aborted' rethrows any error that is not the cancellation itself - including the model's own failures (pre-lint diagnostics, validateJobs errors, evaluator-reported program failures). Reproduced by Cursor: main ends with run_started, plan_rejected, run_aborted and returns 'aborted'; the branch throws 'Starlark pre-lint rejected the program' with only run_started and plan_response_received. No money is lost (the receipt stays pending and resume re-rejects it), but the ledger lacks plan_rejected and run_aborted and the exit code becomes 1 instead of 130/143. Same root cause and same fix as Medium #1. Tests to add: stop at settlement plus pre-lint failure (expect plan_rejected then run_aborted, phase aborted); an 'ok: false' evaluator result while aborted (expect a recorded rejection); and change the existing 'unrelated evaluator failure' test so its injected error is clearly a host error (for example code EIO).
- **Depends on:** STAR-BRANCH-0927; same fix commit as STAR-1020-M1
- **Why it matters:** Restores a clean-stop behaviour main already has; keeps the ledger honest about what happened.
- **Risk:** If the branch were merged unfixed, a run stopped at the wrong instant would be reported as a model failure.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 3 Medium #2 (reproduction table, second reviewer's extra path (child.kill returns false)); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md 'Shared root cause and the one fix for #1 and #2'
- **How this was checked:** Read the review; confirmed no later commit on any branch touches coordinator.js after da42e7a. (confidence: medium)

<a id="it-star-mockhttp"></a>

#### `STAR-MOCKHTTP` · Intermittent test failure ('2 requests instead of 1', stray empty request) with no confirmed cause

**Open** · stalled · waiting on agent work · size S · last touched 2026-10-20

A few times, a Starlark test that uses a pretend bridge server on the local machine saw an unexpected extra or empty request and failed, then passed when re-run. Nobody has found the cause.

- **What remains:** Sightings: 2026-09-06 (mock HTTP server 'Unexpected end of JSON input', twice), 2026-09-26 (stray GET / during an alternate-reporter run), 2026-09-27 (abort-boundary assertion saw 2 requests instead of 1, process ended with exit 137 under default concurrency). Cursor's 2026-10-20 review could not reproduce it in 25 serial plus 48 parallel runs and several full suites; best unproven lead is a leftover client from another process reaching a recycled local port; exit 137 may have been the tool sandbox killing the command. It did not appear in the 128/128 runs of 2026-09-30 or 2026-11-11 or in the first Ubuntu CI run. Cursor's suggestion to make the next occurrence diagnosable is not implemented: have the fake servers count only POST /v1/messages and print every request's method and path in the assertion message. Done = cause identified, or the diagnostic change landed so the next occurrence explains itself.
- **Why it matters:** A 20-minute diagnostic change would turn a recurring mystery into a self-explaining failure; with Starlark now in CI a flake there would block unrelated merges.
- **Risk:** CI has run the Starlark suite on every push since 2026-11-10; an unexplained flake could turn CI red at random.
- **Timeline:** started 2026-09-06; unchanged since 2026-09-30
- **Evidence:** HANDOFF-starlark-r11-2026-09-06.md section 5 'Intermittent existing bridge-test failure'; [`HANDOFF-starlark-lows-review-2026-09-26.md`](../HANDOFF-starlark-lows-review-2026-09-26.md) ('Bridge-test collision ... separate task'); origin/codex/starlark-resume-2020-2026-09-26:HANDOFF-starlark-reconciliation-2026-09-27.md checks table (exit 137, '2 requests instead of 1'); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 5 (not reproduced; diagnostic suggestion); [`docs/bridge-maintenance-2026-11-11.md`](../docs/bridge-maintenance-2026-11-11.md) (Starlark 128 passed, zero failed (no recurrence))
- **How this was checked:** Read all four sighting records; confirmed no commit touched starlark-host/test on main after 2026-09-18. (confidence: medium)

<a id="it-star-pre-artifact-realpath"></a>

#### `STAR-PRE-ARTIFACT-REALPATH` · On main today: worker result files are checked to be inside the run folder by path text only, not by following links

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-20

When a run is resumed, the host re-reads each saved worker answer and checks the file lives inside the run's own folder. For planner and synthesis files that check also follows symbolic links (shortcuts that point elsewhere); for worker answer files it only compares the text of the path.

- **What remains:** starlark-host/src/worker-resume.js:175-178 on main: 'artifactPath.startsWith(ledger.artifactDir + path.sep)' with no realpath, while lines 67-71 (synthesis artifact) do use fs.realpathSync. A symbolic link placed inside the artifacts folder could therefore be read as a worker result. Exploiting it needs write access to the run folder, which is inside the user's own trust boundary, so this is a consistency gap, not a remote hole. Done = the worker-artifact read uses the same realpath-confined helper (readConfinedArtifact in Cursor's Low #6 proposal) with a symlink test.
- **Depends on:** STAR-1020-L6 (natural home for the shared helper)
- **Why it matters:** Makes the lab's file-confinement rule uniform, matching the runner's own symlink discipline.
- **Risk:** Low: requires local write access to a private run folder.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** starlark-host/src/worker-resume.js:67-71 vs :175-178 on main (read 2026-11-30); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 5 bullet 3
- **How this was checked:** Read both code paths on main. (confidence: high)

<a id="it-star-pre-emptyreply"></a>

#### `STAR-PRE-EMPTYREPLY` · On main today: an empty reply from the planner crashes the run before anything is saved

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-20

If the planner model answers with nothing (which has happened with refusals), the host throws an error before writing any record of the paid call, so the response is lost and the run just crashes.

- **What remains:** extractStarlark (starlark-host/src/starlark.js:9-13) throws 'model returned no Starlark source' on empty text; coordinator.js:532 calls it before writeArtifact at :533. On the branch the same throw happens before the new receipt is written (branch coordinator.js 554). Not ranked by Cursor (listed as a pre-existing observation); nobody owns it. Done = an empty reply is recorded as a rejection of that attempt (so the bounded repair or escalation runs) or as a named failure with the call's cost receipt, with a test.
- **Why it matters:** Closes a small paid-response-lost path in planning, the same class the September Medium fixes closed for workers.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** starlark-host/src/starlark.js:10 and src/coordinator.js:532-533 on main (read 2026-11-30); origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 5 bullet 2; [`docs/starlark-r4-planner-eval-2026-08-10.md`](../docs/starlark-r4-planner-eval-2026-08-10.md) (Fable 5 synthesis refusal reproduced at 1 in 5, so empty/refusal replies are a real occurrence in this lab)
- **How this was checked:** Read the two code locations on main; did not execute. (confidence: medium)

<a id="it-star-pre-evalbin"></a>

#### `STAR-PRE-EVALBIN` · On main today: a missing or crashing plan-checker binary is recorded as a model mistake and buys repair attempts

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-20

If the Go plan-checker program is missing or crashes, the host blames the planner model: it records 'plan rejected' and asks the model (for money, in live mode) to repair a program that was never the problem.

- **What remains:** Pre-existing behaviour on main, noted in section 5 of Cursor's 2026-10-20 review ('main behaves the same'). Cause: the validation catch in generateValidatedPlanOnModel treats any evaluator error as a verdict on the model's program. The Medium #1/#2 fix (explicit verdict labelling) closes this as a side effect; if the branch is dropped this stays open on main and needs its own small fix and test (spawn error or non-zero exit with no JSON must rethrow, never repair or escalate).
- **Depends on:** STAR-1020-M1 (same fix)
- **Why it matters:** Stops paying a model to fix an environment problem; makes failures honest.
- **Risk:** In live mode with the evaluator absent (for example a fresh worktree where it was never built), each run would pay for up to two pointless repair calls per planner tier.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 5 'Pre-existing, not introduced here' bullet 1 and the 'Side benefit' note under the shared fix; starlark-host/src/coordinator.js ~530-560 on main (single catch around lint, evaluate and validate)
- **How this was checked:** Read the review and the catch structure on main; did not execute. (confidence: medium)

<a id="it-star-pre-recover-overwrite"></a>

#### `STAR-PRE-RECOVER-OVERWRITE` · On main today: restarting the recovery step after a stop overwrites an earlier saved recovery program

**Open** · open, not started · waiting on agent work · size S · last touched 2026-10-20

The lab keeps every program a planner writes as evidence. If a run is stopped during the recovery planner's repair call and then resumed, the new attempt is saved under the same file name as the old one, so one piece of evidence is silently replaced.

- **What remains:** Reported in section 5 of Cursor's 2026-10-20 review as pre-existing on main: 'Restarting recovery after a stop during its repair call overwrites recover-source-attempt-1.json'. Attempt numbering restarts because resume does not carry the attempt offset for an unaccepted recovery phase (coordinator.js:531-533 names files by attemptOffset + attempt). No money impact; evidence-integrity only. Done = resumed recovery attempts continue the numbering (or refuse to overwrite), with a test.
- **Why it matters:** Keeps the 'never rewrite evidence' rule true in one more corner.
- **Timeline:** started 2026-10-20; new since 2026-09-30
- **Evidence:** origin/cursor/starlark-branch-review-e507:HANDOFF-starlark-thermo-nuclear-2026-10-20.md section 5 bullet 4; starlark-host/src/coordinator.js:531-533 on main (artifact name derives from attemptOffset + attempt)
- **How this was checked:** Took the behaviour from the review; only confirmed the naming code on main, not the overwrite itself. (confidence: low)

<a id="it-s25-delta"></a>

#### `S25-DELTA` · Live run summaries show total campaign spend, not what this one run cost

**Open** · open, not started · waiting on agent work · size S · last touched 2026-08-25

After a paid run the summary line 'estimatedCostUsd' shows the running total for the whole campaign (all runs sharing one budget), which is easy to misread as the cost of the single run.

- **What remains:** Verified on main: coordinator.js:412, workflow-runner.js:240 and :330, run-experiment.js:134 and :149 all report budget.usedUsd. Described twice as a ten-line follow-up (Bundle A, Bundle B, 08-25 R5); never picked up. Done = a per-run delta field (or a renamed field) plus one test.
- **Why it matters:** Makes spend reports honest at a glance.
- **Risk:** Misreading a cumulative figure as a per-run figure when deciding ceilings.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** HANDOFF-bundle-a-starlark-2026-08-10.md 'Corrections and honest caveats'; HANDOFF-bundle-b-starlark-2026-08-10.md next steps item 3; [`starlark-host/src/coordinator.js:412`](../starlark-host/src/coordinator.js) (estimatedCostUsd: this.bridge.budget.usedUsd)
- **How this was checked:** grep estimatedCostUsd in starlark-host/src and bin on main. (confidence: high)

<a id="it-r10-enum"></a>

#### `R10-ENUM` · R10 leftover: no formal list of the ways a run can end

**Parked** · idea only · size M · last touched 2026-09-18

Recommendation 10 had three parts. Two were built (retry only the final merge step; merge in chunks). The third -- one official list of end states such as 'finished', 'partial because the model refused', 'partial because the output was cut off' -- was not built as such.

- **What remains:** On main the run status is the plain strings completed / partial / failed plus separate flags (synthesisOk, failure classes in failures.js); there is no single enumerated state machine with defined transitions. The 08-25 scorecard marks R10 Done without mentioning this part. Low-stakes; listed for completeness.
- **Why it matters:** Would make summaries and resume rules easier to reason about; little practical gain today.
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** docs/2026-08-06-starlark-architecture-review.md R10 ('Formalize campaign terminal states ... as an enum with defined transitions'); grep of status strings in starlark-host/src (only 'completed', 'partial', 'failed')
- **How this was checked:** A grep for the review's example state names found nothing; I did not read failures.js fully, so an equivalent classification may exist under other names. (confidence: low)

<a id="it-star-boundaries"></a>

#### `STAR-BOUNDARIES` · Recovery guarantees that were explicitly left unproven

**Parked** · parked on purpose · size L · last touched 2026-09-18

The stop-and-resume feature has a written list of situations it does not promise to handle. They are recorded as honest limits rather than defects, but nobody has decided whether any of them should be worked on.

- **What remains:** From the 09-16 and both 09-18 handoffs, still true on main: (1) no test that the saved cost total equals the money ledger after an abort; (2) removal of the post-reply abort check is not separately tested; (3) a budget cap overrun records accounting and then throws -- untouched; (4) planner and multi-call (map-reduce) synthesis partial-output persistence unproven (planner receipts exist only on the unmerged branch); (5) incomplete synthesis chunks and older failed-attempt accounting are not reconstructed after a lost checkpoint; (6) a real budget-file write failure midway through settlement is untested; (7) only the first of several simultaneous worker errors is surfaced; (8) force-kill or power loss between 'paid' and 'receipt written' can repeat a paid call; (9) two processes writing one run folder is unsupported and untested; (10) no exactly-once billing -- interrupted requests have unknown upstream cost. Done = each either gets a test, or stays on a single 'accepted limits' list in the README.
- **Depends on:** STAR-DIR (only worth doing if the lab will run unattended)
- **Why it matters:** Mostly matters for unattended paid runs; for a frozen lab these can simply stay documented.
- **Risk:** Under an unlucky crash a paid model call can be bought twice.
- **Timeline:** started 2026-09-16; existed on 2026-09-30 but not listed then
- **Evidence:** HANDOFF-starlark-mediums-closed-2026-09-16.md 'acceptance matrix' and 'Boundaries that remain'; HANDOFF-starlark-abort-boundaries-2026-09-18.md 'Limits and remaining work'; HANDOFF-synthesis-resume-evidence-2026-09-18.md section 6; HANDOFF-starlark-next-agent-2026-09-26.md 'Preserve these limits'
- **How this was checked:** Read the three handoffs' limits sections; the two rows closed by 3bacab3 were excluded. (confidence: high)

<a id="it-star-syn-provenance"></a>

#### `STAR-SYN-PROVENANCE` · Making the final combined report traceable to evidence (synthesis provenance)

**Parked** · parked on purpose · waiting on your decision · size L · last touched 2026-09-10

The last step of a run asks a model to merge the workers' answers into one report. A careful human review on 2026-09-07 found those reports invent details and inflate risks. Proposals exist to make every claim point back to a source, but none were built.

- **What remains:** Proposed, not built (primer section 8; fidelity review section 10): a host-written result envelope (run id, final status, coverage, unresolved failures, attempt history, artifact references); carry job identity and retry lineage through synthesis; source fingerprints and line references per claim, checked mechanically; keep 'the text finished' separate from 'the facts were reviewed'; distinguish 'not in my evidence' from 'absent in the code'; restore the exact objective/model/options on a synthesis retry. Today synthesisOk only means 'not refused, not cut off, not empty' (synthesis.js lines 45-55).
- **Question for you:** Is trustworthy synthesis the next research question for the lab? If yes, start with the free evaluation (STAR-SYN-FIDELITY-RUBRIC) or go straight to building the evidence envelope?
- **Why it matters:** This is the lab's biggest quality gap: the control flow and bookkeeping are well tested, but the output a reader actually receives is not trustworthy.
- **Risk:** Until then, final analyses must not be used as findings: the review's verdict is 'do not use the three generated final analyses as trusted code-audit findings'.
- **Timeline:** started 2026-09-07; unchanged since 2026-09-30
- **Evidence:** docs/starlark-worker-answers-agent-primer-2026-09-10.md section 8 ('Recommendations, not implemented requirements'); HANDOFF-starlark-analysis-fidelity-2026-09-07.md banner, sections 4 and 10; docs/starlark-worker-answers-and-synthesis-2026-09-10.html section 10 (recommendation for a future parent-agent handoff)
- **How this was checked:** grep for envelope/provenance in starlark-host/src: nothing beyond existing artifact hashes; synthesis.js validator unchanged. (confidence: high)

<a id="it-star-widen"></a>

#### `STAR-WIDEN` · Widening the lab: a third workflow, other test-report formats, workers that can use tools

**Parked** · idea only · size XL · last touched 2026-09-10

The lab has two workflows (analyse up to six files; classify failures from one test run) and its workers can only read one supplied document and answer in a fixed four-field form. Several ways to widen it were mentioned and deliberately not started.

- **What remains:** Named but never started: a third workflow (08-25: 'do not start ... a third workflow' before R8); test-failure parsing for formats other than TAP (the plain-text test report format Node produces) -- test-triage.js only has parseTapFailures; using the playground's full test command instead of the small fixture suite; workers that use tools, which would need side-effect, change and test reporting and new retry rules (primer section 8). None has an owner or a brief.
- **Depends on:** R8-REVISIT, STAR-DIR
- **Why it matters:** Would test whether 'code as plan' stays useful beyond two toy-sized workflows.
- **Risk:** Tool-using workers would cross the lab's core doctrine (the generated program and workers have no powers); needs an explicit owner decision.
- **Timeline:** started 2026-08-06; existed on 2026-09-30 but not listed then
- **Evidence:** docs/2026-08-06-starlark-workflow-expansion.md 'Boundaries And Remaining Work'; HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 5 R1; docs/starlark-worker-answers-agent-primer-2026-09-10.md section 8; starlark-host/src/test-triage.js:137 parseTapFailures
- **How this was checked:** Listed workflows in experiment.config.json and parsers in test-triage.js. (confidence: high)

<a id="it-star-spend-state"></a>

#### `STAR-SPEND-STATE` · Live-spend state: no standing authorization; one $5 campaign with a $5 uncertainty hold

**Parked** · parked on purpose · size S · last touched 2026-09-09

Every paid Starlark run needs a dollar ceiling from Alan. This item records where the money side stands so nobody assumes leftover allowance can be used.

- **What remains:** This laptop: one Starlark campaign ledger (starlark-r11-df82-20260907-a, cap $5, $0.179656 recorded across 13 settlements, six interrupted requests released with unknown upstream billing, 39 ledger lines). The 2026-09-07 handoff keeps a separate $5 'uncertainty hold' for those six requests and states the unused $4.82 does not authorize further spending; the $25 session authorization of that day is spent as a decision. Historical: campaign-2026-08-10-r4-planner $16.2642 of $20 and campaign-2026-08-10-bundle-a $0.094 of $2 -- ledgers not on this machine. Config hard ceiling maxExperimentCostUsd = 20. No Starlark live spend since 2026-09-07. Nothing to do unless a paid experiment is chosen.
- **Why it matters:** Clarity before any new paid experiment.
- **Risk:** Treating a leftover campaign balance as permission to spend.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** HANDOFF-starlark-r11-live-verification-2026-09-07.md section 5; [`HANDOFF-bundle-d-starlark-2026-08-10.md`](../HANDOFF-bundle-d-starlark-2026-08-10.md) (08-10 campaign totals); ~/.bridge-runner/campaigns (2 folders, 1 Starlark (count only)); starlark-host/experiment.config.json maxExperimentCostUsd 20
- **How this was checked:** Counted campaign folders and ledger lines; no payload read. (confidence: high)

<a id="it-star-syn-fidelity-rubric"></a>

#### `STAR-SYN-FIDELITY-RUBRIC` · A free, human-checked scoring sheet for how accurate the final reports are

**Parked** · idea only · size M · last touched 2026-09-09

Proposed on 2026-09-07: define a small checklist (claim, evidence, verdict) and apply it to the three saved final reports, so 'how wrong is synthesis' becomes a number instead of an impression.

- **What remains:** Never started. One manual review exists (HANDOFF-starlark-analysis-fidelity-2026-09-07, claim-by-claim for three reports) but it was not turned into a reusable rubric or folded into the evaluation harness. The saved outputs it would use live in the Codex worktree (see STAR-EVIDENCE-LOCATION). Costs nothing to begin.
- **Depends on:** STAR-EVIDENCE-LOCATION (inputs must still exist)
- **Why it matters:** A baseline against which any provenance work can be measured; no spend.
- **Timeline:** started 2026-09-07; existed on 2026-09-30 but not listed then
- **Evidence:** HANDOFF-starlark-r11-live-verification-2026-09-07.md section 7 option 2; HANDOFF-starlark-analysis-fidelity-2026-09-07.md sections 8-9 (the one-off manual version)
- **How this was checked:** No rubric file, test or doc found by name search in docs/ and starlark-host/. (confidence: medium)

<a id="it-r12"></a>

#### `R12` · R12: one evidence layout and one campaign id joining budget, run and trace records

**Parked** · parked on purpose · waiting on your decision · size L · last touched 2026-09-07

Today a Starlark run leaves evidence in three unrelated places: the money ledger under ~/.bridge-runner/campaigns, the run folders inside starlark-host/ (not saved in Git), and bridge traces under ~/.claude-local-bridge/traces. Recommendation 12 was to adopt one layout and one identifier so a single run can be followed end to end.

- **What remains:** Unbuilt and deliberately deferred (08-25 section 5 R6; R11 brief said 'respect R12's deferral'; R11 and live-verification handoffs both restate it). Run folders are still git-ignored under starlark-host/{runs,workflow-runs,matrix-runs,eval-runs}. Practical consequence visible today: the 2026-09-07 live evidence sits only inside a Codex worktree (see STAR-EVIDENCE-LOCATION). Done = one campaign id joins budget ledger, run ledger, worker artifacts and bridge traces under the ~/.bridge-runner conventions, or an owner note that the lab will never be unified.
- **Question for you:** Should the Starlark lab's run evidence ever be moved into the shared ~/.bridge-runner layout (one place, one id), or is the current scattered layout acceptable for a frozen lab?
- **Depends on:** STAR-DIR
- **Why it matters:** Makes old runs findable and makes it safe to delete worktrees; needed before any unattended or repeated real use.
- **Risk:** Evidence can be lost when a worktree is removed, because it lives in ignored folders inside that worktree.
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** docs/2026-08-06-starlark-architecture-review.md section 4 R12; HANDOFF-starlark-r11-2026-09-06.md section 6 ('R12 still open'); HANDOFF-starlark-r11-live-verification-2026-09-07.md section 7 ('R12 deferral ... unchanged')
- **How this was checked:** Checked for a campaign-id join in starlark-host/src (none) and the run-folder locations. (confidence: high)

<a id="it-r8-revisit"></a>

#### `R8-REVISIT` · R8: revisit the 'no runner edge' decision once the lab has been used for real work

**Parked** · parked on purpose · size L · last touched 2026-09-06

Recommendation 8 asked whether the main runner should get a tool (run_workflow) that can start a Starlark workflow. Alan decided twice (2026-08-31 and 2026-09-06) to keep the Starlark lab separate, and to look again only after the stop-and-resume feature (R11) has actually been used.

- **What remains:** The trigger has not fired: nothing shows the lab being used for real work since the 2026-09-07 live verification (the main checkout holds 1 run folder and 0 workflow-run folders; the only campaign ledger is the 09-07 verification one). There is still no run_workflow tool anywhere under src/runner. Done = either real use produces evidence and Alan re-decides, or Alan declares the separation permanent and the 'revisit' note is removed from CLAUDE.md.
- **Question for you:** Not due yet. When it is: keep the Starlark lab permanently separate, or build one capability-gated run_workflow tool in the runner (which would also unlock the parked T3/ACP workflow edge and the parked run_block idea in the programmatic-tooling thread)?
- **Depends on:** Real use of the lab (STAR-DIR option b)
- **Why it matters:** Decides whether there are one or two orchestration control planes in the project long term; also gates S25-ACP-EDGE and the run_block idea.
- **Risk:** Two ledgers, two budget stories and two resume stories continue to exist side by side for as long as this stays parked.
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** CLAUDE.md Starlark bullet ('R8 decided 2026-08-31 and reaffirmed 2026-09-06 ... revisit only after R11 use'); HANDOFF-starlark-status-and-recommendations-2026-08-25.md banner + section 5 R1 (the two options with pros and cons); git grep run_workflow src/runner (no hits on main (2026-11-30)); starlark-host/runs has 1 entry, workflow-runs 0, matrix-runs 0 in the main checkout
- **How this was checked:** Read the 08-25 handoff and CLAUDE.md; grepped src/runner for run_workflow; counted run folders. (confidence: high)

<a id="it-star-401"></a>

#### `STAR-401` · Unexplained bridge 'not authenticated' window that killed 11 evaluation trials (2026-08-10)

**Parked** · parked on purpose · waiting on your decision · last touched 2026-09-06

During the August evaluation the local bridge suddenly answered every request with HTTP 401 (an 'authentication failed' reply) until it was restarted. The cause was never found; agents were told not to investigate the bridge unless Alan asks.

- **What remains:** Never root-caused. The shape (sudden onset, every later call fails, zero cost) was described as looking like a credential-refresh gap. I found no later Starlark-thread record of recurrence or diagnosis; bridge-layer work since (hosting, fingerprint refreshes, metering) belongs to other threads and may or may not have touched the cause.
- **Question for you:** Do you want the bridge's credential-refresh path examined for this (bridge internals, normally off limits), or keep it filed as a known operational quirk fixed by restarting the bridge?
- **Depends on:** Bridge-thread knowledge
- **Why it matters:** An unattended paid run would fail fast and cheaply if it recurred, so the cost of leaving it is low.
- **Risk:** A long unattended campaign could stall; trials that were mid-flight lose their partial spend (one trial lost about $0.20).
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** docs/starlark-r4-worker-eval-2026-08-10.md 'Infrastructure interruption, disclosed'; HANDOFF-bundle-d-starlark-2026-08-10.md 'Open operational residual'; CODEX-TASK-starlark-r11-2026-09-06.md line ~237 (declared out of scope)
- **How this was checked:** Did not read bridge-thread handoffs in depth (other reader's slice); grepped the 11-04 metering and 11-30 maintenance docs for 401 -- no hits. (confidence: medium)

<a id="it-s25-acp-edge"></a>

#### `S25-ACP-EDGE` · Starting a Starlark workflow from the T3 Code chat window (ACP run_workflow edge)

**Parked** · parked on purpose · size L · last touched 2026-08-31

An idea to let the T3 Code chat application (which talks to the runner over ACP, the Agent Client Protocol) start a Starlark workflow directly. It only makes sense if the runner gets a run_workflow tool, which Alan decided against.

- **What remains:** Never started. Explicitly listed under 'Defer' in the 08-25 handoff section 5 R6. Parked behind R8.
- **Depends on:** R8-REVISIT going the other way
- **Why it matters:** Would make workflows usable from the chat surface Alan actually uses day to day.
- **Timeline:** started 2026-08-25; unchanged since 2026-09-30
- **Evidence:** HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 5 R6 ('First-class T3/ACP run_workflow (depends on R1 = wire-an-edge)')
- **How this was checked:** No code or doc activity found after 2026-08-31. (confidence: high)

<a id="it-r6-starstar"></a>

#### `R6-STARSTAR` · Auto-fixing more of the planner's Python habits (the \*\* operator and others)

**Parked** · parked on purpose · size S · last touched 2026-08-25

Planner models sometimes write ordinary Python that the restricted Starlark language rejects. A pre-check fixes one such habit automatically (two text strings written side by side) and gives a named hint for others. Fixing the 'power of' operator (\*\*) automatically was parked until data shows it is worth it.

- **What remains:** starlark-lint.js auto-repairs only adjacent strings; f-strings, while, import, load, try/except, class give diagnostics only; recursion is deliberately not checked; \*\* has neither a rule nor a repair. Parked pending R4-style data on how often each mistake costs a repair round.
- **Depends on:** R4-RERUN data (lintRules counts are already on the ledger)
- **Why it matters:** Small saving in repair rounds; low value unless the lab is used a lot.
- **Timeline:** started 2026-08-10; unchanged since 2026-09-30
- **Evidence:** starlark-host/src/starlark-lint.js lines 14-24, 124-173 (rule list); [`HANDOFF-bundle-b-starlark-2026-08-10.md`](../HANDOFF-bundle-b-starlark-2026-08-10.md) ('deliberately limited to adjacent strings'); HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 5 R6
- **How this was checked:** Read the rule table in starlark-lint.js on main. (confidence: high)

<a id="it-r9-gemini"></a>

#### `R9-GEMINI` · A second real model provider (Gemini or other) for workers

**Parked** · parked on purpose · waiting on your decision · size L · last touched 2026-08-25

The lab claims its worker interface does not depend on one model vendor. So far that is proven only with a second, fake, rule-based worker that costs nothing. A real second provider (for example Google's Gemini) was parked.

- **What remains:** Never started; listed under 'Defer' (08-25 section 5 R6). The project's transport invariants point all model calls at the local Claude bridge, so a second provider would need its own credential path inside the lab. Done = a second live adapter passing test/worker-adapters.test.js, or an owner note that 'provider-neutral structure' is all that is wanted.
- **Question for you:** Is proving the lab with a second real model provider something you want at all? (It would mean a new credential and spend path outside the Claude bridge.)
- **Why it matters:** Would turn 'provider-neutral structure' into a tested fact.
- **Risk:** New credential surface; outside the Claude-only transport rule for the runner (the lab is separate, but it is still a new secret to manage).
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** docs/2026-08-06-starlark-architecture-review.md R9 ('a Gemini adapter can follow'); HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 5 R6; [`starlark-host/src/deterministic-analyst.js`](../starlark-host/src/deterministic-analyst.js) (the only second adapter)
- **How this was checked:** Listed adapters in starlark-host/src; only bridge.js and deterministic-analyst.js exist. (confidence: high)

<a id="it-star-cache"></a>

#### `STAR-CACHE` · The lab never uses prompt caching, so its cache-aware cost accounting has never met real traffic

**Parked** · idea only · size M · last touched 2026-08-25

Prompt caching lets repeated parts of a request be billed at a lower rate. The lab's money ledger knows how to count cached tokens, but the lab never asks for caching, so that accounting path has only ever been tested with made-up numbers.

- **What remains:** No cache_control anywhere under starlark-host/src (verified). Budget reservations estimate input plus output only, with no cache-write component -- flagged as 'revisit if caching is added'. Done would be: adopt caching for the shared worker system prompt, make reservations cache-write-aware, and observe non-zero cache tokens in a live ledger.
- **Depends on:** Paid live run to observe
- **Why it matters:** Could lower fan-out cost, since every worker shares a system prompt; also the only way to prove the R2 accounting live.
- **Timeline:** started 2026-08-10; existed on 2026-09-30 but not listed then
- **Evidence:** [`HANDOFF-bundle-a-starlark-2026-08-10.md`](../HANDOFF-bundle-a-starlark-2026-08-10.md) ('live canaries carried zero cache tokens (the host does not send cache_control)' and next step 3); HANDOFF-starlark-status-and-recommendations-2026-08-25.md R2 row
- **How this was checked:** grep cache_control in starlark-host/src: no hits. (confidence: high)

<a id="it-star-matrix-live"></a>

#### `STAR-MATRIX-LIVE` · Running the eight-case workflow matrix with real models

**Parked** · parked on purpose · waiting on your decision · size M · last touched 2026-08-25

The lab has an eight-case test grid (two workflows, two model pairings, two fault settings). It has only ever been run offline with fake model replies. Running it with real models was parked until Alan asks and sets a spending limit.

- **What remains:** bin/run-matrix.js is offline-only by design (README line 98). The workflow-expansion doc said a live matrix should not be enabled before inspecting one live case from each workflow; only repo_fanout has had live runs (2026-08-10 canaries, 2026-09-07 trials) -- no record of a live test_triage run was found. Done = one live canary per workflow, then an explicit owner go/no-go for the grid.
- **Question for you:** Do you want the two workflows exercised with real models (first one canary each, then possibly the eight-case grid), and with what dollar ceiling? Or leave the grid offline-only?
- **Depends on:** Alan dollar ceiling
- **Why it matters:** Would show whether the second workflow (test triage) works with real models at all.
- **Risk:** Paid; unattended multi-case spend.
- **Timeline:** started 2026-08-06; unchanged since 2026-09-30
- **Evidence:** starlark-host/README.md line 98 ('deliberately offline-only'); docs/2026-08-06-starlark-workflow-expansion.md 'Boundaries And Remaining Work'; HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 5 R1 ('Do not start ... a live 8-case matrix until this fork is explicit')
- **How this was checked:** Read README and expansion doc; did not open run evidence to confirm no live test_triage run exists (ledger payloads are off limits) -- based on handoff text only. (confidence: medium)

<a id="it-star-lint-coverage"></a>

#### `STAR-LINT-COVERAGE` · The lab's code is outside the repository's automatic style and size checks

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-09-27

The repository's standard checks (lint = automatic code-mistake finder; format check = consistent layout; 1,000-line file limit) are pointed at the main folders. The Starlark lab's folder is not in that list, so only its tests run automatically.

- **What remains:** Root package.json: lint runs on bin/ src/ test/ scripts/ and format:check on the same globs -- starlark-host/\*\* is not included; CI runs 'npm run test:starlark' (build evaluator + tests) only. The laptop-transfer handoff says the same ('root scripts do not cover all of them'). Three long-standing unused-variable warnings in Starlark files were noted on 2026-09-16 and never cleaned. coordinator.js is 824 lines on main (limit 1,000; the unmerged branch adds to it). The three handoffs that used to fail format:check are now listed in .prettierignore, so that old warning is settled. Done = starlark-host added to lint/format globs (or a separate lab lint script) and the three warnings fixed.
- **Why it matters:** Cheap protection for the next person who edits the lab.
- **Risk:** A file could pass 1,000 lines or collect mistakes without any gate noticing.
- **Timeline:** started 2026-09-16; existed on 2026-09-30 but not listed then
- **Evidence:** package.json lines 33-38; HANDOFF-starlark-mediums-closed-2026-09-16.md evidence table ('three pre-existing no-unused-vars warnings in untouched Starlark files'); .prettierignore lines 11-13; wc -l starlark-host/src/coordinator.js = 824
- **How this was checked:** Read package.json scripts; did not run lint, so the three warnings' current state is from the 09-16 record. (confidence: medium)

<a id="it-star-claudemd"></a>

#### `STAR-CLAUDEMD` · CLAUDE.md's Starlark paragraph is two months behind

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-09-26

CLAUDE.md is the file every Claude Code session reads first. Its Starlark paragraph stops at 2026-09-26 and does not mention the laptop move, the unmerged branch, Cursor's 2026-10-20 review, pull request #32, or that a Low #8 decision is recorded elsewhere.

- **What remains:** Verified against the CLAUDE.md loaded today: it says 'Low #5-#8 still open -- read HANDOFF-starlark-lows-review-2026-09-26.md (Low #8 needs an Alan decision) first' and names HANDOFF-starlark-r11-2026-09-06.md as entry. Missing: branch codex/starlark-resume-2020-2026-09-26 (da42e7a), HANDOFF-starlark-reconciliation-2026-09-27 and HANDOFF-starlark-thermo-nuclear-2026-10-20 (both exist only on branches), PR #32, the laptop-transfer handoff. AGENTS.md carries no Starlark status at all (only the workspace fact), and the 'single tracker' concordance HTML has zero Starlark mentions. Done = a pointer-only update once the branch decision is made (CLAUDE.md's own rule: pointers, not status).
- **Depends on:** STAR-BRANCH-0927, STAR-Low-8
- **Why it matters:** Every new agent starts with the true picture; prevents a rebuild of work that already exists on a branch.
- **Risk:** A new agent told 'Low #5-#8 still open' could rebuild them from scratch on main, duplicating and conflicting with the branch.
- **Timeline:** started 2026-09-26; unchanged since 2026-09-30
- **Evidence:** CLAUDE.md 'Starlark thread' bullet; git log --since=2026-09-29 (starlark-host HANDOFF-_starlark_ : no commits on main); grep -c -i starlark docs/runner-runtime-concordance-assessment-2026-07-17.html = 0
- **How this was checked:** Compared CLAUDE.md text with branch and PR state. (confidence: high)

<a id="it-star-html-twins"></a>

#### `STAR-HTML-TWINS` · Browser copies of Starlark handoffs are missing or lack their status banners

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-09-16

Alan prefers reading HTML pages. Several Starlark handoffs exist only as Markdown, and one HTML page lacks the status banner its Markdown twin carries, so the browser version can tell an older story.

- **What remains:** Today: HANDOFF-starlark-r11-2026-09-06.html now contains a CLOSED mention (improved since baseline). docs/2026-08-06-starlark-architecture-review.html still lacks the 'Implementation status as of 2026-08-25' banner that the .md has. No .html exists for: HANDOFF-starlark-r11-thermo-nuclear-2026-09-06, HANDOFF-starlark-mediums-closed-2026-09-16, HANDOFF-starlark-lows-review-2026-09-26, HANDOFF-starlark-status-and-recommendations-2026-08-25, and the four bundle handoffs. The HTML twins of the 08-06 live-results and workflow-expansion docs were moved to docs/archive/unsorted-2026-08-22 while their .md stayed in docs/. Done = an owner rule (twins must mirror banners, or Markdown is the record) and the gaps closed or accepted.
- **Why it matters:** Alan can read the true status in a browser.
- **Risk:** Reading a stale HTML page as current.
- **Timeline:** started 2026-09-16; progressed since 2026-09-30
- **Evidence:** grep -c CLOSED HANDOFF-starlark-r11-2026-09-06.html = 1; grep 'Implementation status' docs/2026-08-06-starlark-architecture-review.html = 0; ls of the four missing .html names (not found)
- **How this was checked:** grep and ls on main today. (confidence: high)

<a id="it-s25-defaults"></a>

#### `S25-DEFAULTS` · Lab defaults still name the expensive model as planner, against the lab's own finding

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-08-25

The August evaluation concluded: plan with the cheap model (Haiku 4.5), do the work with Sonnet 5. The lab's settings file, README example and ready-made commands still default the planner to Fable 5.

- **What remains:** Verified on main 2026-11-30: experiment.config.json fixedPlannerModel = claude-fable-5; README 'Live canary' uses --model claude-fable-5; starlark-host/package.json scripts 'canary', 'matrix:planner' and 'matrix:worker' run live mode with --max-cost-usd 10 baked in and Fable 5 as planner. Also the model lists hold five August models; the runner catalog was refreshed on 2026-11-30 (18 models) and the lab lists were not revisited. Done = defaults aligned to Haiku planner / Sonnet worker, or one sentence in README and config saying they are historical canary defaults.
- **Why it matters:** Stops a casual 'npm run canary' from spending on the priciest planner.
- **Risk:** The three npm shortcuts start paid live runs with a $10 ceiling each without asking; easy to trigger by accident.
- **Timeline:** started 2026-08-25; unchanged since 2026-09-30
- **Evidence:** [`starlark-host/experiment.config.json`](../starlark-host/experiment.config.json) (fixedPlannerModel claude-fable-5); starlark-host/package.json scripts canary / matrix:planner / matrix:worker; starlark-host/README.md lines 102-127; HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 4 and section 5 R5
- **How this was checked:** Read the config, README and package.json on main today. (confidence: high)

<a id="it-star-jsonplan-wording"></a>

#### `STAR-JSONPLAN-WORDING` · Leftover sentence in the retry instructions of the plain-JSON plan path

**Housekeeping** · housekeeping · waiting on agent work · size S · last touched 2026-08-25

When the host builds a retry job itself (without the planner), it still appends an old sentence 'return strict JSON only'. It is harmless leftover wording from before rejected workers were told the real reason.

- **What remains:** Verified on main: starlark-host/src/json-plan.js:40. Noted in the 08-25 handoff as 'leftover wording, not a bypass'. Done = sentence removed or aligned, test snapshot updated.
- **Why it matters:** Almost none; tidiness.
- **Timeline:** started 2026-08-25; existed on 2026-09-30 but not listed then
- **Evidence:** [`starlark-host/src/json-plan.js:40`](../starlark-host/src/json-plan.js); HANDOFF-starlark-status-and-recommendations-2026-08-25.md section 4
- **How this was checked:** grep on main. (confidence: high)

<a id="th-meta-docs"></a>

### Process, documentation and agent governance

_25 items: 7 needs you, 1 in flight, 8 open, 4 parked, 2 dropped, 3 housekeeping_

The rules and records that keep three AI agents (Fable, Codex, Cursor) consistent: the instruction files, the team charter, the Cursor configuration, and the audits like this one.

> **Maturity:** The mirrored rule blocks are now checked automatically, a real improvement from November. Everything outside those blocks has drifted, and decisions you locked in July for the Cursor folder were never carried out.

| Item                                             | Title                                                                                                                                           | Status                                      | Waiting on       | Size | Last touched |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ---------------- | ---- | ------------ |
| [`AUDIT-0930-FOLLOWUP`](#it-audit-0930-followup) | Scorecard: the 2026-09-30 audit's 20 'decisions for Alan' -- 4 acted on, 4 partly, 12 with no record                                            | Needs you: awaiting your decision           | your decision    | M    | 2026-11-30   |
| [`AUDITS-RELEASE`](#it-audits-release)           | Parallel same-task audits (2026-09-30 and 2026-11-30) are never reconciled into one agreed list                                                 | Needs you: awaiting your action             | an action by you | M    | 2026-11-30   |
| [`CHARTER-DRIFT`](#it-charter-drift)             | The four-seat charter no longer describes how the agents actually work                                                                          | Needs you: awaiting your decision           | your decision    | S    | 2026-11-30   |
| [`ROOT-CLUTTER`](#it-root-clutter)               | 67 handoff, brief and prompt files at the repository root and no standing archive convention                                                    | Needs you: awaiting your decision           | your decision    | M    | 2026-11-12   |
| [`CU-02`](#it-cu-02)                             | Cursor folder triage: Alan's locked decisions from 2026-07-26 still not carried out                                                             | Needs you: awaiting your decision           | your decision    | S    | 2026-11-11   |
| [`BRIEFS-ACCEPT`](#it-briefs-accept)             | Two Codex task briefs are explicitly waiting for Alan to accept the work so they can be archived                                                | Needs you: awaiting your action             | an action by you | S    | 2026-09-16   |
| [`DA-04`](#it-da-04)                             | Agent-docs recalibration proposal (shorter CLAUDE.md and AGENTS.md) still waiting for Alan's yes or no                                          | Needs you: awaiting your decision           | your decision    | M    | 2026-08-22   |
| [`REVIEW-DEBT`](#it-review-debt)                 | Landed code still carrying 'not yet Cursor-reviewed' banners (charter review debt)                                                              | In flight: awaiting review                  | a Cursor review  | L    | 2026-11-30   |
| [`DA-06`](#it-da-06)                             | AGENTS.md still lacks the guardrails and pointers that only CLAUDE.md carries                                                                   | Open: open, not started                     | your decision    | M    | 2026-11-12   |
| [`CHECK-DOCS-GAP`](#it-check-docs-gap)           | The agent-docs gate does not catch dead paths in skills or drift outside the mirrored blocks                                                    | Open: open, not started                     | agent work       | S    | 2026-11-11   |
| [`LEARNED-STALE`](#it-learned-stale)             | The shared 'Learned' blocks have gained nothing since 2026-08-31 although working practice changed                                              | Open: open, not started                     | your decision    | S    | 2026-11-10   |
| [`WNB-C6`](#it-wnb-c6)                           | Card C6 never run: test-coverage sweep for ten untested modules                                                                                 | Open: open, not started                     | Codex execution  | L    | 2026-10-02   |
| [`WNB-F5-F6-F7-F9`](#it-wnb-f5-f6-f7-f9)         | Cards F5, F6, F7, F9 never run (counters; worktree-versus-deny-list probe; shell-filter harness; run.js extraction brief)                       | Open: open, not started                     | agent work       | L    | 2026-10-02   |
| [`ID-COLLISIONS`](#it-id-collisions)             | Finding identifiers collide across threads and the warning in CLAUDE.md covers only three series                                                | Open: open, not started                     | agent work       | S    | 2026-09-30   |
| [`ORPHAN-EXPLAINERS`](#it-orphan-explainers)     | Primer, architecture-diagram pages and draw.io diagrams are dated snapshots that nothing points to                                              | Open: stalled                               | your decision    | M    | 2026-08-24   |
| [`TWIN-AUTHORITY`](#it-twin-authority)           | No rule says which of a Markdown/HTML document pair is the authoritative one                                                                    | Open: open, not started                     | agent work       | S    | 2026-08-22   |
| [`EXCEPTIONS-EXPIRY`](#it-exceptions-expiry)     | Two written exceptions to the checks expire on 2027-02-10                                                                                       | Parked: parked on purpose                   | nothing (parked) | S    | 2026-11-10   |
| [`WNB-O10`](#it-wnb-o10)                         | Card O10 never run: repeatable local demo with a fake bridge (no live model)                                                                    | Parked: idea only                           | agent work       | M    | 2026-10-02   |
| [`WNB-O3-O4-O7-O9`](#it-wnb-o3-o4-o7-o9)         | Opus cards O3, O4, O7, O9 apparently never run (learning lab, folder-and-branch map, Alan's decision board, beginner command-builder prototype) | Parked: idea only                           | your decision    | M    | 2026-10-02   |
| [`DIV-FIELDTEST`](#it-div-fieldtest)             | Field-test the agent docs with a fresh runner session (recommended 2026-07-25, never done)                                                      | Parked: idea only                           | your decision    | S    | 2026-07-25   |
| [`CH-04`](#it-ch-04)                             | Abandoned: 'update handoff process after Cursor review' change (attempted and reverted 2026-08-31)                                              | Dropped: abandoned                          | nothing (parked) | S    | 2026-08-31   |
| [`CURSOR-PLANS`](#it-cursor-plans)               | Retired directions preserved in .cursor/plans (parity lab-notes program; Codex Phase 3 direction; harness hardening; runner-top-agent roadmap)  | Dropped: retired by decision                | nothing (parked) | S    | 2026-07-10   |
| [`WORKTHREAD-BLOAT`](#it-workthread-bloat)       | CLAUDE.md 'Current Work Thread' holds ~150 lines of status under a rule that says pointers only                                                 | Housekeeping: stale or contradictory record | your decision    | M    | 2026-11-12   |
| [`AGENTS-SKILLS-COPY`](#it-agents-skills-copy)   | Stale Cursor skills were copied into a second folder (.agents/skills) on 2026-11-03                                                             | Housekeeping: stale or contradictory record | your decision    | S    | 2026-11-11   |
| [`WNB-BOARD-STALE`](#it-wnb-board-stale)         | The what-next board itself was never refreshed (card F10) and its statuses are now two months out of date                                       | Housekeeping: stale or contradictory record | agent work       | S    | 2026-10-02   |

<a id="it-audit-0930-followup"></a>

#### `AUDIT-0930-FOLLOWUP` · Scorecard: the 2026-09-30 audit's 20 'decisions for Alan' -- 4 acted on, 4 partly, 12 with no record

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-30

On 2026-09-30 this seat listed the 20 decisions that would unblock the most work. This entry records what happened to each, from Git and GitHub evidence, so the list does not have to be rediscovered.

- **What remains:** ACTED ON: #5 HS-01 fixed on main (pull request #33, 2026-11-04) though pull request #26 is still open; #6b GE-M1 fixed (0cb647f, 2026-11-10); #9 both Pages workflows 'disabled_manually' in GitHub (last run 2026-11-03; the workflow files remain in the repository); #17a HE-02 continuous integration added (.github/workflows/ci.yml, 0659333). PARTLY: #3 Starlark branch reviewed (draft pull request #32, 2026-10-20) but not merged; #6a next research slice -- verify-finish started, uncommitted; #19 ACP live checks -- a 2026-11-11 record verifies the VS Code bridge and all four T3 hosts (3b6d9c1), but the acp-live-probe pass and four-item checklist are not individually recorded there (not re-read in this slice); #20 src/credentials.js was edited 2026-11-11 for keychain lookup; whether the legacy constant was handled was not checked. NO RECORD FOUND: #1 token rotation / history / scanner (see SEC-TOKEN); #2 Low #8 record reconciliation on main; #4 Safari 3 Phase B re-authorize or close (banner unchanged); #7 recalibration (DA-04); #8 .cursor triage (CU-02); #10 alans-scratch-bin (still tracked); #11 command-builder V2 promotion; #12 README-v2; #13 Codex fork continue/pause/close; #14 one-line closure records for dead side projects; #15 A3-F4 classification; #16 Starlark R4 rerun / D-F3 / archive R11 brief / R12; #17b HE-03/07/08/09/10 and P2 items; #18 hosting review / other-Mac install. Housekeeping from section 6: the three unformatted root files were handled by a .prettierignore exception; issues #18/#20 and pull request #21 still open; stray root files still present.
- **Question for you:** Go through the twelve 'no record' rows once and answer each with yes / no / park; the fastest are #4, #10, #12, #13, #14 (one sentence each).
- **Why it matters:** Converts a 20-row backlog into 12 quick answers.
- **Timeline:** started 2026-09-30; progressed since 2026-09-30
- **Evidence:** status-and-roadmap-update-checks/HANDOFF-fable-status-audit-2026-09-30.md section 5 (the 20 rows); gh workflow list --all (two Pages workflows disabled_manually); gh pr list; git log f8b8661..main; commits 0cb647f, 0659333, 3b6d9c1
- **How this was checked:** Checked each row against git log, gh, and file greps available to this slice; rows 11, 13, 18, 19, 20 belong to other slices and were only lightly checked. (confidence: medium)

<a id="it-audits-release"></a>

#### `AUDITS-RELEASE` · Parallel same-task audits (2026-09-30 and 2026-11-30) are never reconciled into one agreed list

**Needs you** · awaiting your action · waiting on an action by you · size M · last touched 2026-11-30

Alan gives the same status-audit task to several agents and each writes into its own private folder that the others may not read. On 09-30 the plan was that Alan would 'release all three reports together'. There is no record that the three were compared or merged, and the same pattern is repeating tonight.

- **What remains:** Three private deliverable folders exist under docs/. This seat's 09-30 handoff says other agents may read it 'after Alan releases it'. No reconciliation document exists on main (none that this reader is permitted to open and none referenced from CLAUDE.md). Two other 11-30 inventories were committed tonight (54b98f9, 17d1a6d; not read by rule). Done = Alan releases the reports; one agent writes a short agreed list that replaces all of them as the system of record (ties to TRACKER-FROZEN).
- **Question for you:** When tonight's inventories are in, do you want one agent to merge them (and the 09-30 ones) into a single agreed status list that becomes the tracker?
- **Depends on:** TRACKER-FROZEN
- **Why it matters:** Three independent reads are only valuable if their disagreements are surfaced.
- **Risk:** Folder privacy is by instruction only; the repository is public.
- **Timeline:** started 2026-09-30; existed on 2026-09-30 but not listed then
- **Evidence:** git log (54b98f9, 17d1a6d, a7d2221, b274b6c, f8a749d, e79ffdf (subjects only)); status-and-roadmap-update-checks/HANDOFF-fable-status-audit-2026-09-30.md header
- **How this was checked:** Commit subjects only; no private folder opened. (confidence: medium)

<a id="it-charter-drift"></a>

#### `CHARTER-DRIFT` · The four-seat charter no longer describes how the agents actually work

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-30

The charter (2026-08-25) gives each agent a role: Fable explores and builds first, Codex executes written briefs, Cursor reviews. Since October the roles have blurred, new seats have appeared, and one ground rule is routinely broken.

- **What remains:** Observed since the charter: (1) Cursor built runner code (the five-commit '/correct' pass, 2026-11-10/11) and Codex reviewed it -- roles swapped; (2) a fifth seat, Claude Opus 5.5, was given ten cards on the what-next board and has its own deliverables folder; (3) T3 Code hosts sessions that open pull requests (branch prefix t3/); GitHub Copilot cloud agent is enabled on the repository and has 4 old branches, and .github/copilot-instructions.md gives it only the owner boundary and Mermaid rules, none of the safety invariants; (4) ground rule 2 'one agent in the checkout at a time; the tree is the baton' -- tonight and on 09-30 several agents committed to local main concurrently for parallel audits; (5) since October most code lands through pull requests from codex/\* branches with GitHub checks, while both instruction files still say 'this repo normally works directly on playground main'; (6) Codex also acts as reviewer on pull requests (pull request #34 review). The charter's six review findings were all closed 2026-08-31; this is drift after that. Done = Alan confirms or amends the seat table and the 'direct on main' sentence; one mirrored Learned bullet updated.
- **Question for you:** Update the charter to match practice? Points to settle: is Opus 5.5 a seat; may Cursor build and Codex review; is the default now 'branch + pull request + CI' rather than 'directly on main'; are parallel same-task audits an allowed exception to one-agent-at-a-time?
- **Why it matters:** The charter is auto-loaded by every agent via the Learned block; making it true again is cheap and prevents role confusion.
- **Risk:** Agents following the written rule ('work directly on main') collide with agents following the practised one.
- **Timeline:** started 2026-08-25; regressed since 2026-09-30
- **Evidence:** [`HANDOFF-correct-mistake-classes-2026-11-11.md`](../HANDOFF-correct-mistake-classes-2026-11-11.md) ('Built by Cursor'; reviewed by Codex); what-next-board prompts.md (ten 'O' cards for Opus 5.5); gh pr list (#33-#36 all branch-based); CLAUDE.md 'Which Clone Is This?' ('normally works directly on playground main'); gh workflow list ('Copilot cloud agent' active; .github/copilot-instructions.md 14 lines); [`HANDOFF-agent-team-charter-thermo-nuclear-2026-08-26.md`](../HANDOFF-agent-team-charter-thermo-nuclear-2026-08-26.md) (CLOSED 2026-08-31)
- **How this was checked:** Read charter header and review handoff; compared with gh pr list, handoff authorship banners, board cards. (confidence: medium)

<a id="it-root-clutter"></a>

#### `ROOT-CLUTTER` · 67 handoff, brief and prompt files at the repository root and no standing archive convention

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-11-12

Every review and work session leaves a dated 'handoff' note in the top folder of the repository. There are now 67 (54 Markdown plus 13 browser twins), most of them closed. The only archiving ever done was a one-time move of 17 files on 2026-08-22 into a folder called 'unsorted'.

- **What remains:** Inventory by state (from each file's own banner, first 14 lines): CLOSED banners -- acp-ask-user-question (+ its review), acp-slice-d (+ review), agent-team-charter review, context-layer review (+ mediums-closed), starlark-r11 (+ review, mediums-closed), pr27 review, correct-mistake-classes pair. SUPERSEDED/historical banners -- HANDOFF-bridge-runner-acp-2026-08-11, HANDOFF-acp-slices-b-c-2026-08-22, HANDOFF-starlark-abort-commit-next-slice-2026-09-16, starlark-analysis-fidelity, starlark-r11-live-verification, permission-cache-fix. No banner although overtaken -- HANDOFF-session-2026-08-31, PROMPT-safari-3-phase-a-continuation.md (stale on arrival since 07-26), HANDOFF-permission-safari-UPDATE-round1-attempt.md, the four Starlark bundle handoffs, c3-a1-a3 and round3-results (banner still says 'unverified'), golden-eval-he06 review (its Medium #1 was fixed 2026-11-10 in 0cb647f but the file has no closure banner), both permission-cache reviews of 09-07/09-09, starlark-status-and-recommendations-2026-08-25, acp-status-and-recommendations-2026-08-25, three Starlark 09-26 handoffs. Still-live entries per CLAUDE.md: correct-mistake-classes review, persistent-shell, entrypoint-metering, acp-hosts-images-structure-closed, starlark-lows-review, safari-3-remediation-plan. Convention gaps: the charter (rule 3) says superseded handoffs get a banner and keep their content; the Codex template says archive a brief once accepted; nothing says where closed handoffs go or who moves them; docs/archive/unsorted-2026-08-22/ was never sorted. .prettierignore pins four review files as immutable. Done = Alan picks a rule (for example: closed-and-bannered handoffs older than N weeks move to docs/archive/handoffs/YYYY-MM/ with a move ledger, pointers updated) and one move-only commit applies it.
- **Question for you:** Adopt a standing archive rule for closed handoffs? Options: (a) move closed + superseded handoffs to docs/archive/handoffs/ with a move ledger, keep only live entries at root; (b) keep everything at root but add one generated index page listing each file's state; (c) leave as is.
- **Why it matters:** Alan (and every agent) could see the handful of live threads at a glance.
- **Risk:** Moving files breaks inbound links unless references are updated in the same commit; four files are pinned in .prettierignore by exact path.
- **Timeline:** started 2026-08-22; existed on 2026-09-30 but not listed then
- **Evidence:** ls HANDOFF* CODEX-TASK* PROMPT\* | wc -l = 67; [`docs/archive/unsorted-2026-08-22/MOVED.md`](../docs/archive/unsorted-2026-08-22/MOVED.md) (17 moves, one-time); docs/agent-team-charter-2026-08-25.md ground rule 3; docs/templates/CODEX-TASK-template.md lines 6,17; docs/docs-audit-2026-08-22.html 'Root clutter is mostly handoff history'
- **How this was checked:** Grepped the first 14 lines of all 54 root Markdown files for banners; read MOVED.md, charter grep, template grep. (confidence: high)

<a id="it-cu-02"></a>

#### `CU-02` · Cursor folder triage: Alan's locked decisions from 2026-07-26 still not carried out

**Needs you** · awaiting your decision · waiting on your decision · size S · last touched 2026-11-11

The .cursor folder holds instructions that the Cursor agent loads automatically. A July review found several of those instruction files describe a part of the project that was deleted in May, and Alan agreed on a clean-up plan. The plan has never been run.

- **What remains:** docs/cursor-dot-cursor-triage-2026-07-26.html section 8 is an approval checklist of six yes/no batches: (1) delete five stale skill folders + one agent file, (2) add an always-loaded rule file .cursor/rules/playground-shared-context.mdc, (3) add 'historical' banners to the four files in .cursor/plans/, (4) refresh the two Anthropic skills, (5) mirror 'only two Cursor skills stay live' into AGENTS.md and CLAUDE.md, (6) commit. Today: .cursor/rules/ has only anthropic-primary-sources.mdc (no shared-context rule); all four plans have no banner (one still shows 'status: pending' todos for the purged lab-notes program and for the Codex Phase 3 decision); lab-integrator, oauth-evidence, observability-scribe, parity-archivist still route to lab-notes/ which does not exist; anthropic-official and anthropic-platform-expert still say 'North star: parity lab-notes' and tell the agent to read lab-notes/OAUTH_ONLY_DIRECTION.md. One part of the plan was reversed on 2026-11-11 (commit 28e07b7): runner-command-builder was repaired and kept as a live skill instead of deleted, so batch 1 must be re-scoped to four skills. Done = Alan answers the checklist (as amended) and one commit executes it.
- **Question for you:** Run the .cursor clean-up now? Options: (a) run it as amended: delete the four dead skills (lab-integrator, oauth-evidence, observability-scribe, parity-archivist) in .cursor/skills AND their copies in .agents/skills, banner the four plans, refresh the two Anthropic skills, add the shared-context rule; (b) banner-only (mark everything historical, delete nothing); (c) leave as is and record that decision.
- **Why it matters:** Cursor (the designated reviewer seat) would stop loading instructions that point at deleted material; low learning value, real confusion-reduction value.
- **Risk:** A Cursor or Codex session that triggers one of these skills is told to write into a folder that no longer exists and to follow a May-era 'parity' goal that was retired.
- **Timeline:** started 2026-07-25; regressed since 2026-09-30
- **Evidence:** docs/cursor-dot-cursor-triage-2026-07-26.html section 8 ('Nothing below has been executed yet'); .cursor/skills/{lab-integrator,oauth-evidence,observability-scribe,parity-archivist}/SKILL.md (still reference lab-notes/\*_ (folder absent on main)); .cursor/plans/_.plan.md (no STATUS: HISTORICAL banner in first 12 lines); 28e07b7 (2026-11-11) (repaired runner-command-builder skill/agent instead of deleting it); [`HANDOFF-CURSOR-dot-cursor-audit-2026-07-25.md`](../HANDOFF-CURSOR-dot-cursor-audit-2026-07-25.md) (original audit brief)
- **How this was checked:** Listed .cursor/\*\*, grepped skills for lab-notes and retired flags, read first 12 lines of each plan, checked .cursor/rules listing and git log for .cursor paths. (confidence: high)

<a id="it-briefs-accept"></a>

#### `BRIEFS-ACCEPT` · Two Codex task briefs are explicitly waiting for Alan to accept the work so they can be archived

**Needs you** · awaiting your action · waiting on an action by you · size S · last touched 2026-09-16

A 'brief' is the written instruction Fable gives Codex for one task. The rule is that a brief should not outlive its task: once Alan accepts the result, the brief is archived. Two finished tasks have never been formally accepted.

- **What remains:** CODEX-TASK-docs-audit-2026-08-22.md (task executed 2026-08-22: audit, 17-file archive, proposal; line 7 says archive on acceptance) and CODEX-TASK-starlark-r11-2026-09-06.md (task landed 84dd73a 2026-09-06, mediums closed 09-16; CLAUDE.md and HANDOFF-starlark-mediums-closed-2026-09-16.md line 155 both say 'stays at the root until Alan accepts, then archive it'). Done = Alan says 'accepted' for each; an agent moves both to docs/archive with a ledger line and updates the charter/template references to the docs-audit brief (the charter cites it as the reference example, so its pointer must be updated).
- **Question for you:** Do you accept (1) the 2026-08-22 docs audit and archive, and (2) the 2026-09-06 Starlark R11 slice as complete, so both briefs can be archived?
- **Why it matters:** Closes two loops with one sentence each.
- **Timeline:** started 2026-08-22; unchanged since 2026-09-30
- **Evidence:** [`CODEX-TASK-docs-audit-2026-08-22.md:7`](../CODEX-TASK-docs-audit-2026-08-22.md); [`CODEX-TASK-starlark-r11-2026-09-06.md:6`](../CODEX-TASK-starlark-r11-2026-09-06.md); [`HANDOFF-starlark-mediums-closed-2026-09-16.md:155`](../HANDOFF-starlark-mediums-closed-2026-09-16.md); [`CLAUDE.md:325`](../CLAUDE.md)
- **How this was checked:** grep 'Alan accepts' across root handoffs, briefs, template, CLAUDE.md. (confidence: high)

<a id="it-da-04"></a>

#### `DA-04` · Agent-docs recalibration proposal (shorter CLAUDE.md and AGENTS.md) still waiting for Alan's yes or no

**Needs you** · awaiting your decision · waiting on your decision · size M · last touched 2026-08-22

On 2026-08-22 Codex wrote a proposal to restructure the two instruction files every agent loads, so they hold durable rules only and point to status elsewhere. It deliberately changed nothing and asked Alan to approve the structure first. No answer is recorded.

- **What remains:** docs/proposals/agent-docs-recalibration-2026-08-22.md 'Decision requested' lists a 7-step sequence; step 1 is 'Alan reviews this proposal and chooses whether the target structure is correct'. Steps 2-7 (draft replacement candidates beside the live files, invariant-by-invariant comparison, Alan approves exact text, replace both in one commit, re-run gates) have not started. One side-suggestion of the proposal did land independently: the mirror check (scripts/check-agent-docs.js, 2026-11-11), which is broader than proposed. The proposal's sample pointer list is itself stale now (it names the 08-22 ACP handoff as the active thread). Meanwhile the problem grew: CLAUDE.md went from ~295 lines (07-25) to 473, AGENTS.md from 229 to 271.
- **Question for you:** Approve the proposed structure (durable rules in both files, pointer-only work thread, status lives in handoffs)? Options: (a) approve and ask for the replacement-text pass; (b) approve only the smallest piece, cutting 'Current Work Thread' to pointers; (c) decline and record that the long status section stays.
- **Why it matters:** Shorter, truer start-of-session context for all three agents; the guard script now makes the rewrite much safer than it was in August.
- **Risk:** Each month of delay adds more status prose to migrate.
- **Timeline:** started 2026-08-22; unchanged since 2026-09-30
- **Evidence:** [`docs/proposals/agent-docs-recalibration-2026-08-22.md`](../docs/proposals/agent-docs-recalibration-2026-08-22.md) ('Status: Proposal only'); wc -l CLAUDE.md AGENTS.md = 473 / 271; [`scripts/check-agent-docs.js`](../scripts/check-agent-docs.js) (the guard half exists)
- **How this was checked:** Read the proposal in full; wc -l; git log shows no later edit to the proposal. (confidence: high)

<a id="it-review-debt"></a>

#### `REVIEW-DEBT` · Landed code still carrying 'not yet Cursor-reviewed' banners (charter review debt)

**In flight** · awaiting review · waiting on a Cursor review · size L · last touched 2026-11-30

The team charter says any runner code that lands gets at least one independent review, and anything touching the bridge's transport gets the full brief-build-review relay. Several landed changes still say in their own handoff that this has not happened.

- **What remains:** Open by their own banners or by absence of a review record: (1) subscription-meter header forwarding in src/proxy.js (2fc7d92, 2026-11-04) -- bridge-transport file, banner 'Not yet Cursor-reviewed', CLAUDE.md says the same; (2) ACP host/image closure f0c30a2 (2026-10-17), banner 'Not yet Cursor-reviewed'; (3) single-use Bash (pull request #34, 2026-11-12): a Cursor review exists but only on a local unpushed branch (see SHELL-REVIEW-STRANDED); its Medium #1 was fixed tonight in pull request #36; its Low #2 (a timed-out command's child process keeps running) is not fixed: persistent-shell.js has no 'detached' / process-group kill; (4) tonight's pull requests #35 (model catalog, ACP agent, pricing, fingerprint) and #36: no review handoff on main; (5) keychain lookup change in src/credentials.js (1fac44f, 2026-11-11) -- a protected bridge file; I found no review record; (6) carried from the 09-30 audit with no later record found in my slice: hosting range 899ba4a^..fcf181d, Starlark 09-18 range 3bacab3, coordinator slice 2379a08. Items 1 and 5 are the ones the charter treats as mandatory-relay. Done = a HANDOFF-_-thermo-nuclear-_.md per range, or Alan waiving specific ones on the record.
- **Why it matters:** Keeps the one process rule that has repeatedly caught real defects here (every thermo-nuclear pass so far found something).
- **Risk:** Unreviewed changes to proxy.js and credentials.js are the highest-consequence files in the repository.
- **Timeline:** started 2026-10-17; new since 2026-09-30
- **Evidence:** HANDOFF-entrypoint-metering-2026-11-04.md banner; CLAUDE.md metering bullet; HANDOFF-acp-hosts-images-structure-closed-2026-10-17.md banner; grep 'detached|process.kill(-' src/runner/tools/persistent-shell.js (no match (Low #2 open)); git log 1fac44f --name-only (includes src/credentials.js); docs/agent-team-charter-2026-08-25.md section 2
- **How this was checked:** Grepped banners in all root handoffs; grep on persistent-shell.js; did not search other slices' docs for hosting/Starlark review records. (confidence: medium)

<a id="it-da-06"></a>

#### `DA-06` · AGENTS.md still lacks the guardrails and pointers that only CLAUDE.md carries

**Open** · open, not started · waiting on your decision · size M · last touched 2026-11-12

AGENTS.md is the file Codex and Cursor load automatically; CLAUDE.md is the one Claude Code loads. A July comparison listed content present in one and missing from the other, and called for a single coordinated pass. Only the three mirrored blocks and a short list of core rules are kept in step; the rest was never carried across.

- **What remains:** Verified missing from AGENTS.md today: (a) any 'Current Work Thread' or status pointer at all (zero mentions of the safari, Starlark, ACP, research, hosting or metering threads) so Codex and Cursor start with no pointer to current work; (b) 'Which File Loads Where' (the load map); (c) the 'Path-safety status' block; (d) 'Docs To Keep Updated' (partly covered by its Boundaries list); (e) the sentence 'It is correct to treat him as if he does not understand usual programmer conventions'. Stale inside AGENTS.md: the Cursor Cloud section says the bridge 'cannot be started standalone outside VS Code', but a standalone host (src/standalone.js) landed 2026-09-26. Missing from CLAUDE.md: AGENTS.md's mock-bridge recipe and headless --trust-workspace note (divergence item C). Divergence item E (protected-file lists) is now fixed and machine-checked. Done = one atomic commit editing both files, verified by npm run check:docs.
- **Question for you:** Should Codex and Cursor get the same work-thread pointers Claude Code gets? Options: (a) yes, mirror a short pointer block into AGENTS.md now; (b) do it as part of the recalibration (DA-04); (c) no, AGENTS.md stays rules-only by design.
- **Depends on:** DA-04
- **Why it matters:** Puts all three agents on the same footing, which is a stated Learned preference.
- **Risk:** Cursor is the review seat and currently reviews without any pointer to what is in flight.
- **Timeline:** started 2026-07-25; progressed since 2026-09-30
- **Evidence:** AGENTS.md section list (no Current Work Thread / Which File Loads Where / Path-safety); AGENTS.md 'Cursor Cloud specific instructions' ('cannot be started standalone outside VS Code'; src/standalone.js exists); AGENT-DOCS-DIVERGENCE-2026-07-25.html sections 03 (C, F, G, H, I) and 04
- **How this was checked:** Read AGENTS.md lines 1-222 in full and compared section list against CLAUDE.md; ls src/standalone.js. (confidence: high)

<a id="it-check-docs-gap"></a>

#### `CHECK-DOCS-GAP` · The agent-docs gate does not catch dead paths in skills or drift outside the mirrored blocks

**Open** · open, not started · waiting on agent work · size S · last touched 2026-11-11

A script (check-agent-docs) now fails the checks when the mirrored parts of the two instruction files differ or when a skill uses a retired command-line flag. It does not notice a skill that tells an agent to read or write files that no longer exist.

- **What remains:** scripts/check-agent-docs.js enforces: three mirrored sections, a list of required shared snippets, no retired flags in live primitives, command-builder skill cites only real flags, and .cursor/skills &lt;-> .agents/skills byte parity. Not enforced: existence of repo paths cited by skills (six skill files cite lab-notes/\*\* which is absent), freshness of AGENTS.md-only or CLAUDE.md-only sections, and .cursor/plans (deliberately exempt). Done = a path-existence rule for live skill files, or deletion of the dead skills (CU-02) which removes the need.
- **Depends on:** CU-02
- **Why it matters:** Small; mostly subsumed by CU-02.
- **Timeline:** started 2026-11-11; progressed since 2026-09-30
- **Evidence:** scripts/check-agent-docs.js header comment lines 4-29 (scope); grep lab-notes .cursor/skills (40+ hits; ls lab-notes -- no such directory)
- **How this was checked:** Read the script header and section markers; grep. (confidence: high)

<a id="it-learned-stale"></a>

#### `LEARNED-STALE` · The shared 'Learned' blocks have gained nothing since 2026-08-31 although working practice changed

**Open** · open, not started · waiting on your decision · size S · last touched 2026-11-10

Both instruction files end with a mirrored list of Alan's preferences and workspace facts that every agent must follow. It is meant to grow as agents learn. No bullet has been added or changed since at least 2026-10-02, and the Cursor hook that used to feed it had its state files removed from Git on 2026-11-10.

- **What remains:** git diff e41ee7b..main -- AGENTS.md shows no added or removed Learned bullet. Practices that exist only in individual handoffs or in one agent's private memory, not in the shared blocks: (1) private per-agent deliverable folders ('nsfw') that other agents must not open; (2) code now lands through branch + pull request + GitHub checks; (3) the scheduled fingerprint-maintenance routine and its bridge-maintenance skill; (4) worktrees made by T3/Codex lack node_modules, so checks must use the main checkout's; (5) owner decisions of 2026-11-12 (one Bash process per command) and 2026-09-28 (shell on in the T3 shim); (6) the Enforced Rule Table convention that exceptions carry an expiry date. .cursor/hooks/state/\*.json are now git-ignored (0659333), so whether continual-learning still runs is not visible from the repository. Done = one mirrored edit adding the two or three facts every agent needs (1, 2 and 4 are the strongest candidates), verified by npm run check:docs.
- **Question for you:** Which of these should become shared rules for all agents: the private-folder rule, the branch-and-pull-request default, the worktree node_modules caveat?
- **Depends on:** CHARTER-DRIFT
- **Why it matters:** Stops Codex and Cursor depending on Alan to restate these each session.
- **Risk:** An agent that has never been told the private-folder rule can read another agent's report.
- **Timeline:** started 2026-08-31; new since 2026-09-30
- **Evidence:** git diff e41ee7b main (AGENTS.md | grep '^[+-]- ' -- only two Cursor Cloud bullets, no Learned bullets); .gitignore lines 12-13 (hook state ignored); [`0659333`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/0659333) ('untrack hook state')
- **How this was checked:** git diff of AGENTS.md between 2026-10-02 and today; .gitignore; did not inspect hook state contents. (confidence: medium)

<a id="it-wnb-c6"></a>

#### `WNB-C6` · Card C6 never run: test-coverage sweep for ten untested modules

**Open** · open, not started · waiting on Codex execution · size L · last touched 2026-10-02

Ten source files had no test that loads them directly. The card asked Codex to write tests only.

- **What remains:** Tests added since 10-02 are all tied to other work (ACP hosts/images, bridge hosts, keychain, agent-docs check, authority lint, HS-01, persistent shell). A Codex worktree named test-health-2026-10-02 exists, clean, detached at e41ee7b with nothing on it. The list of ten modules is in the card and should be recomputed before use.
- **Why it matters:** Safety net before any run.js extraction.
- **Timeline:** started 2026-10-02; new since 2026-09-30
- **Evidence:** [`docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md`](../docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md) (card text); git log --diff-filter=A --since=2026-10-02 (test -- 10 new test files, none from this sweep); /Users/alanman/.codex/worktrees/test-health-2026-10-02 (clean, no commits)
- **How this was checked:** Listed added test files; did not recompute coverage. (confidence: medium)

<a id="it-wnb-f5-f6-f7-f9"></a>

#### `WNB-F5-F6-F7-F9` · Cards F5, F6, F7, F9 never run (counters; worktree-versus-deny-list probe; shell-filter harness; run.js extraction brief)

**Open** · open, not started · waiting on agent work · size L · last touched 2026-10-02

Four Fable cards, each blocked on an earlier card in October: F5 three cheap measurement counters (research idea 12); F6 a probe of a conflict where the runner creates work folders in a place its own safety rules forbid (APR-P1-1); F7 rewriting the shell command filter to normalise commands before matching, with a model-free test harness (FD-11); F9 a written plan for splitting the 1,990-line run.js (HE-04).

- **What remains:** Evidence none started: no shell-policy-harness test file; no CODEX-TASK-run-js-extraction or CODEX-TASK-shell-policy-matrix brief; no counters commit. Prerequisites changed since: F6/F7 waited on C7 and C8 (C8 landed, C7 did not); F9 waited on C2 and F1. Note for F9: on 2026-10-17 a Cursor review recorded 'Do not split run.js unbidden', and a test now holds run.js to a ratchet of 1,992 lines (currently 1,990) with an exception that expires 2027-02-10, so the extraction question has a deadline.
- **Depends on:** WNB-C7, WNB-C2, WNB-F1
- **Why it matters:** F7 is the highest-value safety item in the old safari backlog; F9 is forced by the ratchet.
- **Risk:** Any feature that adds 3 lines to run.js fails the suite.
- **Timeline:** started 2026-10-02; new since 2026-09-30
- **Evidence:** [`docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md`](../docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md) (card text); ls test/runner | grep shell-policy (no harness file); [`test/runner/false-green-suite-integrity.test.js:300-305`](../test/runner/false-green-suite-integrity.test.js) (run.js exception 1992, expiry 2027-02-10); wc -l src/runner/run.js = 1990
- **How this was checked:** File existence checks, wc -l, read the ratchet test. (confidence: high)

<a id="it-id-collisions"></a>

#### `ID-COLLISIONS` · Finding identifiers collide across threads and the warning in CLAUDE.md covers only three series

**Open** · open, not started · waiting on agent work · size S · last touched 2026-09-30

Reviews label their findings with short codes. The same code now means different things in different threads, so 'fix F1' or 'Low #2' is ambiguous without the thread name.

- **What remains:** CLAUDE.md warns about P0 / FD / HE only. Known collisions: 'F1' (Safari 3 symlink read; round-3 fan-out; permission-cache scanner; D-F1 retry feedback), 'Medium #1-#4' and 'Low #n' restart in every thermo-nuclear handoff (context layer, Starlark R11, ACP, persistent shell), 'P1-n' (concordance vs 08-10 architecture review), 'N-1..N-5' vs 'N1..N6', C1-C10 (what-next cards) vs C3 (round 3). Done = one sentence in both instruction files: always write the handoff or thread name with the number; optionally a prefix convention for future reviews.
- **Why it matters:** Cheap; prevents wrong-item fixes.
- **Timeline:** started 2026-09-30; existed on 2026-09-30 but not listed then
- **Evidence:** [`CLAUDE.md:394-397`](../CLAUDE.md); status-and-roadmap-update-checks/HANDOFF-fable-status-audit-2026-09-30.md section 3 item 3
- **How this was checked:** grep CLAUDE.md namespace paragraph. (confidence: high)

<a id="it-orphan-explainers"></a>

#### `ORPHAN-EXPLAINERS` · Primer, architecture-diagram pages and draw.io diagrams are dated snapshots that nothing points to

**Open** · stalled · waiting on your decision · size M · last touched 2026-08-24

Three sets of explanatory material written for Alan in August: a plain-language primer, a page of architecture diagrams, and a folder of draw.io diagram files. None is linked from the files agents or Alan start from, and all predate the last three months of work.

- **What remains:** docs/bridge-runner-primer-2026-08-22.html (self-described 'Dated snapshot, 2026-08-22, verified against af4e7fa') and docs/bridge-runner-architecture-diagrams-2026-08-22.html: last commit ca6d3a0 (08-24); no mention in CLAUDE.md, AGENTS.md or README.md. docs/diagrams/ (five .drawio + PNG exports, last commit 08-06; one diagram has two PNG exports). Missing from all of them: ACP/T3 hosting, per-chat bridge hosts, history tools, metering, single-use shell. They are honest snapshots, not wrong; the gap is that there is no current explainer and no pointer to these. The what-next card O3 (interactive learning lab) was the proposed successor and was not built.
- **Question for you:** Do you want a refreshed plain-language explainer (primer + diagrams) for the project as it is now, or are the August snapshots enough?
- **Why it matters:** This is the material most aligned with the project's stated deliverable (Alan's understanding).
- **Timeline:** started 2026-08-22; existed on 2026-09-30 but not listed then
- **Evidence:** git log -1 (docs/bridge-runner-primer-2026-08-22.html = ca6d3a0 2026-08-24); grep -n 'primer|architecture-diagrams' CLAUDE.md AGENTS.md README.md (no match); git log -1 (docs/diagrams = 08d2e3f 2026-08-06)
- **How this was checked:** git log and pointer grep; read only the primer's snapshot line, not the full pages. (confidence: medium)

<a id="it-twin-authority"></a>

#### `TWIN-AUTHORITY` · No rule says which of a Markdown/HTML document pair is the authoritative one

**Open** · open, not started · waiting on agent work · size S · last touched 2026-08-22

Alan prefers browser-readable HTML, agents prefer Markdown, so many documents exist as a pair. When the two drift, nobody knows which to trust. The August docs audit flagged this; only one pair has an explicit ruling.

- **What remains:** CLAUDE.md states authority for exactly one pair (the safari future-directions Markdown is authoritative; its HTML is 'derived and truncated'). 13 root handoffs and dozens of docs/ files have twins with no statement. Recent handoffs have started saying 'Browser companion' (implying Markdown is the source), which is a workable convention that is not written down. Done = one sentence in both instruction files ('for any pair, the .md is the source of record and the .html is a rendering unless the file says otherwise') or a generator script so the HTML cannot drift.
- **Why it matters:** Cheap rule; prevents 'second opinion' misreads.
- **Timeline:** started 2026-08-22; existed on 2026-09-30 but not listed then
- **Evidence:** docs/docs-audit-2026-08-22.html 'Historical HTML/Markdown twins are inconsistent in authority'; CLAUDE.md safari backlog bullet (the one explicit ruling); ls \*.html at root = 13
- **How this was checked:** Read the audit's findings section; ls root html count. (confidence: high)

<a id="it-exceptions-expiry"></a>

#### `EXCEPTIONS-EXPIRY` · Two written exceptions to the checks expire on 2027-02-10

**Parked** · parked on purpose · size S · last touched 2026-11-10

When the automatic checks were tightened on 2026-11-10, two exceptions were granted with an expiry date so they would be revisited rather than forgotten.

- **What remains:** (1) .prettierignore exempts four immutable review handoffs from the formatting check, 'expiry: 2027-02-10'. (2) test/runner/false-green-suite-integrity.test.js allows src/runner/run.js up to 1,992 lines against a 1,000-line ceiling, 'expiry: 2027-02-10 -- ratchet may move DOWN when extracted, never UP'; run.js is at 1,990. scripts/claude-code-fingerprint.js is 1,183 lines but scripts/ is outside the ceiling's scanned roots. Nothing enforces the expiry dates mechanically. Done = before 2027-02-10 either extract from run.js (HE-04 / card F9) or renew the exceptions on the record.
- **Depends on:** WNB-F5-F6-F7-F9
- **Why it matters:** Forces the long-deferred run.js decision.
- **Risk:** With 2 lines of headroom, the next run.js feature (verify-finish edits run.js) will fail the suite.
- **Timeline:** started 2026-11-10; new since 2026-09-30
- **Evidence:** .prettierignore lines 6-13; [`test/runner/false-green-suite-integrity.test.js:298-305`](../test/runner/false-green-suite-integrity.test.js); wc -l src/runner/run.js = 1990
- **How this was checked:** Read both files. (confidence: high)

<a id="it-wnb-o10"></a>

#### `WNB-O10` · Card O10 never run: repeatable local demo with a fake bridge (no live model)

**Parked** · idea only · waiting on agent work · size M · last touched 2026-10-02

A tiny stand-in server that answers like the real bridge, so the whole runner loop can be exercised end to end without an account, a login or any spend. AGENTS.md already describes the recipe in prose; nobody has built it.

- **What remains:** scripts/demo-fake-bridge.js and test/fake-bridge-demo.test.js do not exist. The 2026-07-25 divergence report also recommended moving the mock-bridge recipe into shared content.
- **Why it matters:** A zero-cost demo Alan can rerun any time; also gives end-to-end HTTP-path test cover the golden evals lack.
- **Timeline:** started 2026-10-02; new since 2026-09-30
- **Evidence:** [`docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md`](../docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md) (card text); ls scripts (no demo-fake-bridge.js); AGENTS.md 'Cursor Cloud specific instructions' (prose recipe)
- **How this was checked:** ls scripts. (confidence: high)

<a id="it-wnb-o3-o4-o7-o9"></a>

#### `WNB-O3-O4-O7-O9` · Opus cards O3, O4, O7, O9 apparently never run (learning lab, folder-and-branch map, Alan's decision board, beginner command-builder prototype)

**Parked** · idea only · waiting on your decision · size M · last touched 2026-10-02

Four teaching and navigation pages proposed for the Claude Opus 5.5 seat: an interactive walk-through of one request through the system; a picture of which folders and branches exist on this laptop; a single page listing every open decision for Alan with a one-line answer each; and a beginner-friendly command-builder prototype with hover explanations.

- **What remains:** Their outputs were to be written into the Opus seat's private folder, which this reader may not open. Indirect evidence only: zero commits touch that folder since 2026-10-02, so nothing was committed there after the board was written. O7 (decision board) is the one whose absence matters most: the open decisions are still scattered across handoffs. O4 has grown more relevant: there are now 12 worktrees and 17 local branches.
- **Question for you:** Do you still want any of these four pages? (O7 decision board and O4 folder/branch map are the two this inventory suggests are still worth doing.)
- **Why it matters:** O7 turns scattered decisions into one page; O3 matches how Alan says he learns (by doing).
- **Timeline:** started 2026-10-02; new since 2026-09-30
- **Evidence:** [`docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md`](../docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md) (card text); git log --since=2026-10-02 --oneline (&lt;opus folder> | wc -l = 0 (count only; folder not opened)); git worktree list (12 entries)
- **How this was checked:** Commit count on the folder only; contents not inspected by rule. (confidence: medium)

<a id="it-div-fieldtest"></a>

#### `DIV-FIELDTEST` · Field-test the agent docs with a fresh runner session (recommended 2026-07-25, never done)

**Parked** · idea only · waiting on your decision · size S · last touched 2026-07-25

The July comparison ended with a suggestion: instead of judging the instruction files by reading them, start a fresh agent with no memory and ask it five questions (which folder and branch, what is open, what is forbidden, where is the tracker, what happened last). Whatever it gets wrong is the remaining documentation bug.

- **What remains:** No record of this being run. It is cheap (a handful of model turns) but is a live model call, so it needs Alan's go-ahead. It would be most informative right after DA-04/DA-06.
- **Question for you:** Run the five-question docs field test (small live spend) after the next agent-docs edit?
- **Depends on:** DA-04, DA-06
- **Why it matters:** Direct, repeatable measure of whether the instruction files work; fits the project's 'run it and watch' method.
- **Timeline:** started 2026-07-25; existed on 2026-09-30 but not listed then
- **Evidence:** AGENT-DOCS-DIVERGENCE-2026-07-25.html section 04 recommendation 4
- **How this was checked:** Searched handoffs for a record; none. (confidence: high)

<a id="it-ch-04"></a>

#### `CH-04` · Abandoned: 'update handoff process after Cursor review' change (attempted and reverted 2026-08-31)

**Dropped** · abandoned · size S · last touched 2026-08-31

A change to the handoff process was tried and undone the next day; the rule it wanted was re-added as a Learned bullet instead.

- **What remains:** Nothing to do. The surviving rule (write a dated HANDOFF-_-thermo-nuclear-_.md after every review, then stop) is in both Learned blocks and is being followed -- except for the 2026-11-12 shell review, which was written but not committed to main (SHELL-REVIEW-STRANDED).
- **Why it matters:** None.
- **Timeline:** started 2026-08-31; unchanged since 2026-09-30
- **Evidence:** CLAUDE.md Learned User Preferences last bullet
- **How this was checked:** Baseline row + Learned block. (confidence: high)

<a id="it-cursor-plans"></a>

#### `CURSOR-PLANS` · Retired directions preserved in .cursor/plans (parity lab-notes program; Codex Phase 3 direction; harness hardening; runner-top-agent roadmap)

**Dropped** · retired by decision · size S · last touched 2026-07-10

Four planning files written inside Cursor between May and July. Two were completed, one belonged to a 'match Claude Code feature for feature' program whose notes folder was deleted on 2026-05-30, and one is a critique of the Codex fork's Phase 3 whose first step, 'Alan confirms the direction', was never ticked.

- **What remains:** beyond_perf_parity_lab-notes plan: all todos 'pending', program purged (retired). harness_hardening_roadmap and runner-top-agent-roadmap: todos 'completed' (historical). phase_3_critique: todos 'pending' -- 'Alan confirms: Native DNA (recommended), boundary translation, or full Codex convergence', then amend the Codex roadmap and align agent docs; this is the still-open Codex-fork direction decision (see the Codex fork slice). None carries a 'historical' banner (CU-02 batch 3). The agent-docs check deliberately exempts this folder.
- **Depends on:** CU-02
- **Why it matters:** Only the Phase 3 question is live, and it belongs to the Codex fork decision.
- **Risk:** Cursor may surface 'pending' todos from a purged program as if they were live.
- **Timeline:** started 2026-05-01; unchanged since 2026-09-30
- **Evidence:** .cursor/plans/\*.plan.md front matter (first 12 lines each)
- **How this was checked:** Read the first 12 lines of each plan. (confidence: high)

<a id="it-workthread-bloat"></a>

#### `WORKTHREAD-BLOAT` · CLAUDE.md 'Current Work Thread' holds ~150 lines of status under a rule that says pointers only

**Housekeeping** · stale or contradictory record · waiting on your decision · size M · last touched 2026-11-12

CLAUDE.md is the instruction file Claude Code loads at the start of every session. One section is supposed to contain only links to where current status lives, because status text goes out of date. That section has instead grown into the longest status narrative in the file, and parts of it are now wrong.

- **What remains:** The section runs lines 251-398 (148 lines, ~1,280 words) and states in bold 'This section holds pointers only. It must never accumulate status.' Specific stale or self-contradicting content as of 2026-11-30: (1) a block headed 'Status as of 2026-07-31' that is four months old; (2) the persistent-shell pointer says 'Landed runner code, not yet Cursor-reviewed' but PR #36 (caee12c, 2026-11-30) already fixed a finding from a 2026-11-12 review, and no pointer to that review or to tonight's fix exists; (3) no pointer to docs/bridge-maintenance-2026-11-30.md or the 2.1.333 fingerprint refresh; (4) the metering bullet says src/proxy.js is 'not yet Cursor-reviewed'; (5) the ACP bullet narrates commit hashes, a phantom-proxy outage and T3 UI notes; (6) the Starlark bullet says 'Low #5-#8 still open' while a branch codex/starlark-resume-2020-2026-09-26 with those fixes and a draft pull request #32 reviewing it exist and are not mentioned; (7) the research bullet says 'Next slice is a fresh Alan decision' while an unmerged branch codex/verify-finish-offline-2026-11-11 exists; (8) 'Residual: A1-F4/A1-F5, A3-F4, DBOS arm, HE-05 OTel half' is July text; (9) 'Path-safety status (updated 2026-07-31)' still headlines Safari-2 while HS-01 (October-November) is described only in the rule table; (10) the header says 'Facts verified as of 2026-07-25'. Done = the section is cut to one pointer line per thread and the status moves to a tracker or dated handoffs (this is exactly step 1 of the recalibration proposal, DA-04).
- **Question for you:** Approve cutting this section to pointers (recalibration proposal step 1)? Options: (a) yes, move status into the dated handoffs/tracker; (b) yes, but move it into a new single STATUS file both agent files point to; (c) keep the narrative and drop the 'pointers only' rule.
- **Depends on:** DA-04
- **Why it matters:** Every Claude Code session would start from correct pointers instead of a four-month-old narrative; this is the single highest-leverage documentation fix.
- **Risk:** Agents act on stale status (documented twice already in this repo: P0-10/11/12 listed open for six days after closing).
- **Timeline:** started 2026-07-25; regressed since 2026-09-30
- **Evidence:** CLAUDE.md lines 251-398 (148 lines; rule sentence at ~line 256); CLAUDE.md line 3 ('Facts verified as of 2026-07-25'); git branch -a (codex/verify-finish-offline-2026-11-11, codex/starlark-resume-2020-2026-09-26 not mentioned in CLAUDE.md); [`docs/proposals/agent-docs-recalibration-2026-08-22.md`](../docs/proposals/agent-docs-recalibration-2026-08-22.md) (proposes the cut)
- **How this was checked:** awk line/word count of the section; compared its claims against git branch -a, gh pr list, and git log f8b8661..main. (confidence: high)

<a id="it-agents-skills-copy"></a>

#### `AGENTS-SKILLS-COPY` · Stale Cursor skills were copied into a second folder (.agents/skills) on 2026-11-03

**Housekeeping** · stale or contradictory record · waiting on your decision · size S · last touched 2026-11-11

Skills are small instruction files an agent can load on demand. On 2026-11-03 a commit copied all the Cursor skills, including the four that the July triage had marked for deletion, into .agents/skills, the folder Codex reads. So the stale instructions now exist in two places.

- **What remains:** Commit f85ad5f 'Add agent skill guidance' added .agents/skills/{anthropic-official,anthropic-platform-expert,lab-integrator,oauth-evidence,observability-scribe,parity-archivist,runner-command-builder}. No handoff explains why; it runs opposite to the locked 2026-07-26 triage (CU-02). scripts/check-agent-docs.js keeps the .cursor and .agents copies of 'live' skills in sync, which means a future clean-up has to remove both copies in one commit or the gate will fail. Done = the same decision as CU-02 applied to both folders, and the check script's list of live skills matches.
- **Question for you:** Covered by the CU-02 question (delete the four dead skills from both folders, or keep both).
- **Depends on:** CU-02
- **Why it matters:** Removes a second copy of misleading guidance that Codex can see.
- **Risk:** Codex sessions can now also be routed to the purged lab-notes program.
- **Timeline:** started 2026-11-03; new since 2026-09-30
- **Evidence:** f85ad5f (2026-11-03) (adds .agents/skills/\*\* and .codex/agents/runner-command-builder.toml); .agents/skills/ listing on main (8 skill folders including the four lab-notes ones)
- **How this was checked:** find .agents .codex -type f; git log --name-only for f85ad5f. (confidence: high)

<a id="it-wnb-board-stale"></a>

#### `WNB-BOARD-STALE` · The what-next board itself was never refreshed (card F10) and its statuses are now two months out of date

**Housekeeping** · stale or contradictory record · waiting on agent work · size S · last touched 2026-10-02

On 2026-10-02 this seat produced a board of 30 ready-to-paste instructions for the agents (10 for Codex, 10 for Fable, 10 for Claude Opus 5.5). It was meant to be refreshed after each batch of work. It was committed once and never touched again.

- **What remains:** Scorecard determined today from git history: 4 cards done in some form (C1 golden-eval scoring 0cb647f; C4 mirror-check script 28e07b7, though its one-command 'npm run check' half was not built; C8 HS-01 code via pull request #33; O8 continuous-integration workflow 0659333), 4 partly done (C9, F1, O1, O2), 21 never run, and O5 is a reusable template rather than a task. The board's opening instruction to Alan ('merge pull request #30 and close pull request #21') was not acted on: #30 is still open and now conflicts with main, #21 is still an open draft. The board tracks per-card status only in the browser's local storage, so nothing on disk records which cards Alan sent. Done = either the board is regenerated from today's inventory or it gets a dated 'superseded' banner.
- **Why it matters:** Prevents Alan pasting a card whose premise has changed (for example C8 or O8, already done).
- **Risk:** A stale card pasted today would duplicate landed work.
- **Timeline:** started 2026-10-02; new since 2026-09-30
- **Evidence:** [`docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md`](../docs/claude-deliverables-for-alan-nsfw-fable-5-1/what-next-board-2026-10-02/prompts.md) (card text); git log (.../what-next-board-2026-10-02 -- single commit 3c4d3cd); gh pr list (#30 OPEN (CONFLICTING), #21 DRAFT)
- **How this was checked:** git log on the folder; per-card checks listed on the individual WNB items. (confidence: high)

<a id="th-git-loose-ends"></a>

### Git and GitHub loose ends

_6 items: 2 dropped, 4 housekeeping_

Leftovers visible only by asking Git and GitHub directly: branches, working folders, a stash (a shelf of set-aside changes), and test issues.

> **Maturity:** Pure housekeeping, safe to clear once the two folders holding real work are decided.

| Item                   | Title                                                               | Status                     | Waiting on       | Size | Last touched |
| ---------------------- | ------------------------------------------------------------------- | -------------------------- | ---------------- | ---- | ------------ |
| [`GIT-06`](#it-git-06) | Abandoned branches that still hold unique writing                   | Dropped: abandoned         | nothing (parked) | S    | 2026-06-30   |
| [`GIT-05`](#it-git-05) | Bridge-layer tests written in May were never merged                 | Dropped: abandoned         | nothing (parked) | M    | 2026-05-28   |
| [`GIT-07`](#it-git-07) | 36 old branches on GitHub and 17 on this laptop; most carry nothing | Housekeeping: housekeeping | your decision    | S    | 2026-11-12   |
| [`GIT-08`](#it-git-08) | Eleven extra working folders (worktrees) left on disk               | Housekeeping: housekeeping | your decision    | S    | 2026-11-12   |
| [`GIT-09`](#it-git-09) | One leftover stash from September                                   | Housekeeping: housekeeping | your decision    | S    | 2026-09-09   |
| [`GIT-10`](#it-git-10) | Two test issues still open on GitHub                                | Housekeeping: housekeeping | an action by you | S    | 2026-07-09   |

<a id="it-git-06"></a>

#### `GIT-06` · Abandoned branches that still hold unique writing

**Dropped** · abandoned · size S · last touched 2026-06-30

Three old branches on GitHub each carry one document change that was never merged and exists nowhere else. Their pull requests were closed or never opened.

- **What remains:** (1) origin/claude/modest-archimedes-4J6GK, 2026-05-31: a 409-line 'defensive recommendations' memo (anthropic-defensive-recommendations.{md,html}); its PR #2 was closed unmerged. (2) origin/claude/runner-lane-impl-a73rlr, 2026-06-30: README / command-builder / roadmap refresh, 165 lines; PR #15 closed unmerged 2026-07-09. (3) origin/copilot/research-protocol-parity-clause-p, 2026-05-26: 64 lines added to README, 'ten realistic claude -p use cases'.
- **Why it matters:** Low. Listed so that deleting the branches is an informed choice.
- **Risk:** Deleting the branches deletes the only copy of each document.
- **Timeline:** started 2026-05-26; existed on 2026-09-30 but not listed then
- **Evidence:** git cherry main &lt;branch> (one unmerged patch each); gh pr list --state closed (#2 and #15 closed without merge)
- **How this was checked:** Diffed each branch against its merge-base with main. (confidence: high)

<a id="it-git-05"></a>

#### `GIT-05` · Bridge-layer tests written in May were never merged

**Dropped** · abandoned · size M · last touched 2026-05-28

In late May, GitHub's Copilot agent wrote about 855 lines of automated tests for the bridge (the part that carries model traffic). They sit on two branches on GitHub and never joined main. The bridge layer today has comparatively few tests of its own.

- **What remains:** origin/copilot/analyze-test-coverage (4 commits: tests for bridge-trace, capture-proxy, context, fingerprint, interceptors-https, local-auth; 393 lines) and origin/copilot/analyze-test-coverage-again (3 commits: anthropic-handler, http-helpers; 462 lines). None of those eight test files exists on main. They were written against the May code, 300 commits ago, so they would need rework; some modules they test may have changed or gone.
- **Why it matters:** The bridge layer is the least-tested part of the repository, and the 2026-11-04 meter-header change to src/proxy.js has not been reviewed. Reviving or rewriting these would give that layer a safety net.
- **Timeline:** started 2026-05-28; existed on 2026-09-30 but not listed then
- **Evidence:** git log main..origin/copilot/analyze-test-coverage (4 commits, 6 test files); git log main..origin/copilot/analyze-test-coverage-again (3 commits, 2 test files); ls test/\*.test.js on main (none of the eight names present)
- **How this was checked:** Compared branch file lists against main's test folder. (confidence: high)

<a id="it-git-07"></a>

#### `GIT-07` · 36 old branches on GitHub and 17 on this laptop; most carry nothing

**Housekeeping** · housekeeping · waiting on your decision · size S · last touched 2026-11-12

A branch is a named line of work. After its work is merged the name is usually deleted. Here they were kept: most of the 36 branches on GitHub and 17 on this laptop contain nothing that main does not already have. Only five local branches carry unmerged work.

- **What remains:** Remote branches with nothing new: all origin/cursor/_-d638 (6), origin/cursor/setup-dev-environment-0c37, origin/fix/_ (2), origin/test/false-green-audit, origin/t3/persistent-shell-cross-call-regression-tests, most origin/claude/_ and origin/copilot/_, several origin/codex/\*. Branches that DO carry unmerged work are listed in the open pull requests, GIT-05, GIT-06 and the Starlark resume item. Also note the local branch codex/starlark-matrix-isolation-2026-10-29 points at exactly the same commit as the Starlark resume branch: a 'matrix isolation' slice was named on 2026-10-29 and never received a commit.
- **Question for you:** Delete the merged branches (reversible only for a limited time on GitHub), or keep them as a visible history of who worked on what?
- **Depends on:** the open pull requests, GIT-05, GIT-06
- **Why it matters:** Makes the branch list mean something: what remains is what is pending.
- **Risk:** Branch deletion is a destructive action; do it only after the unique-content branches are decided.
- **Timeline:** started 2026-05-25; existed on 2026-09-30 but not listed then
- **Evidence:** git cherry main &lt;branch> for every branch, 2026-11-30 (24/34 remote and 10/14 local have zero unmerged patches); git rev-parse codex/starlark-matrix-isolation-2026-10-29 == codex/starlark-resume-2020-2026-09-26 (2596b2c)
- **How this was checked:** Looped git cherry over every local and remote branch. (confidence: high)

<a id="it-git-08"></a>

#### `GIT-08` · Eleven extra working folders (worktrees) left on disk

**Housekeeping** · housekeeping · waiting on your decision · size S · last touched 2026-11-12

A worktree is a second folder that shows the same repository at a different branch, so an agent can work without disturbing the main folder. Eleven exist beside the main one. Ten are clean leftovers; one holds the uncommitted verify-finish experiment (IDEA-3 / VF-WORKTREE).

- **What remains:** Clean leftovers: ~/.codex/worktrees/df82 (detached at c45aab6, a 2026-09-09 merge commit), ~/.codex/worktrees/starlark-abort-handoff-2026-09-16, ~/.codex/worktrees/test-health-2026-10-02 (detached at e41ee7b), ~/.t3/worktrees/.../t3-2e879234 (the merged shell fix), ~/Developer/claude-local-bridge-handoff-2026-09-26, ~/Developer/claude-local-bridge-model-compat-2026-10-02 (detached at e41ee7b), ~/Developer/claude-local-bridge-starlark-resume-2020-2026-09-26 (the live Starlark resume branch: keep until that branch is decided), ~/Developer/claude-local-bridge-synthesis-resume-2026-09-18, ~/Developer/claude-local-bridge-t3-shell-docs-2026-10-01. The two folders named test-health and model-compat (both 2026-10-02, both with no commits and no uncommitted files) look like two what-next-board prompts that were started and produced nothing in Git. Added tonight: ~/.t3/worktrees/.../codex-fingerprint-refre-319c00b9f07e62c7 (clean, its work merged as #35).
- **Question for you:** Remove the clean leftover worktrees? (Keep the verify-finish one and the Starlark resume one until those are decided.)
- **Depends on:** IDEA-3 / VF-WORKTREE
- **Why it matters:** Frees disk space and removes folders an agent could mistake for the real checkout.
- **Risk:** Never remove the verify-finish worktree before IDEA-3 / VF-WORKTREE is decided: it is the only copy.
- **Timeline:** started 2026-09-09; existed on 2026-09-30 but not listed then
- **Evidence:** git worktree list, 2026-11-30 (11 entries); git -C &lt;each> status --short (9 clean, verify-finish has 18 entries)
- **How this was checked:** Ran git status in every worktree. (confidence: high)

<a id="it-git-09"></a>

#### `GIT-09` · One leftover stash from September

**Housekeeping** · housekeeping · waiting on your decision · size S · last touched 2026-09-09

A stash is a shelf where Git sets aside uncommitted changes. One entry has been on the shelf since September. It holds a two-line change to a Cursor bookkeeping file that the repository has since stopped tracking.

- **What remains:** stash@{0}: 'cursor session state (continual-learning) - restore after merge', touching only .cursor/hooks/state/continual-learning.json (+2/-2). Commit 0659333 (2026-11-10) untracked hook state, so the stash can no longer be meaningfully restored.
- **Question for you:** Drop the stash? (It is obsolete; dropping is permanent.)
- **Why it matters:** Trivial tidiness.
- **Timeline:** started 2026-09-09; existed on 2026-09-30 but not listed then
- **Evidence:** git stash list / git stash show --stat, 2026-11-30; [`commit 0659333`](https://github.com/alankatanoisi/claude-local-bridge-playground/commit/0659333) ('untrack hook state')
- **How this was checked:** Inspected the stash stat. (confidence: high)

<a id="it-git-10"></a>

#### `GIT-10` · Two test issues still open on GitHub

**Housekeeping** · housekeeping · waiting on an action by you · size S · last touched 2026-07-09

An issue is a GitHub note for tracking a task or bug. The only two open ones are tests of a chat integration from July ('just testing gchat', 'Another gchat test lol'). The repository is public, so they are publicly visible.

- **What remains:** Issues #18 and #20, both created 2026-07-09, no real content. The project does not otherwise use GitHub issues as a tracker.
- **Why it matters:** Cosmetic.
- **Timeline:** started 2026-07-09; existed on 2026-09-30 but not listed then
- **Evidence:** gh issue list --state open, 2026-11-30
- **How this was checked:** Queried GitHub. (confidence: high)

<a id="tail"></a>

## 7. The long tail: parked, abandoned and retired

You asked for months-old parked and abandoned ideas too. This table lists every item that is parked on purpose, was only ever an idea, was abandoned, or was retired by decision, oldest first within each group. None of these needs action. They are here so that reviving or deleting one is an informed choice.

| Item                                                       | Title                                                                                                                                                | State               | Started    | Thread                                                                  |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ---------- | ----------------------------------------------------------------------- |
| [`RX-20`](#it-rx-20)                                       | Network tools for the runner (web fetch, web search, MCP client) -- deferred until an egress policy exists                                           | parked on purpose   | 2026-06-27 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`RX-22a`](#it-rx-22a)                                     | Never started: --add-dir (extra read-only folders beside --cwd)                                                                                      | idea only           | 2026-06-27 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`RX-22b`](#it-rx-22b)                                     | Never started: 'stop' and 'post_compact' hook events; hooks still cannot block an action                                                             | idea only           | 2026-06-27 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`RX-22c`](#it-rx-22c)                                     | Never written: 'code-review agent team' coordinator recipe                                                                                           | idea only           | 2026-06-27 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`RX-CI-HARDENING`](#it-rx-ci-hardening)                   | Headless/CI lane: read-only GitHub Actions proof of concept exists; 'future hardening' list untouched                                                | parked on purpose   | 2026-06-29 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`AS-01-02`](#it-as-01-02)                                 | Apple Shortcuts for the runner: two recipe documents, no Shortcut ever built                                                                         | idea only           | 2026-07-08 | Bridge layer, maintenance and side projects                             |
| [`P1-06.r2`](#it-p1-06-r2)                                 | P1-06 residual: header-isolated acceptance / rate-limit canary never run                                                                             | parked on purpose   | 2026-07-20 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`FORENSICS-0720`](#it-forensics-0720)                     | Run-forensics suggestions from 2026-07-20 never tried: 'harness contract' in the prompt; retry-budget review                                         | idea only           | 2026-07-20 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`FD-12`](#it-fd-12)                                       | Probe indirect network egress under --no-network                                                                                                     | parked on purpose   | 2026-07-22 | Permission safaris and the safety backlog                               |
| [`FD-18`](#it-fd-18)                                       | One command that exports a clean evidence bundle from a run                                                                                          | idea only           | 2026-07-22 | Permission safaris and the safety backlog                               |
| [`FD-21`](#it-fd-21)                                       | Design probes that outer safety layers can read and accept                                                                                           | idea only           | 2026-07-22 | Permission safaris and the safety backlog                               |
| [`FD-22`](#it-fd-22)                                       | Retest with Claude Code auto permission mode on                                                                                                      | parked on purpose   | 2026-07-22 | Permission safaris and the safety backlog                               |
| [`DIV-FIELDTEST`](#it-div-fieldtest)                       | Field-test the agent docs with a fresh runner session (recommended 2026-07-25, never done)                                                           | idea only           | 2026-07-25 | Process, documentation and agent governance                             |
| [`CX-DEFERRED`](#it-cx-deferred)                           | Compaction rebuild: seven explicitly deferred follow-ups                                                                                             | parked on purpose   | 2026-07-26 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`A6-DIFF-CAP`](#it-a6-diff-cap)                           | edit_file diff output is masked but not size-capped                                                                                                  | parked on purpose   | 2026-07-26 | Permission safaris and the safety backlog                               |
| [`HE-08b-MEDIA`](#it-he-08b-media)                         | HE-08b: image/PDF content blocks from read_file bypass the text secret-scrub                                                                         | parked on purpose   | 2026-07-28 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`HE-10`](#it-he-10)                                       | HE-10: no type checking at module boundaries                                                                                                         | idea only           | 2026-07-28 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`HE-11`](#it-he-11)                                       | HE-11: playbook control documents (docs/control/\*) deliberately not created                                                                         | parked on purpose   | 2026-07-28 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`P3a`](#it-p3a)                                           | Agent-as-tool comparison across three vendor toolkits (never run)                                                                                    | parked on purpose   | 2026-07-29 | AI-orchestration study and the native coordinator                       |
| [`P3b`](#it-p3b)                                           | Design notes: local zero-round-trip execution and mid-script checkpointing                                                                           | idea only           | 2026-07-29 | AI-orchestration study and the native coordinator                       |
| [`P2a-DBOS`](#it-p2a-dbos)                                 | DBOS arm of the durability comparison (never run)                                                                                                    | parked on purpose   | 2026-07-30 | AI-orchestration study and the native coordinator                       |
| [`P4-AF`](#it-p4-af)                                       | P4 residual: Microsoft Agent Framework executor mount behaviour                                                                                      | idea only           | 2026-07-30 | AI-orchestration study and the native coordinator                       |
| [`P4-MCP`](#it-p4-mcp)                                     | P4 residual: Model Context Protocol 2026-07-28 revision stabilization (same item as direction C)                                                     | parked on purpose   | 2026-07-30 | AI-orchestration study and the native coordinator                       |
| [`P4-LG`](#it-p4-lg)                                       | P4 residual: LangGraph Lite-versus-Enterprise feature matrix                                                                                         | idea only           | 2026-07-30 | AI-orchestration study and the native coordinator                       |
| [`P4-ARXIV`](#it-p4-arxiv)                                 | P4 residual: verify three research papers that could not be opened                                                                                   | idea only           | 2026-07-30 | AI-orchestration study and the native coordinator                       |
| [`A1-F2`](#it-a1-f2)                                       | Hard kill can still repeat the one action that was in flight                                                                                         | parked on purpose   | 2026-07-31 | AI-orchestration study and the native coordinator                       |
| [`A3-F3`](#it-a3-f3)                                       | Default step limit per research worker is too small for broad research                                                                               | parked on purpose   | 2026-07-31 | AI-orchestration study and the native coordinator                       |
| [`N-5`](#it-n-5)                                           | CodeAct versus path safety (gate before any promotion)                                                                                               | parked on purpose   | 2026-08-06 | AI-orchestration study and the native coordinator                       |
| [`R8-REVISIT`](#it-r8-revisit)                             | R8: revisit the 'no runner edge' decision once the lab has been used for real work                                                                   | parked on purpose   | 2026-08-06 | Starlark lab                                                            |
| [`R12`](#it-r12)                                           | R12: one evidence layout and one campaign id joining budget, run and trace records                                                                   | parked on purpose   | 2026-08-06 | Starlark lab                                                            |
| [`STAR-MATRIX-LIVE`](#it-star-matrix-live)                 | Running the eight-case workflow matrix with real models                                                                                              | parked on purpose   | 2026-08-06 | Starlark lab                                                            |
| [`R9-GEMINI`](#it-r9-gemini)                               | A second real model provider (Gemini or other) for workers                                                                                           | parked on purpose   | 2026-08-06 | Starlark lab                                                            |
| [`R10-ENUM`](#it-r10-enum)                                 | R10 leftover: no formal list of the ways a run can end                                                                                               | idea only           | 2026-08-06 | Starlark lab                                                            |
| [`STAR-WIDEN`](#it-star-widen)                             | Widening the lab: a third workflow, other test-report formats, workers that can use tools                                                            | idea only           | 2026-08-06 | Starlark lab                                                            |
| [`FG-WIRE-FIXTURES`](#it-fg-wire-fixtures)                 | Recorded-wire-fixture harness for the model transport (idea from the audit, never started)                                                           | idea only           | 2026-08-07 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`FG-TOKEN-ESTIMATE`](#it-fg-token-estimate)               | Token estimation is only tested against itself                                                                                                       | idea only           | 2026-08-07 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`FG-C36`](#it-fg-c36)                                     | Cross-line Bearer token streaming gap (accepted risk)                                                                                                | parked on purpose   | 2026-08-07 | Permission safaris and the safety backlog                               |
| [`FG-R2-HC-PROMPTS`](#it-fg-r2-hc-prompts)                 | Round-two 'hypothetical change' prompts HC-2 to HC-5 were never run against the guards                                                               | idea only           | 2026-08-08 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`SEC-KNOWN-LIMITS`](#it-sec-known-limits)                 | Two 'known limitations' in SECURITY.md that are unresolved by design                                                                                 | parked on purpose   | 2026-08-10 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`TM-KNOWN-LIMITS`](#it-tm-known-limits)                   | Threat-model limitations that are simply standing (no owner, no decision asked)                                                                      | parked on purpose   | 2026-08-10 | Permission safaris and the safety backlog                               |
| [`R6-STARSTAR`](#it-r6-starstar)                           | Auto-fixing more of the planner's Python habits (the \*\* operator and others)                                                                       | parked on purpose   | 2026-08-10 | Starlark lab                                                            |
| [`STAR-401`](#it-star-401)                                 | Unexplained bridge 'not authenticated' window that killed 11 evaluation trials (2026-08-10)                                                          | parked on purpose   | 2026-08-10 | Starlark lab                                                            |
| [`STAR-CACHE`](#it-star-cache)                             | The lab never uses prompt caching, so its cache-aware cost accounting has never met real traffic                                                     | idea only           | 2026-08-10 | Starlark lab                                                            |
| [`STAR-SPEND-STATE`](#it-star-spend-state)                 | Live-spend state: no standing authorization; one $5 campaign with a $5 uncertainty hold                                                              | parked on purpose   | 2026-08-10 | Starlark lab                                                            |
| [`ACP-FIRST-CLASS-DRIVER`](#it-acp-first-class-driver)     | First-class T3 driver for Bridge Runner (own name, icon, composer-visible capability toggles)                                                        | parked on purpose   | 2026-08-11 | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-REAL-FLEET`](#it-acp-real-fleet)                     | A real multi-instance "fleet" (several Bridge Runner entries with different permissions)                                                             | parked on purpose   | 2026-08-11 | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-COMPOSER-CONTROLS`](#it-acp-composer-controls)       | More controls in the T3 chat box: step ceiling, time/cost limits, prompt templates, diagnostics, session list/export/fork, MCP, audio                | idea only           | 2026-08-11 | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-SESSION-LOAD-REPLAY`](#it-acp-session-load-replay)   | session/load does not replay the earlier conversation into the T3 window                                                                             | parked on purpose   | 2026-08-22 | ACP and T3 Code integration, and bridge hosting                         |
| [`S25-ACP-EDGE`](#it-s25-acp-edge)                         | Starting a Starlark workflow from the T3 Code chat window (ACP run_workflow edge)                                                                    | parked on purpose   | 2026-08-25 | Starlark lab                                                            |
| [`ACP-QUESTION-CARD-ENRICH`](#it-acp-question-card-enrich) | Question-card enrichments (several questions at once, free-text "Other")                                                                             | idea only           | 2026-08-31 | ACP and T3 Code integration, and bridge hosting                         |
| [`IDEA-4`](#it-idea-4)                                     | Idea 4: tester/checker admission gate for agent-generated hooks, templates and presets                                                               | idea only           | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`IDEA-10`](#it-idea-10)                                   | Idea 10: route worker tasks to the best model-and-tool-set pair using past run records                                                               | idea only           | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`IDEA-11`](#it-idea-11)                                   | Idea 11: draft the next worker batch while the current one runs; and never blend divergent worker strategies                                         | idea only           | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`IDEA-BONUS`](#it-idea-bonus)                             | Bonus: tell the coordinator when a cancelled worker's report will never arrive                                                                       | idea only           | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`IDEA-9`](#it-idea-9)                                     | Idea 9: a gated run_block tool (one script that calls many tools) -- parked                                                                          | parked on purpose   | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`RES-UNNUMBERED`](#it-res-unnumbered)                     | Smaller paper ideas that were noted but never given a number                                                                                         | idea only           | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`IDEA-2-COORD`](#it-idea-2-coord)                         | Idea 2 residual: checklists score golden evals only, not coordinator/worker output                                                                   | idea only           | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`CTX-HISTORY-SCOPE`](#it-ctx-history-scope)               | History recall deliberately stops short of the paper design (no stable sequence numbers, no on-disk or cross-session search, no child-run history)   | idea only           | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`IDEA-8-REAUDIT`](#it-idea-8-reaudit)                     | Tool-description audit (idea 8) was one-time; tools added since were not re-audited                                                                  | idea only           | 2026-09-01 | Research ideas, context layer and golden evaluations                    |
| [`PC-L2`](#it-pc-l2)                                       | Permission cache: tool allow-list is not part of the cache key (latent)                                                                              | parked on purpose   | 2026-09-07 | Permission safaris and the safety backlog                               |
| [`STAR-SYN-PROVENANCE`](#it-star-syn-provenance)           | Making the final combined report traceable to evidence (synthesis provenance)                                                                        | parked on purpose   | 2026-09-07 | Starlark lab                                                            |
| [`STAR-SYN-FIDELITY-RUBRIC`](#it-star-syn-fidelity-rubric) | A free, human-checked scoring sheet for how accurate the final reports are                                                                           | idea only           | 2026-09-07 | Starlark lab                                                            |
| [`PC-F4`](#it-pc-f4)                                       | Convention that safety fixes travel as standalone, accurately titled commits is still only a note                                                    | parked on purpose   | 2026-09-09 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`PC-F2-UNSERIAL`](#it-pc-f2-unserial)                     | Permission cache: one shared key for all unserializable arguments                                                                                    | parked on purpose   | 2026-09-09 | Permission safaris and the safety backlog                               |
| [`CI-SNAPSHOT-VIEWER`](#it-ci-snapshot-viewer)             | Proposed: a paged viewer of the last request (system text, tool definitions, messages)                                                               | idea only           | 2026-09-10 | Research ideas, context layer and golden evaluations                    |
| [`CI-TOKEN-ESTIMATE`](#it-ci-token-estimate)               | Observation: context size is an estimate; the bridge's token-count endpoint returns zero                                                             | idea only           | 2026-09-10 | Research ideas, context layer and golden evaluations                    |
| [`STAR-BOUNDARIES`](#it-star-boundaries)                   | Recovery guarantees that were explicitly left unproven                                                                                               | parked on purpose   | 2026-09-16 | Starlark lab                                                            |
| [`HOST-LIMITS`](#it-host-limits)                           | Accepted operational limits of the hosts: no endurance, sleep/wake, reboot or login-renewal testing; no start at login                               | parked on purpose   | 2026-09-26 | ACP and T3 Code integration, and bridge hosting                         |
| [`ACP-LOG-HYGIENE`](#it-acp-log-hygiene)                   | Bridge log output: request-body capture mode and partial credential prefix                                                                           | parked on purpose   | 2026-09-26 | ACP and T3 Code integration, and bridge hosting                         |
| [`BETWEEN-TOOLS`](#it-between-tools)                       | Sonnet 5.5 'between_tools' thinking setting is not offered by the runner                                                                             | idea only           | 2026-09-26 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`WNB-O3-O4-O7-O9`](#it-wnb-o3-o4-o7-o9)                   | Opus cards O3, O4, O7, O9 apparently never run (learning lab, folder-and-branch map, Alan's decision board, beginner command-builder prototype)      | idea only           | 2026-10-02 | Process, documentation and agent governance                             |
| [`WNB-O10`](#it-wnb-o10)                                   | Card O10 never run: repeatable local demo with a fake bridge (no live model)                                                                         | idea only           | 2026-10-02 | Process, documentation and agent governance                             |
| [`ACP-T3-HELPERS`](#it-acp-t3-helpers)                     | Generic ACP provider cannot do T3's helper jobs (automatic chat titles, branch names, commit messages)                                               | parked on purpose   | 2026-10-11 | ACP and T3 Code integration, and bridge hosting                         |
| [`CODEX-BRIDGE-T3-PARALLEL`](#it-codex-bridge-t3-parallel) | A second, Codex-side bridge is also wired into T3 ("Codex Bridge (Local ACP)") and is in heavy use; relationship to this thread is undocumented here | idea only           | 2026-10-18 | ACP and T3 Code integration, and bridge hosting                         |
| [`WINDOWS-UNTESTED`](#it-windows-untested)                 | Nothing has ever been run on native Windows                                                                                                          | idea only           | 2026-10-29 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`HS01-COMPAT-COSTS`](#it-hs01-compat-costs)               | HS-01 scanner now refuses some harmless commands (accepted compatibility cost)                                                                       | parked on purpose   | 2026-11-03 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`METER-HUMAN-LOG`](#it-meter-human-log)                   | Show the subscription meter in the runner's readable log (proposed, not built)                                                                       | idea only           | 2026-11-04 | Bridge layer, maintenance and side projects                             |
| [`EXCEPTIONS-EXPIRY`](#it-exceptions-expiry)               | Two written exceptions to the checks expire on 2027-02-10                                                                                            | parked on purpose   | 2026-11-10 | Process, documentation and agent governance                             |
| [`LINT-RULE-LIMITS`](#it-lint-rule-limits)                 | The raw-permission-flag lint rule checks direct spellings only, not copies of the context object                                                     | parked on purpose   | 2026-11-11 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`AGENT-DOCS-HEURISTICS`](#it-agent-docs-heuristics)       | The agent-instruction checker has two known blind spots                                                                                              | parked on purpose   | 2026-11-11 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`CURSOR-PLANS`](#it-cursor-plans)                         | Retired directions preserved in .cursor/plans (parity lab-notes program; Codex Phase 3 direction; harness hardening; runner-top-agent roadmap)       | retired by decision | 2026-05-01 | Process, documentation and agent governance                             |
| [`CU-PLAN-PARITY`](#it-cu-plan-parity)                     | Cursor plan 'Beyond perf parity lab-notes': nine of ten steps never done (lab-notes programme abandoned)                                             | abandoned           | 2026-05-24 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`GIT-06`](#it-git-06)                                     | Abandoned branches that still hold unique writing                                                                                                    | abandoned           | 2026-05-26 | Git and GitHub loose ends                                               |
| [`GIT-05`](#it-git-05)                                     | Bridge-layer tests written in May were never merged                                                                                                  | abandoned           | 2026-05-28 | Git and GitHub loose ends                                               |
| [`RX-NONGOALS`](#it-rx-nongoals)                           | Explicit non-goals and deferrals from the June roadmap (still in force)                                                                              | retired by decision | 2026-06-27 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`PROFILES-RETIRED`](#it-profiles-retired)                 | Agent profiles and capability profiles (--agent, --profile, list flags; roadmap sections 5.0 and 6.1)                                                | retired by decision | 2026-06-28 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`HOOKS-PROPOSALS`](#it-hooks-proposals)                   | Ten runtime consent-hook proposals + four hook performance findings (archived unreferenced, no decision)                                             | abandoned           | 2026-07-18 | Runner core: trackers, harness review, roadmaps and the command builder |
| [`PB-04`](#it-pb-04)                                       | Five paste-block implementation runs (August) - abandoned; only the token exposure remains live                                                      | abandoned           | 2026-08-09 | Bridge layer, maintenance and side projects                             |
| [`SEC-ACCEPT-1`](#it-sec-accept-1)                         | Accepted risk 1: the local model endpoint needs no password (to be revisited before any broader use)                                                 | retired by decision | 2026-08-10 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`SEC-ACCEPT-2`](#it-sec-accept-2)                         | Accepted risk 2: enabled shell runs with the full authority of the user account                                                                      | retired by decision | 2026-08-10 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`SEC-ACCEPT-3`](#it-sec-accept-3)                         | Accepted risk 3: --no-network is a best-effort guard, not real network isolation                                                                     | retired by decision | 2026-08-10 | Shell safety (HS-01), test integrity and the automatic gates            |
| [`RES-NOT-BORROWED`](#it-res-not-borrowed)                 | Five things the research review explicitly decided NOT to borrow                                                                                     | retired by decision | 2026-08-31 | Research ideas, context layer and golden evaluations                    |
| [`CH-04`](#it-ch-04)                                       | Abandoned: 'update handoff process after Cursor review' change (attempted and reverted 2026-08-31)                                                   | abandoned           | 2026-08-31 | Process, documentation and agent governance                             |
| [`CI-LOG-BROWSER`](#it-ci-log-browser)                     | Considered and not recommended: a broad browser over all run logs for the model                                                                      | retired by decision | 2026-09-10 | Research ideas, context layer and golden evaluations                    |

<a id="closed"></a>

## 8. What closed since 2026-09-30

For contrast: what was open in my 2026-09-30 inventory, or arose after it, and has since closed with evidence. The largest group is the November safety and test-integrity work.

| Thread                                                                  | What closed                                                                                                                                                                                                                                                                                                | When       | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ACP and T3 Code integration, and bridge hosting                         | Bridge lost upstream network via a phantom proxy on 2026-09-26 (ACP-PhantomProxy)                                                                                                                                                                                                                          | 2026-10-16 | Moot rather than fixed: live replies succeeded through all managed hosts on 2026-10-16 (HANDOFF-t3-acp-hosts-2026-10-16.md), through ordinary VS Code and all four hosts on 2026-11-11 (3b6d9c1), and through Standalone on 2026-11-30. T3 now defaults to the Standalone host, which does not live inside Cursor. Root cause of the 09-26 proxy was never identified.                                                                 |
| ACP and T3 Code integration, and bridge hosting                         | Cursor thermo-nuclear findings on host selection and images ((10-17 review) High #1-#2, Medium #3-#4, Low #5)                                                                                                                                                                                              | 2026-10-17 | f0c30a2; src/hosting/hosts.js, src/runner/acp/prompt-content.js, bridge-connection.js and test/bridge-hosts-table.test.js exist on main. Closure itself unreviewed (ACP-1017-CURSOR-REVIEW).                                                                                                                                                                                                                                           |
| ACP and T3 Code integration, and bridge hosting                         | Formatting gate restored ((10-16/10-17) format:check failing on four root handoffs)                                                                                                                                                                                                                        | 2026-11-10 | 0659333 "restore format:check"; 2026-11-11 and 2026-11-30 records report formatting passed.                                                                                                                                                                                                                                                                                                                                            |
| ACP and T3 Code integration, and bridge hosting                         | Dangling sandbox allow-write entry for a deleted fork path (ACP-SandboxSettings)                                                                                                                                                                                                                           | 2026-11-11 | .claude/settings.local.json (modified 2026-11-11, 19 lines) no longer contains any t3code / bridge-ui path (grep, no hits).                                                                                                                                                                                                                                                                                                            |
| ACP and T3 Code integration, and bridge hosting                         | Original VS Code host returns a real reply through T3 ((10-16) VS Code connect-only success)                                                                                                                                                                                                               | 2026-11-11 | 3b6d9c1; docs/vscode-bridge-t3-verification-2026-11-11.md results table; scripts/hosting/verify-live.js accepts "vscode".                                                                                                                                                                                                                                                                                                              |
| ACP and T3 Code integration, and bridge hosting                         | Installed host snapshot behind the checkout (HOST-SnapshotDrift)                                                                                                                                                                                                                                           | 2026-11-30 | On the 2020 laptop: installation.json installedAt 2026-12-01T04:56Z pointing at release 2026-12-01T04-56-10-169Z-166830; private note records all 152 source files matching local main 4345e91 for all three managed hosts. The underlying question (re-install after every refresh) is answered in practice: the bridge-maintenance pass re-installs each time. Residual moved to HOST-VSCODE-EXT-STALE and HOST-INSTALLER-ZIP-STALE. |
| ACP and T3 Code integration, and bridge hosting                         | Prune the stale T3 fork worktree registrations (ACP-WorktreePrune)                                                                                                                                                                                                                                         | 2026-11-30 | git -C ~/Developer/t3code worktree list shows only the main checkout; no prunable entries. Fork disposition continues as T3-FORK-DISPOSITION.                                                                                                                                                                                                                                                                                          |
| Bridge layer, maintenance and side projects                             | Harbor adapter + smoke task (baseline DONE): unchanged; still no recorded passing smoke run - folded into HB-02 (HB-01)                                                                                                                                                                                    | 2026-07-18 | evals/harbor/ unchanged since the baseline; see item HB-02                                                                                                                                                                                                                                                                                                                                                                             |
| Bridge layer, maintenance and side projects                             | Runner-loop white papers v1/v2 (baseline DONE, archived) (WP-01-02)                                                                                                                                                                                                                                        | 2026-08-22 | docs/archive/unsorted-2026-08-22/                                                                                                                                                                                                                                                                                                                                                                                                      |
| Bridge layer, maintenance and side projects                             | Bridge runner primer + architecture diagram pages (baseline DONE): not re-examined; snapshot documents (PS-06)                                                                                                                                                                                             | 2026-08-24 | baseline status DONE; no commits in this slice touch them                                                                                                                                                                                                                                                                                                                                                                              |
| Bridge layer, maintenance and side projects                             | Open Dependabot alert #12 (PC-HOUSE (other thread), Dependabot part)                                                                                                                                                                                                                                       | 2026-10-17 | 023d056 "Remove the unused jest dev dependency and clear the brace-expansion audit alert"; gh api dependabot/alerts?state=open returns 0                                                                                                                                                                                                                                                                                               |
| Bridge layer, maintenance and side projects                             | format:check failing on three root handoff files (FORMAT-DRIFT)                                                                                                                                                                                                                                            | 2026-11-10 | 0659333 "restore format:check ... add CI"; docs/bridge-maintenance-2026-11-30.md records formatting passed; CI workflow runs npm run format:check and is green on 2026-12-01                                                                                                                                                                                                                                                           |
| Bridge layer, maintenance and side projects                             | No CI gate running test/lint/check:docs (HE-02 (other thread, noted here because it is infrastructure))                                                                                                                                                                                                    | 2026-11-10 | .github/workflows/ci.yml (lint, check:docs, format:check, npm test, test:starlark) added by 0659333; gh run list shows CI success on 2026-12-01                                                                                                                                                                                                                                                                                        |
| Bridge layer, maintenance and side projects                             | Fingerprint drift-check automation: the 09-28 "drift unknown" question and every later version drift (2.1.287 -> 2.1.301 -> 2.1.322 -> 2.1.333) were closed by refresh commits; the automation itself keeps running weekly. (A new open issue, the billing block, is tracked as FP-BILLING-BLOCK.) (FP-01) | 2026-11-30 | 0011586 (2026-10-16), 1fac44f (2026-11-11), 5aeeb9f / PR #35 (2026-11-30); src/claude-code-fingerprint-fallback.json says 2.1.333; launchctl shows the job loaded                                                                                                                                                                                                                                                                      |
| Bridge layer, maintenance and side projects                             | Managed installed snapshot behind the checkout (HOST-SnapshotDrift (other thread))                                                                                                                                                                                                                         | 2026-11-30 | ~/Library/Application Support/Claude Bridge Lab/releases/2026-12-01T04-56-10-169Z-166830 carries fingerprint 2.1.333 = checkout; the bridge-maintenance skill now reruns Install on every refresh. Residual: the ordinary VS Code copy (FP-VSCODE-COPY-STALE)                                                                                                                                                                          |
| Bridge layer, maintenance and side projects                             | BASH_ENV / ENV startup-file channel in the pre-started shell ((new) HS-01 persistent-shell review Medium #1)                                                                                                                                                                                               | 2026-11-30 | caee12c / PR #36: \_spawn() deletes BASH_ENV and ENV on the child environment copy; new test in test/runner/persistent-shell.test.js; threat-model and README wording updated                                                                                                                                                                                                                                                          |
| Bridge layer, maintenance and side projects                             | Saved fingerprint 2.1.322 behind npm latest (2.1.328, then 2.1.332) ((new) fingerprint drift reported 2026-11-19 and 2026-11-26)                                                                                                                                                                           | 2026-11-30 | 5aeeb9f / PR #35 refreshed to 2.1.333; the two ledger entries were committed by 6b5a5a5                                                                                                                                                                                                                                                                                                                                                |
| Bridge layer, maintenance and side projects                             | claude-sonnet-4-5 and claude-opus-4-1 removed from the catalogue and command builders; saved retired selections now require a replacement ((new) retired models)                                                                                                                                           | 2026-11-30 | 5aeeb9f, 53f54c9, a3e2144                                                                                                                                                                                                                                                                                                                                                                                                              |
| Research ideas, context layer and golden evaluations                    | Context code quality: hidden-set reconstructed from side channels instead of from the projected request (CL-CQ3-CQ8 (bullet 2 only))                                                                                                                                                                       | 2026-09-10 | commit 6dec086 (hiddenResultIdsIn over projected messages; stats.hiddenToolUseIds deleted) -- same root as Medium #1; closed before the baseline date but lumped into an open baseline row                                                                                                                                                                                                                                             |
| Research ideas, context layer and golden evaluations                    | Golden-eval Medium #1: runner eval --update reported checklist cases passed without scoring them (GE-M1)                                                                                                                                                                                                   | 2026-11-10 | commit 0cb647f (golden-eval.js --update branch now scores checklists; five new tests failed before the fix); recorded in HANDOFF-correct-mistake-classes-2026-11-11.md class 4; independently reviewed 2026-11-11 (HANDOFF-correct-mistake-classes-thermo-nuclear-2026-11-11.md)                                                                                                                                                       |
| Research ideas, context layer and golden evaluations                    | Golden-eval Low #2-#4: lexical file-predicate confinement; empty checklist silent pass; inert disk predicate in the quarantine fixture (GE-L2-L4)                                                                                                                                                          | 2026-11-10 | commit 0cb647f: realpath check at golden-eval.js:360-362; hasEmptyChecklist handling at :591-610; he06-offered-tools-quarantine.json now carries a valid path + patch_text payload                                                                                                                                                                                                                                                     |
| Research ideas, context layer and golden evaluations                    | check:agent-docs mirror-gate script (was "recommended, unbuilt") ((session 08-31 item))                                                                                                                                                                                                                    | 2026-11-11 | scripts/check-agent-docs.js exists and is wired into npm run check:docs per CLAUDE.md Enforced Rule Table                                                                                                                                                                                                                                                                                                                              |
| Git and GitHub loose ends                                               | Two loose weekly fingerprint check reports committed                                                                                                                                                                                                                                                       | 2026-11-30 | commit 6b5a5a5                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Git and GitHub loose ends                                               | Startup-file (BASH_ENV) channel in the pre-started shell closed (Cursor review Medium #1)                                                                                                                                                                                                                  | 2026-11-30 | commit caee12c, pull request #36                                                                                                                                                                                                                                                                                                                                                                                                       |
| Process, documentation and agent governance                             | Charter thermo-nuclear review: all six findings (Medium #1-#3, Low #4-#6) (CH-01-03)                                                                                                                                                                                                                       | 2026-08-31 | 98bf4e6, 7ae0cdd, dd166b6; CLOSED banner in HANDOFF-agent-team-charter-thermo-nuclear-2026-08-26.md (was already DONE in baseline; re-verified banner)                                                                                                                                                                                                                                                                                 |
| Process, documentation and agent governance                             | GitHub Pages deploy workflows that failed on every push ((audit 09-30 #9))                                                                                                                                                                                                                                 | 2026-11-03 | gh workflow list --all: 'Deploy static content to Pages' and 'Deploy Jekyll site to Pages' = disabled_manually; no runs after 2026-11-03. Workflow files still in .github/workflows.                                                                                                                                                                                                                                                   |
| Process, documentation and agent governance                             | HS-01 case-variant protected paths ((what-next C8))                                                                                                                                                                                                                                                        | 2026-11-04 | pull request #33 (5690eec) + 5755007; test/runner/hs01-review-regressions.test.js                                                                                                                                                                                                                                                                                                                                                      |
| Process, documentation and agent governance                             | .DS_Store files under .cursor/ no longer tracked (CU-02 (part))                                                                                                                                                                                                                                            | 2026-11-10 | git ls-files \| grep -c DS_Store = 0; .gitignore lines 9-10                                                                                                                                                                                                                                                                                                                                                                            |
| Process, documentation and agent governance                             | Three root Markdown files failing format:check ((audit 09-30 housekeeping))                                                                                                                                                                                                                                | 2026-11-10 | 0659333: .prettierignore exception for four immutable review handoffs (expiry 2027-02-10); AGENTS.md says format:check exits 0                                                                                                                                                                                                                                                                                                         |
| Process, documentation and agent governance                             | Golden-eval --update scored checklist-only cases as passed (GE-M1) ((what-next C1))                                                                                                                                                                                                                        | 2026-11-10 | 0cb647f; rule-table row 'Tests and golden evals never pass silently'                                                                                                                                                                                                                                                                                                                                                                   |
| Process, documentation and agent governance                             | Continuous integration running the checks on GitHub ((what-next O8 / HE-02))                                                                                                                                                                                                                               | 2026-11-10 | 0659333 .github/workflows/ci.yml; gh run list shows CI success on main for #35 and #36                                                                                                                                                                                                                                                                                                                                                 |
| Process, documentation and agent governance                             | check:agent-docs mirror-check script (recommended 07-25, 08-22, 08-26) (DA-05)                                                                                                                                                                                                                             | 2026-11-11 | 28e07b7 + a2a0a7e: scripts/check-agent-docs.js wired into npm run check:docs and .github/workflows/ci.yml; test/runner/agent-docs-check.test.js. Residual gap tracked as CHECK-DOCS-GAP.                                                                                                                                                                                                                                               |
| Process, documentation and agent governance                             | runner-command-builder Cursor skill/agent repaired and kept live (triage had marked it for deletion) (CU-10)                                                                                                                                                                                               | 2026-11-11 | 28e07b7; check-agent-docs validates it against real CLI flags and DEFAULT_MODEL; mirrored to .agents/skills and .codex/agents                                                                                                                                                                                                                                                                                                          |
| Process, documentation and agent governance                             | Protected-file lists disagreed between AGENTS.md and CLAUDE.md (VS Code extension auth settings) ((divergence E))                                                                                                                                                                                          | 2026-11-11 | CLAUDE.md now lists 'VS Code extension auth settings'; check-agent-docs REQUIRED_SHARED_SNIPPETS enforces the full fence in both files                                                                                                                                                                                                                                                                                                 |
| Process, documentation and agent governance                             | BASH_ENV / ENV startup-file channel on the pre-started shell ((persistent-shell review Medium #1))                                                                                                                                                                                                         | 2026-11-30 | caee12c / pull request #36: persistent-shell.js lines 97-98 delete env.BASH_ENV and env.ENV; test added                                                                                                                                                                                                                                                                                                                                |
| AI-orchestration study and the native coordinator                       | Full test suite non-hermetic (depended on a local worktree slot) (APR-P2-4)                                                                                                                                                                                                                                | 2026-11-10 | CI workflow added in 0659333 runs npm test and the Starlark suite on fresh GitHub machines; gh run list shows CI success on main 2026-12-01 UTC. Indirect evidence (medium confidence): nobody wrote an explicit closure note.                                                                                                                                                                                                         |
| AI-orchestration study and the native coordinator                       | One-command check wrapper / CI gate named as an orchestration prerequisite (HE-07 (other thread; agenda section 5 "Harness prerequisites"))                                                                                                                                                                | 2026-11-10 | 0659333 "chore(gates): ... add CI"; .github/workflows/ci.yml. Partially satisfies the agenda row; the make-style wrapper itself is tracked in the harness slice.                                                                                                                                                                                                                                                                       |
| Runner core: trackers, harness review, roadmaps and the command builder | runPhasePlan wired into Coordinator.run; threat-model path-escape narration updated (HE-08b (sub-items))                                                                                                                                                                                                   | 2026-07-31 | 740894c (A3-F1/F2) and CLAUDE.md Path-safety status; already closed at baseline, restated because HE-08b was a single STALLED row.                                                                                                                                                                                                                                                                                                     |
| Runner core: trackers, harness review, roadmaps and the command builder | Kernel adapter dropped capabilities/budget/LSP/test-watch/session-extract options on the coordinator path (VAL-Q4)                                                                                                                                                                                         | 2026-08-06 | commit 2379a08 (git log -S 'capabilities: input.capabilities' -- src/runner/kernel/agent-kernel.js); adapter now threads those fields with an explanatory comment. The baseline (2026-09-30) listed this as open with 'no follow-up' -- it was already fixed.                                                                                                                                                                          |
| Runner core: trackers, harness review, roadmaps and the command builder | Every builder-generated command parses against the real CLI option table (P2-14 (round-trip half))                                                                                                                                                                                                         | 2026-09-26 | test/runner/command-builder-combinatorics.test.js and command-builder-v2.test.js (e8b4514, 66eabb1)                                                                                                                                                                                                                                                                                                                                    |
| Runner core: trackers, harness review, roadmaps and the command builder | HE-02: no mandatory deterministic CI gate (HE-02)                                                                                                                                                                                                                                                          | 2026-11-10 | commit 0659333 added .github/workflows/ci.yml (runs on push and pull_request to main: lint, check:docs, format:check, npm test, Starlark verify). Caveat: nothing checked here shows GitHub branch protection makes it _required_, and direct pushes to main still run it only after the fact.                                                                                                                                         |
| Runner core: trackers, harness review, roadmaps and the command builder | Refresh the pinned fallback fingerprint from a fresh capture (P1-06 (residual 1))                                                                                                                                                                                                                          | 2026-11-30 | automated refreshes: 0011586 (2.1.301, 10-16), 1fac44f (11-11), 5aeeb9f/74f0014 #35 (2.1.333, 11-30); reports under docs/automation-ledger/fingerprint-checks/. Tracker card never annotated.                                                                                                                                                                                                                                          |
| Shell safety (HS-01), test integrity and the automatic gates            | Case-variant key filename bypass (ID_RSA on a case-insensitive disk) -- the fix itself (HS-01)                                                                                                                                                                                                             | 2026-11-04 | 5690eec (pull request #33: 46408a4, 7ebc172, 6d3dd27, 65084ef); KNOWN_TODOS = {} in false-green-suite-integrity.test.js:121; SECURITY.md line 96; test/runner/hs01-review-regressions.test.js. Review-record debt tracked as HS01-REVIEW-DEBT.                                                                                                                                                                                         |
| Shell safety (HS-01), test integrity and the automatic gates            | invalidateDecisionCache substring match vs path-argument catalog (PC-F3)                                                                                                                                                                                                                                   | 2026-11-11 | 531b48a -- invalidation now parses cached args and matches pathArgKeysFor(tool) plus canonical keys; alias/key invalidation test red-before-green per HANDOFF-correct-mistake-classes-2026-11-11.md Class 3                                                                                                                                                                                                                            |
| Shell safety (HS-01), test integrity and the automatic gates            | Correct-mistake-classes review findings F1 (lint rule), F2 (missing mirror file), F3 (continued bullets) and the Ubuntu dash quoting failure                                                                                                                                                               | 2026-11-11 | a2a0a7e; test/runner/authority-flag-lint.test.js, test/runner/agent-docs-check.test.js; CI run 43122934121 (1,374 pass / 3 skips; Starlark 128/128)                                                                                                                                                                                                                                                                                    |
| Shell safety (HS-01), test integrity and the automatic gates            | Golden-eval review Medium #1 and Low #2-#4 (checklists scored on --update, empty checklist fails, symlink confinement, live quarantine fixture) -- claimed closed by the /correct pass; belongs to the golden-eval slice                                                                                   | 2026-11-11 | 0cb647f; five new tests in test/runner/golden-eval.test.js (not re-verified here beyond the handoff and reviewer's 'not bugs' list)                                                                                                                                                                                                                                                                                                    |
| Shell safety (HS-01), test integrity and the automatic gates            | Raw permission-flag reads in six runner modules (tool-pipeline, test-watcher, tool-visibility, user-question, context-budget, run.js)                                                                                                                                                                      | 2026-11-11 | d4c1ec4; FG-B19..B23; scripts/eslint-rules/no-raw-authority-flags.js wired in eslint.config.cjs                                                                                                                                                                                                                                                                                                                                        |
| Shell safety (HS-01), test integrity and the automatic gates            | Lint and format did not cover bin/ and scripts/; hook-state files tracked while ignored; 1,000-line ceiling absent                                                                                                                                                                                         | 2026-11-11 | 0659333; FG-G10, FG-G11, FG-G12 in test/runner/false-green-suite-integrity.test.js                                                                                                                                                                                                                                                                                                                                                     |
| Shell safety (HS-01), test integrity and the automatic gates            | check-agent-docs nit: unused regex discarded with 'void re'                                                                                                                                                                                                                                                | 2026-11-11 | grep 'void re' scripts/check-agent-docs.js -> no match on main                                                                                                                                                                                                                                                                                                                                                                         |
| Shell safety (HS-01), test integrity and the automatic gates            | Cross-call shell state on the fast path (shopt, GLOBIGNORE, cd/pushd, extglob, proxy unset)                                                                                                                                                                                                                | 2026-11-12 | d264b49 / f8b8661 (pull request #34); test/runner/persistent-shell-cross-call.test.js (20 tests); confirmed by the Cursor review preserved at f86d073                                                                                                                                                                                                                                                                                  |
| Shell safety (HS-01), test integrity and the automatic gates            | Persistent-shell review Medium #1: BASH_ENV start-up file re-read on every fast-path command (code fix; test gap tracked as PS-M1-TEST-GAP)                                                                                                                                                                | 2026-11-30 | caee12c / 6d0fd9e (pull request #36); src/runner/tools/persistent-shell.js lines 93-103; test/runner/persistent-shell.test.js:43; CI success on caee12c and 6d0fd9e                                                                                                                                                                                                                                                                    |
| Permission safaris and the safety backlog                               | CLAUDE.md stale P0-11 / P0-10..12 language (S3-PLAN (C1 part))                                                                                                                                                                                                                                             | 2026-07-25 | CLAUDE.md Safety Rules "Corrected 2026-07-25" note; already done at baseline                                                                                                                                                                                                                                                                                                                                                           |
| Permission safaris and the safety backlog                               | Realpath cache invalidation on worktree root change (S3-PLAN (open question 3))                                                                                                                                                                                                                            | 2026-08-07 | src/runner/worktree-utils.js:104 calls safety.invalidateRealpathCache(ctx); tool-registry.js:255 invalidates touched paths                                                                                                                                                                                                                                                                                                             |
| Permission safaris and the safety backlog                               | Process note: safety fixes as standalone commits (PC-F4)                                                                                                                                                                                                                                                   | 2026-09-09 | Process observation only, no deliverable; later safety commits (5dd1b91, 5690eec, caee12c) were standalone. Treated as closed/moot.                                                                                                                                                                                                                                                                                                    |
| Permission safaris and the safety backlog                               | Test 3 was a cache hit, not a gate evaluation (PC-REV pr27 F2)                                                                                                                                                                                                                                             | 2026-09-09 | 5dd1b91 amended the test with cold-cache commands                                                                                                                                                                                                                                                                                                                                                                                      |
| Permission safaris and the safety backlog                               | format:check permanently red on safari handoff files (FORMAT-DRIFT (found in Phase A handoff))                                                                                                                                                                                                             | 2026-11-10 | 0659333 "restore format:check"; CLAUDE.md Enforced Rule Table lists formatting as a CI gate                                                                                                                                                                                                                                                                                                                                            |
| Permission safaris and the safety backlog                               | .DS_Store committed inside the safari evidence folder (S3-PLAN (minor))                                                                                                                                                                                                                                    | 2026-11-30 | git ls-files \| grep DS_Store returns nothing today                                                                                                                                                                                                                                                                                                                                                                                    |
| Starlark lab                                                            | Permission-decision cache ignored newly enabled plan / no-network mode (found by the Starlark fidelity review) ((fidelity F1, cross-thread))                                                                                                                                                               | 2026-09-07 | src/runner/permissions.js line ~126 comment 'earlier cached allow must not survive enabling plan or no-network mode'; HANDOFF-permission-cache-thermo-nuclear-2026-09-07.md (runner thread)                                                                                                                                                                                                                                            |
| Starlark lab                                                            | Laptop transfer was actually used (package verified and applied once on the 2020 laptop) (STAR-LAPTOP-XFER)                                                                                                                                                                                                | 2026-09-27 | Branch file HANDOFF-starlark-reconciliation-2026-09-27.md; commit da42e7a on codex/starlark-resume-2020-2026-09-26; leftovers tracked as STAR-XFER-LEFTOVERS                                                                                                                                                                                                                                                                           |
| Starlark lab                                                            | Cursor review of the 2026-09-27 resume branch was performed (STAR-CURSOR-3)                                                                                                                                                                                                                                | 2026-10-20 | origin/cursor/starlark-branch-review-e507 commit 10cdf57 (HANDOFF-starlark-thermo-nuclear-2026-10-20.md); draft PR #32. Its findings are open items STAR-1020-\*                                                                                                                                                                                                                                                                       |
| Starlark lab                                                            | Three historical handoffs failing format:check ((format warning))                                                                                                                                                                                                                                          | 2026-11-30 | .prettierignore lines 11-13 now list the three files                                                                                                                                                                                                                                                                                                                                                                                   |

<a id="contra"></a>

## 9. Records that disagree with each other or with the code

Places where two records disagree, or a record disagrees with the code. This project has a documented habit of status going stale inside durable documents, so the readers were told to trust code and commits over status sentences. Each row is a small correction; together they explain why arriving agents start with a wrong picture.

| Thread                                                                  | Between                                                                                                                                                                         | What disagrees                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ACP and T3 Code integration, and bridge hosting                         | CLAUDE.md ACP paragraph vs docs/vscode-bridge-t3-verification-2026-11-11.md                                                                                                     | CLAUDE.md says the VS Code connect-only live check remains Alan's; the 11-11 record shows it passed.                                                                                                                                                                                                                                                            |
| ACP and T3 Code integration, and bridge hosting                         | CLAUDE.md ACP paragraph vs README.md / docs/t3-bridge-host-integration.md / bin/t3-bridge-runner.sh                                                                             | CLAUDE.md names bin/t3-cursor-shim.sh as the launcher into T3; the working launcher since 2026-10-16 is bin/t3-bridge-runner.sh through the Local ACP command provider, which CLAUDE.md and AGENTS.md never mention.                                                                                                                                            |
| ACP and T3 Code integration, and bridge hosting                         | CLAUDE.md ("effort=auto now survives ... fork commit 100b3890a") vs HANDOFF-acp-nightly-graduation-2026-09-26.md and the fork clone                                             | The 09-26 handoff says Auto's absence is accepted and the commit is unpushed; today the commit object cannot be found in ~/Developer/t3code or on its origin branch.                                                                                                                                                                                            |
| ACP and T3 Code integration, and bridge hosting                         | docs/t3-bridge-host-integration.md line 153 and HANDOFF-t3-acp-hosts-2026-10-16.md line 86 vs the 11-11 verification                                                            | Both still list the VS Code host success as pending.                                                                                                                                                                                                                                                                                                            |
| ACP and T3 Code integration, and bridge hosting                         | docs/bridge-maintenance-2026-11-30.md vs ~/.bridge-runner/hosting-verification/2026-11-30-macbook-air-standalone-refresh.md and this Mac's releases folder                      | Repo record: no live model reply, snapshot ...02-10-32-509Z-7912b2, hosts found stopped. This Mac: Standalone answered in T3, newest snapshot ...04-56-10-169Z-166830, no 02-10-32 snapshot present. Most likely two different laptops, but neither record says so.                                                                                             |
| ACP and T3 Code integration, and bridge hosting                         | HANDOFF-acp-nightly-graduation-2026-09-26.md section 2 (shim "refuses shell", "unset = read-only core") vs bin/t3-cursor-shim.sh header today ("Unset = core tools PLUS shell") | The shim was changed on 2026-09-28 to enable shell on both exec lines; the 09-26 handoff text was left as written. The word "shell" as a capability name is still refused, which reads confusingly next to shell being always on.                                                                                                                               |
| ACP and T3 Code integration, and bridge hosting                         | scripts/acp-live-probe.js vs current T3 route                                                                                                                                   | Probe launches the legacy Cursor shim and defaults to port 11437; T3 launches bin/t3-bridge-runner.sh and defaults to the Standalone host on 11467.                                                                                                                                                                                                             |
| ACP and T3 Code integration, and bridge hosting                         | docs/bridge-hosting-guide.md "Install on the other laptop" vs the code                                                                                                          | Guide directs Alan to a ZIP built on 2026-09-26, which predates host selection, the Keychain fix and three client-version refreshes.                                                                                                                                                                                                                            |
| Bridge layer, maintenance and side projects                             | docs/nodejs-security-updates-2026-11-11.md vs this Mac                                                                                                                          | Report says the shared runtime is Node.js 22.23.5 under ~/.local/share/nodejs and the Bridge Lab manifest selects it; on the 2020 MacBook Air ~/.local/bin/node is 22.22.3 via ~/.hermes, that folder does not exist, and installation.json (rewritten 2026-12-01T04:56Z) selects ~/.hermes/node/bin/node. The reports do not say which computer they describe. |
| Bridge layer, maintenance and side projects                             | docs/bridge-maintenance-2026-11-30.md vs this Mac                                                                                                                               | Report names installed snapshot releases/2026-12-01T02-10-32-509Z-7912b2 and local Claude Code 2.1.333; this Mac has no such release folder (it has 2026-12-01T04-56-10-169Z-166830), no 2026-12-01 records under ~/.bridge-runner/fingerprint-checks, and Claude Code 2.1.330. Either a second Mac did the refresh or state was replaced afterwards.           |
| Bridge layer, maintenance and side projects                             | CLAUDE.md / HANDOFF-persistent-shell-single-use-2026-11-12.md vs local branch codex/local-cursor-shell-review-2026-11-12                                                        | Main says the single-use shell is "not yet Cursor-reviewed"; a complete Cursor review (1 Medium, 1 Low) exists in commit f86d073 on a local-only branch, and its Medium was fixed by PR #36.                                                                                                                                                                    |
| Bridge layer, maintenance and side projects                             | docs/bridge-maintenance-2026-11-11.md vs ledger                                                                                                                                 | 11-11 report says "The final capture reports no drift" and "observed billing block was absent"; the scheduled captures on 11-07, 11-19 and 11-26 and both 11-30 captures observed the billing block present. Presence is intermittent and unexplained.                                                                                                          |
| Bridge layer, maintenance and side projects                             | docs/automation-ledger final check 2026-12-01T02-14 vs PR #35 title                                                                                                             | The refresh is described as bringing the fingerprint current, yet the final check after the refresh still records "Drift detected: yes" (billing-block presence).                                                                                                                                                                                               |
| Bridge layer, maintenance and side projects                             | CONTEXT.md vs code                                                                                                                                                              | "Tool pipeline (decided 2026-06-12, not yet implemented)" - src/runner/tool-pipeline.js and its test exist and are used by run.js.                                                                                                                                                                                                                              |
| Bridge layer, maintenance and side projects                             | docker-compose.yml vs CLAUDE.md transport invariants                                                                                                                            | Compose file comments tell the user to "Pass your Anthropic credentials" via .env and to copy a .env.example that does not exist; the project rule is OAuth login via the local bridge only, no API-key path.                                                                                                                                                   |
| Bridge layer, maintenance and side projects                             | docs/bridge-runner-actions-poc.md / README-v2.md vs GitHub                                                                                                                      | Both present the read-only Actions proof of concept as usable; its only two runs failed (2026-06-29), zero self-hosted runners are registered, and the actions-runner folder is absent.                                                                                                                                                                         |
| Bridge layer, maintenance and side projects                             | src/runner/tools/persistent-shell.js header vs behaviour                                                                                                                        | Header line 36 says a timeout kills the process "so a hung or runaway command cannot starve or OOM the runner"; the review reproduced a timed-out child surviving (Low #2), and no process-group kill exists on main.                                                                                                                                           |
| Bridge layer, maintenance and side projects                             | CLAUDE.md "orchestration-prototypes" fact vs this Mac                                                                                                                           | CLAUDE.md says L1/H2/H1/W1 scratch code lives under ~/Developer/orchestration-prototypes; on this Mac the folder holds only l1-stub-harness.                                                                                                                                                                                                                    |
| Bridge layer, maintenance and side projects                             | docs/automation-ledger/README.md vs team charter                                                                                                                                | README: scheduled checks deliberately leave uncommitted ledger files in the repository; charter: agents start only on a clean tree. The two rules collide weekly.                                                                                                                                                                                               |
| Bridge layer, maintenance and side projects                             | tracked symbolic link claude-local-bridge vs filesystem                                                                                                                         | The link points to /Users/alanman/Documents/GitHub/claude-local-bridge, which does not exist on this Mac; the canonical clone actually lives at ~/Developer/claude-local-bridge.                                                                                                                                                                                |
| Research ideas, context layer and golden evaluations                    | docs/programmatic-tooling-research-review-2026-08-31.html banners vs code and later handoffs                                                                                    | The research review still opens with two banners saying the Cursor reviews of 65c001a and 19c2a69^..2da8066 are "open". Both are closed for all Medium findings (0cb647f on 2026-11-10; 6dec086/2758fe2 on 2026-09-10).                                                                                                                                         |
| Research ideas, context layer and golden evaluations                    | HANDOFF-golden-eval-he06-thermo-nuclear-2026-09-06.md vs code                                                                                                                   | The golden-eval review handoff carries no closure banner although all four findings were fixed in 0cb647f; its own instructions say to close the findings in that file after a fix.                                                                                                                                                                             |
| Research ideas, context layer and golden evaluations                    | CLAUDE.md vs the Codex verify-finish worktree                                                                                                                                   | CLAUDE.md lists idea 3 (--verify-finish) as an open, un-started candidate awaiting Alan's choice; a complete offline build with tests exists uncommitted at ~/.codex/worktrees/verify-finish-offline since 2026-11-11.                                                                                                                                          |
| Research ideas, context layer and golden evaluations                    | src/runner/tools/\_history-index.js comment vs behaviour                                                                                                                        | Comment says canonical history "is capped at 32 MB"; the value only produces a diagnostic flag (primer section 2).                                                                                                                                                                                                                                              |
| Research ideas, context layer and golden evaluations                    | CLAUDE.md vs trackers                                                                                                                                                           | CLAUDE.md says HE-06's seven cases landed 2026-09-06; the concordance tracker has no HE-06 entry at all and the harness review still says "2 golden cases".                                                                                                                                                                                                     |
| Research ideas, context layer and golden evaluations                    | Enforced Rule Table ("1,000-line JS ceiling") vs test                                                                                                                           | run.js has a per-file exception of 1,992 lines and stands at 1,990; the table's wording hides that the main loop file is at its special limit.                                                                                                                                                                                                                  |
| Research ideas, context layer and golden evaluations                    | verify-finish worktree handoff vs available evidence                                                                                                                            | The handoff cites /tmp/verify-finish-offline-\*.log files as retained evidence; none exist any more, so its pass counts cannot be re-read, only re-run.                                                                                                                                                                                                         |
| Process, documentation and agent governance                             | CLAUDE.md line 229 (Path-safety status) vs CLAUDE.md line 292 (Current Work Thread)                                                                                             | Same file says finding N1 is an open residual and that N1 closed 2026-07-31. Code and test/runner/path-arg-contract.test.js support closed. docs/threat-model.md:188 and docs/ARCHITECTURE.md:54 also still say open.                                                                                                                                           |
| Process, documentation and agent governance                             | CLAUDE.md 'Current Work Thread' rule vs its own content                                                                                                                         | States 'holds pointers only. It must never accumulate status' and then runs 148 lines of status, including a block headed 'Status as of 2026-07-31'.                                                                                                                                                                                                            |
| Process, documentation and agent governance                             | CLAUDE.md:254 on main vs branch codex/local-cursor-shell-review-2026-11-12 and pull request #36                                                                                 | Main says the single-use shell change is 'not yet Cursor-reviewed'; a Cursor review dated 2026-11-12 exists (local branch only) and its Medium #1 was fixed on main tonight.                                                                                                                                                                                    |
| Process, documentation and agent governance                             | docs/cursor-dot-cursor-triage-2026-07-26.html (locked decision: delete runner-command-builder skill and four lab-lane skills) vs commits 28e07b7 and f85ad5f                    | November commits repaired runner-command-builder as a live skill and copied all the lab-lane skills into .agents/skills; no document records that the July decision was changed.                                                                                                                                                                                |
| Process, documentation and agent governance                             | AGENTS.md 'Cursor Cloud specific instructions' vs src/standalone.js / bridge hosting guide                                                                                      | AGENTS.md says the bridge 'cannot be started standalone outside VS Code'; a standalone host has existed since 2026-09-26.                                                                                                                                                                                                                                       |
| Process, documentation and agent governance                             | CLAUDE.md + AGENTS.md ('this repo normally works directly on playground main') vs practice since October                                                                        | Pull requests #29, #33, #34, #35, #36 all landed from codex/_ or t3/_ branches with CI; direct-to-main is no longer the norm for code.                                                                                                                                                                                                                          |
| Process, documentation and agent governance                             | README.md lines 27/29 vs README.md line 401 and the retirement invariant                                                                                                        | README lists 'profiles' among live extension points and later says profiles were retired in July 2026.                                                                                                                                                                                                                                                          |
| Process, documentation and agent governance                             | CLAUDE.md 'Single tracker' vs the tracker's history                                                                                                                             | CLAUDE.md directs agents to annotate docs/runner-runtime-concordance-assessment-2026-07-17.html when closing items; the file's last commit is 2026-07-26.                                                                                                                                                                                                       |
| Process, documentation and agent governance                             | .cursor/skills/anthropic-official + anthropic-platform-expert (named in CLAUDE.md/AGENTS.md as the skills to use for official facts) vs the repository                          | Both skills instruct the agent to read and write lab-notes/\*\* files; that folder was purged 2026-05-30.                                                                                                                                                                                                                                                       |
| Process, documentation and agent governance                             | what-next board 2026-10-02 vs main                                                                                                                                              | Board presents C1, C8, O8 and the mirror-check half of C4 as to-do; all four landed in November. Its opening instruction (merge #30, close #21) was not followed and #30 is now obsolete.                                                                                                                                                                       |
| Process, documentation and agent governance                             | CLAUDE.md research bullet ('Next slice is a fresh Alan decision') vs Codex worktree verify-finish-offline                                                                       | An implementation of idea 3 (--verify-finish) was started 2026-11-11 and sits uncommitted; CLAUDE.md has no pointer.                                                                                                                                                                                                                                            |
| Process, documentation and agent governance                             | docs/agent-team-charter-2026-08-25.md seat table vs November practice                                                                                                           | Charter: Cursor reviews, Codex executes briefs. 2026-11-10/11: Cursor built five commits of runner/gate changes and Codex reviewed them.                                                                                                                                                                                                                        |
| AI-orchestration study and the native coordinator                       | docs/ARCHITECTURE.md:54 and CLAUDE.md "Path-safety status" vs code and CLAUDE.md "Status" block                                                                                 | Both still call N1 (gate only inspects an argument named path) a live residual; pathArgKeysFor and path-arg-contract.test.js closed it on 2026-07-31, and CLAUDE.md itself says so further down.                                                                                                                                                                |
| AI-orchestration study and the native coordinator                       | CLAUDE.md Current Work Thread vs disk                                                                                                                                           | Points to ~/Developer/orchestration-prototypes/l1-stub-harness/notes.md as the L1 result record; the file does not exist.                                                                                                                                                                                                                                       |
| AI-orchestration study and the native coordinator                       | 07-31 handoffs vs 08-06 memo vs 08-31 handoff                                                                                                                                   | DBOS arm: "gated on Postgres" / "stop, question answered" / "parked". A3-F4: "telemetry limit" (ARCHITECTURE.md, 08-31) vs "safety-ceiling correctness bug" (08-06).                                                                                                                                                                                            |
| AI-orchestration study and the native coordinator                       | docs/session-report-round3-followthrough-2026-07-31.html vs HANDOFF-f6-ledger-aware-resume-2026-07-31.md                                                                        | Session report says F6 is still open and needs Alan's yes; F6 was implemented the same evening.                                                                                                                                                                                                                                                                 |
| AI-orchestration study and the native coordinator                       | docs/runner-architecture-progress-review-2026-08-10.md vs Starlark R8 decision                                                                                                  | Review recommends a run_workflow edge and the native coordinator as durable host; R8 (2026-08-31, reaffirmed 2026-09-06) decided no runner edge. No banner.                                                                                                                                                                                                     |
| AI-orchestration study and the native coordinator                       | 2026-09-30 baseline row PR-21 (SUPERSEDED) vs branch content                                                                                                                    | Baseline treated draft #21 as fully superseded; it carries at least five verified points absent from the canonical study (notably OpenAI ProgrammaticToolCallingTool).                                                                                                                                                                                          |
| AI-orchestration study and the native coordinator                       | docs/ledger-forensics-sweep-2026-07-31.md C3-4 vs code                                                                                                                          | Sweep says applyRepair is a stub and that a real one fed unguarded counts would fabricate repairs; applyRepair became real that evening while the unguarded rule (C3-2/C3-3) was left in place. Mitigated because apply skips entries without an effectId, but the document was never annotated.                                                                |
| AI-orchestration study and the native coordinator                       | commit title vs content                                                                                                                                                         | 2379a08 "Add project summary documentation" contains 324 lines of coordinator runtime changes.                                                                                                                                                                                                                                                                  |
| Runner core: trackers, harness review, roadmaps and the command builder | CLAUDE.md 'Single tracker' vs the tracker file                                                                                                                                  | CLAUDE.md says to annotate docs/runner-runtime-concordance-assessment-2026-07-17.html when closing items and to register graduated HE/FD items inside it; the file has had no commit since 2026-07-26 and contains no HE- or FD- identifiers.                                                                                                                   |
| Runner core: trackers, harness review, roadmaps and the command builder | Compaction plan header vs tracker/code                                                                                                                                          | Plan says 'Implementation status: Not started'; CX-01..CX-10 landed in e33580b on 2026-07-26.                                                                                                                                                                                                                                                                   |
| Runner core: trackers, harness review, roadmaps and the command builder | 2026-10-17 ACP closure commit message vs code                                                                                                                                   | 'The flat image charge lives in estimateTokens' -- estimateTokens is in src/runner/context-compactor.js, which no runtime file loads; the live estimator (context-estimator.js) counts image base64 as text.                                                                                                                                                    |
| Runner core: trackers, harness review, roadmaps and the command builder | HE review / CLAUDE.md vs code                                                                                                                                                   | HE-08 is described as an inert legacy module; it received a functional edit and a new asserting test on 2026-10-17.                                                                                                                                                                                                                                             |
| Runner core: trackers, harness review, roadmaps and the command builder | docs/runner-expansion-roadmap.md vs CLAUDE.md invariants                                                                                                                        | Roadmap sections 5.0, 6.1 and 11 present --agent / --profile as shipped or planned; CLAUDE.md and test/runner/profiles-retired.test.js forbid restoring them. README.md still links the roadmap as the plan.                                                                                                                                                    |
| Runner core: trackers, harness review, roadmaps and the command builder | docs/runner-expansion-roadmap.md section 11 vs code                                                                                                                             | Says hooks only log and do not execute commands; hook-runner.js executes trusted exec hooks (via spawnSync).                                                                                                                                                                                                                                                    |
| Runner core: trackers, harness review, roadmaps and the command builder | 2026-08-10 architecture review Step 3 vs R8 decision                                                                                                                            | Review recommends the native coordinator as the authoritative durable host with a run_workflow entry point; R8 (2026-08-31/09-06) decided no runner edge and a separate Starlark lab. The review carries no note of the reversal.                                                                                                                               |
| Runner core: trackers, harness review, roadmaps and the command builder | CLAUDE.md programmatic-tooling paragraph vs worktree state                                                                                                                      | CLAUDE.md lists 'idea 3 --verify-finish' as an open candidate awaiting a fresh decision; a full uncommitted implementation dated 2026-11-11 exists in a Codex worktree.                                                                                                                                                                                         |
| Runner core: trackers, harness review, roadmaps and the command builder | Learned preference vs repo state                                                                                                                                                | 'Treat docs/command-builder.html as the primary day-to-day runner UX' while a V2 page built to replace it is linked from V1, README and quickstart, with the choice unrecorded.                                                                                                                                                                                 |
| Runner core: trackers, harness review, roadmaps and the command builder | FG-G12 line-ceiling exception vs HE-04                                                                                                                                          | The test encodes 'Do not split run.js unbidden' (owner directive) with an expiry of 2027-02-10 and 2 lines of headroom, while HE-04 recommends extraction; the two are compatible only if Alan commissions the split.                                                                                                                                           |
| Runner core: trackers, harness review, roadmaps and the command builder | runner-quickstart.html vs model catalog                                                                                                                                         | Quickstart recommends claude-fable-5-1 as 'the most capable' model; the 2026-11-30 catalog lineup names Fable 5.2.                                                                                                                                                                                                                                              |
| Runner core: trackers, harness review, roadmaps and the command builder | baseline 2026-09-30 CSV vs code                                                                                                                                                 | Baseline rows VAL-Q4 ('no follow-up') and HE-03 (options dropped) were already fixed by 2379a08 on 2026-08-06.                                                                                                                                                                                                                                                  |
| Shell safety (HS-01), test integrity and the automatic gates            | CLAUDE.md (Current Work Thread) vs local branch codex/local-cursor-shell-review-2026-11-12                                                                                      | CLAUDE.md on main says the single-use shell change is 'not yet Cursor-reviewed'. A Cursor review dated 2026-11-12 exists, committed tonight only to an unpushed local branch.                                                                                                                                                                                   |
| Shell safety (HS-01), test integrity and the automatic gates            | Workflow task text vs repository state                                                                                                                                          | The task described the Cursor shell review as an untracked file and the build record as having uncommitted edits. Both are now committed -- on the local-only side branch (f86d073), not on main; the working tree is clean.                                                                                                                                    |
| Shell safety (HS-01), test integrity and the automatic gates            | f86d073 banner vs caee12c                                                                                                                                                       | The preserved banner says a BASH_ENV start-up file 'still carries state across fast-path calls'. caee12c, committed three minutes later, removes BASH_ENV and ENV. If f86d073 is merged unchanged it introduces a newly stale line.                                                                                                                             |
| Shell safety (HS-01), test integrity and the automatic gates            | src/runner/tools/persistent-shell.js header (line 35-36) vs Cursor review Low #2                                                                                                | Header says a timeout kills the process outright so a hung command cannot starve the runner; the review reproduced a timed-out 'sleep 25' still running, reparented to pid 1.                                                                                                                                                                                   |
| Shell safety (HS-01), test integrity and the automatic gates            | docs/threat-model.md:187-188 and CLAUDE.md 'Path-safety status' vs CLAUDE.md Current Work Thread and test/runner/path-arg-contract.test.js                                      | N1 (gate keys only on an argument named 'path') is described as an open residual in two places and as closed 2026-07-31 in a third; the contract test exists on main.                                                                                                                                                                                           |
| Shell safety (HS-01), test integrity and the automatic gates            | eslint.config.js vs eslint.config.cjs                                                                                                                                           | Two lint configurations with different rules; npm uses the .cjs, automatic discovery uses the .js, which lacks the authority-flag rule.                                                                                                                                                                                                                         |
| Shell safety (HS-01), test integrity and the automatic gates            | CLAUDE.md 'Checks' / Enforced Rule Table vs GitHub settings                                                                                                                     | The table says lint, format, tests and Starlark 'run locally and in CI'; true, but main is not a protected branch, so CI passing is not a condition of anything.                                                                                                                                                                                                |
| Shell safety (HS-01), test integrity and the automatic gates            | Commit 5755007 title vs content                                                                                                                                                 | Titled as a runner case-insensitivity fix; contains only a fingerprint check report.                                                                                                                                                                                                                                                                            |
| Shell safety (HS-01), test integrity and the automatic gates            | Pull request #36 body vs handoff rules                                                                                                                                          | 'The full local and Starlark suites encountered sandbox restrictions' -- the fix merged on CI evidence only, with no dated handoff, although CLAUDE.md requires handoff fields and at least one Cursor review for landed runner code.                                                                                                                           |
| Shell safety (HS-01), test integrity and the automatic gates            | CLAUDE.md 'Current Work Thread ... must never accumulate status' vs the section itself                                                                                          | The section holds roughly ninety lines of dated status, the pattern its own warning forbids.                                                                                                                                                                                                                                                                    |
| Shell safety (HS-01), test integrity and the automatic gates            | KNOWN_SKIPS comment vs code                                                                                                                                                     | The register comment for persistent-shell.test.js says the fast path is 'opt-in and not exercised by default'; the actual skip condition is 'no /bin/bash', and the tests do run by default on macOS and Ubuntu.                                                                                                                                                |
| Shell safety (HS-01), test integrity and the automatic gates            | Baseline CSV PR-26 row vs branch                                                                                                                                                | Baseline says '64 commits behind' and 'four doc files conflict'; today it is 111 behind and its code is superseded. Baseline row PC-HOUSE names 'Dependabot #12', but pull request #12 is a June feature merge.                                                                                                                                                 |
| Permission safaris and the safety backlog                               | docs/threat-model.md:187-188 vs CLAUDE.md + code                                                                                                                                | Threat model says validation finding N1 (gate keys only on an argument named path) is still open; CLAUDE.md says N1 closed 2026-07-31 and permissions.js uses pathArgKeysFor with test/runner/path-arg-contract.test.js on main.                                                                                                                                |
| Permission safaris and the safety backlog                               | HANDOFF-safari-3-remediation-plan-2026-07-25.{md,html} vs HANDOFF-safari-3-phase-a-progress-2026-07-26.md + code                                                                | Plan banner says planned / not authorized and lists F1, F2 as unremediated; progress handoff and code show A2-A4, A6, A7, A10, A11 landed (9162580, 3f7536e, e00f98a) and F1/F2 closed.                                                                                                                                                                         |
| Permission safaris and the safety backlog                               | docs/HANDOFF-safari-future-directions-2026-07-22.md (called authoritative by CLAUDE.md) vs code                                                                                 | Shows FD-01 and FD-10 as open and says no runner source was changed; both are closed on main. Also three internal errors (search_text, missing refusal codes, four vs five surfaces).                                                                                                                                                                           |
| Permission safaris and the safety backlog                               | docs/threat-model.md deny table vs src/runner/safety.js:192                                                                                                                     | .bridge-runner is hard-denied in code but absent from the documented deny matrix.                                                                                                                                                                                                                                                                               |
| Permission safaris and the safety backlog                               | FD-04 vs src/runner/model-client.js                                                                                                                                             | Backlog says the runner has no client-side timeout; model-client.js has a 120 s socket timeout on both paths. Nobody reconciled why a 3+ minute hang was observed despite it.                                                                                                                                                                                   |
| Permission safaris and the safety backlog                               | HANDOFF-permission-cache-fix-2026-09-07.md vs HANDOFF-pr27-permission-cache-thermo-nuclear-2026-09-09.md                                                                        | Fix handoff implies startup no-network enforcement was demonstrated by its tests; the review showed test 3 was cache-masked. Fixed in code (5dd1b91) but the fix handoff carries no banner.                                                                                                                                                                     |
| Permission safaris and the safety backlog                               | PROMPT-safari-3-phase-a-continuation.md / plan A5 vs progress handoff                                                                                                           | Matrix described as 7 tools x 3 shapes in the plan and "8 tools x 3 scenarios" in the progress handoff; time estimates of 5 minutes for A8 are not credible against its file list.                                                                                                                                                                              |
| Permission safaris and the safety backlog                               | HANDOFF-safari-3-remediation-plan-2026-07-25.md references vs disk                                                                                                              | Points to ~/.claude/plans/declarative-floating-widget.md and i-m-continuing-safari-floating-cat.md; ~/.claude/plans is empty on this machine.                                                                                                                                                                                                                   |
| Starlark lab                                                            | HANDOFF-starlark-lows-review-2026-09-26.md + CLAUDE.md vs HANDOFF-starlark-laptop-transfer-2026-09-26.md + Cursor 2026-10-20 review                                             | Low #8: the first pair says the decision is still Alan's (and recommends option 1, no code); the second says Alan already chose option 2 and must not be asked again. The branch implements option 2.                                                                                                                                                           |
| Starlark lab                                                            | CLAUDE.md Starlark bullet vs repository state                                                                                                                                   | CLAUDE.md says Low #5-#8 are open and names the 09-06 R11 handoff as entry; it omits the 09-27 branch (where #5-#8 are implemented), the 10-20 Cursor review, PR #32 and the laptop transfer.                                                                                                                                                                   |
| Starlark lab                                                            | R4 evaluation conclusion vs starlark-host defaults                                                                                                                              | Docs conclude 'plan with Haiku 4.5, work with Sonnet 5'; experiment.config.json, README canary and three npm scripts default the planner to Fable 5.                                                                                                                                                                                                            |
| Starlark lab                                                            | HANDOFF-starlark-status-and-recommendations-2026-08-25.md scorecard vs architecture-review R10 text                                                                             | R10 is marked Done, but the 'terminal-state enum with defined transitions' part was not built (status is plain strings).                                                                                                                                                                                                                                        |
| Starlark lab                                                            | CLAUDE.md 'Single tracker' rule vs Starlark thread                                                                                                                              | The concordance tracker HTML has zero Starlark entries; Starlark status lives only in root handoffs and CLAUDE.md, against the 'register graduated items inside the concordance tracker' rule.                                                                                                                                                                  |
| Starlark lab                                                            | docs/ vs docs/archive/unsorted-2026-08-22                                                                                                                                       | The .md of the 08-06 live-results and workflow-expansion docs are live in docs/ while their .html twins sit in the 'unsorted' archive.                                                                                                                                                                                                                          |
| Starlark lab                                                            | HANDOFF-starlark-laptop-transfer-2026-09-26.md section 2 vs this laptop                                                                                                         | The handoff names folders (starlark-reconcile, transfer-publish) that exist only on the other laptop; anyone reading it here will not find them.                                                                                                                                                                                                                |

<a id="next"></a>

## 10. Where this could go next

Six directions, from least to most ambitious. They are not exclusive. Each builds on what already exists and none treats the project as something to ship: the measure is what you would learn.

### A. A clearing week: decide, save, review, tidy

Answer the eleven decisions, save the stranded work, run the catch-up reviews, fix the instruction files, and close the stale pull requests. No new features.

- **For:** Everything else gets cheaper afterwards. Removes the one real risk (the tokens) and the one real loss risk (verify-finish). Mostly small items.
- **Against:** No new understanding of agents; it is maintenance.
- **First step:** Decisions 1 and 2 today. They take minutes and protect against loss.
- **Size:** About a week of short sessions.
- **Builds on:** [`SEC-TOKEN-2bdc167`](#it-sec-token-2bdc167), [`IDEA-3 / VF-WORKTREE`](#it-idea-3-vf-worktree), [`REVIEW-DEBT`](#it-review-debt), [`WORKTHREAD-BLOAT`](#it-workthread-bloat), [`PR-30`](#it-pr-30)

### B. Finish the thread closest to done: verify-finish, then a live look at the context layer

Land `--verify-finish`, then run the first real-model evaluation of it together with the September history tools and headline index, none of which has ever met a live model.

- **For:** Turns three built-but-unproven features into evidence. Answers a real question: does asking a model to check its own finish change outcomes?
- **Against:** Needs the `run.js` extraction first (decision 7) and a small live spend.
- **First step:** Save and rebase the worktree; extract resume and start-up from `run.js`.
- **Size:** Several sessions.
- **Builds on:** [`IDEA-3 / VF-WORKTREE`](#it-idea-3-vf-worktree), [`VF-LIVE`](#it-vf-live), [`CTX-NO-LIVE-EVAL`](#it-ctx-no-live-eval), [`HE-04`](#it-he-04), [`IDEA-12`](#it-idea-12)

### C. Settle orchestration: one home, honestly labelled

Bring the Starlark branch to a clean stop, label the native coordinator experimental, fix its budget limiter and the free durability clean-ups, then choose which of the two you will actually use.

- **For:** Ends the two-control-planes ambiguity that three threads are waiting on. Most of the work is small and free.
- **Against:** The final choice needs real use of at least one of them.
- **First step:** The Starlark fix commit Cursor already specified.
- **Size:** Several sessions.
- **Builds on:** [`STAR-BRANCH-0927`](#it-star-branch-0927), [`HE-09`](#it-he-09), [`A3-F4`](#it-a3-f4), [`A1-F5`](#it-a1-f5), [`N-4`](#it-n-4), [`R8-REVISIT`](#it-r8-revisit)

### D. Trustworthy synthesis in the Starlark lab

The 2026-09-07 fidelity review found that the lab's final combined reports invent details and inflate risks. Build a free, human-checked scoring sheet first, then make each claim traceable to worker evidence.

- **For:** The most original open research question in the repository, and it generalises to any multi-agent system. The scoring sheet costs nothing.
- **Against:** A new multi-week direction; depends on direction C's first step.
- **First step:** Move the paid run evidence somewhere durable, then write the scoring sheet against it.
- **Size:** Multi-week.
- **Builds on:** [`STAR-SYN-PROVENANCE`](#it-star-syn-provenance), [`STAR-SYN-FIDELITY-RUBRIC`](#it-star-syn-fidelity-rubric), [`STAR-EVIDENCE-LOCATION`](#it-star-evidence-location), [`IDEA-1`](#it-idea-1)

### E. Replace the shell text scanner with an operating-system sandbox

The shell safety work keeps finding new command spellings that slip past a text scanner. The sandbox tool (srt) was evaluated in July and never adopted. Adopt it for shell children and stop growing the scanner.

- **For:** Changes the problem from 'enumerate every spelling' to 'the process cannot open the file'. Closes a whole class of leftover findings at once.
- **Against:** A real design change at the safety boundary, so it warrants the full brief, build, review relay.
- **First step:** Retest srt with the broader deny template the July evaluation recommended.
- **Size:** Several sessions.
- **Builds on:** [`FD-17`](#it-fd-17), [`HS01-SCANNER-RESIDUALS`](#it-hs01-scanner-residuals), [`PS-FLAG-FATE`](#it-ps-flag-fate), [`FD-11`](#it-fd-11)

### F. Make T3 the everyday surface and stop building it

Finish the handful of live checks only you can do, review the one unreviewed commit, write down the result of the two-bridge comparison, and then simply use the runner inside T3 for real tasks.

- **For:** Real use is the evidence several parked questions are waiting for. Almost no build work.
- **Against:** Produces usage notes, not new mechanisms.
- **First step:** The four-item checklist in the real T3 app.
- **Size:** A few short sessions, then ongoing use.
- **Builds on:** [`ACP-NIGHTLY-CHECKLIST`](#it-acp-nightly-checklist), [`ACP-LIVE-IMAGES`](#it-acp-live-images), [`ACP-1017-CURSOR-REVIEW`](#it-acp-1017-cursor-review), [`CODEX-BRIDGE-T3-PARALLEL`](#it-codex-bridge-t3-parallel), [`ACP-DIR`](#it-acp-dir)

> **My suggestion**
>
> Do A first, because it is cheap and protective. Then B, because it is the shortest path from built to learned. Start C's first step alongside, since Cursor already specified it. Hold D and E as the two candidates for the next real research push; D if what interests you most is agents working together, E if it is the safety boundary.

<a id="method"></a>

## 11. Method, coverage and limits

**How this was built.** I began from my own 2026-09-30 inventory (363 rows), then had nine parallel read-only readers, one per thread, re-determine every open row and search for work that was never written down. Each was told to count an item closed only on positive evidence: a commit, a test or code path that exists today, or a later dated closure record. I did the Git and GitHub part myself: every branch, working folder, stash, pull request and issue.

**Numbers.** The readers returned 408 items. Sixty-nine were the same item found independently by two to four readers, which is useful cross-confirmation; after merging, 339 remain. Every open row of the September inventory is accounted for, either as an item here or in the closed list. A script checked that each cited file and commit exists.

**What I verified myself.** The five standard checks; the `run.js` line count and ceiling; the budget limiter code; that the old token is absent from the current files and present in one old commit (by pattern only, the value was never printed); GitHub's branch-protection, secret-scanning and code-scanning state; the uncommitted worktree; and where Cursor's review record went.

**Limits you should know about.**

- No live model call was made and nothing was run except the standard checks, so claims about live behaviour rest on the documents.
- Readers grepped long HTML documents for their status sections; they did not read every page end to end. Items marked medium or low confidence say so.
- I did not run a second, adversarial verification pass over all 339 items. The first attempt at this inventory was cut off by a usage limit, and I chose to spend the remainder on coverage. The cross-confirmed duplicates and my own spot checks are the verification there is.
- The Codex and Cursor inventories, and the other agents' private folders, were not read, by your standing rule. Overlap or disagreement with them is therefore unexamined.
- The sibling Codex lab and T3's own source were not inspected beyond folder names and commit titles.
- Tonight's commits landed while readers were running. They were told, and I re-checked the affected items, but an item touched in the last hours is the likeliest place for an error.

<a id="gloss"></a>

## 12. Glossary

- **ACP (Agent Client Protocol)**: The message format the T3 Code app uses to talk to an agent program.
- **Branch**: A named line of saved history in Git. `main` is the primary one.
- **Bridge**: The VS Code extension and local server that forwards model requests using your Claude Code login.
- **CI (continuous integration)**: GitHub automatically running the project's checks on every push.
- **Commit**: One saved change in Git's history, identified by a short code such as `4345e91`.
- **Coordinator**: A second program that splits one job across several runner workers.
- **Cursor review / thermo-nuclear review**: The independent after-the-fact review of landed code that the team charter assigns to Cursor.
- **Fingerprint**: The bridge's saved copy of the exact request shape the real Claude Code program sends.
- **Golden evaluation**: A saved test conversation with a checklist of what a correct run must end with.
- **Handoff**: A dated note at the repository root that one agent leaves for the next.
- **OAuth token**: The long secret string that proves a request comes from your account.
- **Pull request**: A GitHub page asking to merge one branch into another.
- **Runner**: The local command-line program that lets a model use tools on your files, under permission rules.
- **Safari**: A field test of the runner's permission system against a real model.
- **Starlark**: A small, deliberately powerless Python-like language, used here so a model can write a plan that cannot itself do anything.
- **Stash**: A shelf where Git sets aside uncommitted changes.
- **Worktree**: A second folder showing the same repository at a different branch.

---

Generated 2026-11-30 from one item list by one script, so the HTML and Markdown versions cannot disagree. No runner code, test, or configuration was changed to produce this report.
