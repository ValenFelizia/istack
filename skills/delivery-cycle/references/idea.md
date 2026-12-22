# Idea mode: idea to spec to tickets

Read when the user explicitly asks to turn an idea into a spec or tickets. Stop at the stage they asked for. The work folder is `.work/idea-<name>/`; the spec and tickets stay there as drafts until the user approves publishing them.

## 1. Settle the idea

Look up the facts in the code, glossary and ADRs; ask the user only for decisions. Run `grilling` until its frontier is empty: each round asks every question whose prerequisites are settled, with a recommended answer. When a term is vague or clashes with the code, propose a precise one (`domain-modeling`), and record it in the spec; if the repo keeps a glossary, update it when the ticket is implemented.

Some questions cannot be asked sharply yet, or do not fit in this session. List them in the spec under **Not yet specified** and resume later; for an effort made mostly of those, suggest that the user run `/wayfinder`.

**Done when** every decision the idea depends on is settled by the user or listed as not yet specified, and the user confirms the shared understanding.

## 2. Spec

Write `spec.md` in the repo's spec format, or else: problem and solution from the user's side · user stories · decisions (modules, interfaces, contracts, schemas) · testing (the highest existing seam that shows the behavior, and similar tests in the repo) · out of scope · not yet specified. Describe behavior and contracts rather than file paths, which go stale.

**Done when** each settled decision appears in the spec, every story can be checked, and the user approved it.

## 3. Tickets

Write `tickets.md`. Each ticket is a **tracer bullet**: a narrow path through every layer it needs, verifiable on its own and small enough for one session. Give it a title, what it delivers, acceptance criteria and the tickets that block it. Put refactors that make the change easy first. For a mechanical change too wide for one slice, use expand-contract: add the new form, migrate callers in batches, remove the old form.

**Done when** every story in scope maps to a ticket, the blocking graph has no cycles, and the user approved the breakdown. If the repo tracks issues, offer to publish them in blocking order, in the repo's issue template.

## 4. Implement

Work the **frontier**, the tickets whose blockers are done, following the repo's PR granularity:
- **One PR per ticket:** run the whole workflow in Issue mode for each, with its own work folder. A dependent ticket starts once its blocker is on the fetched base, or on a branch whose commits the user approved and agreed to stack on.
- **One PR for all:** run a single delivery whose requirements are the tickets, with one branch and one plan that groups tasks by ticket. A dependent ticket starts once its blocker's checks pass. Verify and review the combined change in step 6, and group the commit plan by ticket.

If building a ticket disproves something in the spec, update the spec and the tickets it affects, and escalate if it changes what the user approved.

**Done when** every ticket the user asked for is delivered, or names the approval that holds it or its blocker.
