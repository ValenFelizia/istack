# Starting a topic

The file of the case adds to each part below. Reach a first lesson in this same session. Learn just enough about the learner to choose it well; the rest shows up in their results.

## 1. The mission

Ask only what they have not already told you, all in one message (the one exception to one question at a time):

- What do they want to be able to do with this, and by when?
- What do they already know about it, or about something close?
- What material must it follow (a syllabus, a book, past exams), and how much time do they have per week?

Their answer can change the case: confirm it before going on.

Push once on a vague reason ("to understand X"): ask what they would do on the day they understood it. If curiosity is the reason, that is a valid mission; then ask what question they would love to be able to answer.

For a quick, one-session topic, ask only the first question, map one to three objectives and keep every file to a few lines.

Run `L new <topic>` and write `MISSION.md` ([files.md](files.md)).

## 2. The baseline

Claims of knowledge are poor evidence in both directions, so probe. Give three to five questions in chat, one at a time, from basic to the level the mission needs, each with "how sure are you?". Stop climbing after two misses in a row. A learner who says they start from zero gets one or two everyday questions about the ideas the topic builds on.

Record in `NOTES.md` what they can do, what they cannot, and each misconception, with the answer that showed it.

## 3. The sources

Collect three to seven, opening each one: what the mission says must be followed first, then primary sources (standards, papers, official documentation), then recognized textbooks and courses. Use the skill `research` when the search is long. Write `SOURCES.md`.

## 4. The map

Work backwards from each success criterion: what must they be able to do just before that? Continue down to what the baseline showed they can do, and stop there: what they already do stays in `NOTES.md`, out of the table.

- **Each objective is an observable action**: "Can compute the cycles of a program with stalls", not "Understands pipelines". If you cannot write its exercise, it is not an objective yet.
- **Each fits in one lesson.** Split one that contains two actions.
- **Dependencies are real**: B needs A only if B cannot be done without A. Fewer links leave more freedom to choose.
- **Five to fifteen objectives**, or one to three for a quick topic. For a larger one, map the first stage in detail and list the next ones in one line each, outside the table.

Include the **expert vocabulary**: the eight or so words that let someone search, read and ask well in this field. Confirm in a source that each is used that way. Attach each to the objective where it is learned.

Write `MAP.md`, show the learner the route in a few lines and ask only whether something is missing or already known.

**Done when** the four files exist, the overview exists if the case asks for one before the first lesson, `L status <topic>` lists the objectives with at least one `ready`, and every success criterion in the mission is reached by some objective.
