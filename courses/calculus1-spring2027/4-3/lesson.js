/* Section 4.3 · Monotonic Functions and the First Derivative Test — interactive activities */
(() => {
'use strict';
const {num} = CA;
const nx = v => CA.niceX(v, 3);
const d1 = f => x => CA.deriv(f, x, 1e-5);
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

/* ---------- 01 · first derivative ---------- */
CA.lab('first-lab', {
  controls: ctrls('0'), plot: {w: 560, h: 340}, plotLabel: 'Graph colored by the sign of f′', legend: [['green', 'increasing (f′ > 0)'], ['red', 'decreasing (f′ < 0)'], ['purple', 'f′ (dashed)', true]], readouts: [['d', 'f′(x)']], bottom: '<div id="first-chart"></div>'
}, (lab, st, key) => {
  const F = pick(lab, st, key); if (!F) { lab.out('Type a function of x.', 'ca-incorrect'); return; }
  const f = F.f, df = d1(f), Y = CA.fitY(f, F.a, F.b, {clip: 60}), P = lab.plane({xmin: F.a, xmax: F.b, ymin: Y.ymin, ymax: Y.ymax, equal: false});
  const cp = CA.critPoints(f, F.a, F.b), cuts = zeros(df, F.a, F.b);
  const xs = [F.a, ...cuts, F.b]; xs.slice(0, -1).forEach((x, i) => { const m = (x + xs[i + 1]) / 2; P.curve(f, {color: df(m) > 0 ? 'green' : 'red', width: 3.6, from: x, to: xs[i + 1]}); });
  P.curve(df, {color: 'purple', width: 1.8, dash: '6 5', from: F.a, to: F.b});
  cp.forEach(p => P.point(p.x, f(p.x), {color: p.type === 'neither' ? 'purple' : 'text', r: 6, label: `${p.type === 'neither' ? 'no extremum' : p.type} (${nx(p.x)}, ${num(f(p.x), 3)})`, labelOpt: {size: 11, dy: p.type === 'local min' ? 20 : -12}}));
  P.render();
  lab.read('d', F.dT || 'computed numerically');
  document.getElementById('first-chart').innerHTML = chart(cuts, F.a, F.b, [['f′', df, 'f increasing', 'f decreasing']], F.bounded);
  lab.out(cp.length ? cp.map(p => `x = ${nx(p.x)}: f′ ${p.left > 0 ? '+' : '−'} → ${p.right > 0 ? '+' : '−'}, so ${p.type === 'neither' ? 'no local extremum' : 'a ' + p.type}.`).join(' ') : 'f′ never changes sign here: no local extrema.');
});

/* ---------- 02 · worked examples ---------- */
CA.stepLab('mono-steps', [
  {t: 'f(x) = x⁴ − 8x²', res: 'local min −16 at x = ±2, local max 0 at x = 0', steps: [['Derivative, factored', 'f′(x) = 4x³ − 16x = 4x(x − 2)(x + 2)'], ['Critical points', 'x = −2, 0, 2'], ['Signs', '(−∞, −2): −; (−2, 0): +; (0, 2): −; (2, ∞): +'], ['Conclusion', 'decreasing, increasing, decreasing, increasing'], ['Extrema', 'local min f(±2) = 16 − 32 = −16, local max f(0) = 0']]},
  {t: 'f(x) = x + 4/x', res: 'local max −4 at x = −2, local min 4 at x = 2', steps: [['Domain', 'x ≠ 0'], ['Derivative, factored', 'f′(x) = 1 − 4/x² = (x − 2)(x + 2)/x²'], ['Cut points', 'x = −2 and x = 2 (critical), x = 0 (f undefined)'], ['Signs', '(−∞, −2): +; (−2, 0): −; (0, 2): −; (2, ∞): +'], ['Extrema', 'local max f(−2) = −4, local min f(2) = 4'], ['Notice', 'the local maximum is lower than the local minimum: they are on different branches']]},
  {t: 'f(x) = x^(1/3)(x − 4)', res: 'local min −3 at x = 1; no extremum at x = 0', steps: [['Rewrite', 'x<sup>4/3</sup> − 4x<sup>1/3</sup>'], ['Derivative, factored', 'f′(x) = (4/3)x<sup>1/3</sup> − (4/3)x<sup>−2/3</sup> = 4(x − 1)/(3x<sup>2/3</sup>)'], ['Critical points', 'x = 1 (f′ = 0) and x = 0 (f′ undefined, f(0) = 0)'], ['Signs', 'x<sup>2/3</sup> ≥ 0, so f′ has the sign of x − 1: −, −, +'], ['Conclusion', 'no sign change at 0; from − to + at 1: local min f(1) = −3']]},
  {t: 'f(x) = x²e⁻ˣ', res: 'local min 0 at x = 0, local max 4/e² at x = 2', steps: [['Derivative, factored', 'f′(x) = 2xe⁻ˣ − x²e⁻ˣ = x(2 − x)e⁻ˣ'], ['Critical points', 'x = 0 and x = 2 (e⁻ˣ is never 0)'], ['Signs', '(−∞, 0): −; (0, 2): +; (2, ∞): −'], ['Extrema', 'local min f(0) = 0, local max f(2) = 4e⁻² ≈ 0.541']]}
]);

/* ---------- 03 · from f′ to f ---------- */
const FP = [
  {t: 'graph A', d: x => (x + 1) * (x - 2), f: x => x ** 3 / 3 - x * x / 2 - 2 * x, a: -3, b: 4, dT: 'f′(x) = (x + 1)(x − 2)', why: 'f′ crosses the axis from + to − at −1 (local max) and from − to + at 2 (local min).'},
  {t: 'graph B', d: x => x * x * (x - 2) / 2, f: x => x ** 4 / 8 - x ** 3 / 3, a: -1.6, b: 3, dT: 'f′(x) = x²(x − 2)/2', why: 'At 0 the graph of f′ only touches the axis: f keeps falling. At 2 it crosses from − to +: a local min.'},
  {t: 'graph C', d: x => 2 * Math.cos(x) + 1, f: x => 2 * Math.sin(x) + x, a: 0, b: 2 * Math.PI, dT: 'f′(x) = 1 + 2 cos x', why: 'f′ is positive, then negative between 2π/3 and 4π/3, then positive: a local max and then a local min.'},
  {t: 'graph D', d: x => (x - 1) * Math.exp(-x * x / 6), f: x => CA.integrate(t => (t - 1) * Math.exp(-t * t / 6), 0, x, 200), a: -4, b: 5, dT: 'f′(x) = (x − 1)e^(−x²/6)', why: 'The bumps of f′ are not extrema of f. The only sign change is at 1: a local min.'}
];
CA.lab('fp-lab', {
  controls: [{type: 'select', key: 'p', label: 'Graph of f′', value: '0', options: FP.map((q, i) => [String(i), q.t])}, {type: 'range', key: 'x', label: 'Look at x =', min: -3, max: 4, step: 0.02, value: 0, fmt: v => num(v, 2)}, {type: 'check', key: 'show', label: 'show f', value: false}],
  plot: {w: 560, h: 300, yname: 'y′'}, plotLabel: 'Graph of the derivative', legend: [['purple', 'y = f′(x)'], ['green', 'f′ > 0'], ['red', 'f′ < 0'], ['blue', 'y = f(x) (lower graph)']], bottom: '<svg id="fp-svg2" role="img" aria-label="Graph of f, shown on request"></svg>',
  readouts: [['d', 'f′ at this x'], ['b', 'so f is'], ['f', 'formula']]
}, (lab, st, key) => {
  const Q = FP[+st.p]; if (key === null || key === 'p') { CA.setRange(st, 'x', {min: Q.a, max: Q.b, step: 0.02, value: Q.a + (Q.b - Q.a) * 0.35}); st.set('show', false, true); }
  const x = st.x, m = Q.d(x), Y = CA.fitY(Q.d, Q.a, Q.b), P = lab.plane({xmin: Q.a, xmax: Q.b, ymin: Y.ymin, ymax: Y.ymax, equal: false}), z = zeros(Q.d, Q.a, Q.b), touch = +st.p === 1 ? [0] : [];
  CA.shade(P, Q.d, Q.a, Q.b, {split: true, color: 'green', negColor: 'red', fillOpacity: 0.18, samples: 300}); P.curve(Q.d, {color: 'purple', width: 3.2}).vline(x, {color: 'orange', width: 1.6}).point(x, m, {color: 'orange', r: 7}).render();
  const svg2 = document.getElementById('fp-svg2'); CA.placeBelow(lab.svg, svg2); const Yf = CA.fitY(Q.f, Q.a, Q.b), G = new CA.Plane(svg2, {xmin: Q.a, xmax: Q.b, ymin: Yf.ymin, ymax: Yf.ymax, w: 560, h: 230, equal: false});
  if (st.show) { const xs = [Q.a, ...z, Q.b]; xs.slice(0, -1).forEach((l, i) => G.curve(Q.f, {color: Q.d((l + xs[i + 1]) / 2) > 0 ? 'green' : 'red', width: 3.4, from: l, to: xs[i + 1], samples: 300})); z.concat(touch).forEach(c => G.point(c, Q.f(c), {color: touch.includes(c) ? 'purple' : 'blue', r: 6})); G.point(x, Q.f(x), {color: 'orange', r: 7}); }
  else G.label((Q.a + Q.b) / 2, (Yf.ymin + Yf.ymax) / 2, 'f is hidden: sketch it first', {anchor: 'middle', dx: 0, color: 'gray', size: 15});
  G.render();
  lab.read('d', num(m, 3)); lab.read('b', Math.abs(m) < 0.03 ? 'momentarily flat' : m > 0 ? 'increasing' : 'decreasing'); lab.read('f', st.show ? Q.dT : '(shown with f)');
  lab.out(st.show ? Q.why : 'Move x along the graph of f′. Its height is the slope of f.', st.show ? 'ca-correct' : '');
});

/* ---------- guided problems ---------- */
CA.guided('43', [
  {q: 'For f(x) = 2x³ − 3x², f is decreasing on:', opts: ['(0, 1)', '(−∞, 0)', '(1, ∞)', '(−∞, 1)'], correct: 0, hint: 'f′(x) = 6x(x − 1) &lt; 0.', why: 'f′ &lt; 0 between the roots 0 and 1.', ref: {panel: 'first', what: 'the sign of f′', body: '<p>f′ &gt; 0: increasing; f′ &lt; 0: decreasing.</p>'}},
  {q: 'If f′ changes from − to + at c, then f has at c:', opts: ['a local minimum', 'a local maximum', 'an inflection point', 'no extremum'], correct: 0, hint: 'Down, then up.', why: 'First derivative test.'},
  {q: 'f′(x) = (x − 2)²(x + 1). At x = 2, f has:', opts: ['no extremum', 'a local max', 'a local min', 'an asymptote'], correct: 0, hint: '(x − 2)² ≥ 0 does not change sign.', why: 'f′ &gt; 0 on both sides of 2.'},
  {q: 'f(x) = x⁴ − 8x² is increasing on:', opts: ['(−2, 0) and (2, ∞)', '(−∞, −2) and (0, 2)', '(0, ∞)', '(−2, 2)'], correct: 0, hint: 'f′(x) = 4x(x − 2)(x + 2).', why: 'Test −1 and 3: f′ &gt; 0.', ref: {panel: 'steps', what: 'the sign-chart routine', body: '<p>Factor f′, cut the line at the critical points, test one point in each interval.</p>'}},
  {q: 'The graph of f′ is above the x-axis on (1, 5). On (1, 5), f is:', opts: ['increasing', 'positive', 'concave up', 'decreasing'], correct: 0, hint: 'Height of f′ = slope of f.', why: 'f′ &gt; 0 there.', ref: {panel: 'from-fprime', what: 'reading f from f′', body: '<p>f′ above the axis: f increases; below: f decreases.</p>'}},
  {q: 'For f(x) = x e⁻ˣ, the local maximum is at x =', opts: ['1', '0', '2', 'there is none'], correct: 0, hint: 'f′(x) = (1 − x)e⁻ˣ.', why: 'f′ changes from + to − at 1.'},
  {q: 'f′(x) = (x + 3)(x − 1)²(x − 6). The local maximum of f is at x =', opts: ['−3', '1', '6', 'there is none'], correct: 0, hint: 'Look for a change from + to −.', why: 'f′ is + before −3 and − after it. At 1 there is no change, at 6 it changes from − to +.'},
  {q: 'f(x) = x + 9/x, x &gt; 0, has its minimum at x =', opts: ['3', '9', '1', '√3'], correct: 0, hint: 'f′(x) = 1 − 9/x².', why: 'x² = 9 and f′ changes from − to + at 3.'},
  {q: 'f is continuous, f′(4) is undefined, and f′ changes from + to − at 4. Then f has at 4:', opts: ['a local maximum', 'no extremum, because f′(4) is undefined', 'a local minimum', 'an asymptote'], correct: 0, hint: 'The first derivative test only needs f continuous at 4.', why: 'Rising before, falling after: a corner or cusp at the top.'},
  {q: 'A differentiable f has f′(x) &lt; 0 for all x. How many solutions can f(x) = 0 have?', opts: ['at most one', 'exactly two', 'infinitely many', 'none, always'], correct: 0, hint: 'f is monotonic.', why: 'A decreasing function takes each value at most once.'}
]);
})();
