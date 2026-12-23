/* Section 2.4 · Arc Length of a Curve and Surface Area — interactive activities */
(() => {
'use strict';
const {num} = CA, PI = Math.PI;
const I = (f, a, b) => CA.integrate(f, a, b, 4000), rt = Math.sqrt;

/* ---------- 01 · polygon length ---------- */
const CV = [
  {t: 'y = (2/3)x^(3/2) on [0, 3]', f: x => 2 / 3 * Math.max(0, x) ** 1.5, d: x => rt(Math.max(0, x)), a: 0, b: 3, dT: '√x', LT: '14/3'},
  {t: 'y = x³/6 + 1/(2x) on [1/2, 2]', f: x => x ** 3 / 6 + 1 / (2 * x), d: x => x * x / 2 - 1 / (2 * x * x), a: 0.5, b: 2, dT: 'x²/2 − 1/(2x²)', LT: '33/16'},
  {t: 'y = 2 sin x on [0, 2π]', f: x => 2 * Math.sin(x), d: x => 2 * Math.cos(x), a: 0, b: 2 * PI, dT: '2 cos x', LT: null},
  {t: 'y = x²/2 on [−2, 2]', f: x => x * x / 2, d: x => x, a: -2, b: 2, dT: 'x', LT: null},
  {t: 'y = 2x − 1 on [0, 2] (a line)', f: x => 2 * x - 1, d: () => 2, a: 0, b: 2, dT: '2', LT: '2√5'}
];
CA.lab('length-lab', {
  controls: [{type: 'select', key: 'p', label: 'Curve', value: '2', options: CV.map((c, i) => [String(i), c.t])}, {type: 'range', key: 'n', label: 'Segments n =', min: 1, max: 40, step: 1, value: 4}],
  plot: {w: 560, h: 360, equal: true}, plotLabel: 'Curve with an inscribed polygon', legend: [['blue', 'the curve'], ['orange', 'n segments']], readouts: [['S', 'total length of the segments'], ['I', 'L = ∫ √(1 + [f′(x)]²) dx'], ['g', 'still missing']], bottom: '<svg id="ruler-svg" role="img" aria-label="The segments laid end to end on a ruler"></svg>'
}, (lab, st) => {
  const C = CV[+st.p], n = st.n, w = C.b - C.a, pts = CA.path(C.f, C.a, C.b, n), Y = CA.fitY(C.f, C.a, C.b), P = lab.plane({xmin: C.a - w * 0.1, xmax: C.b + w * 0.1, ymin: Y.ymin, ymax: Y.ymax});
  P.curve(C.f, {color: 'blue', width: 3.4, from: C.a, to: C.b}); const len = []; for (let i = 0; i < n; i++) { P.seg(...pts[i], ...pts[i + 1], {color: 'orange', width: 2.6}); len.push(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])); }
  if (n <= 24) pts.forEach(p => P.point(p[0], p[1], {color: 'orange', r: 4.5})); P.render();
  const L = I(x => rt(1 + C.d(x) ** 2), C.a, C.b), S = len.reduce((p, q) => p + q, 0);
  const R = new CA.Plane(document.getElementById('ruler-svg'), {xmin: -L * 0.02, xmax: L * 1.06, ymin: -0.6, ymax: 1, w: 560, h: 110, equal: false, tools: false, grid: false, noY: true, xname: '', yname: ''});
  CA.placeBelow(lab.svg, document.getElementById('ruler-svg')); let at = 0; len.forEach((l, i) => { R.poly([[at, 0.08], [at + l, 0.08], [at + l, 0.42], [at, 0.42]], {color: 'orange', fillOpacity: i % 2 ? 0.35 : 0.7, width: 0.8}); at += l; }); R.poly([[0, 0.5], [L, 0.5], [L, 0.8], [0, 0.8]], {color: 'blue', fillOpacity: 0.6, width: 0.8}).seg(L, 0, L, 0.9, {color: 'blue', dash: '4 4', width: 1.5}).render();
  lab.read('S', num(S, 5)); lab.read('I', `${C.LT ? C.LT + ' ≈ ' : '≈ '}${num(L, 5)}`); lab.read('g', num(L - S, 5));
  lab.out(+st.p === 4 ? 'A line is its own polygon: every n gives the exact length, and the formula agrees with the Pythagorean theorem.' : `The ruler shows the ${n} segment${n === 1 ? '' : 's'} laid end to end under the straightened curve. A segment is the shortest path between its endpoints, so the polygon is never longer than the curve.${C.LT ? '' : ' This integral has no answer with the techniques so far, so the value is numerical.'}`);
});
CA.lab('ds-lab', {
  controls: [{type: 'select', key: 'p', label: 'Curve', value: '3', options: CV.slice(0, 4).map((c, i) => [String(i), c.t])}, {type: 'range', key: 'x', label: 'Piece starts at x =', min: -2, max: 2, step: 0.05, value: 0.6, fmt: v => num(v, 2)}, {type: 'range', key: 'k', label: 'Δx =', min: 0, max: 5, step: 1, value: 0, fmt: k => num([1, 0.5, 0.2, 0.1, 0.05, 0.01][k], 2)}],
  plot: {w: 540, h: 360, equal: true}, plotLabel: 'One piece of the curve with its right triangle', legend: [['blue', 'the curve'], ['orange', 'segment ds'], ['green', 'legs Δx and Δy']], readouts: [['s', 'segment √(Δx² + Δy²)'], ['f', '√(1 + [f′(x)]²) Δx'], ['t', 'true length of the piece']]
}, (lab, st, key) => {
  const C = CV[+st.p], dx = [1, 0.5, 0.2, 0.1, 0.05, 0.01][st.k];
  if (key === null || key === 'p') CA.setRange(st, 'x', {min: C.a, max: +(C.b - 1).toFixed(2), step: 0.05, value: C.a + (C.b - C.a) * 0.55 - (key === null ? 0 : 0.3)});
  const x = st.x, y0 = C.f(x), y1 = C.f(x + dx), m = (y0 + y1) / 2, h = Math.max(Math.abs(y1 - y0), dx * 0.8), P = lab.plane({xmin: x - 0.35 * dx, xmax: x + 1.4 * dx, ymin: m - 0.8 * h, ymax: m + 0.8 * h, xname: '', yname: ''});
  P.curve(C.f, {color: 'blue', width: 3.4, from: C.a, to: C.b}).seg(x, y0, x + dx, y0, {color: 'green', width: 2.4}).seg(x + dx, y0, x + dx, y1, {color: 'green', width: 2.4}).seg(x, y0, x + dx, y1, {color: 'orange', width: 3});
  P.label(x + dx / 2, y0, 'Δx', {color: 'green', anchor: 'middle', dx: 0, dy: y1 >= y0 ? 18 : -9}).label(x + dx, m, 'Δy', {color: 'green', anchor: 'start', dy: 4}).point(x, y0, {color: 'orange', r: 6}).point(x + dx, y1, {color: 'orange', r: 6}).render();
  lab.read('s', num(Math.hypot(dx, y1 - y0), 7)); lab.read('f', num(rt(1 + C.d(x) ** 2) * dx, 7)); lab.read('t', num(CA.integrate(t => rt(1 + C.d(t) ** 2), x, x + dx, 400), 7));
  lab.out(`Here f′(x) = ${C.dT}, and f′(${num(x, 2)}) = ${num(C.d(x), 4)}. ${st.k >= 3 ? 'Under the microscope the curve looks straight, and the three lengths nearly agree.' : 'Make Δx smaller: the curve straightens and the three lengths come together.'}`, st.k >= 3 ? 'ca-correct' : '');
});

