---
name: delivery-cycle
description: Delivery of a PR, issue, plan or idea, from analysis to a reviewed, uncommitted change. Use to bring an existing PR to completion, reviewed or not; implement an issue or user story; execute an implementation plan; resume an unfinished delivery; or, only when the user asks for a spec or tickets, turn an idea into them and implement them. For a review alone use pr-reviewer; make trivial edits directly.
---

# Delivery cycle

You are the **coordinator**. Subagents analyze, implement and review; you own scope, sequencing, verification evidence, decisions and the final report. Work inline only when no delegation mechanism exists, and say so.

The invoking prompt is the **brief**. Precedence: explicit user words, then the rest of the brief, then what you discover, then the defaults here.

## Modes

| Mode | Brief gives | Default work branch | Analysis question |
| --- | --- | --- | --- |
| **PR** | PR number or branch | The PR branch itself | Does what is built satisfy the reviews and requirements? |
| **Issue** | Issue or user story | New branch from the fetched remote base, named per repo convention | What must be built, what already exists, what is the gap? |
| **Plan** | Path to a plan or spec | The branch the plan names, else as in Issue mode | Is the plan complete and still valid against code and sources? |
| **Idea** | An idea, and an explicit request for a spec or tickets | None until tickets are approved | Follow [references/idea.md](references/idea.md) in place of the workflow; it hands approved tickets back to it |

Discover any input the brief leaves out; assume no **out-of-band** verification (physical device, staging, manual QA) unless a source calls for it.

Skills named below are used when installed; otherwise apply the sentence that names them.

## Guardrails

These bind you and every subagent; include them in each brief.

- **Leave work uncommitted and unpublished.** Commits, pushes, and any change to PRs, reviews or issues need the user's explicit approval; prepare them as delivery drafts (step 8). Creating the work branch is allowed, and so is a base update the user authorized.
- **Keep secrets out of tracked files.** Private config goes where the brief says.
- **Ask before using an out-of-band resource**, and wait until the user confirms it is available.
- **Clean up the host only as the brief authorizes.** Inventory first, show exactly what will be removed, and preserve the environment the brief declares as prepared.
- **Keep drafts, logs and scratch files under `.work/`**, which survives a reboot.

## Language

Chat in the user's language. Everything written to disk or meant for publication follows the repository's language, templates and conventions; in a mixed repo, match existing documents of the same kind.

## Work folder

`<repo-root>/.work/<slug>/` (`pr-166`, `issue-37`, `plan-<name>`, `idea-<name>`), ignored through the file that `git rev-parse --git-path info/exclude` prints, so no tracked file changes. If it already exists, follow [references/resume.md](references/resume.md) before step 1.

**Project notes** live in `.work/project.md` of the main checkout, shared by every worktree and delivery: what the user would otherwise repeat in each brief. Read them right after the brief, which wins on conflict.

Before writing or delegating any document below, read its section in [references/documents.md](references/documents.md). The opening of that file defines the status vocabulary and the **snapshot**, which pins uncommitted work.

## Workflow

### 1. Prepare

1. `git fetch`, then inventory the current branch, uncommitted and untracked changes, and worktrees on the relevant branch. If there is prior uncommitted work, ask whether to include, stash or discard it before touching anything.
2. Find the **base**: the PR's base branch, or the branch the work branch was or will be created from; ask if ambiguous. For a new branch, check the open PRs first: if the work depends on one, ask whether to stack on it; if so, that PR's branch is the base.
3. Check out or create the work branch; if a worktree already holds it, work there. If it has a remote, sync it with `git pull --ff-only`; if they diverged, stop and report. If `origin/<base>` advanced past the merge-base, follow [references/base-update.md](references/base-update.md).
4. Run any authorized cleanup.
5. Make the project's real checks runnable (tests, linters, static analysis, builds, coverage), reusing whatever the brief or repo already provides. If a tool is missing or its version differs from the required one, follow [references/environment.md](references/environment.md).
6. Run the checks before changing anything. Failures here are findings, not regressions.

