# Designing a lesson

A lesson teaches one objective in one sitting: 10 to 20 minutes, unless `MISSION.md` says otherwise. If it does not fit, the objective is two.

## The sequence

1. **A concrete problem** the learner cares about, from the mission. No history or definitions first.
2. **A prediction** (`"pre": true`) they can attempt with what they know, whose likely wrong answer is the misconception this lesson corrects.
3. **The explanation**, behind the prediction (`data-after`): the idea in one or two sentences, then the mechanism that makes it true, then the formal version if the mission needs it. Return to the prediction and resolve it.
4. **The central visual**, operated by the learner ([visuals.md](visuals.md)). If the objective is carrying out a procedure, add a worked example.
5. **Practice from memory**, behind the prediction too, two to four exercises. At least one is **transfer**: a new surface or context, where part of the work is noticing that the idea applies.

One lesson, one mode: this is a tutorial. Send lookup tables to `reference/` and side topics to a link.

## How much help

Match it to the status and the recent results. Full guidance helps a beginner and gets in the way of someone who can already do it.

| Learner | Give |
| --- | --- |
| New to it | A complete worked example with the reason for each step, then one with the last steps missing |
| Halfway | The start of the solution; they finish it |
| Nearly there | The whole problem, mixed with a similar one that needs a different method |
| `shown` | Transfer problems, and explaining it to someone else |

## Explaining

- Start from a specific case and generalize from it. Two cases that differ only in the feature that matters teach that feature.
- Tie each new idea to one in `NOTES.md` under Knows. When you use an analogy, say where it stops holding.
- Introduce at most three new terms, each at the moment it is needed and in the word the glossary uses.
- Show the condition with each rule: when it applies, and a case where it does not.
- Put the words next to the part of the picture they describe. Cut anything decorative or merely interesting.
- Write to the learner as "you", one thought per sentence, with the short everyday word. No "simply", "obviously" or "just". Then apply the skill `humanizer`.
- Cite where the claim is made.

Use the **depth switch** when learners at different levels would need different versions of the same explanation: the point in a sentence, the mechanism, and the formal or original text. Each level must be true by itself, and the lesson must work at the level that opens first.

Use a **fold** for any text of four paragraphs or more that the learner should read: a source, a chapter of it, or your own explanation. They read it from a map of its topics down to every word, and open only the paragraph they need.

`L fold <topic> <name> <link or file>` makes it with TextFold, saves it in `assets/` and prints the figure to paste. For your own explanation, write it first in Markdown, with a heading for each idea, and finish it: the levels are made from it. Then:

1. A model wrote the levels Key, Takeaway and Topic. Run the command it prints and compare each line with its paragraph. That printout breaks some formulas (½ becomes 12), so judge those on the page. If a line is wrong, do not use the fold; for a text of your own, reword that paragraph and fold it again.
2. Place it after the prediction, and say in the caption what to look for and which level to start at. `#level=` in both addresses sets it: `topic` to find their way in a long text, `takeaway` for the argument, `full` when the wording matters.
3. Put the visuals inside it, next to the sentence they explain. For a text of your own, write a line `![Caption in plain words](motor.html)` where each goes, and save that page in the topic's `assets/`: any explorer, 3D scene, tour or diagram of the kit, drawn alone (the pattern is in [kit.md](kit.md), "A figure inside a folded text is…"). They stay live and in their place at every level but Topic, which is only the map. A visual to look at while reading everything goes outside, in the lesson. Exercises stay outside too: inside, their answers would not reach the results.
4. Ask from memory about what they read. Zooming through a text feels like knowing it.

A fold is text, so the lesson still needs a figure outside it, or `data-no-visual` naming the ones inside. It spends the learner's plan, more the longer the text: over about 20 pages, fold the chapter they need, or ask first. `--lang` translates it, only for a language they do not read.

## Exercises

Write them before the explanation: they define what the lesson has to teach.

| The objective asks to | Type |
| --- | --- |
| Calculate, measure, trace a result | `number` |
| Recall an exact term, command or symbol | `short` |
| Sequence a procedure, a proof or lines of code | `order` |
| Tell apart cases that look alike | `choice` |
| Name the parts of a picture, or relate two sets | `match` |
| Explain, justify, design, write code, or do something off the screen | `recall`, with a rubric |

Prefer producing an answer to recognizing it; use `choice` when the difference between the options is the lesson.

- **Wrong options are real mistakes.** Each one is what a specific misconception would answer. Its `why` addresses that belief without giving away the right answer, since the learner tries again. Keep options alike in length, detail and tone.
- **Hints climb**: where to look, which idea, the first step. Never the answer.
- **The solution shows the reasoning**, not only the result.
- **The rubric lists checkable points**: two to four things the answer must say or do.
- **The prompt stands alone.** It returns in a review weeks later, among other topics, without the lesson around it.
- **Variants** keep reviews from training the memory of one answer: give two or more to each `number`, and to others when the idea can take another form. A variant keeps the objective and the difficulty and changes what has to be reasoned: another branch, another missing piece, another direction. Changing only names or numbers trains the pattern.
- For an activity off the screen (an instrument, a lab, a conversation, a program on their machine), a `recall` prompt says what to do and to report what happened; the rubric says what a good result looks like.

## Before writing the page

Check the plan against these questions, and change it if any answer is no:

- Could someone who skipped the explanation fail the practice? Could someone who understood it pass?
- Does the learner act at least once per screen of reading?
- With the text covered, does the visual still show the central idea?
- Does each exercise test the objective, instead of reading skill or arithmetic?