/* ---------- 02 · worked examples ---------- */
CA.stepLab('length-steps', [
  {t: 'y = x³/6 + 1/(2x) on [1/2, 2] (perfect square)', res: '33/16', steps: [['Derivative', 'f′(x) = x²/2 − 1/(2x²)'], ['Square it', '[f′(x)]² = x⁴/4 − 1/2 + 1/(4x⁴)'], ['Add 1', '1 + [f′(x)]² = x⁴/4 + 1/2 + 1/(4x⁴) = (x²/2 + 1/(2x²))²'], ['Take the root', '√(1 + [f′(x)]²) = x²/2 + 1/(2x²), positive on [1/2, 2]'], ['Integrate', '[x³/6 − 1/(2x)]<sub>1/2</sub><sup>2</sup> = (4/3 − 1/4) − (1/48 − 1)'], ['Result', '13/12 + 47/48 = 99/48 = 33/16']]},
  {t: 'y = (2/3)x^(3/2) on [0, 3] (substitution)', res: '14/3', steps: [['Derivative', 'f′(x) = x<sup>1/2</sup>'], ['Set up', 'L = ∫<sub>0</sub><sup>3</sup> √(1 + x) dx'], ['Substitute', 'u = 1 + x, du = dx, limits 1 and 4'], ['Integrate', '[(2/3)u<sup>3/2</sup>]<sub>1</sub><sup>4</sup> = (2/3)(8 − 1)'], ['Result', '14/3']]},
  {t: 'y = x²/4 − (ln x)/2 on [1, e] (perfect square)', res: '(e² + 1)/4', steps: [['Derivative', 'f′(x) = x/2 − 1/(2x)'], ['Add 1 to the square', '1 + x²/4 − 1/2 + 1/(4x²) = x²/4 + 1/2 + 1/(4x²) = (x/2 + 1/(2x))²'], ['Integrate', 'L = ∫<sub>1</sub><sup>e</sup> (x/2 + 1/(2x)) dx = [x²/4 + (ln x)/2]<sub>1</sub><sup>e</sup>'], ['Evaluate', '(e²/4 + 1/2) − (1/4 + 0)'], ['Result', '(e² + 1)/4 ≈ 2.097']]},
  {t: 'y = 2 sin x on [0, 2π] (numerical)', res: '≈ 10.541', note: 'This integral has no elementary antiderivative. A calculator or the lab above gives the value.', steps: [['Derivative', 'f′(x) = 2 cos x'], ['Set up', 'L = ∫<sub>0</sub><sup>2π</sup> √(1 + 4 cos²x) dx'], ['Look for a trick', '1 + 4 cos²x is not a perfect square, and no substitution removes the root'], ['Use a numerical value', 'L ≈ 10.541']]}
]);

