/* Section 3.9 · Inverse Trigonometric Functions — interactive activities */
(() => {
'use strict';
const {num} = CA, PI = Math.PI;

/* ---------- 01 · mirror slopes ---------- */
const MR = [
  {t: 'sin x on [−π/2, π/2] and sin⁻¹x', f: Math.sin, df: Math.cos, a0: -1.55, a1: 1.55, s: 0.8, lo: -PI / 2, hi: PI / 2, win: {xmin: -2, xmax: 2, ymin: -2, ymax: 2}, nm: 'sin⁻¹', note: '1/cos a = 1/√(1 − sin²a), and b = sin a, so (sin⁻¹)′(b) = 1/√(1 − b²)', g: b => 1 / Math.sqrt(1 - b * b), gT: '1/√(1 − b²)'},
  {t: 'cos x on [0, π] and cos⁻¹x', f: Math.cos, df: x => -Math.sin(x), a0: 0.05, a1: 3.1, s: 1, lo: 0, hi: PI, win: {xmin: -1.6, xmax: 3.5, ymin: -1.6, ymax: 3.5}, nm: 'cos⁻¹', note: '−1/sin a = −1/√(1 − cos²a), and b = cos a, so (cos⁻¹)′(b) = −1/√(1 − b²)', g: b => -1 / Math.sqrt(1 - b * b), gT: '−1/√(1 − b²)'},
  {t: 'tan x on (−π/2, π/2) and tan⁻¹x', f: Math.tan, df: x => 1 / Math.cos(x) ** 2, a0: -1.3, a1: 1.3, s: 0.8, lo: -1.4, hi: 1.4, win: {xmin: -4, xmax: 4, ymin: -4, ymax: 4}, nm: 'tan⁻¹', note: '1/sec²a = 1/(1 + tan²a), and b = tan a, so (tan⁻¹)′(b) = 1/(1 + b²)', g: b => 1 / (1 + b * b), gT: '1/(1 + b²)'}
];
CA.lab('mirror-lab', {
  controls: [{type: 'select', key: 'p', label: 'Functions', value: '0', options: MR.map((v, i) => [String(i), v.t])}, {type: 'range', key: 'a', label: 'Angle a =', min: -1.55, max: 1.55, step: 0.05, value: 0.8, fmt: v => num(v, 2)}],
  plot: {w: 520, h: 460}, plotLabel: 'A trigonometric function and its inverse with tangent lines at mirror points', legend: [['blue', 'trigonometric function'], ['purple', 'its inverse'], ['gray', 'y = x', true]], readouts: [['b', 'b = f(a)'], ['m1', 'slope of f at a'], ['m2', 'reciprocal = slope of the inverse at b'], ['g', 'formula']]
}, (lab, st, key) => {
  const M = MR[+st.p]; if (key === null || key === 'p') CA.setRange(st, 'a', {min: M.a0, max: M.a1, step: 0.05, value: M.s});
  const a = st.a, b = M.f(a), m = M.df(a), P = lab.plane(Object.assign({equal: true}, M.win));
  P.lineMB(1, 0, {color: 'gray', dash: '7 6', width: 1.6}).param(t => t, M.f, M.lo, M.hi, {color: 'blue', width: 3}).param(M.f, t => t, M.lo, M.hi, {color: 'purple', width: 3});
  P.lineMB(m, b - m * a, {color: 'blue', width: 1.6, dash: '5 4'}).lineMB(1 / m, a - b / m, {color: 'purple', width: 1.6, dash: '5 4'}).seg(a, b, b, a, {color: 'gray', dash: '2 4', width: 1.2}).point(a, b, {color: 'blue', r: 7}).point(b, a, {color: 'purple', r: 7}).render();
  lab.read('b', num(b, 4)); lab.read('m1', num(m, 4)); lab.read('m2', num(1 / m, 4)); lab.read('g', `${M.gT} = ${num(M.g(b), 4)}`); lab.out(`${M.note}.`, 'ca-correct');
});

/* ---------- 02 · formulas ---------- */
CA.stepLab('derive-steps', [
  {t: '(sin⁻¹x)′ by implicit differentiation', res: '1/√(1 − x²)', check: ['arcsin(x)', '1/sqrt(1 - x^2)', 0.5], steps: [['Rewrite', 'y = sin⁻¹x means sin y = x, −π/2 ≤ y ≤ π/2'], ['Differentiate', 'cos y · y′ = 1, so y′ = 1/cos y'], ['Write cos y in terms of x', 'cos y ≥ 0 on this range, so cos y = √(1 − sin²y) = √(1 − x²)'], ['Result', 'y′ = 1/√(1 − x²)']]},
  {t: '(tan⁻¹x)′ by implicit differentiation', res: '1/(1 + x²)', check: ['arctan(x)', '1/(1 + x^2)', 0.8], steps: [['Rewrite', 'tan y = x, −π/2 &lt; y &lt; π/2'], ['Differentiate', 'sec²y · y′ = 1'], ['Use sec²y = 1 + tan²y', 'sec²y = 1 + x²'], ['Result', 'y′ = 1/(1 + x²)']]},
  {t: '(sec⁻¹x)′ and the absolute value', res: '1/(|x|√(x² − 1))', steps: [['Rewrite', 'sec y = x, with 0 ≤ y ≤ π, y ≠ π/2'], ['Differentiate', 'sec y tan y · y′ = 1'], ['tan y in terms of x', 'tan²y = sec²y − 1 = x² − 1, so tan y = √(x² − 1) if x &gt; 1 and tan y = −√(x² − 1) if x &lt; −1'], ['Product sec y tan y', 'x √(x² − 1) for x &gt; 1 and −x √(x² − 1) for x &lt; −1: in both cases |x|√(x² − 1)'], ['Result', 'y′ = 1/(|x|√(x² − 1)) &gt; 0']]},
  {t: '(cos⁻¹x)′ from (sin⁻¹x)′', res: '−1/√(1 − x²)', check: ['arccos(x)', '-1/sqrt(1 - x^2)', 0.4], steps: [['Identity', 'sin⁻¹x + cos⁻¹x = π/2 (the two acute angles of a right triangle)'], ['Differentiate', '(sin⁻¹x)′ + (cos⁻¹x)′ = 0'], ['Result', '(cos⁻¹x)′ = −1/√(1 − x²)']]}
]);
CA.derivTraceLab('inv-trace', {typed: false, presets: [
  {t: 'f(x) = sin⁻¹x', f: x => Math.abs(x) <= 1 ? Math.asin(x) : NaN, df: x => Math.abs(x) < 1 ? 1 / Math.sqrt(1 - x * x) : NaN, dT: '1/√(1 − x²)', win: {xmin: -1.2, xmax: 1.2, ymin: -1.9, ymax: 1.9}, dwin: {ymin: -0.5, ymax: 6}},
  {t: 'f(x) = tan⁻¹x', f: Math.atan, df: x => 1 / (1 + x * x), dT: '1/(1 + x²)', win: {xmin: -6, xmax: 6, ymin: -1.9, ymax: 1.9}, dwin: {ymin: -0.2, ymax: 1.2}},
  {t: 'f(x) = sec⁻¹x', f: x => Math.abs(x) >= 1 ? Math.acos(1 / x) : NaN, df: x => Math.abs(x) > 1 ? 1 / (Math.abs(x) * Math.sqrt(x * x - 1)) : NaN, dT: '1/(|x|√(x² − 1))', win: {xmin: -5, xmax: 5, ymin: -0.3, ymax: 3.5}, dwin: {ymin: -0.3, ymax: 3}, br: [0], dbr: [0]}
]});

/* ---------- 03 · other rules ---------- */
CA.stepLab('chain-steps', [
  {t: 'y = tan⁻¹(5x)', res: 'y′ = 5/(1 + 25x²)', check: ['arctan(5x)', '5/(1 + 25x^2)', 0.3], steps: [['Inside', 'u = 5x, u′ = 5'], ['Formula', 'u′/(1 + u²)'], ['Result', '5/(1 + 25x²)']]},
  {t: 'y = sin⁻¹(√x), 0 < x < 1', res: 'y′ = 1/(2√(x − x²))', check: ['arcsin(sqrt(x))', '1/(2sqrt(x - x^2))', 0.4], steps: [['Inside', 'u = √x, u′ = 1/(2√x)'], ['Formula', '(1/(2√x))/√(1 − x)'], ['Combine the roots', '1/(2√x √(1 − x)) = 1/(2√(x − x²))']]},
  {t: 'y = x sin⁻¹x + √(1 − x²)', res: 'y′ = sin⁻¹x', check: ['x arcsin(x) + sqrt(1 - x^2)', 'arcsin(x)', 0.6], steps: [['Product rule', '(x sin⁻¹x)′ = sin⁻¹x + x/√(1 − x²)'], ['Chain rule', '(√(1 − x²))′ = −x/√(1 − x²)'], ['Add', 'the two fractions cancel: y′ = sin⁻¹x']]},
  {t: 'y = tan⁻¹(1/x), x ≠ 0', res: 'y′ = −1/(x² + 1)', check: ['arctan(1/x)', '-1/(x^2 + 1)', 1.7], steps: [['Inside', 'u = 1/x, u′ = −1/x²'], ['Formula', '(−1/x²)/(1 + 1/x²)'], ['Multiply top and bottom by x²', '−1/(x² + 1)'], ['Notice', 'this equals (cot⁻¹x)′']]},
  {t: 'y = sec⁻¹(x²), |x| > 1', res: 'y′ = 2/(x√(x⁴ − 1))', check: ['arccos(1/x^2)', '2/(x sqrt(x^4 - 1))', 1.6], note: 'The check uses sec⁻¹(x²) = cos⁻¹(1/x²).', steps: [['Inside', 'u = x², u′ = 2x, and |u| = x²'], ['Formula', '2x/(x²√(x⁴ − 1))'], ['Cancel one x', '2/(x√(x⁴ − 1))']]}
]);
CA.derivCheckLab('inv-check', {f: 'arcsin(x/3)', df: '1/sqrt(9 - x^2)', win: {xmin: -2.8, xmax: 2.8}});

/* ---------- 04 · viewing angle ---------- */
CA.lab('view-lab', {
  controls: [{type: 'range', key: 'x', label: 'Distance from the wall (ft) x =', min: 0.2, max: 12, step: 0.1, value: 6, fmt: v => num(v, 1)}],
  top: '<svg id="view-pic" role="img" aria-label="Side view of the wall, the painting, and the eye"></svg>', plot: {xmin: 0, xmax: 12, ymin: 0, ymax: 42, w: 560, h: 260, equal: false, yname: 'θ (degrees)'}, plotLabel: 'Viewing angle as a function of distance', readouts: [['t', 'viewing angle θ'], ['d', 'θ′(x)'], ['b', 'stepping back makes θ']]
}, (lab, st) => {
  const x = st.x, th = t => (Math.atan(4 / t) - Math.atan(1 / t)) * 180 / PI, d = 3 * (4 - x * x) / ((x * x + 16) * (x * x + 1)) * 180 / PI;
  const P = new CA.Plane(document.getElementById('view-pic'), {xmin: -0.6, xmax: 12.4, ymin: -1, ymax: 4.8, w: 560, h: 270, equal: true, tools: false, grid: false, noY: true, xname: 'x (ft)', yname: ''});
  P.seg(0, -1, 0, 4.8, {color: 'gray', width: 5}).seg(0, 1, 0, 4, {color: 'orange', width: 10}).poly([[x, 0], [0, 1], [0, 4]], {color: 'orange', fillOpacity: 0.25, width: 1.5}).label(0.25, 4.3, 'painting', {color: 'orange', size: 12, dy: 4, dx: 4}).point(x, 0, {color: 'blue', r: 8, label: 'eye', labelOpt: {dy: -13, dx: 0, anchor: 'middle'}}).render();
  const Q = lab.plane(); Q.curve(th, {color: 'blue', width: 3, from: 0.05}).vline(2, {color: 'green', width: 1.5}).point(x, th(x), {color: 'orange', r: 7}).render();
  lab.read('t', `${num(th(x), 2)}°`); lab.read('d', `${num(d, 3)}° per ft`); lab.read('b', Math.abs(d) < 0.02 ? 'neither: θ′ = 0' : d > 0 ? 'larger' : 'smaller');
  lab.out(Math.abs(x - 2) < 0.06 ? 'At 2 ft, θ′ = 0 and the angle is largest, about 36.9°.' : 'Too close, you look along the painting. Too far, it looks small. Find the distance where θ′ = 0.', Math.abs(x - 2) < 0.06 ? 'ca-correct' : '');
});

/* ---------- guided problems ---------- */
CA.guided('39', [
  {q: 'd/dx sin⁻¹x at x = 3/5 is:', opts: ['5/4', '4/5', '5/3', '25/16'], correct: 0, hint: '√(1 − 9/25) = 4/5.', why: '1/(4/5).', ref: {panel: 'formulas', what: 'the six formulas', body: '<p>(sin⁻¹x)′ = 1/√(1 − x²).</p>'}},
  {q: 'd/dx tan⁻¹x at x = 2 is:', opts: ['1/5', '1/3', '1/√5', 'sec²2'], correct: 0, hint: '1/(1 + x²).', why: '1/(1 + 4).'},
  {q: 'd/dx tan⁻¹(x³) = ?', opts: ['3x²/(1 + x⁶)', '1/(1 + x⁶)', '3x²/(1 + x³)', '3x² sec²(x³)'], correct: 0, hint: 'u = x³.', why: 'u′/(1 + u²) with u² = x⁶.', ref: {panel: 'chain', what: 'the chain rule versions', body: '<p>d/dx tan⁻¹(u) = u′/(1 + u²).</p>'}},
  {q: 'd/dx sin⁻¹(x/4) = ?', opts: ['1/√(16 − x²)', '1/(4√(1 − x²))', '4/√(16 − x²)', '1/√(1 − 16x²)'], correct: 0, hint: '(1/4)/√(1 − x²/16).', why: '4√(1 − x²/16) = √(16 − x²).'},
  {q: 'd/dx cos⁻¹x = ?', opts: ['−1/√(1 − x²)', '1/√(1 − x²)', '−sin⁻¹x', '−1/sin²x'], correct: 0, hint: 'The “co” partner of sin⁻¹.', why: 'sin⁻¹x + cos⁻¹x = π/2.'},
  {q: 'd/dx (x tan⁻¹x) = ?', opts: ['tan⁻¹x + x/(1 + x²)', '1/(1 + x²)', 'x/(1 + x²)', 'tan⁻¹x + 1/(1 + x²)'], correct: 0, hint: 'Product rule.', why: '1 · tan⁻¹x + x · 1/(1 + x²).'},
  {q: 'sin⁻¹x means:', opts: ['the angle in [−π/2, π/2] whose sine is x', '1/sin x', '(sin x)⁻¹', 'the sine of 1/x'], correct: 0, hint: 'It is an inverse function, not a power.', why: '1/sin x is csc x.', ref: {panel: 'mirror', what: 'ranges of the inverse functions', body: '<p>y = sin⁻¹x: sin y = x, −π/2 ≤ y ≤ π/2.</p>'}},
  {q: 'The slope of y = sec⁻¹x at x = −2 is:', opts: ['1/(2√3)', '−1/(2√3)', '1/√3', '−1/√3'], correct: 0, hint: '|−2| = 2.', why: '1/(2√(4 − 1)): positive because of |x|.'},
  {q: 'The tangent line to y = tan⁻¹x at x = 1 is:', opts: ['y = π/4 + (x − 1)/2', 'y = π/4 + (x − 1)', 'y = 1 + (x − π/4)/2', 'y = x/2'], correct: 0, hint: 'Point (1, π/4), slope 1/(1 + 1).', why: 'y − π/4 = ½(x − 1).'},
  {q: 'θ = tan⁻¹(h/50), where h is a height in meters. dθ/dh at h = 50 is:', opts: ['1/100 radian per meter', '1/50 radian per meter', '1/2 radian per meter', '45 degrees per meter'], correct: 0, hint: '(1/50)/(1 + (h/50)²).', why: '(1/50)/2 = 1/100.'}
]);
})();
