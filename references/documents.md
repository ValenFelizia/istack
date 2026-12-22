# Work-folder documents

Lead every document with the verdict, then the evidence. Cite evidence as `file:line`, commit SHA, review/comment URL, or command + output. Separate observed facts from inferences. Use one status vocabulary across all documents, translated to the repo language:

`DONE` · `PARTIAL` · `MISSING` · `WRONG` · `N/A_OR_SUPERSEDED` · `PENDING_OUT_OF_BAND` (name the resource, e.g. `PENDING_HARDWARE_ESP32`)

**Snapshot:** a tree SHA that pins the uncommitted state without committing or touching the index. Take one after the baseline, after each task lands, before each review and when the drafts are written, with `bash <skill-dir>/scripts/snapshot.sh <slug> <label>` from the checkout. `git diff <snapshot> <snapshot>` gives the exact change between two.

## .work/project.md (project notes)
Find the main checkout with `dirname "$(git rev-parse --path-format=absolute --git-common-dir)"`. One line per note: the fact, its source (user's words, or the command that showed it) and the date. Sections: standing decisions · check restrictions and how to run them locally · prepared environment and resources to leave alone · validation already done and what would invalidate it.

Keep only what a lookup cannot answer: PR lists, branch state and file paths come from the repo each time. No secrets.

## 00-context.md
- Goal as restated to the user: problem, outcome, out of scope.
- Mode (PR / issue / plan), starting point with link or path, work branch.
- Baseline snapshot.
- Base branch, base SHA, head SHA, merge-base; base update: new relevant commits, choice, result.
- Starting state: uncommitted changes, worktrees, and what the user decided about them.
- Sources found (requirements, decisions, conventions, related work, reviews), and those looked for but absent.
- Scale chosen for the analysis, and why.
- Repo language, templates and conventions detected.
- Check commands and baseline results before any change.
- Environment: tools reused/installed, version mismatches and their decisions, cleanups done.

## 01-review-analysis.md (PR mode)
1. **Result**: two-to-four-sentence verdict + count table (`scope × status`).
2. **Scope and sources**: SHAs compared, reviews/threads read (with links), whether an initial `pr-reviewer` pass was run and why, how repeated observations across rounds were deduplicated.
3. **Findings**: one stable ID per observation (`<PR>-R01`…), kept identical in the plan and later rounds.

   | ID · severity | Origin (reviewer / initial review) | Status | Request | Evidence | Solves the real problem? | Needs out-of-band? |

   Note incomplete, wrong or over-complex parts in the evidence.
4. **Out-of-band checks**: what and why it can't be simulated.
5. **Verification run**: commands and outputs supporting the statuses.

## 02-compliance-analysis.md
1. **Executive verdict** and the verification run for this audit.
2. **Per issue / US** (acceptance criteria) and **per ADR** (decisions still in force, including older ones): requirement and intent · evidence (PR mode) or existing code and gap (issue mode) or plan coverage (plan mode) · status · alternatives with trade-offs and recommendation · deviations (justified? documented where?) · technical limitations that prevent literal compliance · tests' usefulness.
3. **Diff size breakdown** when the diff is large: lines by category (production, tests, scripts, docs) and largest files - grounds the bloat discussion in numbers.
4. **Design and bloat**: cohesion, coupling, module depth, duplication, dead or speculative code. Group proposed removals/refactors in tiers (safe now · optional structural) with estimated impact.
5. Plan mode: **plan review** - steps that are missing, obsolete, inconsistent with code/ADRs, or over-scoped.
6. **Recommended actions** checklist feeding the plan.

## 03-plan.md
Header: status (draft / approved / in progress / done), base and head refs, checks required. Plan mode: link to the original plan.

0. **Decisions**: append-only; a wrong call gets a new entry that supersedes it. Resolved ones: date, who decided (user or coordinator), outcome, rationale, evidence, where it was documented (ADR, doc, `08-issues-update.md`), and for design choices the shape that lost and why. Open ones: question, options, recommendation, why.
1. **Progress log**: checkbox per phase/task with the snapshot taken when it landed, plus the task in flight and who has it, and a dated `start` line for each agent that takes over the delivery.
2. **Tasks and routing**:

   | ID | Problem → solution, and why | Source (review ID / issue / ADR / plan step) | Files | Tests | Depends on | Parallel group | Executor + skills | Route/model | Status |

3. **Safety fact** (when step 6 calls for it): the fact, the command that proves it and its output, or `unproven` and why; risks confirmed and risks cleared, each with `file:line`.
4. **Review rounds**: `round | reviewer route | snapshot | findings | classes and siblings found | accepted | rejected (why) | checks + result`.
5. **Exit criteria**: measurable - checks at or above the baseline, coverage target, listed IDs at `DONE`, final reviewer round with no non-out-of-band findings.

## 04-pending-verification.md
Per item: ID, what, why it can't be simulated, prerequisites (device plugged, services up), exact commands, expected evidence, result (filled after running).

## Delivery drafts (05-09)
Each starts with a status line (`DRAFT` / `APPROVED` / `DONE`) and the head SHA and snapshot it describes, so a stale draft is detectable.

### 05-commit-plan.md
- Pending base update, if any: new relevant commits, conflicts, rebase or merge recommendation, and its place after the commits.
- Ordered commits: full message in the repo's convention (e.g. Conventional Commits with issue refs), files/hunks included, why it is atomic, checks expected to pass at that point.
- Exact commands to execute the plan once approved.

### 06-pr-summary.md
- Target: new PR body, replacement body for the existing PR, or comment on it.
- Content filled into the repo's PR template section by section (no empty or invented sections); without a template: summary, changes mapped to sources, closing/linked issues, verification run, pending out-of-band verification, ADR/doc updates, breaking changes.

### 07-review-replies.md
Per thread/finding: link, reviewer, finding ID, reply text, outcome (`fixed` + commit from the plan / `rejected` + technical reason / `deferred` + issue from 08), resolve thread yes/no.

### 08-issues-update.md
- Existing issues: issue link, action (comment, edit checklist/AC, labels, close via PR keyword), exact text.
- New issues: title, body per the repo's issue template, labels, milestone/parent, links to the source finding or pending verification.

### 09-improvements.md
Per item: the class of mistake or the gap, its evidence (finding IDs, user corrections, time lost), and one proposal at the highest level that works:
1. Design that makes the mistake impossible (one owner, one supported way).
2. Type, lint or CI check whose error names what to use instead. First look for an existing check that is unwired or broken.
3. Test of the behavior.
4. Line in the agent or contributor guide, for judgment calls only.

Say why a higher level does not work and which past mistake the check would fail on. Add a recurring check worth scheduling only if this delivery left something that changes on its own. On approval, implement each as a separate change; `correct` covers how.
