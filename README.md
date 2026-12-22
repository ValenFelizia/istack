# istack

A collection of agent skills for Claude Code, Codex, OpenCode, and T3 Code.

## Skills

| Skill | What it does | Requirements |
| --- | --- | --- |
| [`autonomous-model-routing`](skills/autonomous-model-routing/) | Picks a model and effort per task type from live benchmarks, reach, and quota, and formats worker briefs for `delegate_task`. | T3 Code, Node 20+, Artificial Analysis API key |
| [`delivery-cycle`](skills/delivery-cycle/) | Takes a PR, issue, plan, or idea from analysis to a reviewed, uncommitted change, stopping before commit for approval. | Git, Bash (`gh` optional) |
| [`learn`](skills/learn/) | Teaches a topic over multiple sessions with interactive browser lessons and spaced review. | Python 3.9+, Chrome or Chromium |
| [`read-document`](skills/read-document/) | Converts PDF, Word, PowerPoint and Excel files, scans included, to searchable Markdown so the agent reads only the pages it needs. | Python 3.9+, Poppler, Tesseract, MarkItDown |

## Install

Install all skills with the [skills CLI](https://github.com/vercel-labs/skills):

```sh
npx skills add iledesma08/istack
```

Or install a single skill:

```sh
npx skills add iledesma08/istack --skill learn
npx skills add iledesma08/istack --skill delivery-cycle
npx skills add iledesma08/istack --skill autonomous-model-routing
npx skills add iledesma08/istack --skill read-document
```

Without the CLI, clone this repository and copy or symlink the folders you want from `skills/` into your agent's skills directory (for example `~/.agents/skills/` or `~/.claude/skills/`).

## Tests

```sh
python3 skills/learn/scripts/test_learn.py
python3 skills/read-document/scripts/test_doc2md.py
node --test skills/autonomous-model-routing/route.test.mjs
```

## License

[MIT](LICENSE)