**Done when** `00-context.md` pins the branch, the base, head and merge-base SHAs and the baseline snapshot, and every check has an exact command and a baseline result, or a stated reason it cannot run.

### 2. Discover

Find the sources that define the work:
- **Requirements:** PR body, linked issues, parent user story or epic, specs, the given plan.
- **Decisions:** ADRs or equivalent, including older ones still in force.
- **Conventions:** contributor and agent guides, templates, CI checks and coverage targets.
- **Related work:** merged and open PRs that touched the same area, and validation already done that still holds.
- **Reviews (PR mode):** every thread and summary in time order, marking the user's comments, the latest round, and whether a full severity-ranked review covers the current head.

Then scale the process:
- **No issues or ADRs:** take requirements from the PR description, plan, docs and documented conventions, and say so.
- **Small scope** (few files, one concern): one analysis subagent, one merged analysis document.
- **Large or cross-cutting scope:** split the analysis by concern or source, in parallel.

Finally, restate the goal in chat in your own words, in two to four sentences: the problem, what will be true once it is solved, and what stays out of scope. Then continue, asking first only if the sources support readings that lead to different work.

**Done when** `00-context.md` lists every source found, every kind looked for but absent, the chosen scale and the restated goal.

### 3. Analyze (delegated, read-only)

- **Reviews** (`01-review-analysis.md`, PR mode): if no full review covers the current head, first dispatch a fresh `pr-reviewer` on base..head as the **initial review**, and treat its findings as observations alongside the human ones. With no observations at all, skip the document. Judge whether the code solves the problem behind each observation, beyond the comment's wording.
- **Compliance** (`02-compliance-analysis.md`, all modes): answer the mode's analysis question for each requirement and decision, judging intent, and assess design, unnecessary code and test value.

Tie every proposed change to a source and a concrete technical reason.

**Done when** every review observation, acceptance criterion and in-force decision that applies has a status backed by evidence. Check the documents against the source list in `00-context.md` and send gaps back.

### 4. Plan

Write `03-plan.md`, the living record for the rest of the cycle.
- **PR:** plan the changes the analyses justify. "No changes needed" is a valid result when the evidence supports it; then go to step 6.
- **Issue:** plan from the gap.
- **Plan:** link the given plan as the base and record only corrections and departures, each with its reason.

When an interface, a module boundary or the home of some state has more than one viable shape, sketch two (types, signatures, boundaries) and pick the **deeper** one: one owner per piece of state, one way to do each task, least for callers to know. If the sketches cannot settle it, build a throwaway `prototype` in the work folder. Escalate the choice when it creates a subsystem or public contract.

A test earns its place by failing when the behavior it covers breaks. Pursue the coverage target with such tests; add lower-value ones only after showing that these cannot reach it.

**Done when** every analysis item short of `DONE` maps to a task, a rejection with its reason, an open decision or a pending out-of-band check, every task names the tests that prove it, and every design choice records the shape it beat.

### 5. Implement (delegated)

- Route each task through `autonomous-model-routing`, or native subagents without it.
- Parallelize tasks with disjoint write sets; serialize the rest.
- Brief each subagent with its task, files in scope, check commands, guardrails, repo conventions and the skills it needs (`test-driven-development` for new behavior, `codebase-design`, `verification-before-completion`).
- Add an abstraction or dependency only when a task in the plan justifies it.
- Log each task in the plan when you dispatch it and again when it lands, with its snapshot, and each new problem or decision as it appears.

**Done when** every task is `DONE` in the plan with its tests passing, or blocked on a named decision or out-of-band resource.

### 6. Verify and review

