# Choosing a visual

The central idea of every lesson gets a visual the learner **operates**: they move it, walk through it or question it. Decide the one thing they should notice, then take the first row that shows it.

| What they need to notice | Kind (`data-visual`) | Use |
| --- | --- | --- |
| "What happens if I change this?", with one to four quantities | `explorer` | `Learn.explore` |
| A process, a request or an algorithm, step by step; the same system seen in several ways; code and what it does | `tour` | `Learn.tour` |
| Something with three independent directions, or whose shape and position in space matter: vectors, fields, layers, molecules, machines, memory by set, way and byte | `3d` | `Learn.explore` with `space`, or a `space` view in a tour |
| Two states or two methods against each other | the kind of its pictures | A `view` that returns both, side by side |
| Structure at a glance | `diagram` | `Learn.diagram`; for other forms, an inline SVG or the skill `diagram-design` |
| A signal, a function or data; two quantities along the same axis | `chart` | `Learn.plot`, alone or as the `view` of an explorer |
| Values in cells: memory, a matrix, a truth table, the table of an algorithm | `diagram` | `Learn.grid`, usually in a tour whose cells change with each step |
| How something changes in time | `explorer` | A parameter with `play`, so the learner can start it, stop it and go back |
| What a real object looks like | `picture` | A photo or drawing from a source, with licence and credit |
| The pieces of a mechanism, and how they fit and move | `3d` | A model made with the skill `sculta`, shown with `k.model` |
| A mechanism whose motion or physics the rows above cannot show | `simulation` | The skill `visualize` |

`Learn.*` is the kit: [kit.md](kit.md). If no visual helps (a list of names, a definition), say why in `<main data-no-visual="…">`.

## Making it teach

- **Predict, then look.** Before the visual, ask what it will show; after it, why. In a tour, that is the step's `ask`.
- **One idea, linked views.** A hard idea gets two or three forms (structure, sequence, code, space), with the same part lit in all of them. Say what each form shows that the others do not. Views that are not linked leave the learner to do the matching.
- **A diagram makes a claim.** Each arrow says what travels or happens ("sends the hash"), each box says what it does or holds, and the drawing shows the one relation the lesson is about: the fork, the loop, the bottleneck. A row of named boxes is a list; if that is all there is, choose another visual.
- **3D must earn its third axis.** Say what each axis means. If two axes carry it all, draw it flat: it hides nothing and reads faster.
- **Say what is schematic.** A model that is not to scale, or that leaves parts out, says so in its caption. Generated geometry proves nothing about forces, currents or directions: those come from the source or the computation.
- **Same meaning, same colour** through the whole topic, with a label besides the colour.
- **The `figcaption` says in words what the visual shows**, for whoever cannot see it.

## Improving with use

The learner marks each figure as helpful or confusing and says what they saw in the confusing ones; each exercise names the figure that prepares it. From that, `L lesson` and `L visuals` show which visuals have worked, and `L record` says what to do next:

- **`SAVED`**, printed when you start a lesson: visuals ready to reuse, with their record. If one fits the idea, copy it into the page, change its data and mark the figure with `data-from="name"`.
- **`CONFUSING VISUAL`**: show the same idea in another kind of visual, now, and write in `NOTES.md` under Prefers what got in the way.
- **`WORTH SAVING`**: if you wrote it by hand, save it as `<root>/_visuals/<name>.js`: a function of its data, whose first line is a comment that says what it shows and when to use it.
- **A saved visual that helped in three lessons**: propose adding it to the kit of this skill, and change the skill only after a yes. **One that confused twice**: fix it or delete it.

These are few cases and the lessons differ in difficulty. Use them to choose between visuals that both fit, never over what the idea needs.

## Other skills

If one is not installed, use the row above it.

- **`visualize`** is expensive: a full simulation with its own tests and reviewers. Reserve it for an objective central to the mission, tell the learner before starting, and check its catalog first. Its result keeps its own review status; report it as it is.
- **`diagram-design`** asks to customize its style on first use. Answer with the palette at the top of `_kit/lesson.css`.
- **`archify`** draws a large system as an explorable page of its own, for consulting rather than for a lesson.
- **`prototype`** shows what an interface or state model feels like in use.
- **`sculta`** makes 3D models from text. Use it when the shape matters and the kit's boxes, cylinders and rings do not reach. Name its parts as the lesson does, and keep the `.sculta` source in `assets/`.
- **TextFold** shows a text at five levels of detail: `L fold`, explained in [lesson.md](lesson.md). It counts as the kind `fold`, so `L visuals` tells whether it helps this learner.
- **Embedding** a page they make: save it in the topic's `assets/`, use `<figure id="…" data-visual="…"><iframe src="../assets/x.html" title="…"></iframe></figure>`, and link to it to open it full size.
