# Lesson kit

`L lesson` creates the page with the kit linked from `<root>/_kit/`. That copy is shared by every topic and refreshed from this skill, so improvements belong in the skill. The kit handles themes, phone width, saving answers, results and the texts of its own buttons (Spanish and English; other languages fall back to English).

Page-specific styles and scripts go in the page. A picture or model goes in the topic's `assets/`. Everything loads from disk: the lesson must work offline.

## Page

```html
<section class="beat">…</section>                       one step of the lesson
<section class="beat" data-after="0001-p1">…</section>  hidden until that exercise is attempted
<div data-ex="0001-q1"></div>                           an exercise goes here
<dfn data-en="forwarding">adelantamiento</dfn>          a new term, with its name in the field's language
<a class="src" href="https://…">Author, section</a>     a citation, to the web or to a file on disk; the check requires at least one
<p class="note">…</p>                                   an aside that can be skipped
```

Formulas: `\( … \)` in a line, `\[ … \]` on their own.

Depth switch (`data-start` marks the level that opens first):

```html
<div class="depth">
  <div data-level="Idea">…</div>
  <div data-level="Mechanism" data-start>…</div>
  <div data-level="Formula">…</div>
</div>
```

Worked example. Steps from the first `data-ask` on stay hidden until the learner asks for them, and the question shows first. To fade help, put `data-ask` on earlier steps:

```html
<ol class="worked">
  <li>A step already done, with its reason.</li>
  <li data-ask="What is left to add, and why?">The next step.</li>
</ol>
```

A figure inside a folded text is a page of its own in `assets/`, with `data-part` in place of the topic and lesson:

```html
<!doctype html>
<html lang="es" data-part><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Motor</title>
<link rel="stylesheet" href="../../_kit/lesson.css"></head>
<body><main><figure><div id="motor"></div></figure></main>
<script src="../../_kit/lesson.js"></script><script src="../../_kit/three/three.min.js"></script><script src="../../_kit/visual.js"></script>
<script>Learn.explore('#motor', { … });</script></body></html>
```

`L fold` measures its height at computer and phone width, and stops if the page fails. After changing the page, run it again.

## Layout

Text reads in one column. Two classes change that on a wide window; on a phone everything is one column again:

- `<section class="beat bench"><div>text</div><figure>…</figure></section>`: the visual stays in sight beside its text. Use it when they must look at the visual while reading or while following instructions about it.
- `<figure class="wide">`: the visual takes the whole width. Use it for a tour with code.

Every visual of a lesson goes in `<figure id="0001-v1" data-visual="kind">…<figcaption>…</figcaption></figure>`, with a kind from [visuals.md](visuals.md), and `data-from="name"` if it comes from the saved ones. The kit adds the "helped me / confused me" question.

## Exercises

A JSON list in `<script type="application/json" id="exercises">`. Texts accept HTML and formulas. In JSON a backslash is doubled: `\\(\\frac{a}{b}\\)`. Write `<\/` for `</script`.

| Field | Meaning |
| --- | --- |
| `id` | `<lesson number>-<name>`, permanent: results point to it |
| `type` | `choice`, `number`, `short`, `order`, `match`, `recall` |
| `objective` | An ID from `MAP.md` |
| `prompt`, `solution` | HTML |
| `proof` | How you verified the key: the command and its output, or the source and section. Not shown on the page |
| `hints` | From vague to specific |
| `exam` | `true` for practice in exam conditions: it may go without hints |
| `pre` | `true` for a prediction: it is not scheduled for review and needs no objective or hints |
| `visual` | The ID of the figure that prepares it. Its result tells whether the figure worked |
| `transfer` | `true` on an exercise where the idea appears in a new context. Each lesson needs one |
| `variants` | Objects with the fields that change; each needs its own `prompt`, `solution` and `proof`. A `number` needs at least one |

By type:

