# Case: code

A repository, a library, a project they must defend, or a programming assignment (TP).

A repository is learned on two tracks that feed each other. **Theory**: the ideas it rests on (a three-way merge, a FIFO, backpropagation), true in any project. **Practice**: where and how this code applies them. Someone who has only the theory cannot change the code; someone who has only the practice cannot tell a decision from an accident.

## Start

- **The code is the main source.** Read it before explaining, and run it when a claim depends on its behaviour. For a large one, delegate the exploration to a read-only subagent and check the lines you will teach. If it has a `graphify-out/`, query that first.
- **Pin the version.** Put `Repo: /absolute/path @ <commit>` on its own line in `SOURCES.md`. `L check` compares every excerpt with that commit. When you return to the topic, run `git diff --stat <commit>`; if taught files changed, update the lessons and the line, and say what changed.
- **Sources for the theory are outside the repository**: the paper, standard or documentation behind the idea.
- **Work read-only** unless they ask for a change. Do experiments in a copy.

## Map

To explain "everything", start `MAP.md` from an inventory: list every module or top-level folder, and give each an objective, a place in `Later:`, or a line in the mission's Out of scope. The learner sees what is left out.

Order the objectives by these questions:

1. What is it for, what goes in and what comes out?
2. What path does one real case follow from start to end?
3. Who owns each piece of state, and what must always hold?
4. What happens when it fails?
5. Why is it built this way, and what do the alternatives cost? The history (commits, ADRs, issues) answers this one; mark what you infer.

The first lesson teaches the idea that explains most of the design, the one without which the rest looks arbitrary. Details such as paths and formats wait until something needs them.

An idea they do not know gets its own theory objective, and the practice objective that uses it Needs it. Write the pair next to each other in the map.

## Show

- **The atlas.** Before the first lesson, build `reference/atlas.html`: a tour of the whole repository in at most nine parts, each with what it does, its `file:line`, and a link to its lesson once it exists. Its steps follow the one real case of question 2. If there are more than nine parts, group them and give each group its own tour on the same page. Extend it as lessons are added.
- **Each practice lesson has a tour**: the diagram and the code side by side, with the real values of one case in `state`. Take those values from running it.
- **One name and one colour per part**, the same in the atlas and in every lesson.
- Choose the views that answer the question: structure (who talks to whom), decision (which branch and why), sequence (in what order), data (what shape it has at each point).

## Practise

| Goal | Exercise |
| --- | --- |
| Follow it | "What does this print or return for this input?" The key comes from running it |
| Find the way | "Which function would you change to…?" |
| Connect the tracks | "Which line applies this idea?", or "Where does this code depart from the textbook version, and why?" |
| Understand why | "What breaks if this line is removed?" Verify it in a copy |
| Build it | Write the function from its contract; the tests judge |
| Defend it | The examiner's question: "why this and not that?", with a rubric |

If they wrote it with an agent's help, or must defend it, start with the defence questions: they show quickest which parts are not yet theirs.

## Learned when

They can predict its behaviour in a new case, change it without breaking it and justify its decisions.

Keep private code out of external services, and out of any lesson they plan to share.
