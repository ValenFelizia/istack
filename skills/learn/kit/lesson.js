/* Lesson kit: exercises, depth switch, worked examples, explorers and the results block.
   Classic script with no dependencies except KaTeX, so lessons open from disk. */
(() => {
  'use strict';
  const root = document.documentElement;
  const TEXT = {
    en: {
      pre: 'Predict first', choice: 'Your turn', number: 'Your turn', short: 'Your turn', order: 'Put in order', match: 'Match each one', choose: 'Choose…', recall: 'Explain it yourself',
      many: 'More than one may be right.', sure: 'How sure are you?', guess: 'Guessing', think: 'Fairly sure', certain: 'Certain',
      check: 'Check', hint: 'Hint', idk: "I don't know", retry: 'Try again', show: 'Show solution', compare: 'Compare with the model answer',
      right: 'Correct', wrong: 'Not yet', preRight: 'Your prediction holds', preWrong: 'Your prediction does not hold', solution: 'Solution', yours: 'Your answer',
      rubric: 'Tick only what your answer actually said:', answer: 'Your answer', up: 'Move up', down: 'Move down',
      locked: 'Answer the question above to continue.', next: 'Next step', ask: 'Think of the next step before you reveal it.',
      results: 'Send your results', done: (a, b) => `${a} of ${b} exercises attempted.`, unclear: 'What is still unclear, or what would you like to ask?',
      copy: 'Copy results', copied: 'Copied. Paste it in the chat.', manual: 'Select the text below and copy it.', why: 'Paste them in the chat. They decide what you review and what comes next.',
      verdict: 'This visual…', helped: 'helped me', confused: 'confused me',
      play: 'Play', stop: 'Stop', met: 'done', saw: 'What did you see in it?',
      share: 'Send to another device', less: 'One step less', more: 'One step more',
      reset: 'Start over', resetAsk: 'Practise this page again from the start? Your first answers stay in the results.', practice: 'Practice: the results keep your first attempt.', dark: 'Dark', light: 'Light',
    },
    es: {
      pre: 'Primero, predecí', choice: 'Te toca', number: 'Te toca', short: 'Te toca', order: 'Ordená los pasos', match: 'Uní cada uno con el suyo', choose: 'Elegí…', recall: 'Explicalo con tus palabras',
      many: 'Puede haber más de una correcta.', sure: '¿Cuánta seguridad tenés?', guess: 'Ninguna', think: 'Bastante', certain: 'Total',
      check: 'Comprobar', hint: 'Pista', idk: 'No lo sé', retry: 'Probar de nuevo', show: 'Ver la solución', compare: 'Comparar con la respuesta modelo',
      right: 'Correcto', wrong: 'Todavía no', preRight: 'Tu predicción se cumple', preWrong: 'Tu predicción no se cumple', solution: 'Solución', yours: 'Tu respuesta',
      rubric: 'Marcá sólo lo que tu respuesta dijo de verdad:', answer: 'Tu respuesta', up: 'Subir', down: 'Bajar',
      locked: 'Respondé la pregunta de arriba para seguir.', next: 'Paso siguiente', ask: 'Pensá el paso siguiente antes de verlo.',
      results: 'Enviá tus resultados', done: (a, b) => `Intentaste ${a} de ${b} ejercicios.`, unclear: '¿Qué te quedó sin entender o qué querés preguntar?',
      copy: 'Copiar resultados', copied: 'Copiado. Pegalo en el chat.', manual: 'Seleccioná el texto de abajo y copialo.', why: 'Pegalos en el chat. Con eso se decide qué repasás y qué sigue.',
      verdict: 'Este visual…', helped: 'me ayudó', confused: 'me confundió',
      play: 'Animar', stop: 'Parar', met: 'logrado', saw: '¿Qué viste ahí?',
      share: 'Enviar a otro dispositivo', less: 'Un paso menos', more: 'Un paso más',
      reset: 'Empezar de nuevo', resetAsk: '¿Practicar de nuevo desde el principio? Tus primeras respuestas quedan en los resultados.', practice: 'Práctica: en los resultados queda tu primer intento.', dark: 'Oscuro', light: 'Claro',
    },
  };
  const t = TEXT[(root.lang || 'en').slice(0, 2)] || TEXT.en;
  const flags = new URLSearchParams(location.hash.slice(1));
  const fail = (e) => { root.dataset.learnError = `${root.dataset.learnError || ''}${e.message || e}; `; console.error(e); };
  addEventListener('error', (e) => fail(e.error || e.message));

  /* Storage can be missing or blocked: the page works without it. */
  const KEY = `learn:${location.pathname}:${root.dataset.lesson}`;  // two copies of a site do not share answers
  const store = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* not saved */ } },
    drop(key) { try { localStorage.removeItem(key); } catch { /* not saved */ } },
  };
  const memory = store.get(KEY) || {};
  memory.answers ||= {};
  const save = () => store.set(KEY, memory);
  if (!memory.stamp) { memory.stamp = `${new Date().toISOString()}-${Math.random().toString(36).slice(2, 8)}`; save(); }
  /* The same page in another tab changed: take its answers before writing over them.
     Opening the page must not write, or two tabs would keep reloading each other. */
  addEventListener('storage', (e) => { if (e.key === KEY) location.reload(); });

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === false || value == null) continue;
      if (key === 'html') node.innerHTML = value;
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else if (key in node && typeof value !== 'string') node[key] = value;
      else node.setAttribute(key, value === true ? '' : value);
    }
    node.append(...children.flat().filter((c) => c != null && c !== false));
    return node;
  }
  function math(node) {
    if (window.renderMathInElement) renderMathInElement(node, { delimiters: [{ left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }], throwOnError: false });
    for (const bad of node.querySelectorAll('.katex-error')) fail(`formula: ${bad.title}`);
  }

  /* Same shuffle every time the page opens, a new one for each attempt at the lesson. */
  function shuffled(count, seed) {
    let h = 2166136261;
    for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const next = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
    const list = [...Array(count).keys()];
    for (let i = count - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  }

  const plain = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ');
  /* "1.000" can be one or a thousand, by country: both readings are tried. */
  function readings(text) {
    const s = text.trim().replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1').replace(/\s*\/\s*/, '/');
    const grouped = /^[-+]?[1-9]\d{0,2}([.,])\d{3}(\1\d{3})*$/.test(s) || /^[-+]?[1-9]\d{0,2}(\.\d{3})+,\d+$/.test(s) || /^[-+]?[1-9]\d{0,2}(,\d{3})+\.\d+$/.test(s);
    const tail = Math.max(s.lastIndexOf('.'), s.lastIndexOf(','));
    const both = s.includes('.') && s.includes(',');
    const thousands = grouped ? (both ? s.slice(0, tail).replace(/[.,]/g, '') + '.' + s.slice(tail + 1) : s.replace(/[.,]/g, '')) : null;
    return [toNumber(s), thousands === null ? NaN : Number(thousands)].filter((n) => Number.isFinite(n) && Math.abs(n) <= Number.MAX_SAFE_INTEGER);
  }
  function toNumber(text) {
    const s = text.replace(',', '.');
    if (!s || /\s/.test(s)) return NaN;
    const parts = s.split('/').map((part) => (part ? Number(part) : NaN));
    return parts.length === 1 ? parts[0] : parts.length === 2 && parts[1] ? parts[0] / parts[1] : NaN;
  }

  const textOf = (html) => {
    const box = el('div', { html });
    for (const image of box.querySelectorAll('img')) image.replaceWith(`[${image.alt}]`);
    return box.textContent.trim();
  };

  /* What was asked and how it is judged. learn.py computes the same value, to tell an edited question. */
  function revision(ex) {
    const number = (n) => {
      if (typeof n !== 'number') return '';
      const view = new DataView(new ArrayBuffer(8));
      view.setFloat64(0, n);
      return [...new Uint8Array(view.buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');
    };
    const text = [ex.prompt || '', ...(ex.options || []).map((o) => o.text || ''),
      ex.type || '', ex.objective || '', ex.unit || '', ex.exact ? 'exact' : '', number(ex.answer), number(ex.tol), (ex.options || []).map((o) => (o.ok ? '+' : '-')).join(''),
      ...(ex.accept || []), ...(ex.items || []), ...(ex.rubric || []), ...(ex.pairs || []).flat(), ...(ex.extra || []), ''].join('\x1f');
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return (h >>> 0).toString(16).padStart(8, '0');
  }
  const localTime = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 23); };
  const newId = () => Array.from(crypto.getRandomValues(new Uint32Array(2)), (n) => n.toString(36)).join('');

  /* Each type: draw its input, tell if it is ready, judge it, and say it as text. */
  const KINDS = {
    choice: {
      draw(ex, s, redraw) {
        const many = ex.options.filter((o) => o.ok).length > 1;
        return el('fieldset', {}, many && el('legend', {}, t.many), shuffled(ex.options.length, ex.id + memory.stamp).map((i) =>
          el('label', { class: 'option' }, el('input', { type: many ? 'checkbox' : 'radio', name: `${ex.key}-pick`, checked: (s.pick || []).includes(i), onchange: (e) => {
            s.pick = many ? (e.target.checked ? [...(s.pick || []), i] : s.pick.filter((x) => x !== i)) : [i];
            redraw();
          } }), el('span', { html: ex.options[i].text }))));
      },
      ready: (s) => s.pick?.length > 0,
      judge: (ex, s) => ex.options.every((o, i) => Boolean(o.ok) === s.pick.includes(i)),
      said: (ex, s) => (s.pick || []).map((i) => textOf(ex.options[i].text)).join(' + '),
      why: (ex, s) => s.pick.map((i) => el('p', { html: ex.options[i].why })),
    },
    number: {
      draw: (ex, s, redraw) => field(ex, s, redraw, 'decimal'),
      ready: (s) => readings(s.text || '').length > 0,
      judge: (ex, s) => readings(s.text).some((n) => Math.abs(n - ex.answer) <= (ex.tol ?? (Number.isInteger(ex.answer) ? 0 : Math.abs(ex.answer) * 0.01))),
      said: (ex, s) => `${s.text || ''} ${ex.unit || ''}`.trim(),
    },
    short: {
      draw: (ex, s, redraw) => field(ex, s, redraw, 'text'),
      ready: (s) => Boolean((s.text || '').trim()),
      judge: (ex, s) => ex.accept.some((a) => (ex.exact ? a.trim() === s.text.trim() : plain(a) === plain(s.text))),
      said: (ex, s) => s.text || '',
    },
    order: {
      draw(ex, s, redraw) {
        if (!s.order) {
          s.order = shuffled(ex.items.length, ex.id + memory.stamp);
          if (this.judge(ex, s)) s.order.push(s.order.shift());  // never already solved
        }
        const move = (from, to) => { [s.order[from], s.order[to]] = [s.order[to], s.order[from]]; s.moved = true; redraw(); };
        return el('div', {}, s.order.map((i, at) => el('div', { class: 'item' }, el('span', { html: ex.items[i] }),
          el('button', { type: 'button', 'data-focus': `${i} up`, 'aria-label': `${t.up}: ${textOf(ex.items[i])}`, disabled: at === 0, onclick: () => move(at, at - 1) }, '\u2191'),
          el('button', { type: 'button', 'data-focus': `${i} down`, 'aria-label': `${t.down}: ${textOf(ex.items[i])}`, disabled: at === s.order.length - 1, onclick: () => move(at, at + 1) }, '\u2193'))));
      },
      ready: () => true,
      judge: (ex, s) => s.order.every((i, at) => ex.items[i] === ex.items[at]),
      said: (ex, s) => (s.order || []).map((i) => textOf(ex.items[i])).join(' > '),
    },
    /* Name the numbered parts of a picture, or join each thing with its pair. */
    match: {
      draw(ex, s, redraw) {
        s.match ||= {};
        const names = [...ex.pairs.map((q) => q[1]), ...(ex.extra || [])], order = shuffled(names.length, ex.id + memory.stamp);
        return el('div', {}, ex.pairs.map(([left], i) => el('label', { class: 'item' }, el('span', { html: left }),
          el('select', { 'data-focus': `m${i}`, onchange: (e) => { s.match[i] = e.target.value; redraw(); } }, el('option', { value: '' }, t.choose),
            order.map((n) => el('option', { value: names[n], selected: s.match[i] === names[n] }, names[n]))))));
      },
      ready: (s) => Object.values(s.match || {}).filter(Boolean).length > 0,
      judge: (ex, s) => ex.pairs.every(([, right], i) => s.match[i] === right),
      said: (ex, s) => ex.pairs.map(([left], i) => `${textOf(left)} = ${s.match?.[i] || '?'}`).join('; '),
    },
    recall: {
      draw(ex, s, redraw) {
        const box = el('textarea', { 'aria-label': t.answer, 'aria-describedby': `${ex.key}-prompt`, oninput: (e) => { s.text = e.target.value; redraw(true); } });
        box.value = s.text || '';
        return box;
      },
      ready: (s) => (s.text || '').trim().length > 2,
      said: (ex, s) => s.text || '',
    },
  };
  function field(ex, s, redraw, mode) {
    const input = el('input', { type: 'text', inputmode: mode, autocomplete: 'off', 'aria-label': t.answer, 'aria-describedby': `${ex.key}-prompt`, oninput: (e) => { s.text = e.target.value; redraw(true); } });
    input.value = s.text || '';
    return el('div', { class: 'short' }, input, ex.unit && el('span', { class: 'label', html: ex.unit }));
  }

  /* What is reported is the first attempt, whole; later attempts are practice. */
  function commit(ex, s, right) {
    if (s.first) return;
    s.first = { attempt: newId(), at: localTime(), rev: s.rev, visual: ex.visual || null, answer: s.idk ? "(didn't know)" : KINDS[ex.type].said(ex, s), confidence: s.idk ? 'guess' : s.sure, hints: s.hints };
    s.grade = !right ? 'again' : credit(s);
  }
  const credit = (s) => (s.first.confidence === 'guess' || s.first.hints ? 'hard' : 'good');

  const all = [];
  function mount(box, ex) {
    ex.key = ex.topic ? `${ex.topic}/${ex.id}` : ex.id;
    const rev = ex.rev || revision(ex);
    if (memory.answers[ex.key]?.rev !== rev) memory.answers[ex.key] = { hints: 0, rev };  // an edited question starts again
    const s = memory.answers[ex.key];
    const kind = KINDS[ex.type];
    if (!kind) throw Error(`${ex.id}: unknown type ${ex.type}`);
    all.push({ ex, s });
    box.classList.add('turn');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-labelledby', `${ex.key}-prompt`);
    let check;
    box.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.isComposing || e.target.type !== 'text' || s.phase) return;
      e.preventDefault();
      if (!check.disabled) check.click(); else if (!s.sure) box.querySelector(`[name="${ex.key}-sure"]`).focus();
    });

    const finish = (phase) => { s.phase = phase; s.tried = true; draw(); progress(); };
    const redraw = (light) => {
      save();
      if (light) { if (check) check.disabled = !(kind.ready(s) && s.sure); return; }
      draw(true);
    };

    function draw(keepFocus) {
      const held = keepFocus && document.activeElement?.dataset.focus;
      const at = keepFocus ? [...box.querySelectorAll('input,button,textarea,select')].indexOf(document.activeElement) : -1;
      const parts = [el('p', { class: 'kind' }, ex.pre ? t.pre : t[ex.type]), el('div', { class: 'prompt', id: `${ex.key}-prompt`, html: ex.prompt })];
      const solution = () => el('div', { class: 'said plain' }, el('strong', {}, t.solution), el('div', { html: ex.solution }));
      if (!s.phase) {
        parts.push(kind.draw(ex, s, redraw));
        (ex.hints || []).slice(0, s.hints).forEach((h) => parts.push(el('div', { class: 'hint', html: h })));
        parts.push(el('fieldset', {}, el('legend', {}, t.sure), el('div', { class: 'sure' }, ['guess', 'think', 'certain'].map((level) =>
          el('label', { class: 'option' }, el('input', { type: 'radio', name: `${ex.key}-sure`, checked: s.sure === level, onchange: () => { s.sure = level; redraw(); } }), t[level])))));
        check = el('button', { type: 'button', class: 'main', disabled: !(kind.ready(s) && s.sure), onclick: () => {
          if (ex.type === 'recall') { commit(ex, s, false); return finish('rate'); }
          s.right = kind.judge(ex, s);
          commit(ex, s, s.right);
          finish(s.right || ex.pre ? 'done' : 'missed');
        } }, ex.type === 'recall' ? t.compare : t.check);
        const left = (ex.hints || []).length - s.hints;
        parts.push(el('div', { class: 'acts' }, check,
          left > 0 && el('button', { type: 'button', onclick: () => { s.hints++; redraw(); } }, `${t.hint} (${left})`),
          el('button', { type: 'button', onclick: () => { s.right = false; s.idk = true; commit(ex, s, false); finish('done'); } }, t.idk)));
      } else if (s.phase === 'missed') {
        parts.push(el('div', { class: 'said wrong', role: 'status' }, el('strong', {}, `${t.wrong}: `), el('p', {}, kind.said(ex, s)), kind.why?.(ex, s)));
        parts.push(el('div', { class: 'acts' }, el('button', { type: 'button', class: 'main', onclick: () => { s.phase = null; s.practice = true; draw(); save(); } }, t.retry),
          el('button', { type: 'button', onclick: () => finish('done') }, t.show)));
      } else {
        const text = kind.said(ex, s);
        if (ex.type === 'recall') {
          if (!s.idk) parts.push(el('div', { class: 'said' }, el('strong', {}, t.yours), el('p', { style: 'white-space:pre-wrap' }, text)));
          parts.push(solution());
          if (!s.idk && !ex.pre) {
            s.points ||= ex.rubric.map(() => false);
            const rate = () => { if (s.practice) return; const n = s.points.filter(Boolean).length; s.grade = n === s.points.length ? credit(s) : n ? 'hard' : 'again'; };
            rate();
            parts.push(el('fieldset', {}, el('legend', {}, t.rubric), ex.rubric.map((point, i) => el('label', { class: 'option' },
              el('input', { type: 'checkbox', checked: s.points[i], onchange: (e) => { s.points[i] = e.target.checked; rate(); save(); progress(); } }), el('span', { html: point })))));
          }
        } else {
          if (!s.idk) parts.push(el('div', { class: `said ${s.right ? 'right' : 'wrong'}`, role: 'status' },
            el('strong', {}, ex.pre ? (s.right ? t.preRight : t.preWrong) : s.right ? t.right : t.wrong), el('p', {}, text), kind.why?.(ex, s)));
          parts.push(solution());
        }
      }
      if (s.practice && s.phase) parts.push(el('p', { class: 'note' }, t.practice));
      box.replaceChildren(...parts);
      math(box);
      const mover = held && box.querySelector(`[data-focus="${held}"]`);
      if (mover) (mover.disabled ? mover.parentNode.querySelector('button:not(:disabled)') : mover).focus({ preventScroll: true });
      else if (at >= 0) box.querySelectorAll('input,button,textarea,select')[at]?.focus({ preventScroll: true });
      else if (s.phase && document.activeElement === document.body && box.dataset.live) { box.tabIndex = -1; box.focus({ preventScroll: true }); }
      box.dataset.live = '1';
    }
    draw();
  }

  /* Results: one block of text the learner pastes in the chat. */
  let panel;
  function block() {
    const answers = all.filter(({ s }) => s.first).map(({ ex, s }) => ({
      topic: ex.topic || root.dataset.topic, lesson: ex.lesson || root.dataset.lesson, id: ex.id,
      variant: ex.variant || 0, grade: s.grade || null, ...s.first,
    }));
    return JSON.stringify({ learn: 2, stamp: memory.stamp, topic: root.dataset.topic, lesson: root.dataset.lesson, answers,
      visuals: visuals.map((f) => ({ id: f.id, kind: f.dataset.visual, from: f.dataset.from || '', vote: memory.visuals[f.id]?.vote || null, at: memory.visuals[f.id]?.at, why: memory.visuals[f.id]?.vote === 'confused' ? memory.visuals[f.id].why || '' : '' })),
      skipped: all.filter(({ s }) => !s.first).map(({ ex }) => (ex.topic ? `${ex.topic} ${ex.id}` : ex.id)), unclear: memory.unclear || '' });
  }
  function progress(opening) {
    if (!opening) save();
    for (const section of document.querySelectorAll('[data-after]')) {
      const open = flags.has('open') || section.dataset.after.split(/\s+/).every((id) => all.find(({ ex }) => ex.id === id)?.s.tried);
      if (section.hidden === open || !section.dataset.set) {
        section.hidden = !open;
        section.dataset.set = '1';
      }
    }
    document.querySelectorAll('.locked').forEach((sign) => sign.remove());
    for (const section of document.querySelectorAll('[data-after]')) {  // one notice for several closed sections in a row
      if (section.hidden && !(section.previousElementSibling?.hidden && 'after' in section.previousElementSibling.dataset)) section.before(el('p', { class: 'locked' }, t.locked));
    }
    if (panel) {
      panel.count.textContent = t.done(all.filter(({ s }) => s.tried).length, all.length);
      panel.text.value = block();
    }
  }
  /* <figure id="0001-v1" data-visual="kind">: the learner says whether it helped. */
  const visuals = [...document.querySelectorAll('figure[data-visual]')];
  memory.visuals ||= {};
  function verdict(figure) {
    const why = el('input', { type: 'text', 'aria-label': t.saw, placeholder: t.saw, hidden: memory.visuals[figure.id]?.vote !== 'confused', oninput: (e) => { Object.assign(memory.visuals[figure.id], { why: e.target.value, at: new Date().toISOString() }); progress(); } });
    why.value = memory.visuals[figure.id]?.why || '';
    figure.append(el('fieldset', { class: 'verdict' }, el('legend', {}, t.verdict), ['helped', 'confused'].map((vote) =>
      el('label', {}, el('input', { type: 'radio', name: `${figure.id}-vote`, checked: memory.visuals[figure.id]?.vote === vote, onchange: () => { memory.visuals[figure.id] = { vote, at: new Date().toISOString(), why: why.value }; why.hidden = vote !== 'confused'; progress(); } }), ` ${t[vote]}`))), why);
  }
  function results() {
    const count = el('p', { 'aria-live': 'polite' });
    const text = el('textarea', { class: 'copy', readOnly: true, 'aria-label': t.results, onclick: (e) => e.target.select() });
    const unclear = el('textarea', { id: 'unclear', oninput: (e) => { memory.unclear = e.target.value; progress(); } });
    unclear.value = memory.unclear || '';
    const button = el('button', { type: 'button', class: 'main', onclick: async () => {
      progress();
      let ok = false;
      try { await navigator.clipboard.writeText(text.value); ok = true; } catch { text.select(); try { ok = document.execCommand('copy'); } catch { /* manual */ } }
      button.textContent = ok ? t.copied : t.manual;
      setTimeout(() => { button.textContent = t.copy; }, 4000);
    } }, t.copy);
    panel = { count, text };
    document.querySelector('main').append(el('section', { class: 'beat results' }, el('h2', {}, t.results), count,
      el('label', { for: 'unclear' }, t.unclear), unclear, el('p', {}, t.why),
      el('div', { class: 'acts' }, button,
        navigator.share && matchMedia('(pointer: coarse)').matches && el('button', { type: 'button', onclick: () => { progress(); navigator.share({ text: text.value }).catch(() => {}); } }, t.share),
        el('button', { type: 'button', onclick: () => { if (!confirm(t.resetAsk)) return;
        /* The first attempt stays on record: after seeing the solutions, the rest is practice. */
        for (const [key, s] of Object.entries(memory.answers)) memory.answers[key] = { hints: s.first ? 0 : s.hints, rev: s.rev, first: s.first, grade: s.grade, practice: Boolean(s.first) };
        save(); location.reload(); } }, t.reset)), text));
  }

  /* <div class="depth"><div data-level="Gist">…</div><div data-level="Full">…</div></div> */
  function depth(box) {
    const levels = [...box.querySelectorAll(':scope > [data-level]')];
    const start = Math.max(0, levels.findIndex((l) => 'start' in l.dataset));
    const tabs = levels.map((level, i) => el('button', { type: 'button', onclick: () => pick(i) }, level.dataset.level));
    const pick = (at) => levels.forEach((level, i) => { level.hidden = i !== at; tabs[i].setAttribute('aria-pressed', String(i === at)); });
    box.prepend(el('div', { class: 'tabs' }, tabs));
    pick(start);
  }

  /* <ol class="worked"><li>shown</li><li data-ask="What follows, and why?">revealed</li></ol> */
  function worked(list) {
    const steps = [...list.children];
    let shown = steps.findIndex((li) => 'ask' in li.dataset);
    if (shown < 0) return;
    const ask = el('p', { class: 'ask' });
    const button = el('button', { type: 'button', onclick: () => { shown++; draw(); } }, t.next);
    const box = el('div', { class: 'turn' }, ask, button);
    const draw = () => {
      steps.forEach((li, i) => { li.hidden = i >= shown; });
      box.hidden = shown >= steps.length;
      ask.textContent = steps[shown]?.dataset.ask || t.ask;
    };
    list.after(box);
    if (flags.has('open')) shown = steps.length;
    draw();
  }

  /* Learn.explore('#id', { params, view, readouts, goals }): see references/kit.md */
  function explore(target, { params = [], view, space, readouts = [], goals = [] }) {
    const box = document.querySelector(target);
    const p = Object.fromEntries(params.map((x) => [x.id, x.value]));
    const stage = el('div', { class: 'view' }), solid = el('div', { class: 'view' }), plays = {};
    const show = (n) => (Number.isInteger(n) ? String(n) : n.toLocaleString(root.lang || 'en', { maximumFractionDigits: 4 }));
    const numbers = readouts.map((r) => el('dd'));
    const targets = goals.map((g) => el('li', { html: g.text }));
    const shows = {};
    box.classList.add('turn');
    box.append(...[
      space && solid,
      view && stage,
      readouts.length && el('dl', { class: 'readouts' }, readouts.map((r, i) => el('div', {}, el('dt', { html: r.label }), numbers[i]))),
      ...params.map((x) => el('div', { class: 'slider' }, el('label', { for: `${box.id}-${x.id}` }, el('span', { class: 'label', html: x.label }), shows[x.id] = el('output', { class: 'label' })),
        el('input', { type: 'range', id: `${box.id}-${x.id}`, min: String(x.min), max: String(x.max), step: String(x.step ?? 1), value: String(x.value), oninput: (e) => { stop(); p[x.id] = Number(e.target.value); draw(); } }),
        (x.max - x.min) / (x.step ?? 1) > 40 && el('div', { class: 'fine' }, [[-1, '\u2212', t.less], [1, '+', t.more]].map(([way, sign, name]) => el('button', { type: 'button', 'aria-label': `${name}: ${textOf(x.label)}`, onclick: () => {
          const input = box.querySelector(`#${box.id}-${x.id}`);
          stop(); input[way > 0 ? 'stepUp' : 'stepDown'](); p[x.id] = Number(input.value); draw();
        } }, sign))),
        x.play && (plays[x.id] = el('button', { type: 'button', onclick: () => (running?.id === x.id ? stop() : play(x)) }, `\u25b6 ${t.play}`)))),
      goals.length && el('ul', { class: 'goals', 'aria-live': 'polite' }, targets),
    ].filter(Boolean));
    /* play: seconds to go from min to max. The learner starts it, stops it, and can still drag. */
    let scene, running;
    function stop() { if (!running) return; cancelAnimationFrame(running.frame); plays[running.id].textContent = `\u25b6 ${t.play}`; running = null; }
    function play(x) {
      stop();
      const input = box.querySelector(`#${box.id}-${x.id}`), step = x.step ?? 1, size = x.max - x.min;
      const from = p[x.id] >= x.max ? x.min : p[x.id];
      running = { id: x.id, start: null };
      plays[x.id].textContent = `\u25a0 ${t.stop}`;
      const tick = (now) => {
        if (!running) return;
        running.start ??= now;
        const gone = ((now - running.start) / 1000 / x.play) * size, raw = x.loop ? x.min + ((from - x.min + gone) % size) : Math.min(x.max, from + gone);
        const value = Number((x.min + Math.round((raw - x.min) / step) * step).toFixed(10));
        if (value !== p[x.id]) { p[x.id] = value; input.value = value; draw(); }
        if (!x.loop && raw >= x.max) { stop(); return; }
        running.frame = requestAnimationFrame(tick);
      };
      running.frame = requestAnimationFrame(tick);
    }
    function draw() {
      if (view) { const made = view(p); stage.innerHTML = window.Learn.pair(made); if (stage.textContent.includes('\\')) math(stage); }
      if (space) { if (scene) scene.draw(p); else scene = Learn.space(solid, space, p); }
      params.forEach((x) => { shows[x.id].textContent = `${show(p[x.id])}${x.unit ? ` ${x.unit.trim()}` : ''}`; });
      readouts.forEach((r, i) => { numbers[i].textContent = r.value(p); });
      goals.forEach((g, i) => { if (g.test(p) && !targets[i].classList.contains('met')) { targets[i].classList.add('met'); targets[i].append(el('span', { class: 'sign' }, ` \u2713 ${t.met}`)); } });
    }
    goals.forEach((g) => { if (g.test(p)) fail(`${target}: the goal "${textOf(g.text)}" is met before touching anything`); });
    draw();
    math(box);
    window.Learn.measure?.(box);
    if (flags.has('open')) {  // the check also sees every control at both ends
      for (const x of params) for (const end of [x.min, x.max]) { const was = p[x.id]; p[x.id] = end; draw(); window.Learn.measure?.(box); p[x.id] = was; }
      targets.forEach((li) => { li.classList.remove('met'); li.querySelector('.sign')?.remove(); });
      draw();
    }
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const waiting = [];  // what must finish before the page counts as ready
  /* Two pictures returned together are shown side by side. */
  const pair = (made) => (Array.isArray(made) ? `<div class="pair">${made.map((m) => `<div>${m}</div>`).join('')}</div>` : made);
  window.Learn = { explore, pair, kit: { el, math, fail, esc, root, waiting } };

  function theme(name) { root.dataset.theme = name; toggle.textContent = name === 'dark' ? t.light : t.dark; }
  const toggle = el('button', { type: 'button', onclick: () => { const name = root.dataset.theme === 'dark' ? 'light' : 'dark'; theme(name); store.set('learn:theme', name); } });

  try {
    const dark = matchMedia('(prefers-color-scheme: dark)'), system = () => (dark.matches ? 'dark' : 'light');
    if (root.hasAttribute('data-part')) {  // a figure inside a folded text: it follows the page around it
      theme(flags.get('theme') || system());
      dark.addEventListener('change', () => theme(system()));
    } else {
      document.body.append(el('div', { class: 'bar' }, toggle));
      theme(flags.get('theme') || store.get('learn:theme') || system());
    }
    const data = document.getElementById('exercises');
    const list = data ? JSON.parse(data.textContent) : [];
    for (const box of document.querySelectorAll('[data-ex]')) {
      const ex = list.find((e) => e.id === box.dataset.ex && (e.topic || '') === (box.dataset.topic || ''));
      if (!ex) throw Error(`no exercise ${box.dataset.ex}`);
      mount(box, ex);
    }
    document.querySelectorAll('.depth').forEach(depth);
    document.querySelectorAll('ol.worked').forEach(worked);
    math(document.querySelector('main'));
    /* Every exercise must be reachable by answering the ones before it. */
    const reached = new Set();
    for (let before = -1; before < reached.size;) {
      before = reached.size;
      for (const { ex } of all) {
        let open = true;
        for (let up = document.querySelector(`[data-ex="${ex.id}"]`)?.closest('[data-after]'); up; up = up.parentElement.closest('[data-after]')) open &&= up.dataset.after.split(/\s+/).every((id) => reached.has(id));
        if (open) reached.add(ex.id);
      }
    }
    for (const { ex } of all) if (!reached.has(ex.id)) fail(`${ex.id}: nobody can reach it, its data-after never opens`);
    if (all.length) { visuals.forEach(verdict); results(); }
    progress(true);
    /* A figure taller than the window rests on its last line, so its caption is never out of reach. */
    const rest = () => document.querySelectorAll('.bench > figure').forEach((f) => { f.style.top = `${Math.min(64, innerHeight - f.offsetHeight - 16)}px`; });
    const tall = new ResizeObserver(rest);
    document.querySelectorAll('.bench > figure').forEach((f) => tall.observe(f));
    addEventListener('resize', rest);
    addEventListener('load', () => { for (const image of document.images) if (image.complete && !image.naturalWidth) fail(`picture not found: ${image.getAttribute('src')}`); });
    addEventListener('load', () => Promise.all([document.fonts.ready, ...waiting]).then(() => {
      root.dataset.learn = 'ready';
      root.dataset.size = `${root.scrollWidth} ${root.clientWidth} ${root.scrollHeight}`;
    }));
  } catch (error) { fail(error); }
})();