/* ---------- 03 · in y ---------- */
let Q2;
CA.lab('iny-lab', {
  controls: [{type: 'seg', key: 'm', label: 'Integrate in', value: 'y', options: [['x', 'x: √(1 + 4/(9x<sup>2/3</sup>))'], ['y', 'y: √(1 + 9y/4)']]}, {type: 'range', key: 'y', label: 'Point at height y =', min: 0, max: 4, step: 0.05, value: 1.5, fmt: v => num(v, 2)}],
  plot: {xmin: -0.8, xmax: 8.8, ymin: -0.8, ymax: 4.8, w: 560, h: 330, equal: true}, plotLabel: 'The curve y = x to the two thirds', legend: [['blue', 'y = x<sup>2/3</sup>, the same as x = y<sup>3/2</sup>'], ['purple', 'integrand (lower graph)']], bottom: '<svg id="iny-svg2" role="img" aria-label="Graph of the arc length integrand"></svg>',
  readouts: [['p', 'point'], ['v', 'integrand there'], ['s', 'length so far'], ['L', 'whole length']]
}, (lab, st) => {
  const y = st.y, x = y ** 1.5, P = lab.plane(), gy = t => rt(1 + 9 * t / 4), gx = t => t > 0 ? rt(1 + 4 / (9 * t ** (2 / 3))) : Infinity;
  P.param(t => t ** 1.5, t => t, 0, 4, {color: 'blue', width: 2.6, opacity: 0.45}); if (y > 0) P.param(t => t ** 1.5, t => t, 0, y, {color: 'orange', width: 4.4}); P.point(x, y, {color: 'orange', r: 7}).render();
  const svg2 = document.getElementById('iny-svg2'); CA.placeBelow(lab.svg, svg2); const inY = st.m === 'y';
  Q2 = new CA.Plane(svg2, {xmin: inY ? -0.3 : -0.6, xmax: inY ? 4.4 : 8.8, ymin: -0.4, ymax: inY ? 3.8 : 6, w: 560, h: 220, equal: false, xname: inY ? 'y' : 'x', yname: ''});
  if (y > 0) CA.shade(Q2, t => Math.min(20, (inY ? gy : gx)(t)), inY ? 0 : 1e-4, inY ? y : x, {color: 'orange', fillOpacity: 0.3, samples: 500}); Q2.curve(inY ? gy : gx, {color: 'purple', width: 3, from: inY ? 0 : 1e-4, to: inY ? 4 : 8, samples: 2000}).render();
  const S = t => 8 / 27 * ((1 + 9 * t / 4) ** 1.5 - 1), v = inY ? gy(y) : gx(x);
  lab.read('p', `(${num(x, 3)}, ${num(y, 2)})`); lab.read('v', Number.isFinite(v) ? num(v, 4) : 'undefined'); lab.read('s', num(S(y), 4)); lab.read('L', `(8/27)(10√10 − 1) ≈ ${num(S(4), 4)}`);
  lab.out(inY ? 'In y the integrand √(1 + 9y/4) is continuous on [0, 4]: an ordinary integral, done with u = 1 + 9y/4.' : 'In x the integrand is unbounded near x = 0, where the tangent line is vertical. The length is the same, but the formula with f′ does not apply directly on [0, 8]. Switch to y.', inY ? 'ca-correct' : 'ca-incorrect');
});

