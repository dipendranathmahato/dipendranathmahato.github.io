/* Section 4.4 · Concavity and Curve Sketching — interactive activities */
(() => {
'use strict';
const {num} = CA;
const nx = v => CA.niceX(v, 3);
const d1 = f => x => CA.deriv(f, x, 1e-5), d2 = f => x => CA.deriv2(f, x, 1e-3);
/* zeros of g on (a, b) by sign change */
const zeros = (g, a, b, n = 2000) => { const z = []; let px = a, pv = g(a); for (let i = 1; i <= n; i++) { const x = a + (b - a) * Math.min(1, (i + 0.37) / n), v = g(x); if (Number.isFinite(v) && Number.isFinite(pv) && pv * v < 0) { let l = px, r = x; for (let k = 0; k < 60; k++) { const m = (l + r) / 2; if (g(l) * g(m) <= 0) r = m; else l = m; } z.push((l + r) / 2); } px = x; pv = v; } return z; };
/* sign chart: cuts are x-values; rows are [name, g, words(+), words(−)] */
const chart = (cuts, a, b, rows, bounded) => {
  const xs = [a, ...cuts, b], ivs = xs.slice(0, -1).map((x, i) => [x, xs[i + 1]]);
  const lab = ([l, r], i) => `${i === 0 && bounded ? '[' : '('}${i === 0 ? (bounded ? nx(l) : '−∞') : nx(l)}, ${i === ivs.length - 1 ? (bounded ? nx(r) : '∞') : nx(r)}${i === ivs.length - 1 && bounded ? ']' : ')'}`;
  return `<div class="ca-scroll-x"><table class="ca-data-table ca-sign-table"><tr><th>interval</th>${ivs.map((v, i) => `<th>${lab(v, i)}</th>`).join('')}</tr>${rows.map(([name, g, pos, neg]) => `<tr><th>${name}</th>${ivs.map(([l, r]) => { const v = g((l + r) / 2); return `<td class="${v > 0 ? 'ca-pos' : 'ca-neg'}">${v > 0 ? '+' : '−'} <small>${v > 0 ? pos : neg}</small></td>`; }).join('')}</tr>`).join('')}</table></div>`;
};

const FN = [
  {t: 'f(x) = 2x³ − 3x²', src: '2x^3 - 3x^2', f: x => 2 * x ** 3 - 3 * x * x, a: -1.2, b: 2, dT: 'f′(x) = 6x(x − 1)', ddT: 'f″(x) = 12x − 6'},
  {t: 'f(x) = x³ − 3x', src: 'x^3 - 3x', f: x => x ** 3 - 3 * x, a: -2.5, b: 2.5, dT: 'f′(x) = 3(x − 1)(x + 1)', ddT: 'f″(x) = 6x'},
  {t: 'f(x) = x⁴ − 4x³', src: 'x^4 - 4x^3', f: x => x ** 4 - 4 * x ** 3, a: -1.5, b: 4.5, dT: 'f′(x) = 4x²(x − 3)', ddT: 'f″(x) = 12x(x − 2)'},
  {t: 'f(x) = x/(x² + 1)', src: 'x/(x^2 + 1)', f: x => x / (x * x + 1), a: -5, b: 5, dT: 'f′(x) = (1 − x²)/(x² + 1)²', ddT: 'f″(x) = 2x(x² − 3)/(x² + 1)³'},
  {t: 'f(x) = x e⁻ˣ', src: 'x e^(-x)', f: x => x * Math.exp(-x), a: -1, b: 6, dT: 'f′(x) = (1 − x)e⁻ˣ', ddT: 'f″(x) = (x − 2)e⁻ˣ'},
  {t: 'f(x) = x + 2 sin x on [0, 2π]', src: 'x + 2sin(x)', f: x => x + 2 * Math.sin(x), a: 0, b: 2 * Math.PI, bounded: true, dT: 'f′(x) = 1 + 2 cos x', ddT: 'f″(x) = −2 sin x'}
];
const pick = (lab, st, key) => {
  let F = FN[+st.p];
  if (key === 'f') st.set('p', 'own', true);
  if (st.p === 'own') { const E = CA.expr(st.f); if (!E) return null; F = {f: E.f, a: -4, b: 4}; }
  else if (key === 'p' || key == null) st.set('f', F.src, true);
  return F;
};
const ctrls = v => [{type: 'select', key: 'p', label: 'Function', value: v, options: FN.map((f, i) => [String(i), f.t]).concat([['own', 'Type your own']])}, {type: 'text', key: 'f', label: 'f(x) =', value: ''}];

/* ---------- 01 · concavity ---------- */
CA.lab('concave-lab', {
  controls: ctrls('0').concat([{type: 'range', key: 'x', label: 'Tangent point x =', min: -1.2, max: 2, step: 0.02, value: -0.5, fmt: v => num(v, 2)}]), plot: {w: 560, h: 340}, plotLabel: 'Graph colored by concavity with a tangent line',
  legend: [['blue', 'concave up (f″ > 0)'], ['orange', 'concave down (f″ < 0)'], ['green', 'tangent line']], readouts: [['dd', 'f″(x)'], ['c', 'at the point'], ['ip', 'inflection points']], bottom: '<div id="concave-chart"></div>'
}, (lab, st, key) => {
  const F = pick(lab, st, key); if (!F) { lab.out('Type a function of x.', 'ca-incorrect'); return; }
  const f = F.f, ddf = d2(f), Y = CA.fitY(f, F.a, F.b, {clip: 60}), P = lab.plane({xmin: F.a, xmax: F.b, ymin: Y.ymin, ymax: Y.ymax, equal: false});
  const ips = zeros(ddf, F.a + 0.02, F.b - 0.02, 1500), xs = [F.a, ...ips, F.b];
  xs.slice(0, -1).forEach((x, i) => { const m = (x + xs[i + 1]) / 2; P.curve(f, {color: ddf(m) > 0 ? 'blue' : 'orange', width: 3.6, from: x, to: xs[i + 1]}); });
  if (key === null || key === 'p' || key === 'f') CA.setRange(st, 'x', {min: F.a, max: F.b, step: 0.02, value: F.a + (F.b - F.a) * 0.2});
  const x = st.x, m = CA.deriv(f, x), y = f(x), c = ddf(x);
  P.lineMB(m, y - m * x, {color: 'green', width: 2}).point(x, y, {color: 'green', r: 6});
  ips.forEach(p => P.point(p, f(p), {color: 'purple', r: 7, label: `(${nx(p)}, ${num(f(p), 3)})`, labelOpt: {size: 11, dy: -12}}));
  P.render();
  lab.read('dd', F.ddT || 'computed numerically'); lab.read('c', `${Math.abs(c) < 1e-3 ? 'f″ ≈ 0' : c > 0 ? 'concave up: tangent below the graph' : 'concave down: tangent above the graph'}`); lab.read('ip', ips.length ? ips.map(p => `x = ${nx(p)}`).join(', ') : 'none');
  document.getElementById('concave-chart').innerHTML = chart(ips, F.a, F.b, [['f″', ddf, 'concave up', 'concave down']], F.bounded);
  lab.out(ips.length ? 'At each purple point the concavity changes: an inflection point. There the tangent line crosses the graph.' : 'The concavity never changes on this window: no inflection points.');
});

/* ---------- 02 · second derivative test ---------- */
const ST = [
  {t: 'f(x) = 2x³ − 3x²', f: x => 2 * x ** 3 - 3 * x * x, a: -1.2, b: 2},
  {t: 'f(x) = x³ − 12x', f: x => x ** 3 - 12 * x, a: -4, b: 4},
  {t: 'f(x) = x⁴ (inconclusive, minimum)', f: x => x ** 4, a: -1.6, b: 1.6},
  {t: 'f(x) = x³ (inconclusive, no extremum)', f: x => x ** 3, a: -1.6, b: 1.6},
  {t: 'f(x) = x⁴ − 4x³', f: x => x ** 4 - 4 * x ** 3, a: -1.5, b: 4.5},
  {t: 'f(x) = sin x + cos x on [0, 2π]', f: x => Math.sin(x) + Math.cos(x), a: 0, b: 2 * Math.PI}
];
CA.lab('second-lab', {
  controls: [{type: 'select', key: 'p', label: 'Function', value: '0', options: ST.map((s, i) => [String(i), s.t])}],
  plot: {w: 540, h: 340}, plotLabel: 'Function with its critical points', bottom: '<div id="second-table"></div>'
}, (lab, st) => {
  const S = ST[+st.p], f = S.f, ddf = d2(f), Y = CA.fitY(f, S.a, S.b), P = lab.plane({xmin: S.a, xmax: S.b, ymin: Y.ymin, ymax: Y.ymax, equal: false});
  P.curve(f, {color: 'blue', width: 3.2});
  const cp = CA.critPoints(f, S.a, S.b).filter(p => p.kind === 'zero');
  const rows = cp.map(p => { const v = ddf(p.x), t = Math.abs(v) < 1e-3 ? 'inconclusive' : v > 0 ? 'local min' : 'local max'; P.point(p.x, f(p.x), {color: t === 'local min' ? 'red' : t === 'local max' ? 'green' : 'purple', r: 7}); return `<tr><td>${nx(p.x)}</td><td>${Math.abs(v) < 1e-3 ? '0' : num(v, 4)}</td><td><b>${t}</b></td><td>${t === 'inconclusive' ? `first derivative test: ${p.type === 'neither' ? 'no extremum' : p.type}` : '—'}</td></tr>`; });
  P.render();
  document.getElementById('second-table').innerHTML = `<div class="ca-scroll-x"><table class="ca-data-table"><tr><th>c with f′(c) = 0</th><th>f″(c)</th><th>second derivative test</th><th>if inconclusive</th></tr>${rows.join('')}</table></div>`;
  lab.out(rows.some(r => r.includes('inconclusive')) ? 'When f″(c) = 0 the second derivative test gives no information; the first derivative test always decides.' : 'f″(c) > 0 means ∪ (a minimum); f″(c) < 0 means ∩ (a maximum).');
});

/* ---------- 03 · shapes ---------- */
CA.cards('shape-cards', [
  {expr: 'f′ > 0 and f″ > 0', correct: 0, why: 'Rising and bending up: increasing faster and faster.'},
  {expr: 'f′ > 0 and f″ < 0', correct: 1, why: 'Rising but bending down: increasing more and more slowly.'},
  {expr: 'f′ < 0 and f″ > 0', correct: 2, why: 'Falling but bending up: decreasing more and more slowly.'},
  {expr: 'f′ < 0 and f″ < 0', correct: 3, why: 'Falling and bending down: decreasing faster and faster.'}
], {options: ['rising, curving up ⤴', 'rising, leveling off ⤳', 'falling, leveling off ⤵', 'falling, steepening ↘']});

/* ---------- 04 · rational functions ---------- */
const RA = [
  {t: '(x² + x − 6)/(2x² + 6)', f: x => (x * x + x - 6) / (2 * x * x + 6), deg: 'equal degrees (2 and 2)', ha: [0.5], ob: null, va: [], res: 'y = 1/2', win: [-12, 12, -2, 2]},
  {t: '(3x + 1)/(x² + 1)', f: x => (3 * x + 1) / (x * x + 1), deg: 'top degree 1 < bottom degree 2', ha: [0], ob: null, va: [], res: 'y = 0', win: [-12, 12, -2.5, 2.5]},
  {t: '(4x² − 1)/(x² − 4)', f: x => (4 * x * x - 1) / (x * x - 4), deg: 'equal degrees', ha: [4], ob: null, va: [-2, 2], res: 'y = 4; vertical x = ±2', win: [-10, 10, -15, 20]},
  {t: '(x² + 1)/(x − 1)', f: x => (x * x + 1) / (x - 1), deg: 'top degree = bottom degree + 1', ha: [], ob: [1, 1], va: [1], res: 'oblique y = x + 1; vertical x = 1', win: [-10, 12, -12, 16]},
  {t: '(2x³ − x)/(x² + 3)', f: x => (2 * x ** 3 - x) / (x * x + 3), deg: 'top degree = bottom degree + 1', ha: [], ob: [2, 0], va: [], res: 'oblique y = 2x', win: [-8, 8, -16, 16]},
  {t: 'x³/(x + 1)', f: x => x ** 3 / (x + 1), deg: 'top degree 3 > bottom degree + 1', ha: [], ob: null, va: [-1], res: 'no horizontal or oblique asymptote; vertical x = −1', win: [-6, 6, -10, 30]}
];
CA.lab('rat-lab', {
  controls: [{type: 'select', key: 'p', label: 'f(x) =', value: '0', options: RA.map((r, i) => [String(i), r.t])}],
  plot: {w: 560, h: 380}, plotLabel: 'Rational function with its asymptotes', legend: [['blue', 'y = f(x)'], ['green', 'horizontal / oblique asymptote', true], ['red', 'vertical asymptote', true]], readouts: [['d', 'degrees'], ['a', 'asymptotes'], ['v', 'f(1000)']]
}, (lab, st) => {
  const R = RA[+st.p], [a, b, c, d] = R.win, P = lab.plane({xmin: a, xmax: b, ymin: c, ymax: d, equal: false});
  R.ha.forEach(y => P.hline(y, {color: 'green', dash: '7 6', width: 2})); if (R.ob) P.lineMB(R.ob[0], R.ob[1], {color: 'green', dash: '7 6', width: 2});
  R.va.forEach(x => P.vline(x, {color: 'red', dash: '7 6', width: 1.6}));
  P.curve(R.f, {color: 'blue', width: 3.2, breaks: R.va, samples: 3000}).render();
  lab.read('d', R.deg); lab.read('a', R.res); lab.read('v', num(R.f(1000), 6));
  lab.out(R.ob ? `Long division: f(x) = ${R.ob[0] === 1 ? '' : R.ob[0]}x${R.ob[1] ? ' + ' + R.ob[1] : ''} + (a remainder that → 0), so the graph approaches the slanted line.` : R.ha.length ? `Divide numerator and denominator by the highest power of x in the denominator; the limit at ±∞ is ${R.ha[0] === 0.5 ? '1/2' : R.ha[0]}.` : 'The numerator wins by more than one degree: f grows like x² at both ends.');
});

/* ---------- 05 · the full picture ---------- */
const SK = [
  {t: 'f(x) = x/(x² + 1)', f: x => x / (x * x + 1), win: [-6, 6, -0.8, 0.8], dom: 'all real numbers', icpt: '(0, 0)', asy: 'horizontal y = 0', va: [], ha: [0]},
  {t: 'f(x) = x²/(x² − 1)', f: x => x * x / (x * x - 1), win: [-5, 5, -5, 6], dom: 'x ≠ ±1', icpt: '(0, 0)', asy: 'vertical x = ±1; horizontal y = 1', va: [-1, 1], ha: [1]},
  {t: 'f(x) = x e⁻ˣ', f: x => x * Math.exp(-x), win: [-1.5, 8, -2, 0.8], dom: 'all real numbers', icpt: '(0, 0)', asy: 'horizontal y = 0 as x → ∞', va: [], ha: [0]},
  {t: 'f(x) = (x² + 1)/(x − 1)', f: x => (x * x + 1) / (x - 1), win: [-6, 8, -14, 18], dom: 'x ≠ 1', icpt: '(0, −1)', asy: 'vertical x = 1; oblique y = x + 1', va: [1], ha: [], ob: [1, 1]}
];
CA.lab('sketch-lab', {
  controls: [{type: 'select', key: 'p', label: 'Function', value: '0', options: SK.map((s, i) => [String(i), s.t])}],
  plot: {w: 560, h: 380}, plotLabel: 'Graph with asymptotes, extrema, and inflection points', legend: [['green', 'local max'], ['red', 'local min'], ['purple', 'inflection point']], readouts: [['d', 'domain'], ['i', 'intercepts'], ['a', 'asymptotes'], ['inc', 'increasing on'], ['cc', 'concave up on']]
}, (lab, st) => {
  const S = SK[+st.p], [a, b, c, d] = S.win, f = S.f, P = lab.plane({xmin: a, xmax: b, ymin: c, ymax: d, equal: false});
  S.va.forEach(x => P.vline(x, {color: 'red', dash: '7 6', width: 1.4})); S.ha.forEach(y => P.hline(y, {color: 'green', dash: '7 6', width: 1.6})); if (S.ob) P.lineMB(S.ob[0], S.ob[1], {color: 'green', dash: '7 6', width: 1.6});
  P.curve(f, {color: 'blue', width: 3.2, breaks: S.va, samples: 3000});
  const pieces = [a, ...S.va, b], cps = [], ips = [];
  for (let i = 0; i < pieces.length - 1; i++) { const l = pieces[i] + 1e-3, r = pieces[i + 1] - 1e-3; cps.push(...CA.critPoints(f, l, r)); }
  const dd = x => CA.deriv2(f, x, 1e-3), d1 = x => CA.deriv(f, x);
  for (let i = 0; i < pieces.length - 1; i++) { const l = pieces[i] + 0.05, r = pieces[i + 1] - 0.05, n = 2000; let px = l, pv = dd(l); for (let k = 1; k <= n; k++) { const x = l + (r - l) * Math.min(1, (k + 0.37) / n), v = dd(x); if (pv * v < 0) { let lo = px, hi = x; for (let j = 0; j < 50; j++) { const m = (lo + hi) / 2; if (dd(lo) * dd(m) <= 0) hi = m; else lo = m; } ips.push((lo + hi) / 2); } px = x; pv = v; } }
  const ivs = (cuts, g) => { const xs = [a, ...cuts].concat([b]).sort((p, q) => p - q), out = []; for (let i = 0; i < xs.length - 1; i++) { const m = (xs[i] + xs[i + 1]) / 2; if (g(m) > 0) { const last = out[out.length - 1]; if (last && Math.abs(last[1] - xs[i]) < 1e-9 && !S.va.some(v => Math.abs(v - xs[i]) < 1e-9)) last[1] = xs[i + 1]; else out.push([xs[i], xs[i + 1]]); } } return out; };
  const inc = ivs([...S.va, ...cps.map(p => p.x)], d1), ccu = ivs([...S.va, ...ips], dd);
  cps.forEach(p => P.point(p.x, f(p.x), {color: p.type === 'local max' ? 'green' : p.type === 'local min' ? 'red' : 'gray', r: 7, label: `(${num(p.x, 3)}, ${num(f(p.x), 3)})`, labelOpt: {size: 11, dy: p.type === 'local min' ? 20 : -12}}));
  ips.forEach(x => P.point(x, f(x), {color: 'purple', r: 6})); P.render();
  const iv = arr => arr.length ? arr.map(([l, r]) => `(${Math.abs(l - a) < 1e-6 ? '−∞' : CA.niceX(l, 3)}, ${Math.abs(r - b) < 1e-6 ? '∞' : CA.niceX(r, 3)})`).join(' ∪ ') : 'nowhere';
  lab.read('d', S.dom); lab.read('i', S.icpt); lab.read('a', S.asy); lab.read('inc', iv(inc)); lab.read('cc', iv(ccu));
  lab.out(`Local extrema: ${cps.length ? cps.map(p => `${p.type} at x ≈ ${num(p.x, 3)}`).join(', ') : 'none'}. Inflection points: ${ips.length ? ips.map(x => 'x ≈ ' + num(x, 3)).join(', ') : 'none'}.`);
});

/* ---------- guided problems ---------- */
CA.guided('44', [
  {q: 'f is concave up on an interval where:', opts: ['f″ &gt; 0', 'f′ &gt; 0', 'f &gt; 0', 'f″ &lt; 0'], correct: 0, hint: 'f′ is increasing.', why: 'f″ &gt; 0 ⇒ f′ increasing ⇒ concave up.', ref: {panel: 'concavity', what: 'concavity', body: '<p>f″ &gt; 0: concave up; f″ &lt; 0: concave down.</p>'}},
  {q: 'The inflection point of f(x) = 2x³ − 3x² is at x =', opts: ['1/2', '0', '1', '−1/2'], correct: 0, hint: 'f″(x) = 12x − 6.', why: 'f″ changes sign at 1/2.'},
  {q: 'f″(c) = 0 means:', opts: ['c may or may not be an inflection point', 'c is an inflection point', 'c is a local max', 'f is linear'], correct: 0, hint: 'Think of x⁴ at 0.', why: 'Concavity must actually change.'},
  {q: 'The horizontal asymptote of (x² + x − 6)/(2x² + 6) is:', opts: ['y = 1/2', 'y = 1', 'y = 0', 'none'], correct: 0, hint: 'Equal degrees: ratio of leading coefficients.', why: '1/2.', ref: {panel: 'rational', what: 'rational functions', body: '<p>Divide by the highest power of x in the denominator.</p>'}},
  {q: 'f′(3) = 0 and f″(3) = −5. Then f has at 3:', opts: ['a local maximum', 'a local minimum', 'an inflection point', 'cannot tell'], correct: 0, hint: 'Concave down ∩.', why: 'Second derivative test.', ref: {panel: 'second', what: 'the second derivative test', body: '<p>f′(c) = 0 and f″(c) &lt; 0 ⇒ local max; f″(c) &gt; 0 ⇒ local min.</p>'}},
  {q: 'For f(x) = x⁴, the second derivative test at 0 is:', opts: ['inconclusive', 'a local max', 'a local min', 'an inflection point'], correct: 0, hint: 'f″(0) = 0.', why: 'The test fails; the first derivative test shows a minimum.'},
  {q: 'Where f′ &gt; 0 and f″ &lt; 0, the graph is:', opts: ['rising and leveling off', 'falling and steepening', 'rising and curving up', 'flat'], correct: 0, hint: 'Increasing, concave down.', why: 'The slopes are positive but getting smaller.'},
  {q: 'The horizontal asymptote of (3x + 1)/(x² + 1) is:', opts: ['y = 0', 'y = 3', 'y = 1', 'none'], correct: 0, hint: 'Bottom degree is larger.', why: 'f → 0.'},
  {q: 'f(x) = (x² + 1)/(x − 1) has the oblique asymptote:', opts: ['y = x + 1', 'y = x − 1', 'y = x', 'y = 1'], correct: 0, hint: 'Divide x² + 1 by x − 1.', why: 'x + 1 remainder 2.'},
  {q: 'f(x) = x⁴ − 6x² is concave down on:', opts: ['(−1, 1)', '(−√3, √3)', '(1, ∞)', '(−∞, −1)'], correct: 0, hint: 'f″(x) = 12x² − 12.', why: '12(x² − 1) &lt; 0 for −1 &lt; x &lt; 1.', ref: {panel: 'concavity', what: 'concavity', body: '<p>f″ &lt; 0: concave down.</p>'}}
]);
})();
