# Workspace files

Write them in the learner's language, short enough to read at the start of every session. Keep each fact in one file. `L` reads three things: the `Deadline:` line, the rows of `MAP.md` and the `Repo:` line, so keep those formats exact.

## MISSION.md

```md
# Mission: {topic}
Case: concept
Deadline: 2027-02-15

## Why
{What changes in their life or work. One to three sentences.}

## Success looks like
- {Something observable they will be able to do}

## Limits
- {Time per week, required material, preferences}

## Out of scope
- {What they do not want to pursue now}
```

Leave out the `Deadline:` line if there is none; with it, reviews are packed closer together to fit. One mission per topic: two unrelated goals are two topics. If the goal changes, confirm it with the learner and update the file.

## MAP.md

```md
| ID | The learner can | Needs | Terms |
| --- | --- | --- | --- |
| O1 | Compute the cycles of a program with stalls | | pipeline, stall |
| O2 | Explain why forwarding does not remove a load-use stall | O1 | forwarding, hazard |

Known: {objectives they already met, with their old IDs}
Later: {the next stages, one line each}
```

The IDs of objectives and exercises are permanent, because the results point to them: retire an ID instead of reusing it, copy a lesson only with new exercise IDs, change `data-lesson` when you rename a file, and add new objectives with the next number. Leave the status out; `L status` computes it.

## SOURCES.md

```md
Repo: /home/ana/project @ 3f2a91c

## To learn from
- [Title, author](url): what it covers and when to use it. Opened 2026-12-22.

## To practise with others
- [Community, class or forum](url): what it is good for.

## Gaps
- {What the mission needs and no good source covers yet}
```

`Repo:` only when the topic is code ([code](cases/code.md)). Only sources you opened. Remove one that turns out wrong or shallow. Skip communities if the learner is not interested, and note that here.

## GLOSSARY.md

```md
**Stall** (burbuja, parada): a cycle in which an instruction waits because its data does not exist yet. _Avoid_: delay
```

Add a term once the learner has used it correctly. Say what it is in one or two sentences, using terms already in the glossary, and then use that word everywhere.

## NOTES.md

```md
## Knows
- {What, and the evidence}

## Misconceptions
- 2026-12-22 O2: thought forwarding removes every stall (0001-p1, certain). Open | Resolved 2026-12-30 by 0004-q2.

## Prefers
- {How they like to be taught, in their words}
```

A misconception is resolved when they get right, unaided, a case where the old belief gives the wrong answer.

## reference/

One HTML page per theme for looking things up, built with the kit's stylesheet and printable: tables, formulas with their conditions, decision steps, a worked case. Facts only; the explanation stays in the lesson, linked. Copy the `<head>` and scripts of a lesson, leave out the exercises, and run `L check` on it.