/* ---------- 04 · surfaces ---------- */
const SU = [
  {t: 'y = √x on [2, 6], about the x-axis', dir: 'x', f: rt, d: x => 1 / (2 * rt(x)), a: 2, b: 6, ST: '49π/3', box: [2, 6, 2.45]},
  {t: 'y = 3x/4 on [0, 4], about the x-axis (a cone)', dir: 'x', f: x => 0.75 * x, d: () => 0.75, a: 0, b: 4, ST: '15π', box: [0, 4, 3]},
  {t: 'y = √(9 − x²) on [−1, 2], about the x-axis (part of a sphere)', dir: 'x', f: x => rt(Math.max(0, 9 - x * x)), d: x => -x / rt(9 - x * x), a: -1, b: 2, ST: '18π', box: [-1, 2, 3]},
  {t: 'y = x² on [0, √2], about the y-axis (a dish)', dir: 'y', f: x => x * x, d: x => 2 * x, a: 0, b: Math.SQRT2, ST: '13π/3', box: [0, 2, 1.42]},
  {t: 'y = 1 + sin(2x)/2 on [0, 2π], about the x-axis', dir: 'x', f: x => 1 + Math.sin(2 * x) / 2, d: x => Math.cos(2 * x), a: 0, b: 2 * PI, ST: null, box: [0, 2 * PI, 1.5]}
];
CA.solidLab('surface-lab', {
  cap3: 'The surface', cap2: 'The curve that turns',
  controls: [{type: 'select', key: 'p', label: 'Curve and axis', value: '0', options: SU.map((s, i) => [String(i), s.t])}, {type: 'seg', key: 'm', label: 'Bands', value: 'slant', options: [['slant', 'slanted, width ds'], ['flat', 'straight, width dx']]}, {type: 'range', key: 'n', label: 'Bands n =', min: 1, max: 40, step: 1, value: 6}, {type: 'range', key: 's', label: 'One band at x =', min: 0, max: 4, step: 0.02, value: 2.4, fmt: v => num(v, 2)}],
  view: {label: 'Surface of revolution covered with bands', yaw: -0.6, pitch: 0.35}, plot: {w: 440, h: 380, equal: true}, plotLabel: 'Curve with the segments that sweep out the bands',
  legend: [['blue', 'bands'], ['orange', 'one band and its segment'], ['purple', 'axis of rotation', true]], readouts: [['r', 'radius of the band'], ['w', 'width of the band'], ['A', 'area of the band'], ['B', 'sum of n bands'], ['S', 'surface area ∫ 2πr ds'], ['bad', '∫ 2πr dx (wrong)']]
}, (lab, st, key) => {
  const D = SU[+st.p], w = D.b - D.a, ax = {dir: D.dir, at: 0}, n = st.n, dx = w / n, R = D.dir === 'x' ? D.f : x => x, flat = st.m === 'flat';
  if (key === null || key === 'p') CA.setRange(st, 's', {min: D.a, max: D.b, step: 0.02, value: D.a + w * 0.6});
  const s = st.s, bands = Array.from({length: n}, (_, i) => { const x0 = D.a + i * dx, x1 = x0 + dx, m = (x0 + x1) / 2; return {seg: flat ? [[x0, D.f(m)], [x1, D.f(m)]] : [[x0, D.f(x0)], [x1, D.f(x1)]], on: s >= x0 - 1e-9 && s <= x1 + 1e-9, r: flat ? R(m) : (R(x0) + R(x1)) / 2, l: flat ? dx : Math.hypot(dx, D.f(x1) - D.f(x0)), i}; });
  const [b0, b1, m] = D.box, on = bands.find(b => b.on) || bands[n - 1];
  lab.v3.scene(V => {
    V.axes(D.dir === 'x' ? {x: [Math.min(0, D.a) - 0.3, D.b + 0.8], y: [0, m + 0.5]} : {x: [0, m + 0.4], y: [-0.2, b1 + 0.4]}); V.axisLine(ax, b0 - 0.4, b1 + 0.6);
    bands.forEach(b => V.sweep(ax, b.seg, 0, 2 * PI, {color: b === on ? 'orange' : 'blue', alpha: b === on ? 0.95 : b.i % 2 ? 0.5 : 0.72, n: 48}));
  }, D.dir === 'x' ? [Math.min(0, b0), b1, -m, m, -m, m] : [-m, m, b0, b1, -m, m]);
  const P = lab.plane(D.dir === 'x' ? {xmin: Math.min(0, D.a) - 0.6, xmax: D.b + 0.6, ymin: -0.7, ymax: m + 0.8} : {xmin: -0.5, xmax: 2, ymin: -0.3, ymax: 2.3});
  P.curve(D.f, {color: 'gray', width: 2.4, from: D.a, to: D.b}); bands.forEach(b => P.seg(...b.seg[0], ...b.seg[1], {color: b === on ? 'orange' : 'blue', width: b === on ? 5 : 2.6})); if (D.dir === 'x') P.hline(0, {color: 'purple', width: 2.2}); else P.vline(0, {color: 'purple', width: 2.2});
  const mx = (on.seg[0][0] + on.seg[1][0]) / 2, my = (on.seg[0][1] + on.seg[1][1]) / 2; if (D.dir === 'x') P.seg(mx, 0, mx, my, {color: 'purple', width: 1.8, arrow: true}).label(mx, my / 2, 'r', {color: 'purple', dy: 4}); else P.seg(0, my, mx, my, {color: 'purple', width: 1.8, arrow: true}).label(mx / 2, my, 'r', {color: 'purple', anchor: 'middle', dx: 0, dy: -7}); P.render();
  const S = I(x => 2 * PI * R(x) * rt(1 + D.d(x) ** 2), D.a, D.b), bad = I(x => 2 * PI * R(x), D.a, D.b), sum = bands.reduce((p, b) => p + 2 * PI * b.r * b.l, 0);
  lab.read('r', num(on.r, 4)); lab.read('w', `${flat ? 'Δx' : 'slant length'} = ${num(on.l, 4)}`); lab.read('A', `2π(${num(on.r, 3)})(${num(on.l, 3)}) = ${num(2 * PI * on.r * on.l, 4)}`); lab.read('B', num(sum, 4)); lab.read('S', `${D.ST ? D.ST + ' ≈ ' : '≈ '}${num(S, 4)}`); lab.read('bad', num(bad, 4));
  lab.out(flat ? `Straight bands leave steps or gaps. As n grows their total approaches ${num(bad, 4)}, which is ${num((1 - bad / S) * 100, 0)}% below the true area ${num(S, 4)}.` : `Slanted bands follow the surface: with n = ${n} their total is ${num(sum, 4)}, and the limit is ${D.ST || num(S, 4)}.${+st.p === 1 ? ' For a cone even one band is exact: π(3)(5) = 15π.' : +st.p === 2 ? ' On a sphere of radius 3 the radius and the slant balance: 2πf(x)√(1 + (f′)²) = 6π for every x, so the area depends only on the width of the interval.' : ''}`, flat ? 'ca-incorrect' : 'ca-correct');
});
CA.stepLab('surface-steps', [
  {t: 'y = √x on [2, 6], about the x-axis', res: '49π/3', steps: [['Derivative', 'f′(x) = 1/(2√x), so 1 + [f′(x)]² = 1 + 1/(4x)'], ['Set up', 'S = 2π∫<sub>2</sub><sup>6</sup> √x · √(1 + 1/(4x)) dx'], ['Combine the roots', '√x · √(1 + 1/(4x)) = √(x + 1/4)'], ['Integrate', '2π · (2/3)[(x + 1/4)<sup>3/2</sup>]<sub>2</sub><sup>6</sup>'], ['Evaluate', '(4π/3)((25/4)<sup>3/2</sup> − (9/4)<sup>3/2</sup>) = (4π/3)(125/8 − 27/8)'], ['Result', '49π/3 ≈ 51.31']]},
  {t: 'y = √(9 − x²) on [−1, 2], about the x-axis', res: '18π', steps: [['Derivative', 'f′(x) = −x/√(9 − x²)'], ['Add 1 to the square', '1 + x²/(9 − x²) = 9/(9 − x²)'], ['Set up', 'S = 2π∫<sub>−1</sub><sup>2</sup> √(9 − x²) · 3/√(9 − x²) dx'], ['The roots cancel', 'S = 2π∫<sub>−1</sub><sup>2</sup> 3 dx = 6π · 3'], ['Result', '18π ≈ 56.55']]},
  {t: 'y = x³/3 on [0, 1], about the x-axis', res: '(π/9)(2√2 − 1)', steps: [['Derivative', 'f′(x) = x²'], ['Set up', 'S = 2π∫<sub>0</sub><sup>1</sup> (x³/3)√(1 + x⁴) dx'], ['Substitute', 'u = 1 + x⁴, x³ dx = du/4, limits 1 and 2'], ['Integrate', '(2π/12)∫<sub>1</sub><sup>2</sup> √u du = (π/6)(2/3)[u<sup>3/2</sup>]<sub>1</sub><sup>2</sup>'], ['Result', '(π/9)(2√2 − 1) ≈ 0.638']]},
  {t: 'y = x² on [0, √2], about the y-axis', res: '13π/3', steps: [['Radius', 'the distance to the y-axis is x'], ['Set up', 'S = ∫<sub>0</sub><sup>√2</sup> 2πx √(1 + 4x²) dx'], ['Substitute', 'u = 1 + 4x², x dx = du/8, limits 1 and 9'], ['Integrate', '(π/4)∫<sub>1</sub><sup>9</sup> √u du = (π/6)[u<sup>3/2</sup>]<sub>1</sub><sup>9</sup>'], ['Result', '(π/6)(27 − 1) = 13π/3 ≈ 13.61']]}
]);

