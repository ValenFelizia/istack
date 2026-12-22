# Case: system

How a real thing works: a processor, an engine, a circuit, an organ, a network protocol, a legal or economic process. If the thing is software and they want to work with its code, use [code.md](code.md).

## Start

- Ask what they will do with it: explain it, design with it, diagnose it, operate it. A diagnosis mission gives failure as much room as normal operation.
- Fix the version or model (which processor, which year's regulation) and the level of detail where the explanation stops. Write both in the mission.
- Sources: the manual, datasheet or standard for the facts; a textbook for the reasons.

## Map

1. **Purpose**: what it does and what problem existed without it.
2. **Parts**: each part and its job.
3. **One case through it**: what happens from start to end.
4. **Control**: what decides, limits or synchronises it.
5. **Failure**: what happens when one part is slow, missing or wrong.
6. **Trade-offs**: why this design, and what another would cost.

## Show

- **The overview.** Before the first lesson, build `reference/overview.html`: a tour with at most nine parts and one case travelling through them. Every lesson zooms into one part of it, with the same names and colours. Name the objective of each part, and turn it into a link when its lesson exists.
- A `3d` view when position or shape explains the function, linked to a diagram that shows the function without the shape.
- An `explorer` for the quantity that limits it (speed, heat, flow, cost).
- Show time as well as structure: a sequence or a timeline of the same case.

## Practise

| Goal | Exercise |
| --- | --- |
| Trace it | Order what happens to one case; give a value at one point |
| Predict a change | "What happens to X if Y doubles?" |
| Diagnose | "You observe this. Which part, and what would you measure next?" |
| Justify | "Why is this part here? What would replace it?", with a rubric |

## Learned when

From an empty page they can draw it, follow a new case through it, and go from a symptom to its likely causes.