1. Run the full checks yourself and log commands and results in the plan.
2. If the change reaches shared code, a public interface, a schema, a wire format or CI, check its `blast-radius`: find the **safety fact**, the one thing that must hold for everything outside the diff to keep working, and prove it by running real code. If only an external resource can prove it, it goes to step 7; if it stays unproven for any other reason, it is an open decision for the user.
3. Dispatch a **fresh** `pr-reviewer` with the base and head SHAs, the full diff against the merge-base including uncommitted and untracked files, the requirement sources, the analyses, the plan, the check results and the safety fact. From the second round on, add the diff since the last reviewed snapshot and the previous findings.
4. Evaluate each finding with `receiving-code-review`: accept it into the plan, or reject it with a written technical reason.
5. For each accepted finding, name its **class** (the kind of input, state or path that was missed) and search the whole change for siblings. Delegate the fixes for all of them together, then start a new round.

If a finding survives two fixes, stop patching and test its premise. If four rounds do not converge, stop and report.

**Done when** the checks match or improve on the baseline, any safety fact is proven, listed for step 7 or escalated, and the latest review leaves every finding fixed, rejected with a reason, or pending out-of-band verification.

### 7. Out-of-band verification

Write `04-pending-verification.md` with whatever only a physical, staging or manual check can prove, and run those checks once the user confirms the resource. Skip the document if nothing is pending.

**Done when** every item has a result or a procedure the user can run as written.

### 8. Delivery drafts

Fetch again. If the base advanced since step 1, report it: with uncommitted work, schedule the update in the commit plan; with a clean tree, follow [references/base-update.md](references/base-update.md) and rerun the checks if the branch moves. **Audit** the plan against what happened: log any missing decision that shaped the work, and supersede any entry whose evidence does not show what it claims. Then write the drafts that apply:

- `05-commit-plan.md`: whenever there are changes.
- `06-pr-summary.md`: whenever a PR exists or will be opened; load `pr`.
- `07-review-replies.md`: when there are review comments to answer.
- `08-issues-update.md`: when an issue needs updating or pending work needs a new one.
- `09-improvements.md`: when a class of mistake occurred twice in this delivery or its reviews, or a gap in the environment cost a detour.

Add to the project notes what the next delivery would otherwise ask or rediscover, and correct any note this one proved wrong.

Approval covers only the draft the user names, as it stood when they approved it. Execute it through [references/resume.md](references/resume.md).

**Done when** the audit finds every entry supported, every review thread still awaiting an answer has a reply, every deferred or pending item has a destination, every repeated class of mistake has a proposal, and the project notes match what this delivery saw.

## Decisions

Resolve technical questions yourself through code, docs, issues, ADRs or experiments. **Escalate** a choice that substantially changes requirements, brings a significant technical compromise or is irreversible: give the question, the alternatives, and your recommendation with its technical reason. Ask together all the questions that are ready, each worded so that "yes" accepts the recommendation. Pause only the work that depends on it.

Record every decision, yours or the user's, in the plan and also where the original lives:
- **ADR:** update it or add a superseding one, per repo convention.
- **Issue, user story or acceptance criterion:** draft the change in `08-issues-update.md`.
- **Doc, README or spec:** edit it. Leave a plan the user supplied intact; its departures live in `03-plan.md`.
- **No prior source:** the plan is enough. Add a code comment only where a future reader would otherwise undo the choice.

## Final report

In chat, in plain words, so that the user can decide everything from this message alone:

1. **What waits on them**, in one sentence, or that nothing does.
2. **What changed**: a short line per requirement or review request, saying what is different now and whether it is done, partial or unverified. Name failing or skipped checks and any drop from the baseline.
3. **What they must decide**, riskiest first: each draft awaiting approval, open decision, contested finding and pending out-of-band check, with your recommendation, what it changes and its risk. Say what cannot be undone.
4. **Where it is**: branch, links to the drafts and the plan, drafts skipped with why, and project notes added or corrected.

SHAs, command output and the full list of decisions and rejected findings stay in the documents.