/* ---------- guided problems ---------- */
CA.guided('24', [
  {q: 'The length of y = f(x) from x = a to x = b is:', opts: ['∫<sub>a</sub><sup>b</sup> √(1 + [f′(x)]²) dx', '∫<sub>a</sub><sup>b</sup> √(1 + [f(x)]²) dx', '∫<sub>a</sub><sup>b</sup> (1 + [f′(x)]²) dx', '∫<sub>a</sub><sup>b</sup> |f′(x)| dx'], correct: 0, hint: 'Pythagoras on Δx and Δy.', why: 'ds = √(dx² + dy²) = √(1 + (dy/dx)²) dx.', ref: {panel: 'length', what: 'length from short segments', body: '<p>Each segment has legs Δx and Δy.</p>'}},
  {q: 'The length of the line y = 3x + 1 from x = 0 to x = 2 is:', opts: ['2√10', '√10', '6', '2√5'], correct: 0, hint: 'f′ = 3.', why: '√(1 + 9) · 2.'},
  {q: 'The length of y = (2/3)x<sup>3/2</sup> on [0, 8] is:', opts: ['52/3', '54/3', '26', '32√2/3'], correct: 0, hint: '∫<sub>0</sub><sup>8</sup> √(1 + x) dx.', why: '(2/3)(27 − 1) = 52/3.'},
  {q: 'If f′(x) = x²/2 − 1/(2x²), then √(1 + [f′(x)]²) = ? (x &gt; 0)', opts: ['x²/2 + 1/(2x²)', 'x²/2 − 1/(2x²)', '1 + x²/2 − 1/(2x²)', '√(1 + x⁴/4)'], correct: 0, hint: 'Expand; the middle term changes from −1/2 to +1/2.', why: 'It is a perfect square.', ref: {panel: 'square', what: 'the perfect-square trick', body: '<p>If f′ = A − B and 4AB = 1, then 1 + (f′)² = (A + B)².</p>'}},
  {q: 'The length of y = ⅓(x² + 2)<sup>3/2</sup> on [0, 3] is:', opts: ['12', '9', '10', '18'], correct: 0, hint: 'f′ = x√(x² + 2), so 1 + (f′)² = x⁴ + 2x² + 1.', why: '∫<sub>0</sub><sup>3</sup> (x² + 1) dx = 9 + 3.'},
  {q: 'Which integral gives the length of y = ln x on [1, 5]?', opts: ['∫<sub>1</sub><sup>5</sup> √(1 + 1/x²) dx', '∫<sub>1</sub><sup>5</sup> √(1 + (ln x)²) dx', '∫<sub>1</sub><sup>5</sup> √(1 + 1/x) dx', '∫<sub>0</sub><sup>ln 5</sup> √(1 + 1/x²) dx'], correct: 0, hint: 'f′(x) = 1/x.', why: '[f′(x)]² = 1/x².'},
  {q: 'The curve x = y³, 0 ≤ y ≤ 2, has length:', opts: ['∫<sub>0</sub><sup>2</sup> √(1 + 9y⁴) dy', '∫<sub>0</sub><sup>8</sup> √(1 + 9y⁴) dy', '∫<sub>0</sub><sup>2</sup> √(1 + 3y²) dy', '∫<sub>0</sub><sup>2</sup> √(1 + y⁶) dy'], correct: 0, hint: 'g′(y) = 3y².', why: '(3y²)² = 9y⁴, with y from 0 to 2.', ref: {panel: 'iny', what: 'curves x = g(y)', body: '<p>L = ∫<sub>c</sub><sup>d</sup> √(1 + [g′(y)]²) dy.</p>'}},
  {q: 'y = x³, 0 ≤ x ≤ 1, is rotated about the x-axis. The surface area is:', opts: ['∫<sub>0</sub><sup>1</sup> 2πx³√(1 + 9x⁴) dx', '∫<sub>0</sub><sup>1</sup> 2πx√(1 + 9x⁴) dx', '∫<sub>0</sub><sup>1</sup> 2πx³ dx', '∫<sub>0</sub><sup>1</sup> πx⁶ dx'], correct: 0, hint: '2π · radius · ds.', why: 'Radius x³ and ds = √(1 + 9x⁴) dx. The value is (π/27)(10√10 − 1).', ref: {panel: 'surface', what: 'surface area', body: '<p>S = ∫ 2π(radius) ds.</p>'}},
  {q: 'y = 2x, 0 ≤ x ≤ 3, is rotated about the x-axis. The surface area is:', opts: ['18√5 π', '18π', '9√5 π', '36π'], correct: 0, hint: 'ds = √5 dx.', why: '2π√5∫<sub>0</sub><sup>3</sup> 2x dx = 2π√5 · 9. (A cone: π · 6 · 3√5.)'},
  {q: 'y = √(4 − x²), 0 ≤ x ≤ 1, is rotated about the x-axis. The surface area is:', opts: ['4π', '2π', '8π', '4π/3'], correct: 0, hint: 'f(x)√(1 + (f′)²) = 2 for every x.', why: '2π∫<sub>0</sub><sup>1</sup> 2 dx = 4π.'}
]);
})();
