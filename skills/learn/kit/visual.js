/* Visuals of the lesson kit: diagrams, 3D scenes and tours that link them with code.
   Loads after lesson.js. 3D also needs three/three.min.js. See references/kit.md. */
(() => {
  'use strict';
  const { el, math, fail, esc, root, waiting } = Learn.kit;
  const es = root.lang.startsWith('es');
  const t = es ? {
    back: 'Atrás', next: 'Seguir', reveal: 'Ver qué pasa', step: (a, b) => `Paso ${a} de ${b}`, left: 'Girar a la izquierda', right: 'Girar a la derecha',
    up: 'Ver desde más arriba', down: 'Ver desde más abajo', near: 'Acercar', far: 'Alejar', home: 'Vista inicial', views: 'Vistas', resume: 'Volver al recorrido', parts: 'Partes',
    pick: 'Tocá una parte para saber qué hace.', no3d: 'Este navegador no puede mostrar la escena 3D. La descripción de abajo dice qué muestra.',
  } : {
    back: 'Back', next: 'Next', reveal: 'See what happens', step: (a, b) => `Step ${a} of ${b}`, left: 'Turn left', right: 'Turn right',
    up: 'See from higher', down: 'See from lower', near: 'Closer', far: 'Farther', home: 'First view', views: 'Views', resume: 'Back to the tour', parts: 'Parts',
    pick: 'Select a part to see what it does.', no3d: 'This browser cannot show the 3D scene. The description below says what it shows.',
  };

  /* Boxes on a grid joined by arrows. Returns SVG text. */
  const BOX = [168, 64], PITCH = [262, 132], PAD = 12;
  let count = 0;
  function wrap(text, size) {
    const lines = [''];
    for (const word of String(text).split(/\s+/)) {
      const last = lines[lines.length - 1];
      if (last && last.length + word.length + 1 > size) lines.push(word); else lines[lines.length - 1] = last ? `${last} ${word}` : word;
    }
    return lines;
  }
  function diagram({ label, nodes, links = [] }) {
    /* A row of boxes does not fit a phone; the same boxes in a column do. */
    const side = (i) => new Set(nodes.map((n) => n.at[i])).size;
    if (innerWidth < 600 && side(0) > 2 && side(0) > side(1)) nodes = nodes.map((n) => ({ ...n, at: [n.at[1], n.at[0]] }));
    const id = `d${++count}`;
    const at = Object.fromEntries(nodes.map((n) => [n.id, [PAD + BOX[0] / 2 + n.at[0] * PITCH[0], PAD + BOX[1] / 2 + n.at[1] * PITCH[1]]]));
    if (!label) throw Error('diagram: needs a label that says what it shows');
    if (Object.keys(at).length !== nodes.length) throw Error('diagram: repeated node id');
    if (new Set(nodes.map((n) => n.at.join())).size !== nodes.length) throw Error('diagram: two nodes in the same cell');
    const width = Math.max(...nodes.map((n) => n.at[0])) * PITCH[0] + BOX[0] + 2 * PAD;
    const height = Math.max(...nodes.map((n) => n.at[1])) * PITCH[1] + BOX[1] + 2 * PAD;
    const edge = (dx, dy) => Math.min(dx ? (BOX[0] / 2 + 4) / Math.abs(dx) : Infinity, dy ? (BOX[1] / 2 + 4) / Math.abs(dy) : Infinity);
    const arrows = links.map((l) => {
      const [a, b] = [at[l.from], at[l.to]];
      if (!a || !b || l.from === l.to) throw Error(`diagram: bad link ${l.from} -> ${l.to}`);
      const dx = b[0] - a[0], dy = b[1] - a[1], far = Math.hypot(dx, dy), cut = edge(dx, dy);
      const pair = links.some((o) => o.from === l.to && o.to === l.from) ? 13 : 0;
      const ox = (-dy / far) * pair, oy = (dx / far) * pair;
      for (const n of nodes) {
        if (n.id === l.from || n.id === l.to) continue;
        for (let k = 1; k < 40; k++) {
          const x = a[0] + (dx * k) / 40, y = a[1] + (dy * k) / 40;
          if (Math.abs(x - at[n.id][0]) < BOX[0] / 2 && Math.abs(y - at[n.id][1]) < BOX[1] / 2) throw Error(`diagram: link ${l.from} -> ${l.to} runs through ${n.id}; move a node`);
        }
      }
      const mid = [(a[0] + b[0]) / 2 + ox, (a[1] + b[1]) / 2 + oy];
      const flat = Math.abs(dy) < 1, lines = l.label ? wrap(l.label, flat ? 11 : 20) : [];
      const top = flat ? mid[1] + (oy > 0 ? 18 : -8 - (lines.length - 1) * 16) : mid[1] + 5 - (lines.length - 1) * 8;
      return `<g ${l.id ? `data-part="${esc(l.id)}"` : ''} class="link"><path d="M${a[0] + dx * cut + ox} ${a[1] + dy * cut + oy}L${b[0] - dx * cut + ox} ${b[1] - dy * cut + oy}" marker-end="url(#${id})" ${l.dashed ? 'stroke-dasharray="6 5"' : ''}/>${lines.map((line, i) => `<text class="tag" x="${mid[0]}" y="${top + i * 16}">${esc(line)}</text>`).join('')}</g>`;
    }).join('');
    const boxes = nodes.map((n) => {
      const [x, y] = at[n.id], lines = wrap(n.label, 17), rows = lines.length + (n.sub ? 1 : 0), first = y + 6 - (rows - 1) * 9.5;
      return `<g data-part="${esc(n.id)}" class="node t${n.tone || 1}"><rect x="${x - BOX[0] / 2}" y="${y - BOX[1] / 2}" width="${BOX[0]}" height="${BOX[1]}" rx="6"/>${lines.map((line, i) => `<text x="${x}" y="${first + i * 19}">${esc(line)}</text>`).join('')}${n.sub ? `<text class="sub" x="${x}" y="${first + lines.length * 19}">${esc(n.sub)}</text>` : ''}</g>`;
    }).join('');
    return `<svg class="diagram" viewBox="0 0 ${width} ${height}" style="min-width:${Math.round(width * (width > 500 ? 0.86 : 0.7))}px;max-width:${Math.round(width * 1.25)}px" role="img" aria-label="${esc(label)}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>${arrows}${boxes}</svg>`;
  }

  const fmt = (n) => (n || 0).toLocaleString(root.lang || 'en', { maximumSignificantDigits: 4, notation: n && (Math.abs(n) < 1e-3 || Math.abs(n) >= 1e6) ? 'scientific' : 'standard' });
  function ticks(min, max, about) {
    const rough = (max - min) / about, power = 10 ** Math.floor(Math.log10(rough)), step = [1, 2, 5, 10].map((m) => m * power).find((s) => s >= rough * 0.999);
    const out = [];
    for (let i = Math.ceil(min / step - 1e-9); i * step <= max + step * 1e-9; i++) out.push(i * step);
    return out;
  }

  /* Curves over one shared horizontal axis, one panel under another. Returns SVG text. */
  function plot({ label, x, panels, height = 130 }) {
    if (!label) throw Error('plot: needs a label that says what it shows');
    const [from, to, title = ''] = x, W = 400, L = 46, R = 12, head = 24, gap = 16;
    const px = (v) => L + ((v - from) / (to - from)) * (W - L - R);
    let top = 0, out = '';
    for (const panel of panels) {
      const curves = panel.curves.map((c) => ({ ...c, points: c.points || Array.from({ length: 241 }, (_, i) => { const t = from + ((to - from) * i) / 240; return [t, c.f(t)]; }) }));
      /* A point outside the panel is an arrow with its value, never a dot on the edge. */
      const beyond = (a, b, tone = 1) => { const up = b > high, y = up ? y0 + 9 : y0 + height - 9; return `<path class="f${tone}" d="M${px(a) - 6} ${y}h12l-6 ${up ? -9 : 9}z"/><text ${px(a) > W * 0.7 ? `x="${px(a) - 9}" text-anchor="end"` : `x="${px(a) + 9}"`} y="${y + 3}">${fmt(b)}</text>`; };
      const values = curves.flatMap((c) => c.points.map((q) => q[1])).filter(Number.isFinite);
      let [low, high] = panel.y || [Math.min(0, ...values), Math.max(0, ...values)];
      if (low === high) high = low + 1;
      if (!panel.y) { const pad = (high - low) * 0.06; if (low) low -= pad; high += pad; }
      const slack = (high - low) * 1e-9, y0 = top + head, py = (v) => y0 + ((high - Math.max(low, Math.min(high, v))) / (high - low)) * height, base = py(Math.max(low, Math.min(high, 0)));
      let at = 4;
      out += panel.name ? `<text x="${at}" y="${top + 16}" font-weight="680">${esc(panel.name)}</text>` : '';
      at += panel.name ? panel.name.length * 7.6 + 14 : 0;
      for (const c of curves.filter((q) => q.label)) {
        out += `<path d="M${at} ${top + 11}h16" class="s${c.tone || 1}" stroke-width="3" ${c.dashed ? 'stroke-dasharray="5 3"' : ''}/><text x="${at + 21}" y="${top + 16}">${esc(c.label)}</text>`;
        at += c.label.length * 7.4 + 34;
      }
      if (at > W + 14) throw Error(`plot: the names of "${panel.name || curves[0].label}" do not fit in one line; shorten them`);
      for (const v of ticks(low, high, 3)) out += `<path d="M${L} ${py(v)}H${W - R}" class="rule"/><text x="${L - 6}" y="${py(v) + 5}" text-anchor="end" class="soft">${fmt(v)}</text>`;
      out += `<path d="M${L} ${base}H${W - R}" class="axis"/>`;
      for (const c of curves) {
        const line = (list) => list.map(([a, b]) => `${px(a).toFixed(1)},${py(b).toFixed(1)}`).join(' ');
        const area = (list, tone) => `<polygon class="f${tone}" opacity=".35" points="${px(from)},${base} ${line(list)} ${px(to)},${base}"/>`;
        if (c.fill === 'sign') out += area(c.points.map(([a, b]) => [a, Math.max(0, b)]), 3) + area(c.points.map(([a, b]) => [a, Math.min(0, b)]), 4);
        else if (c.fill) out += area(c.points, c.tone || 1);
        const outside = ([, b]) => b < low - slack || b > high + slack;
        if (c.stems) out += c.points.map(([a, b]) => outside([a, b]) ? beyond(a, b, c.tone) : `<path d="M${px(a)} ${base}V${py(b)}" class="s${c.tone || 1}" stroke-width="2"/><circle cx="${px(a)}" cy="${py(b)}" r="4" class="f${c.tone || 1}"/>`).join('');
        else {
          let run = [];
          for (const q of [...c.points, [0, NaN]]) {  // a gap where the curve is undefined or leaves the panel
            if (Number.isFinite(q[1]) && q[1] >= low - slack && q[1] <= high + slack) { run.push(q); continue; }
            if (run.length > 1) out += `<polyline class="s${c.tone || 1}" fill="none" stroke-width="2.5" stroke-linejoin="round" ${c.dashed ? 'stroke-dasharray="6 4"' : ''} points="${line(run)}"/>`;
            run = [];
          }
        }
      }
      for (const m of panel.marks || []) out += `<path d="M${px(m.x)} ${y0}v${height}" class="axis" stroke-dasharray="3 3"/>${m.y == null ? '' : m.y < low || m.y > high ? beyond(m.x, m.y, m.tone || 2) : `<circle cx="${px(m.x)}" cy="${py(m.y)}" r="5" class="f${m.tone || 2}"/>`}<text x="${px(m.x) + (px(m.x) > W * 0.7 ? -6 : 6)}" y="${y0 + 13}" ${px(m.x) > W * 0.7 ? 'text-anchor="end"' : ''}>${esc(m.label || '')}</text>`;
      top = y0 + height + gap;
    }
    const marks = ticks(from, to, 5);
    out += marks.map((v) => `<text x="${px(v)}" y="${top + 2}" text-anchor="middle" class="soft">${fmt(v)}</text>`).join('') + `<text x="${W - R}" y="${top + 21}" text-anchor="end" class="soft">${esc(title)}</text>`;
    return `<svg class="plot" viewBox="0 0 ${W} ${top + 28}" role="img" aria-label="${esc(label)}">${out}</svg>`;
  }

  /* Cells with values: memory, a matrix, a truth table, a dynamic programming table. Returns SVG text. */
  function grid({ label, cells, rows = [], cols = [], tone = () => 0, part = () => '' }) {
    if (!label) throw Error('grid: needs a label that says what it shows');
    const long = Math.max(...cells.flat().map((c) => String(c ?? '').length), ...cols.map((c) => String(c).length)), w = Math.max(38, long * 8.6 + 14), h = 34;
    const left = rows.length ? Math.max(...rows.map((c) => String(c).length)) * 8 + 14 : 2, top = cols.length ? 24 : 2;
    const W = left + w * Math.max(...cells.map((r) => r.length)) + 2;
    return `<svg class="grid" viewBox="0 0 ${W} ${top + h * cells.length + 2}" style="min-width:${Math.round(W * 0.8)}px;max-width:${Math.round(W * 1.3)}px" role="img" aria-label="${esc(label)}">${
      cols.map((c, i) => `<text x="${left + w * (i + 0.5)}" y="16" text-anchor="middle" class="soft">${esc(c)}</text>`).join('')}${cells.map((row, r) =>
      `${rows.length ? `<text x="${left - 8}" y="${top + h * (r + 0.5) + 5}" text-anchor="end" class="soft">${esc(rows[r] ?? '')}</text>` : ''}${row.map((value, c) => {
        const n = tone(r, c, value), id = part(r, c);
        return `<g class="cell ${n ? `t${n}` : ''}" ${id ? `data-part="${esc(id)}"` : ''}><rect x="${left + w * c}" y="${top + h * r}" width="${w}" height="${h}"/><text x="${left + w * (c + 0.5)}" y="${top + h * (r + 0.5) + 5}" text-anchor="middle">${esc(value ?? '')}</text></g>`;
      }).join('')}`).join('')}</svg>`;
  }

  /* Text that leaves its box or covers another one fails the check. */
  function measure(host) {
    for (const svg of host.querySelectorAll('svg.diagram')) {
      if (!svg.getBoundingClientRect().width) continue;
      const rects = [...svg.querySelectorAll('.node rect')].map((r) => r.getBBox());
      for (const text of svg.querySelectorAll('text')) {
        const b = text.getBBox(), own = text.parentNode.querySelector('rect')?.getBBox();
        if (own ? b.x < own.x || b.x + b.width > own.x + own.width || b.y < own.y || b.y + b.height > own.y + own.height
          : rects.some((r) => b.x < r.x + r.width && b.x + b.width > r.x && b.y < r.y + r.height && b.y + b.height > r.y)) fail(`diagram: "${text.textContent}" does not fit; shorten it`);
      }
    }
  }

  /* GLB models packed by `learn.py model` as assets/<name>.js. */
  const models = {};
  function model(name) {
    if (models[name]) return models[name];
    const text = window.LEARN_MODELS?.[name];
    if (!text) throw Error(`3D: no model "${name}"; load its <script src="../assets/${name}.js"></script> before this one`);
    const bytes = Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
    const json = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + new DataView(bytes.buffer).getUint32(12, true))));
    const made = models[name] = { names: (json.nodes || []).filter((n) => n.mesh != null && n.name).map((n) => n.name), scene: null };
    made.ready = new Promise((done) => {
      new window.THREE.GLTFLoader().parse(bytes.buffer, '', (gltf) => { made.scene = gltf.scene; done(); }, (e) => { fail(`3D: model "${name}": ${e.message || e}`); done(); });
    });
    waiting.push(made.ready);
    return made;
  }

  let scenes = 0;
  /* A 3D scene. build(k, p) draws it with the tools in k; it runs again when p changes. */
  function space(host, { build, label, eye = [3, 2, 4] }, p = {}, onPick) {
    if (!window.THREE) throw Error('3D needs <script src="../../_kit/three/three.min.js"></script> before visual.js');
    if (!label) throw Error('3D: needs a label that says what it shows');
    const T = window.THREE;
    const box = el('div', { class: 'space', role: 'img', 'aria-label': label });
    let renderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch (error) {
      host.append(el('p', { class: 'note' }, t.no3d));
      root.dataset.no3d = '1';
      build(tools(T, () => {}, () => {}, () => {}), p);
      return { draw() {}, mark() {}, ids: null };
    }
    if (++scenes > 8) fail('3D: more than 8 scenes in one page; browsers switch off the oldest ones');
    renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); names.replaceChildren(el('span', { class: 'lost' }, t.no3d)); });
    renderer.domElement.addEventListener('webglcontextrestored', () => draw());
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(35, 1.6, 0.01, 5000), names = el('div', { class: 'names', 'aria-hidden': 'true' });
    const sun = new T.DirectionalLight(0xffffff, 1.8);
    sun.position.set(3, 6, 4);
    scene.add(new T.HemisphereLight(0xffffff, 0x8890a8, 2.2), sun);
    box.append(renderer.domElement, names);
    const controls = new T.OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false; controls.enablePan = false;  // the wheel and vertical swipes belong to the page
    renderer.domElement.style.touchAction = 'pan-y';
    let group, tags = [], lit = null, now = p, radius = 0;
    const ids = new Set(), asked = new Set();

    function render() {
      const { clientWidth: w, clientHeight: h } = box;
      if (!w || !h || !group) return;
      if (camera.aspect !== w / h) { camera.aspect = w / h; camera.updateProjectionMatrix(); }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(w, h);
      renderer.render(scene, camera);
      for (const { node, at } of tags) {
        const v = at.clone().project(camera);
        node.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%, -50%)`;
        node.hidden = v.z > 1;
      }
    }
    /* As close as the scene and its labels allow, whatever the shape of the frame. */
    function home() {
      if (!box.clientWidth) return;
      camera.aspect = box.clientWidth / box.clientHeight;
      camera.updateProjectionMatrix();
      group.updateMatrixWorld(true);
      const bounds = new T.Box3(), corners = [];  // a sample of the real shape: its box would leave the scene small
      group.traverse((o) => {
        const q = o.geometry?.attributes.position;
        for (let i = 0; q && i < q.count; i += Math.max(1, Math.floor(q.count / 1000))) { const v = new T.Vector3().fromBufferAttribute(q, i).applyMatrix4(o.matrixWorld); corners.push(v); bounds.expandByPoint(v); }
      });
      if (!corners.length) return;
      const points = [...corners.map((q) => [q, 0, 0]), ...tags.map(({ node, at }) => [at, node.offsetWidth / box.clientWidth, node.offsetHeight / box.clientHeight])];
      const center = bounds.getCenter(new T.Vector3()), way = new T.Vector3(...eye).normalize();
      radius = bounds.getSize(new T.Vector3()).length() / 2 || 1;
      let near = radius * 0.5, far = radius * 40;
      for (let i = 0; i < 30; i++) {
        const mid = (near + far) / 2;
        camera.position.copy(center).addScaledVector(way, mid);
        camera.lookAt(center); camera.updateMatrixWorld();
        const fits = points.every(([q, w, h]) => { const v = q.clone().project(camera); return v.z < 1 && Math.abs(v.x) + w < 0.94 && Math.abs(v.y) + h < 0.94; });
        if (fits) far = mid; else near = mid;
      }
      camera.position.copy(center).addScaledVector(way, far);
      controls.target.copy(center);
      controls.update();
      render();
    }
    function overlaps() {
      const boxes = tags.map(({ node }) => node.getBoundingClientRect());
      boxes.forEach((m, i) => boxes.slice(i + 1).forEach((n, j) => {
        if (m.left < n.right - 2 && n.left < m.right - 2 && m.top < n.bottom - 2 && n.top < m.bottom - 2) fail(`3D: labels "${tags[i].node.textContent}" and "${tags[i + j + 1].node.textContent}" overlap; move one or change eye`);
      }));
    }
    function draw(next = now) {
      now = next;
      const first = !group;
      group?.traverse((o) => { if (!o.userData.shared) o.geometry?.dispose(); [o.material].flat().forEach((m) => m?.dispose()); });
      group?.removeFromParent();
      group = new T.Group(); tags = []; names.replaceChildren(); ids.clear();
      build(tools(T, (o) => group.add(o), (text, at, part) => {
        const node = el('span', { 'data-part': part, html: text });
        names.append(node); tags.push({ node, at: new T.Vector3(...at) });
      }, (made) => {
        made.names.forEach((n) => ids.add(n));
        if (!made.scene && !asked.has(made)) { asked.add(made); waiting.push(made.ready.then(() => { if (made.scene) { draw(); home(); } }).catch(fail)); }
      }), now);
      scene.add(group);
      group.traverse((o) => o.userData.part && ids.add(o.userData.part));
      if (first) home();
      mark(lit);
    }
    function mark(set) {
      lit = set;
      group.traverse((o) => {
        if (!o.material) return;
        const dim = set?.size && !set.has(o.userData.part);
        o.material.transparent = dim || o.userData.opacity < 1;
        o.material.opacity = dim ? 0.14 : o.userData.opacity ?? 1;
        o.material.depthWrite = !o.material.transparent;
      });
      tags.forEach(({ node }) => node.classList.toggle('dim', Boolean(set?.size && !set.has(node.dataset.part))));
      render();
    }
    function orbit(side, tilt, zoom) {
      const s = new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
      s.theta += side; s.phi = Math.max(0.05, Math.min(Math.PI - 0.05, s.phi + tilt)); s.radius = Math.max(radius * 0.6, Math.min(radius * 20, s.radius * zoom));
      camera.position.copy(controls.target).add(new T.Vector3().setFromSpherical(s));
      controls.update(); render();
    }
    const act = (name, sign, run) => el('button', { type: 'button', 'aria-label': name, title: name, onclick: run }, sign);
    host.append(box, el('div', { class: 'orbit' }, act(t.left, '\u2190', () => orbit(-0.4, 0, 1)), act(t.right, '\u2192', () => orbit(0.4, 0, 1)), act(t.up, '\u2191', () => orbit(0, -0.25, 1)),
      act(t.down, '\u2193', () => orbit(0, 0.25, 1)), act(t.near, '+', () => orbit(0, 0, 0.8)), act(t.far, '\u2212', () => orbit(0, 0, 1.25)), act(t.home, '\u21ba', home)));
    controls.addEventListener('change', render);
    let down;
    renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener('click', (e) => {
      if (!onPick || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
      const r = renderer.domElement.getBoundingClientRect(), ray = new T.Raycaster();
      ray.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
      const hit = ray.intersectObjects(group.children, true).find((h) => h.object.userData.part);
      if (hit) onPick(hit.object.userData.part);
    });
    let shown = false;
    new ResizeObserver(() => { if (!shown && box.clientWidth && group) { shown = true; home(); overlaps(); } else render(); }).observe(box);
    new MutationObserver(() => draw()).observe(root, { attributeFilter: ['data-theme'] });
    draw();
    group.traverse((o) => o.userData.part && ids.add(o.userData.part));
    return { draw, mark, ids };
  }
  function tools(T, add, name, use) {
    const color = (tone) => new T.Color(getComputedStyle(root).getPropertyValue(typeof tone === 'string' ? `--${tone}` : `--s${tone || 1}`).trim());
    const put = (object, { part, opacity = 1 } = {}) => {
      object.traverse((o) => { if (part) o.userData.part = part; o.userData.opacity = opacity; });
      add(object);
      return object;
    };
    const solid = (geometry, o) => {
      const mesh = new T.Mesh(geometry, new T.MeshStandardMaterial({ color: color(o.tone), roughness: 0.75 }));
      mesh.position.set(...(o.at || [0, 0, 0]));
      return mesh;
    };
    const aim = (mesh, axis = 'y') => {
      const way = Array.isArray(axis) ? axis : { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[axis];
      mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...way).normalize());
      return mesh;
    };
    const tag = (o, at) => o.label && name(o.label, at, o.part);
    return {
      THREE: T, color, put, label: (text, at, part) => name(text, at, part),
      box(o) {
        const size = o.size || [1, 1, 1], at = o.at || [0, 0, 0], geometry = new T.BoxGeometry(...size), mesh = solid(geometry, o);
        mesh.add(new T.LineSegments(new T.EdgesGeometry(geometry), new T.LineBasicMaterial({ color: color('ink') })));
        tag(o, [at[0], at[1] + size[1] / 2 + 0.22, at[2]]);
        return put(mesh, o);
      },
      ball(o) {
        const r = o.r || 0.5, at = o.at || [0, 0, 0];
        tag(o, [at[0], at[1] + r + 0.22, at[2]]);
        return put(solid(new T.SphereGeometry(r, 32, 20), o), o);
      },
      /* pose moves the model's parts by name: { rotor: (part) => { part.rotation.y = 1; } } */
      model(id, o = {}) {
        const made = model(id);
        use(made);
        for (const key of Object.keys(o.pose || {})) if (!made.names.includes(key)) throw Error(`3D: model "${id}" has no part "${key}"; it has ${made.names.join(', ')}`);
        if (!made.scene) return null;
        const copy = made.scene.clone(true), wrap = new T.Group(), bounds = new T.Box3().setFromObject(copy), size = bounds.getSize(new T.Vector3());
        const scale = (o.size || 2) / Math.max(size.x, size.y, size.z);
        const pieces = {};  // three.js changes the names it cannot use; the original stays in userData
        copy.traverse((q) => { const id = q.userData.name || q.name; if (made.names.includes(id)) { pieces[id] ??= q; q.traverse((m) => { m.userData.part = id; }); } });
        copy.traverse((q) => { q.userData.shared = true; q.userData.opacity = o.opacity ?? 1; if (q.material) q.material = q.material.clone(); });
        copy.position.sub(bounds.getCenter(new T.Vector3()));
        wrap.add(copy); wrap.scale.setScalar(scale); wrap.position.set(...(o.at || [0, 0, 0]));
        for (const [key, move] of Object.entries(o.pose || {})) move(pieces[key]);
        add(wrap);
        return wrap;
      },
      /* axis is the direction it points to: 'x', 'y' (default), 'z' or a vector. */
      cylinder(o) {
        const r = o.r ?? 0.5, h = o.h ?? 1, at = o.at || [0, 0, 0];
        tag(o, [at[0], at[1] + (o.axis && o.axis !== 'y' ? r : h / 2) + 0.22, at[2]]);
        return put(aim(solid(new T.CylinderGeometry(o.top ?? r, r, h, 48), o), o.axis), o);
      },
      /* r outside, hole inside, h thick: a washer, a tube, a rim, a stator. */
      ring(o) {
        const r = o.r ?? 1, inner = o.hole ?? r * 0.8, h = (o.h ?? 0.3) / 2, at = o.at || [0, 0, 0];
        tag(o, [at[0], at[1] + (o.axis && o.axis !== 'y' ? r : h) + 0.22, at[2]]);
        return put(aim(solid(new T.LatheGeometry([[inner, -h], [r, -h], [r, h], [inner, h], [inner, -h]].map((q) => new T.Vector2(...q)), 64), o), o.axis), o);
      },
      /* A wire, a coil, a path: points, or a function of t from 0 to 1. */
      tube(o) {
        const points = typeof o.points === 'function' ? Array.from({ length: 161 }, (_, i) => o.points(i / 160)) : o.points;
        return put(solid(new T.TubeGeometry(new T.CatmullRomCurve3(points.map((q) => new T.Vector3(...q))), Math.max(48, points.length * 2), o.width || 0.05, 10), { tone: o.tone }), o);
      },
      /* Height over a plane: f(x, z) gives y. */
      surface(o) {
        const [a, b] = o.x || [-2, 2], [c, d] = o.z || [-2, 2], n = o.steps || 40, geometry = new T.PlaneGeometry(1, 1, n, n), q = geometry.attributes.position;
        for (let i = 0; i < q.count; i++) { const x = a + (q.getX(i) + 0.5) * (b - a), z = c + (0.5 - q.getY(i)) * (d - c); q.setXYZ(i, x, o.f(x, z), z); }
        geometry.computeVertexNormals();
        const mesh = solid(geometry, o);
        mesh.material.side = T.DoubleSide;
        return put(mesh, o);
      },
      line(o) { return put(new T.Line(new T.BufferGeometry().setFromPoints(o.points.map((q) => new T.Vector3(...q))), new T.LineBasicMaterial({ color: color(o.tone) })), o); },
      arrow(o) {
        const a = new T.Vector3(...o.from), b = new T.Vector3(...o.to), way = b.clone().sub(a), far = way.length();
        if (!far) return null;
        const w = o.width || 0.04, head = Math.min(far * 0.4, w * 7), g = new T.Group();
        const shaft = solid(new T.CylinderGeometry(w, w, far - head, 12), { tone: o.tone, at: [0, (far - head) / 2, 0] });
        const tip = solid(new T.ConeGeometry(w * 2.6, head, 16), { tone: o.tone, at: [0, far - head / 2, 0] });
        g.add(shaft, tip);
        g.position.copy(a);
        g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), way.normalize());
        tag(o, a.clone().lerp(b, 0.5).add(new T.Vector3(0, 0.22, 0)).toArray());
        return put(g, o);
      },
    };
  }

  /* Code excerpts live in <script type="text/plain" data-code="path" data-from="12">. */
  const cite = (ref) => {
    const m = /^(.+):(\d+)(?:-(\d+))?$/.exec(ref);
    if (!m) throw Error(`tour: "${ref}" is not file:line or file:line-line`);
    return { file: m[1], a: Number(m[2]), b: Number(m[3] || m[2]) };
  };
  function excerpt(ref) {
    const { file, a, b } = cite(ref);
    for (const node of document.querySelectorAll('script[data-code]')) {
      const from = Number(node.dataset.from || 1), lines = node.textContent.replace(/<\\\/script/gi, '</script').replace(/^\n|\n[ \t]*$/g, '').split('\n');
      if (node.dataset.code === file && a >= from && b < from + lines.length && a <= b) return { file, a, b, from, lines, node };
    }
    throw Error(`tour: no excerpt on the page contains ${ref}`);
  }

  /* One system seen in several linked views, walked through step by step. */
  function tour(target, { views, parts = {}, steps = [], start = {} }) {
    /* A step's p moves the pictures that are functions of it; what it leaves out keeps its last value. */
    const pose = (to) => Object.assign({}, start, ...steps.slice(0, to + 1).map((s) => s.p || {}));
    if (steps[0]?.ask && steps[0].p) for (const key of Object.keys(steps[0].p)) if (!(key in start)) throw Error(`tour: the first step asks before showing, so give "start" a value for ${key}`);
    const first = steps[0]?.ask ? -1 : 0;
    const box = document.querySelector(target);
    const stages = views.map((v) => el('div', { class: 'view' }));
    const said = el('div', { class: 'telling', 'aria-live': 'polite' }), code = el('div', { class: 'code' }), state = el('dl', { class: 'state' });
    let at = 0, open = false, picked = null, view = 0, shownCode, shownP = JSON.stringify(pose(first));
    const pick = (id) => { if (parts[id]) { picked = id; draw(); } };
    const tabs = views.map((v, i) => el('button', { type: 'button', onclick: () => { view = i; draw(true); } }, v.name));
    box.classList.add('tour');
    box.append(el('div', { class: 'sight' }, views.length > 1 && el('div', { class: 'tabs', role: 'group', 'aria-label': t.views }, tabs), stages), el('div', { class: 'side' }, said, state, code));

    const drawn = views.map((v, i) => {
      if (v.space) {
        return space(stages[i], v.space, pose(first), pick);
      }
      const picture = v.svg || v.diagram, moves = typeof picture === 'function', view = { host: stages[i], marks: [] };
      view.draw = (p) => {
        if (!moves && view.marks.length) return;
        const made = moves ? picture(p) : picture;
        stages[i].innerHTML = Array.isArray(made) || typeof made === 'string' ? Learn.pair(made) : diagram(made);
        view.marks = dress(stages[i]);
      };
      view.mark = (set) => {
        const any = view.marks.some((m) => set.has(m.dataset.part));  // nothing of this view is lit: dim nothing
        view.marks.forEach((m) => { m.classList.toggle('on', set.has(m.dataset.part)); m.classList.toggle('dim', any && !set.has(m.dataset.part)); });
        stages[i].querySelector('svg')?.classList.toggle('lit', any);
      };
      view.draw(pose(first));
      return view;
    });
    function dress(stage) {
      const marks = [...stage.querySelectorAll('[data-part]')];
      for (const m of marks) {
        const id = m.dataset.part;
        if (!parts[id]) continue;
        m.classList.add('pick');
        m.setAttribute('tabindex', '0'); m.setAttribute('role', 'button'); m.setAttribute('aria-label', parts[id].name || m.textContent);
        m.addEventListener('click', () => pick(id));
        m.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(id); } });
      }
      const svg = stage.querySelector('svg');  // an image hides its parts from screen readers; a group does not
      if (marks.length && svg) svg.setAttribute('role', 'group');
      return marks;
    }
    measure(box);

    /* Every step is drawn once here, so a mistake in any of them shows in the check. */
    const all3d = root.dataset.no3d, lit = () => new Set(drawn.flatMap((d) => [...(d.ids || []), ...(d.marks || []).map((m) => m.dataset.part)]));
    const known = lit();
    for (const [i, s] of steps.entries()) {
      if (!s.text) throw Error(`tour: step ${i + 1} has no text`);
      if (s.view && !views.some((v) => v.name === s.view)) throw Error(`tour: step ${i + 1} opens "${s.view}", which is not a view`);
      if (s.code) excerpt(s.code);
      if (s.p) { drawn.forEach((d) => d.draw(pose(i))); measure(box); }
      const here = lit();
      here.forEach((id) => known.add(id));
      for (const id of s.on || []) if (!here.has(id) && !all3d) throw Error(`tour: step ${i + 1} lights "${id}", which no view draws in that step`);
    }
    if (steps.some((s) => s.p)) drawn.forEach((d) => d.draw(pose(first)));
    for (const [id, part] of Object.entries(parts)) {
      if (!known.has(id) && !all3d) throw Error(`tour: part "${id}" is in no view`);
      if (!part.about) throw Error(`tour: part "${id}" has no about`);
      if (part.code) excerpt(part.code);
    }

    function showCode(ref) {
      if (ref === shownCode) return;
      shownCode = ref;
      if (!ref) { code.replaceChildren(); return; }
      const { file, a, b, from, lines } = excerpt(ref);
      const list = lines.map((line, i) => el('span', { class: from + i >= a && from + i <= b ? 'ln on' : 'ln', 'data-n': String(from + i) }, `${line}\n`));
      const pre = el('pre', { tabindex: '0', 'aria-label': `${file}:${a}-${b}` }, el('code', {}, list));
      code.replaceChildren(el('p', { class: 'file' }, `${file}:${a}${b > a ? `-${b}` : ''}`), pre);
      scrollCode();
    }
    function scrollCode() {
      const pre = code.querySelector('pre'), line = code.querySelector('.ln.on');
      if (!pre || !line) return;
      const on = code.querySelectorAll('.ln.on'), last = on[on.length - 1], size = last.offsetTop + last.offsetHeight - line.offsetTop;
      pre.scrollTop = line.offsetTop - Math.max(8, Math.min(pre.clientHeight / 3, (pre.clientHeight - size) / 2));
    }
    /* On a phone, bring what is lit into sight. */
    let lights = new Set();
    function center() {
      const d = drawn[view];
      if (d.marks) d.host.classList.toggle('more', d.host.scrollWidth > d.host.clientWidth + 2);
      const span = (ids) => { const q = d.marks.filter((m) => ids.includes(m.dataset.part)).map((m) => m.getBoundingClientRect()); return [Math.min(...q.map((c) => c.left)), Math.max(...q.map((c) => c.right))]; };
      const lit = d.marks && [...lights].filter((id) => d.marks.some((m) => m.dataset.part === id));
      if (!lit?.length || d.host.scrollWidth <= d.host.clientWidth) return;
      const frame = d.host.getBoundingClientRect(), all = span(lit), [left, right] = all[1] - all[0] > frame.width ? span(lit.slice(-1)) : all;
      d.host.scrollLeft += (left + right) / 2 - (frame.left + frame.right) / 2;
    }
    function go(to) { at = to; open = !steps[at].ask; picked = null; const v = views.findIndex((x) => x.name === steps[at].view); if (v >= 0) view = v; draw(); }
    function draw(onlyView) {
      stages.forEach((s, i) => { s.hidden = i !== view; tabs[i].setAttribute('aria-pressed', String(i === view)); });
      if (onlyView) { center(); return; }
      const step = steps[at], part = picked && parts[picked], waiting = step && !open && !part;
      const set = new Set(part ? [picked] : waiting ? (steps[at - 1]?.on || []) : step?.on || []);
      lights = set;
      const shown = step && !open ? at - 1 : at, p = JSON.stringify(pose(shown));
      if (p !== shownP) { shownP = p; drawn.forEach((d) => d.draw(pose(shown))); }
      drawn.forEach((d) => d.mark(set));
      center();
      const held = said.contains(document.activeElement) && document.activeElement.dataset.act;
      said.replaceChildren(...[
        part ? el('p', { class: 'kind' }, part.name || picked) : steps.length ? el('p', { class: 'kind' }, t.step(at + 1, steps.length)) : el('p', { class: 'note' }, t.pick),
        part ? el('div', { html: part.about }) : waiting ? el('div', { class: 'ask', html: step.ask }) : step && el('div', { html: step.text }),
        steps.length && el('div', { class: 'acts' }, part ? el('button', { type: 'button', 'data-act': 'next', onclick: () => { picked = null; draw(); } }, t.resume) : [
          el('button', { type: 'button', 'data-act': 'back', disabled: at === 0, onclick: () => go(at - 1) }, t.back),
          waiting ? el('button', { type: 'button', class: 'main', 'data-act': 'next', onclick: () => { open = true; draw(); } }, t.reveal)
            : el('button', { type: 'button', class: 'main', 'data-act': 'next', disabled: at === steps.length - 1, onclick: () => go(at + 1) }, t.next)]),
      ].filter(Boolean));
      math(said);
      if (held) [...said.querySelectorAll('button')].sort((a, b) => (b.dataset.act === held) - (a.dataset.act === held)).find((b) => !b.disabled)?.focus({ preventScroll: true });
      const values = !part && (waiting ? steps[at - 1]?.state : step?.state) || {}, before = steps[at - 1]?.state || {};
      state.replaceChildren(...Object.entries(values).map(([key, value]) => el('div', { class: !waiting && at && before[key] !== value ? 'new' : '' }, el('dt', {}, key), el('dd', {}, String(value)))));
      showCode(part ? part.code : waiting ? steps[at - 1]?.code : step?.code);
    }
    /* 3D parts can only be pointed at, so every part also gets a button. */
    if (views.some((v) => v.space) && Object.keys(parts).length) box.querySelector('.sight').append(el('div', { class: 'chips', role: 'group', 'aria-label': t.parts },
      Object.entries(parts).map(([id, part]) => el('button', { type: 'button', onclick: () => pick(id) }, part.name || id))));
    if (steps.length) go(0); else draw();
    let width = 0;  // behind a prediction the tour has no size yet: place everything when it appears
    new ResizeObserver(() => { if (box.clientWidth === width) return; width = box.clientWidth; center(); scrollCode(); }).observe(box);
  }

  Object.assign(Learn, { plot, grid, diagram, space, tour, measure });
})();
