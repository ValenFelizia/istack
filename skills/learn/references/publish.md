# Lessons on the phone or the web

`L site <topic>…` copies to `<root>/_site/` the pages of those topics, the files in `assets/` that those pages load or link to, an index and the kit. Everything else stays out: mission, notes, sources, results, proofs, and the comments in HTML and SVG. Comments inside scripts are copied: keep them neutral. It refuses topics that quote a repository, and writes nothing if a page shows a path of the computer or uses something that would not be published. Fix the lesson and run it again until it prints `OK` and the list of files. A file that only a script of the page loads is not found: name it in the HTML.

Then **read the pages as a stranger would**: the learner's name, their grades, their workplace or a private project can be in a lesson's own text, and no command can tell.

**Tell the learner before the first time**, and wait for a yes to each topic:

- **GitHub Pages is public**: anyone with the address can open it, even when the repository is private (that needs GitHub Pro). The pages ask search engines to stay away, which is a request and not a lock.
- **`--with-code`** is for a repository that is already public, or whose owner agrees. Course material and figures under licence may not be theirs to publish. A fold carries the whole text it was made from: publish it only if its licence, shown under its title, allows it.
- **For private topics**, publish the same folder as a private page, if a tool for that exists, or serve it at home: `python3 -m http.server` in `_site/`, opened from the phone on the same network.

## With GitHub Pages

The learner's yes covers creating the repository and pushing `_site/`, nothing else in the workspace.

1. In `_site/`: `git init -b main`, commit, and `gh repo create <name> --private --source . --push`.
2. `gh api -X POST repos/<owner>/<name>/pages -f 'source[branch]=main' -f 'source[path]=/'`.
3. Wait until `gh api repos/<owner>/<name>/pages --jq .status` says `built`, open the address at phone width, answer one exercise and reload.

`L site` without topics makes an empty index, to set this up before the first lesson.

To update, run `L site` with every topic that must stay (it rebuilds the folder), then commit and push after telling them which pages change.

## Studying on two devices

Each device keeps its own answers, and none are uploaded. The learner copies the results on the device where they studied and pastes them in the chat; the order and the delay do not matter. The first answer on each device counts as an attempt, so finish a lesson where it was started.
