# Updating the branch from its base

Read when `origin/<base>` has commits the work branch lacks.

1. List the new commits and flag the relevant ones: they touch the same files or modules, fix something this work depends on, or add something it could reuse.
2. Preview conflicts with `git merge-tree --write-tree origin/<base> HEAD`.
3. Use the option the brief pre-authorizes. Otherwise ask, recommending one based on whether the branch is shared, the repo's convention and the conflicts found:
   - **Rebase:** linear history, but rewrites the branch's commits; if they were pushed, the next push needs `--force-with-lease`.
   - **Merge:** preserves published history and adds a merge commit.
   - **Leave it** as is.
4. Apply it on a clean tree, before your own changes. If the user chose to keep prior uncommitted work in place, schedule the update in `05-commit-plan.md` instead.
5. Resolve conflicts with `resolving-merge-conflicts`.

Done when the choice and its result are in `00-context.md`, with SHAs pinned after the update.
