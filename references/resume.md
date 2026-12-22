# Resuming a delivery

Read when the work folder already exists, or when the user approves a draft. The records may come from another session or another agent, and some may be missing.

1. Read the records that exist: `00-context.md` and `03-plan.md` first (in Idea mode, `spec.md` and `tickets.md`), the others as each step needs them. If another agent may still be running on this checkout, confirm it stopped before editing.
2. Fetch, then compare the recorded branch, head and last snapshot with the checkout, and the recorded base and review threads with the remote.
3. Take custody of what changed since that snapshot:
   - **Files of the task in flight:** unfinished work to preserve. Inspect it and include its diff in the brief of whoever finishes the task.
   - **Anything else:** ask the user before building on it.
4. Keep a recorded result only if the files it covers still match the snapshot it was taken on; rerun the rest. The original baseline stays the baseline.
5. Append a `start` line to the progress log: who takes over, from which snapshot, and what was rerun.

Then continue on the branch that applies:
- **Unfinished delivery:** go to the first workflow step whose "Done when" does not hold.
- **Approved draft:** check that its target, head, snapshot and base still match. If they do, execute it and mark it `DONE` with the resulting SHAs or links. If any moved, refresh the draft and ask again.
- **New review round or new commits on the PR:** go to step 2 of the workflow for what is new, keeping the existing finding IDs.

Done when the `start` line is written, every change since the last snapshot has an owner, and the branch taken is named in the plan.