- `choice`: `options`, each `{"text", "why", "ok": true}` with `ok` only on the right ones. Several right ones become checkboxes. The page shuffles them.
- `number`: `answer`, `unit`, and `tol`, the absolute error accepted (default: exact for integers, 1% for the rest). It reads `1/3`, `0,5`, `1.000`, `0x1F` and `0b101`. From 2^53 on, use `short` with `exact`.
- `short`: `accept`, every valid spelling. Case, accents and extra spaces are ignored; add `"exact": true` when they matter (paths, code, a language with accents).
- `order`: `items` in the right order. Use it only when a single order is right.
- `match`: `pairs`, a list of `[left, right]`, and `extra`, wrong names that match nothing. Put a picture with numbered parts in the prompt and the numbers on the left to have them label it. The right side is plain text.
- `recall`: `rubric`. The learner ticks the points; you give the final grade.

## Explorer

Visuals are written in a `<script>` after `visual.js`:

```html
<figure><div id="stalls"></div><figcaption>…</figcaption></figure>
<script>
Learn.explore('#stalls', {
  params: [{ id: 'n', label: 'Instructions', min: 1, max: 20, step: 1, value: 5, unit: '' }],
  view: (p) => `<svg viewBox="0 0 600 200" role="img" aria-label="…">…</svg>`,
  readouts: [{ label: 'Cycles', value: (p) => 5 + p.n - 1 }],
  goals: [{ text: 'Reach 12 cycles', test: (p) => 5 + p.n - 1 === 12 }],
});
</script>
```

`view` returns SVG text; with `space` too (below), both follow the same controls. `play: 5` on a parameter adds a button that runs it from `min` to `max` in 5 seconds, and `loop: true` repeats it: use it when the idea is how something changes in time. Goals stay marked once achieved. Compute the model in one function that `view`, `readouts` and `goals` share, and test it by running it on known cases. A goal must be unmet with the starting values and reachable within the ranges.

SVG classes that follow the theme: `s1` to `s4` (stroke), `f1` to `f4` (fill), `axis`; for text, `soft` (secondary) and `on` (over a fill). Scale text so that it stays readable on a phone, or set a `min-width` on the SVG so that it scrolls.

## Diagram

Boxes on a grid joined by arrows; `at` is `[column, row]` and accepts halves. It returns SVG text, so it also works as the `view` of an explorer. Up to three columns and nine boxes; short labels. Prefer two columns and more rows: three do not fit a phone unless they form a single row, which turns into a column.

```js
Learn.diagram({ label: 'What it shows, in words',
  nodes: [{ id: 'api', at: [0, 0], label: 'API', sub: 'app.py', tone: 1 }, { id: 'db', at: [1, 0], label: 'Database', tone: 2 }],
  links: [{ id: 'save', from: 'api', to: 'db', label: 'saves', dashed: false }] })
```

## 3D scene

Add `<script src="../../_kit/three/three.min.js"></script>` before `visual.js`. In an explorer, `build` runs again with each change:

```js
space: { label: 'What it shows', eye: [3, 2, 4],          // direction from which it is first seen
  build(k, p) {                                            // x to the right, y up, z towards the viewer
    k.box({ part: 'a', at: [0, 0, 0], size: [1, p.h, 1], tone: 1, label: 'a', opacity: 1 });
    k.ball({ at: [2, 0, 0], r: 0.5, tone: 2 });
    k.arrow({ from: [0, 0, 0], to: [1, 1, 1], tone: 3, label: 'v' });
    k.cylinder({ at: [0, 0, 0], r: 0.5, h: 1, axis: 'y', tone: 1 });   // top: 0 makes a cone; axis: 'x', 'y', 'z' or a vector
    k.ring({ r: 1, hole: 0.8, h: 0.3, axis: 'y' });                    // washer, tube, rim
    k.tube({ points: (t) => [Math.cos(6 * t), t, Math.sin(6 * t)], width: 0.05 });   // wire, coil, path
    k.surface({ x: [-2, 2], z: [-2, 2], f: (x, z) => x * x + z * z, opacity: 0.7 });
    k.model('motor', { size: 3, pose: { rotor: (part) => { part.rotation.y = p.a; } } });
    k.line({ points: [[0, 0, 0], [1, 0, 0]], tone: 'soft' });
    k.label('text', [0, 2, 0]);
    k.put(new k.THREE.Mesh(geometry, new k.THREE.MeshStandardMaterial({ color: k.color(4) })), { part: 'b' });
  } }
```

