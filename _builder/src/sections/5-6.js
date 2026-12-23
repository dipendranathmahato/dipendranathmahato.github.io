/* Section 5.6 · Definite Integral Substitutions and the Area Between Curves — interactive activities */
(() => {
'use strict';
const {num} = CA, PI = Math.PI;
const absI = (f, g, a, b) => CA.integrate(x => Math.abs(f(x) - g(x)), a, b, 6000);

const I = (f, a, b) => CA.integrate(f, a, b, 3000);

/* ---------- 01 · worked examples ---------- */
CA.stepLab('def-steps', [
  {t: '∫ from 0 to 1 of 3/√(6x + 5) dx', res: '√11 − √5', steps: [['Choose u', 'u = 6x + 5, du = 6 dx'], ['New limits', 'x = 0 → u = 5, x = 1 → u = 11'], ['Rewrite', '∫<sub>5</sub><sup>11</sup> (3/√u)(du/6) = ½∫<sub>5</sub><sup>11</sup> u<sup>−1/2</sup> du'], ['Evaluate', '√u |<sub>5</sub><sup>11</sup> = √11 − √5 ≈ 1.081']]},
  {t: '∫ from 0 to 1 of x e^(−x²) dx', res: '(1 − e<sup>−1</sup>)/2', steps: [['Choose u', 'u = −x², du = −2x dx; x = 0 → u = 0, x = 1 → u = −1'], ['Rewrite', '−½∫<sub>0</sub><sup>−1</sup> eᵘ du = ½∫<sub>−1</sub><sup>0</sup> eᵘ du'], ['Evaluate', '½(e⁰ − e<sup>−1</sup>) = (1 − 1/e)/2 ≈ 0.316']]},
  {t: '∫ from 1 to e of (ln x)/x dx', res: '1/2', steps: [['Choose u', 'u = ln x, du = dx/x; x = 1 → u = 0, x = e → u = 1'], ['Rewrite', '∫<sub>0</sub><sup>1</sup> u du'], ['Evaluate', 'u²/2 |<sub>0</sub><sup>1</sup> = 1/2']]},
  {t: '∫ from 0 to π/2 of sin³x cos x dx', res: '1/4', steps: [['Choose u', 'u = sin x, du = cos x dx'], ['New limits', 'x = 0 → u = 0, x = π/2 → u = 1'], ['Rewrite', '∫<sub>0</sub><sup>1</sup> u³ du'], ['Evaluate', 'u⁴/4 |<sub>0</sub><sup>1</sup> = 1/4']]}
]);

/* ---------- 02 · definite integrals ---------- */
const DF = [
  {t: '∫ from 0 to 1 of 3/√(6x + 5) dx, u = 6x + 5', f: x => 3 / Math.sqrt(6 * x + 5), a: 0, b: 1, g: x => 6 * x + 5, h: u => 0.5 / Math.sqrt(u), hT: '½u<sup>−1/2</sup>', exT: '√11 − √5'},
  {t: '∫ from 0 to 1 of x(x² + 1)³ dx, u = x² + 1', f: x => x * (x * x + 1) ** 3, a: 0, b: 1, g: x => x * x + 1, h: u => 0.5 * u ** 3, hT: '½u³', exT: '15/8'},
  {t: '∫ from 0 to π/2 of cos x · e^(sin x) dx, u = sin x', f: x => Math.cos(x) * Math.exp(Math.sin(x)), a: 0, b: Math.PI / 2, g: Math.sin, h: Math.exp, hT: 'eᵘ', exT: 'e − 1'},
  {t: '∫ from 1 to e of (ln x)/x dx, u = ln x', f: x => Math.log(x) / x, a: 1, b: Math.E, g: Math.log, h: u => u, hT: 'u', exT: '1/2'}
];
let Q2;
CA.lab('def-lab', {
  controls: [{type: 'select', key: 'p', label: 'Integral', value: '0', options: DF.map((d, i) => [String(i), d.t])}],
  plot: {w: 560, h: 260}, plotLabel: 'Original integrand on [a, b]', legend: [['blue', 'in x'], ['purple', 'in u (lower graph)']],
  bottom: '<svg id="def-svg2" role="img" aria-label="The integrand after substitution"></svg>', readouts: [['lim', 'new limits'], ['x', 'area in x'], ['u', 'area in u'], ['e', 'exact']]
}, (lab, st) => {
  const D = DF[+st.p], ua = D.g(D.a), ub = D.g(D.b), w = (D.b - D.a) * 0.15, Y = CA.fitY(D.f, D.a - w, D.b + w), P = lab.plane({xmin: D.a - w, xmax: D.b + w, ymin: Math.min(0, Y.ymin), ymax: Y.ymax, equal: false});
  CA.shade(P, D.f, D.a, D.b, {color: 'blue', fillOpacity: 0.25}); P.curve(D.f, {color: 'blue', width: 3, from: D.a - w * 0.9, to: D.b + w}).render();
  const svg2 = document.getElementById('def-svg2'); CA.placeBelow(lab.svg, svg2);
  const wu = (ub - ua) * 0.15; let top = 0; for (let i = 0; i <= 200; i++) top = Math.max(top, D.h(ua + (ub - ua) * i / 200)); const YU = {ymin: -top * 0.08, ymax: top * 1.2};
  Q2 = new CA.Plane(svg2, {xmin: ua - wu, xmax: ub + wu, ymin: YU.ymin, ymax: YU.ymax, w: 560, h: 220, equal: false, xname: 'u', yname: ''});
  CA.shade(Q2, D.h, ua, ub, {color: 'purple', fillOpacity: 0.25}); Q2.curve(D.h, {color: 'purple', width: 3}).render();
  lab.read('lim', `x = ${CA.niceX(D.a)} → u = ${CA.niceX(ua)}; x = ${CA.niceX(D.b)} → u = ${CA.niceX(ub)}`); lab.read('x', num(CA.integrate(D.f, D.a, D.b, 4000), 7)); lab.read('u', num(CA.integrate(D.h, ua, ub, 4000), 7)); lab.read('e', D.exT);
  lab.out(`The new integrand is ${D.hT}. Its region on the new interval has exactly the same area as the original region.`, 'ca-correct');
});

/* ---------- 03 · symmetry ---------- */
const SY = [
  {t: 'f(x) = x² (even)', f: x => x * x, k: 'even'}, {t: 'f(x) = x³ (odd)', f: x => x ** 3, k: 'odd'},
  {t: 'f(x) = x³ + 3x² (neither)', f: x => x ** 3 + 3 * x * x, k: 'neither'}, {t: 'f(x) = cos x (even)', f: Math.cos, k: 'even'},
  {t: 'f(x) = x cos x (odd)', f: x => x * Math.cos(x), k: 'odd'}, {t: 'f(x) = x⁴ − 2x² (even)', f: x => x ** 4 - 2 * x * x, k: 'even'}
];
CA.lab('sym-lab', {
  controls: [{type: 'select', key: 'p', label: 'Function', value: '1', options: SY.map((s, i) => [String(i), s.t])}, {type: 'range', key: 'a', label: 'a =', min: 0.5, max: 3, step: 0.1, value: 2, fmt: v => num(v, 1)}],
  plot: {w: 540, h: 340}, plotLabel: 'Integral over a symmetric interval', legend: [['blue', 'counts +'], ['red', 'counts −']], readouts: [['L', '∫ from −a to 0'], ['R', '∫ from 0 to a'], ['T', '∫ from −a to a']]
}, (lab, st) => {
  const S = SY[+st.p], a = st.a, Y = CA.fitY(S.f, -3.2, 3.2, {clip: 40}), P = lab.plane({xmin: -3.2, xmax: 3.2, ymin: Y.ymin, ymax: Y.ymax, equal: false});
  CA.shade(P, S.f, -a, a, {split: true, samples: 300}); P.curve(S.f, {color: 'text', width: 2.8}).render();
  const l = I(S.f, -a, 0), r = I(S.f, 0, a);
  lab.read('L', num(l, 5)); lab.read('R', num(r, 5)); lab.read('T', num(l + r, 5));
  lab.out(S.k === 'even' ? 'Even: the two halves are equal, so the total is twice the right half.' : S.k === 'odd' ? 'Odd: the two halves cancel, so the total is 0.' : 'Neither: split it into an odd part (x³, integral 0) and an even part (3x², twice the right half).', S.k === 'neither' ? '' : 'ca-correct');
});

/* ---------- 04 · vertical slices ---------- */
const BT = [
  {t: 'y = x + 4 and y = x² − 2x (enclosed)', f: x => x + 4, g: x => x * x - 2 * x, fT: 'x + 4', gT: 'x² − 2x', a: -1, b: 4, exT: '125/6', win: {xmin: -2, xmax: 5, ymin: -2, ymax: 9.5}},
  {t: 'y = cos x and y = sin x on [0, π]', f: Math.cos, g: Math.sin, fT: 'cos x', gT: 'sin x', a: 0, b: PI, exT: '2√2', win: {xmin: -0.3, xmax: 3.5, ymin: -1.3, ymax: 1.4}},
  {t: 'y = √x and y = x² (enclosed)', f: Math.sqrt, g: x => x * x, fT: '√x', gT: 'x²', a: 0, b: 1, exT: '1/3', win: {xmin: -0.2, xmax: 1.4, ymin: -0.2, ymax: 1.4}},
  {t: 'y = eˣ and y = x on [0, 1]', f: Math.exp, g: x => x, fT: 'eˣ', gT: 'x', a: 0, b: 1, exT: 'e − 3/2', win: {xmin: -0.5, xmax: 1.5, ymin: -0.5, ymax: 3}},
  {t: 'y = x³ and y = x (enclosed, two pieces)', f: x => x ** 3, g: x => x, fT: 'x³', gT: 'x', a: -1, b: 1, exT: '1/2', win: {xmin: -1.5, xmax: 1.5, ymin: -1.5, ymax: 1.5}}
];
CA.lab('between-lab', {
  controls: [{type: 'select', key: 'p', label: 'Curves', value: '0', options: BT.map((r, i) => [String(i), r.t])}, {type: 'range', key: 'x', label: 'Rectangle at x =', min: -1, max: 4, step: 0.02, value: 1, fmt: v => num(v, 2)}, {type: 'range', key: 'n', label: 'Show n rectangles (0 = region)', min: 0, max: 40, step: 1, value: 0}],
  plot: {w: 560, h: 380}, plotLabel: 'Region between two curves', legend: [['blue', 'first curve on top'], ['purple', 'second curve on top']], readouts: [['top', 'upper curve at x'], ['h', 'height upper − lower'], ['A', 'area'], ['R', 'Riemann sum (n rectangles)']]
}, (lab, st, key) => {
  const B = BT[+st.p]; if (key === null || key === 'p') CA.setRange(st, 'x', {min: B.a, max: B.b, step: 0.02, value: B.a + (B.b - B.a) * 0.4});
  const P = lab.plane(Object.assign({equal: false}, B.win)), x = st.x, d = t => B.f(t) - B.g(t);
  if (st.n === 0) {
    CA.shade(P, B.f, B.a, B.b, {g: t => Math.min(B.f(t), B.g(t)), color: 'blue', fillOpacity: 0.25, samples: 300});
    CA.shade(P, B.g, B.a, B.b, {g: t => Math.min(B.f(t), B.g(t)), color: 'purple', fillOpacity: 0.25, samples: 300});
  } else { const dx = (B.b - B.a) / st.n; for (let i = 0; i < st.n; i++) { const m = B.a + (i + 0.5) * dx, hi = Math.max(B.f(m), B.g(m)), lo = Math.min(B.f(m), B.g(m)); P.poly([[m - dx / 2, lo], [m + dx / 2, lo], [m + dx / 2, hi], [m - dx / 2, hi]], {color: d(m) >= 0 ? 'blue' : 'purple', fillOpacity: 0.25, width: 1.2}); } }
  P.curve(B.f, {color: 'blue', width: 3}).curve(B.g, {color: 'purple', width: 3});
  const hi = Math.max(B.f(x), B.g(x)), lo = Math.min(B.f(x), B.g(x)), w = (B.b - B.a) / 40;
  P.poly([[x - w / 2, lo], [x + w / 2, lo], [x + w / 2, hi], [x - w / 2, hi]], {color: 'orange', fillOpacity: 0.55, width: 1.8}).render();
  const A = absI(B.f, B.g, B.a, B.b), R = st.n ? Array.from({length: st.n}, (_, i) => Math.abs(d(B.a + (i + 0.5) * (B.b - B.a) / st.n)) * (B.b - B.a) / st.n).reduce((p, q) => p + q, 0) : null;
  lab.read('top', d(x) >= 0 ? `y = ${B.fT}` : `y = ${B.gT}`); lab.read('h', num(Math.abs(d(x)), 4)); lab.read('A', `${B.exT} ≈ ${num(A, 6)}`); lab.read('R', R === null ? '—' : num(R, 6));
  lab.out(+st.p === 1 || +st.p === 4 ? 'The curves cross inside the interval: the upper curve changes, so split the integral at the crossing (or integrate |f − g|).' : `Height of each slice: (${B.fT}) − (${B.gT}). Adding the slices and letting n → ∞ gives the area.`);
});

/* ---------- 05 · crossings ---------- */
CA.stepLab('cross-steps', [
  {t: 'Area between y = cos x and y = sin x on [0, π]', res: '2√2', steps: [['Where do they cross?', 'cos x = sin x at x = π/4'], ['Which is on top?', 'cos x on [0, π/4]; sin x on [π/4, π]'], ['Split', '∫<sub>0</sub><sup>π/4</sup> (cos x − sin x) dx + ∫<sub>π/4</sub><sup>π</sup> (sin x − cos x) dx'], ['First piece', '[sin x + cos x]<sub>0</sub><sup>π/4</sup> = (√2/2 + √2/2) − (0 + 1) = √2 − 1'], ['Second piece', '[−cos x − sin x]<sub>π/4</sub><sup>π</sup> = (1 − 0) − (−√2/2 − √2/2) = 1 + √2'], ['Add', '(√2 − 1) + (1 + √2) = 2√2']]},
  {t: 'Area enclosed by y = x + 4 and y = x² − 2x', res: '125/6', steps: [['Intersections', 'x + 4 = x² − 2x ⇒ (x + 1)(x − 4) = 0 ⇒ x = −1, 4'], ['Which is on top?', 'at x = 0: line 4, parabola 0, so the line'], ['Set up', '∫<sub>−1</sub><sup>4</sup> [(x + 4) − (x² − 2x)] dx = ∫<sub>−1</sub><sup>4</sup> (−x² + 3x + 4) dx'], ['Evaluate', '[−x³/3 + 3x²/2 + 4x]<sub>−1</sub><sup>4</sup> = 56/3 − (−13/6)'], ['Result', '125/6']]},
  {t: 'Area enclosed by y = x³ and y = x', res: '1/2', steps: [['Intersections', 'x³ = x ⇒ x = −1, 0, 1'], ['On [−1, 0]', 'x³ ≥ x: ∫<sub>−1</sub><sup>0</sup> (x³ − x) dx = 1/4'], ['On [0, 1]', 'x ≥ x³: ∫<sub>0</sub><sup>1</sup> (x − x³) dx = 1/4'], ['Add', '1/4 + 1/4 = 1/2 (while ∫<sub>−1</sub><sup>1</sup> (x³ − x) dx = 0!)']]}
]);

/* ---------- 06 · slicing in y ---------- */
const L = y => y + 1, Pb = y => y * y / 2 - 3;
CA.lab('dy-lab', {
  controls: [{type: 'seg', key: 'm', label: 'Slice', value: 'y', options: [['y', 'horizontally (dy)'], ['x', 'vertically (dx)']]}, {type: 'range', key: 'n', label: 'Rectangles', min: 2, max: 40, step: 1, value: 12}],
  plot: {xmin: -4, xmax: 6, ymin: -3, ymax: 5, w: 560, h: 420, equal: true}, plotLabel: 'Region enclosed by x = y²/2 − 3 and y = x − 1', legend: [['blue', 'x = y²/2 − 3'], ['red', 'y = x − 1']], readouts: [['set', 'integral(s)'], ['A', 'area'], ['S', 'rectangle sum']], steps: true
}, (lab, st) => {
  const P = lab.plane(), n = st.n; let S = 0;
  P.param(Pb, t => t, -3, 4.6, {color: 'blue', width: 3}).lineMB(1, -1, {color: 'red', width: 3});
  if (st.m === 'y') { const dy = 6 / n; for (let i = 0; i < n; i++) { const y = -2 + (i + 0.5) * dy, l = Pb(y), r = L(y); S += (r - l) * dy; P.poly([[l, y - dy / 2], [r, y - dy / 2], [r, y + dy / 2], [l, y + dy / 2]], {color: 'green', fillOpacity: 0.28, width: 1}); } }
  else { const dx = 8 / n; for (let i = 0; i < n; i++) { const x = -3 + (i + 0.5) * dx, top = Math.sqrt(2 * x + 6), bot = x < -1 ? -Math.sqrt(2 * x + 6) : x - 1; S += (top - bot) * dx; P.poly([[x - dx / 2, bot], [x + dx / 2, bot], [x + dx / 2, top], [x - dx / 2, top]], {color: x < -1 ? 'orange' : 'purple', fillOpacity: 0.28, width: 1}); } }
  P.point(5, 4, {color: 'text', r: 5, label: '(5, 4)'}).point(-1, -2, {color: 'text', r: 5, label: '(−1, −2)', labelOpt: {anchor: 'end', dx: -10, dy: 16}}).render();
  lab.read('set', st.m === 'y' ? '∫<sub>−2</sub><sup>4</sup> [(y + 1) − (y²/2 − 3)] dy' : '∫<sub>−3</sub><sup>−1</sup> 2√(2x + 6) dx + ∫<sub>−1</sub><sup>5</sup> [√(2x + 6) − (x − 1)] dx'); lab.read('A', '18'); lab.read('S', num(S, 5));
  lab.steps(st.m === 'y' ? [['Right and left', 'right: x = y + 1; left: x = y²/2 − 3'], ['Integrate', '∫<sub>−2</sub><sup>4</sup> (−y²/2 + y + 4) dy = [−y³/6 + y²/2 + 4y]<sub>−2</sub><sup>4</sup>'], ['Result', '40/3 − (−14/3) = 18']] :
    [['Solve the parabola for y', 'y = ±√(2x + 6)'], ['Left part, −3 ≤ x ≤ −1', 'top √(2x + 6), bottom −√(2x + 6): ∫<sub>−3</sub><sup>−1</sup> 2√(2x + 6) dx = 16/3'], ['Right part, −1 ≤ x ≤ 5', 'top √(2x + 6), bottom x − 1: ∫<sub>−1</sub><sup>5</sup> √(2x + 6) dx − ∫<sub>−1</sub><sup>5</sup> (x − 1) dx = 56/3 − 6'], ['Result', '16/3 + 56/3 − 6 = 24 − 6 = 18']]);
  lab.out(st.m === 'y' ? 'Every horizontal slice runs from the parabola (left) to the line (right): one integral.' : 'Vertical slices have a different bottom curve left and right of x = −1 (orange versus purple): two integrals.', 'ca-correct');
});

/* ---------- guided problems ---------- */
CA.guided('56', [
  {q: 'With u = 6x + 5, the limits x = 0 and x = 1 become:', opts: ['u = 5 and u = 11', 'u = 0 and u = 1', 'u = 6 and u = 11', 'u = 5 and u = 6'], correct: 0, hint: 'Plug in.', why: '6·0 + 5 and 6·1 + 5.', ref: {panel: 'definite', what: 'changing the limits', body: '<p>New limits g(a) and g(b).</p>'}},
  {q: '∫<sub>0</sub><sup>1</sup> x(x² + 1)³ dx = ?', opts: ['15/8', '15/4', '2', '1/2'], correct: 0, hint: '½∫<sub>1</sub><sup>2</sup> u³ du.', why: '½ · (16 − 1)/4.'},
  {q: '∫<sub>−2</sub><sup>2</sup> (x³ + 3x²) dx = ?', opts: ['16', '0', '8', '32'], correct: 0, hint: 'Odd part 0, even part doubled.', why: '2∫<sub>0</sub><sup>2</sup> 3x² dx = 16.'},
  {q: 'The area between y = f(x) (upper) and y = g(x) (lower) on [a, b] is:', opts: ['∫<sub>a</sub><sup>b</sup> [f(x) − g(x)] dx', '∫<sub>a</sub><sup>b</sup> [g(x) − f(x)] dx', '∫<sub>a</sub><sup>b</sup> f(x)g(x) dx', '[f(b) − g(b)] − [f(a) − g(a)]'], correct: 0, hint: 'Upper minus lower.', why: 'Heights of vertical slices.', ref: {panel: 'dx', what: 'slicing vertically', body: '<p>A = ∫<sub>a</sub><sup>b</sup> [f(x) − g(x)] dx with f ≥ g.</p>'}},
  {q: 'y = x + 4 and y = x² − 2x intersect at x =', opts: ['−1 and 4', '1 and −4', '0 and 3', '−4 and 1'], correct: 0, hint: 'x² − 3x − 4 = 0.', why: '(x + 1)(x − 4) = 0.'},
  {q: '∫<sub>0</sub><sup>1</sup> 3/√(6x + 5) dx = ?', opts: ['√11 − √5', '2(√11 − √5)', '(√11 − √5)/2', '√6'], correct: 0, hint: '∫<sub>5</sub><sup>11</sup> ½u<sup>−1/2</sup> du.', why: '√u |<sub>5</sub><sup>11</sup>.'},
  {q: 'The area enclosed by y = x + 4 and y = x² − 2x is:', opts: ['125/6', '56/3', '25/6', '45/2'], correct: 0, hint: '∫<sub>−1</sub><sup>4</sup> (−x² + 3x + 4) dx.', why: '56/3 + 13/6.'},
  {q: 'Where do y = cos x and y = sin x cross in [0, π]?', opts: ['x = π/4', 'x = π/2', 'x = 3π/4', 'x = π/6'], correct: 0, hint: 'tan x = 1.', why: 'cos(π/4) = sin(π/4).', ref: {panel: 'crossing', what: 'curves that cross', body: '<p>Split at each crossing; use upper − lower on each piece.</p>'}},
  {q: '∫<sub>−1</sub><sup>1</sup> (x³ − x) dx = 0, but the area enclosed by y = x³ and y = x is:', opts: ['1/2', '0', '1/4', '1'], correct: 0, hint: 'Add the two pieces as positive.', why: '1/4 + 1/4.'},
  {q: 'For a region bounded by x = f(y) on the right and x = g(y) on the left, A =', opts: ['∫<sub>c</sub><sup>d</sup> [f(y) − g(y)] dy', '∫<sub>c</sub><sup>d</sup> [g(y) − f(y)] dy', '∫<sub>a</sub><sup>b</sup> [f(x) − g(x)] dx', '∫<sub>c</sub><sup>d</sup> f(y)g(y) dy'], correct: 0, hint: 'Right minus left.', why: 'Widths of horizontal slices.', ref: {panel: 'dy', what: 'slicing horizontally', body: '<p>A = ∫<sub>c</sub><sup>d</sup> [right − left] dy.</p>'}}
]);
})();
