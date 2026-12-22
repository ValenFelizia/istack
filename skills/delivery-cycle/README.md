# delivery-cycle

An agent skill that takes a pull request, issue, plan or idea from analysis to a reviewed change, and stops before committing so you can approve it.

The agent acts as coordinator. It finds the requirements, past decisions and review comments, plans the work, hands the implementation to subagents, runs the project's checks, and repeats a fresh review until no finding is left open.

## What to expect

- **Nothing is published without your approval.** Commits, pushes, PR text, review replies and issue updates are left as drafts for you to approve.
- **It asks when the choice is yours**, such as merging or rebasing an outdated branch, installing a different tool version, or changing a requirement.
- **Its records live in `.work/`**, which it excludes from Git locally. Another session or agent can resume an unfinished delivery from there.
- **It adapts to the project**: its language, templates and conventions, with or without issues and ADRs.

It is meant for work that deserves this process. For a trivial edit, ask your agent directly.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills):

```sh
npx skills add iledesma08/istack --skill delivery-cycle
```

Or copy `skills/delivery-cycle` from `iledesma08/istack` into your agent's skills folder (for example `~/.claude/skills/delivery-cycle` for Claude Code).

It needs Git and Bash. The GitHub CLI (`gh`) helps with PRs and issues.

## Use

Ask for the work in your own words:

- "Use delivery-cycle to finish PR 166"
- "Use delivery-cycle on issue 37"
- "Use delivery-cycle to carry out docs/plan.md"
- "Use delivery-cycle to turn this idea into a spec and tickets: ..."
- "Resume the delivery of issue 37"

## Companion skills

All optional. The skill uses the ones you have installed and otherwise follows its own instructions.

| Skills | Source |
| --- | --- |
| `codebase-design`, `prototype`, `pr`, `grilling`, `domain-modeling`, `wayfinder` | [mattpocock/skills](https://github.com/mattpocock/skills) |
| `test-driven-development`, `receiving-code-review`, `verification-before-completion` | [obra/superpowers](https://github.com/obra/superpowers) |
| `blast-radius`, `correct` | [pstack, in cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack) |

It also mentions `pr-reviewer` and `autonomous-model-routing`, two personal skills that are not published. Without them, a fresh subagent does the review and your agent's own subagents do the tasks. `resolving-merge-conflicts` is mentioned too; without it, the agent resolves conflicts on its own.

## Credits

Besides the skills above, it adapts ideas from `to-spec`, `to-tickets`, `implement-spec`, `retro` and `chief-of-staff` (mattpocock/skills), and from `architect`, `in-your-own-words`, `show-me-your-work` and `ketchup` (pstack).

## License

[MIT](../../LICENSE)