In diagrams and grids, `tone: 'bad'` is red, for an error or a conflict: green reads as correct. In 3D, `tone` is 1 to 4 or the name of a palette variable (`'soft'`, `'rule'`). The learner turns it by dragging or with the buttons.

`k.model` shows a GLB file, for example one made with the skill `sculta`: `L model <topic> <file.glb>` packs it as `assets/<name>.js`, which the page loads before its own script, and prints the names of its parts. They work as parts of a tour, and `pose` moves them. `size` is its largest side.

## Plot and grid

Both return SVG text, for `view`, for a tour or to place in the page.

```js
Learn.plot({ label: 'What it shows', x: [0, 1, 'time (s)'], panels: [       // panels share the horizontal axis
  { name: 'Input', y: [-1, 1], curves: [{ f: (t) => Math.sin(6 * t), label: 'x', tone: 1, dashed: false, fill: 'sign' }],
    marks: [{ x: 0.3, y: 0.5, label: 'here' }] },
  { name: 'Samples', curves: [{ points: [[0, 1], [0.5, 2]], stems: true }] } ] })
Learn.grid({ label: 'What it shows', cells: [[1, 2], [3, 4]], rows: ['a', 'b'], cols: ['0', '1'],
  tone: (r, c, value) => (value > 2 ? 2 : 0), part: (r, c) => (r === c ? 'diagonal' : '') })
```

`fill: 'sign'` paints what is above zero green and what is below violet; `true` paints to the axis. Without `y`, the range fits the data: fix it when the learner must compare. A point outside a fixed range shows as an arrow with its value. `grid` serves for memory, matrices, truth tables and the table of an algorithm.

## Tour

One system in one or more linked views. Each step lights the same parts in every view, marks the lines of code and shows the values; selecting a part tells what it does.

```html
<figure class="wide" id="0001-v2" data-visual="tour"><div id="save"></div><figcaption>…</figcaption></figure>
<script type="text/plain" data-code="src/app.py" data-from="12">
…the lines as they are in the file, from line 12…
</script>
<script>
Learn.tour('#save', {
  views: [{ name: 'Structure', diagram: { … } }, { name: 'Sequence', svg: '<svg …><g data-part="api">…' }, { name: 'Space', space: { … } }],
  parts: { api: { name: 'API', about: '<p>…</p>', code: 'src/app.py:12-15' } },
  steps: [
    { view: 'Structure', on: ['api'], code: 'src/app.py:12', state: { id: '7' }, text: '<p>…</p>' },
    { view: 'Structure', on: ['db', 'save'], state: { id: '7', rows: '1' }, ask: '<p>What happens now?</p>', text: '<p>…</p>' },
  ],
});
</script>
```

- **Side by side**: a `view` or `svg` function may return a list of pictures: before and after, two methods, right and nearly right.
- **Pictures that change with the step**: write the view as a function, `svg: (p) => …` or `diagram: (p) => ({ … })`; `space` receives the same `p` in `build`. Each step sets what changes with `p: { angle: 90 }`, and the rest keeps its value. If the text says something moved, the picture must move.
- Every view, `parts` and `code` are optional except one view. Without `steps` it is a map to explore.
- With `ask`, the text, the light and the values wait until the learner asks for them. Put it on the steps they can reason out. If the first step has both `ask` and `p`, give `Learn.tour` a `start: { … }` with the values to show before the answer.
- `on` names nodes, links, SVG elements with `data-part`, or 3D parts; put last the one that matters most, because a phone centres it. Copy excerpts with `git show <commit>:<file> | sed -n '12,40p'`; `</script>` inside is written `<\/script>`.

## Check

`L check <lesson>` validates the exercises, links, sources and code excerpts, finds text that does not fit and labels that collide, loads the page in a browser and saves two screenshots with every hidden section open. It also checks pages in `reference/`, without the rules for exercises. It also runs each explorer at both ends of every control and each pose of a tour, to catch errors. The screenshots show only the first step and the first view. It cannot tell whether what you teach is true.
