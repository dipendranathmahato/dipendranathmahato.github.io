/* Section 3.7 · Implicit Differentiation — interactive activities */
(() => {
'use strict';
const {num} = CA, rt = v => Math.sqrt(Math.max(0, v));
const lineEq = (m, x, y) => { const b = y - m * x; return `y = ${num(m, 3)}x ${b < 0 ? '−' : '+'} ${num(Math.abs(b), 3)}`; };

/* ---------- 01 · curves ---------- */
/* up / lo: the two halves as functions of x; s(x, y): slope from the implicit formula */
const CV = [
  {t: 'x² + 4y² = 20 (ellipse)', a: -rt(20), b: rt(20), up: x => rt(20 - x * x) / 2, lo: x => -rt(20 - x * x) / 2, s: (x, y) => -x / (4 * y), sT: '−x/(4y)', dT: '2x + 8y·y′ = 0', w: [-6, 6, -3.6, 3.6], x0: 2},
  {t: 'x² + xy + y² = 7 (tilted ellipse)', a: -rt(28 / 3), b: rt(28 / 3), up: x => (-x + rt(28 - 3 * x * x)) / 2, lo: x => (-x - rt(28 - 3 * x * x)) / 2, s: (x, y) => -(2 * x + y) / (x + 2 * y), sT: '−(2x + y)/(x + 2y)', dT: '2x + y + x·y′ + 2y·y′ = 0', w: [-4.5, 4.5, -3.6, 3.6], x0: 1},
  {t: 'y² = x³ − 3x + 3', a: -2.1038, b: 3, up: x => rt(Math.max(0, x ** 3 - 3 * x + 3)), lo: x => -rt(Math.max(0, x ** 3 - 3 * x + 3)), s: (x, y) => (3 * x * x - 3) / (2 * y), sT: '(3x² − 3)/(2y)', dT: '2y·y′ = 3x² − 3', w: [-3.5, 3.5, -4.6, 4.6], x0: 2},
  {t: 'x^(2/3) + y^(2/3) = 4 (astroid)', a: -8, b: 8, up: x => Math.max(0, 4 - Math.cbrt(x * x)) ** 1.5, lo: x => -(Math.max(0, 4 - Math.cbrt(x * x)) ** 1.5), s: (x, y) => -Math.cbrt(y / x), sT: '−∛(y/x)', dT: '(2/3)x<sup>−1/3</sup> + (2/3)y<sup>−1/3</sup>·y′ = 0', w: [-10, 10, -9, 9], x0: 1}
];
/* a half drawn with points crowded near its ends, where it is steep */
const half = (P, f, C, o) => P.param(t => (C.a + C.b) / 2 - (C.b - C.a) / 2 * Math.cos(t), t => { const v = f((C.a + C.b) / 2 - (C.b - C.a) / 2 * Math.cos(t)); return Number.isFinite(v) ? v : 0; }, 0, Math.PI, Object.assign({width: 3.2, samples: 600}, o));
CA.lab('curve-lab', {
  controls: [{type: 'select', key: 'p', label: 'Curve', value: '0', options: CV.map((c, i) => [String(i), c.t])}, {type: 'seg', key: 'h', label: 'Point on the', value: 'up', options: [['up', 'upper half'], ['lo', 'lower half']]}, {type: 'range', key: 'x', label: 'x =', min: -4, max: 4, step: 0.05, value: 2, fmt: v => num(v, 2)}],
  plot: {w: 560, h: 380, equal: true}, plotLabel: 'Curve given by an equation, with a tangent line', legend: [['blue', 'upper half'], ['purple', 'lower half'], ['green', 'tangent line']], readouts: [['p', 'point (x, y)'], ['d', 'both sides differentiated'], ['f', 'solved for y′'], ['m', 'slope here'], ['o', 'slope at the other point with this x']]
}, (lab, st, key) => {
  const C = CV[+st.p]; if (key === null || key === 'p') CA.setRange(st, 'x', {min: Math.ceil((C.a + 0.01) * 20) / 20, max: Math.floor((C.b - 0.01) * 20) / 20, step: 0.05, value: C.x0});
  const x = st.x, y = C[st.h](x), y2 = C[st.h === 'up' ? 'lo' : 'up'](x), m = C.s(x, y), m2 = C.s(x, y2), [a, b, c, d] = C.w, P = lab.plane({xmin: a, xmax: b, ymin: c, ymax: d}), ok = v => Number.isFinite(v) && Math.abs(v) < 1e4;
  half(P, C.up, C, {color: 'blue'}); half(P, C.lo, C, {color: 'purple'}); P.vline(x, {color: 'gray', width: 1.2, dash: '3 4'});
  if (ok(m)) P.lineMB(m, y - m * x, {color: 'green', width: 2.4}); P.point(x, y2, {color: 'gray', r: 5}).point(x, y, {color: 'orange', r: 7}).render();
  lab.read('p', `(${num(x, 2)}, ${num(y, 3)})`); lab.read('d', C.dT); lab.read('f', `y′ = ${C.sT}`); lab.read('m', ok(m) ? num(m, 4) : 'no slope here'); lab.read('o', ok(m2) ? num(m2, 4) : 'no slope there');
  lab.out(ok(m) ? 'The same formula works on both halves. Only the value of y changes.' : +st.p === 3 && Math.abs(x) < 1e-9 ? 'At x = 0 the astroid has a cusp, where the formula divides by 0.' : 'Here the formula divides by 0, so the tangent line is vertical or does not exist.', ok(m) ? 'ca-correct' : '');
});

/* ---------- 02 · terms ---------- */
CA.cards('term-cards', [
  {expr: 'y⁴', options: ['4y³·y′', '4y³', 'y′⁴'], correct: 0, why: 'outside u⁴, inside y.'},
  {expr: 'x²y', options: ['2xy + x²·y′', '2x·y′', '2xy'], correct: 0, why: 'product rule: (x²)′y + x²·y′.'},
  {expr: 'cos y', options: ['−sin y · y′', '−sin y', 'sin y · y′'], correct: 0, why: 'chain rule with inside y.'},
  {expr: 'x⁵', options: ['5x⁴', '5x⁴·y′', '5x⁴·x′y′'], correct: 0, why: 'no y in the term, so no y′.'},
  {expr: '(x + y)²', options: ['2(x + y)(1 + y′)', '2(x + y)', '2x + 2y·y′'], correct: 0, why: 'the inside x + y has derivative 1 + y′.'},
  {expr: 'y/x', options: ['(x·y′ − y)/x²', 'y′/x', '(y − x·y′)/x²'], correct: 0, why: 'quotient rule: low d-high minus high d-low.'}
]);

/* ---------- 03 · worked examples ---------- */
CA.stepLab('imp-steps', [
  {t: 'x² + xy + y² = 7 at (1, 2)', res: 'y′ = −(2x + y)/(x + 2y); slope −4/5', steps: [['Check the point', '1 + 2 + 4 = 7'], ['Differentiate both sides', '2x + (y + x·y′) + 2y·y′ = 0'], ['Collect y′', 'x·y′ + 2y·y′ = −2x − y'], ['Factor and divide', 'y′ = −(2x + y)/(x + 2y)'], ['At (1, 2)', 'y′ = −(2 + 2)/(1 + 4) = −4/5']]},
  {t: 'x³ + y³ = 6xy at (3, 3)', res: 'y′ = (2y − x²)/(y² − 2x); slope −1', steps: [['Check the point', '27 + 27 = 54 = 6 · 3 · 3'], ['Differentiate both sides', '3x² + 3y²·y′ = 6y + 6x·y′'], ['Collect y′', '3y²·y′ − 6x·y′ = 6y − 3x²'], ['Factor and divide', 'y′ = (6y − 3x²)/(3y² − 6x) = (2y − x²)/(y² − 2x)'], ['At (3, 3)', 'y′ = (6 − 9)/(9 − 6) = −1']]},
  {t: '√x + √y = 5 at (4, 9)', res: 'y′ = −√(y/x); slope −3/2', steps: [['Differentiate both sides', '1/(2√x) + (1/(2√y))·y′ = 0'], ['Solve', 'y′ = −(2√y)/(2√x) = −√y/√x'], ['At (4, 9)', 'y′ = −3/2']]},
  {t: 'sin(xy) = x − y at (0, 0)', res: 'y′ = (1 − y cos(xy))/(1 + x cos(xy)); slope 1', steps: [['Differentiate (chain and product rules)', 'cos(xy)·(y + x·y′) = 1 − y′'], ['Distribute', 'y cos(xy) + x cos(xy)·y′ = 1 − y′'], ['Collect y′', 'y′(1 + x cos(xy)) = 1 − y cos(xy)'], ['Divide', 'y′ = (1 − y cos(xy))/(1 + x cos(xy))'], ['At (0, 0)', 'y′ = 1']]},
  {t: 'y″ for x² + 4y² = 20', res: 'y″ = −5/(4y³)', steps: [['First derivative', 'y′ = −x/(4y)'], ['Quotient rule', 'y″ = −(4y · 1 − x · 4y′)/(16y²) = −(y − x·y′)/(4y²)'], ['Replace y′ by −x/(4y)', 'y″ = −(y + x²/(4y))/(4y²) = −(4y² + x²)/(16y³)'], ['Use the equation of the curve', 'x² + 4y² = 20, so y″ = −20/(16y³)'], ['Result', 'y″ = −5/(4y³): concave down on the upper half, concave up on the lower half']]}
]);

/* ---------- 04 · tangent and normal ---------- */
CA.lab('line-lab', {
  controls: [{type: 'seg', key: 'h', label: 'Point on the', value: 'up', options: [['up', 'upper half'], ['lo', 'lower half']]}, {type: 'range', key: 'x', label: 'x =', min: -3.05, max: 3.05, step: 0.05, value: 1, fmt: v => num(v, 2)}, {type: 'check', key: 'n', label: 'normal line', value: true}, {type: 'check', key: 's', label: 'horizontal and vertical tangents', value: false}],
  plot: {xmin: -5, xmax: 5, ymin: -3.8, ymax: 3.8, w: 560, h: 400, equal: true}, plotLabel: 'Tilted ellipse with tangent and normal lines', legend: [['blue', 'x² + xy + y² = 7'], ['green', 'tangent'], ['orange', 'normal']], readouts: [['p', 'point'], ['m', 'slope of the tangent'], ['t', 'tangent line'], ['n', 'normal line']]
}, (lab, st) => {
  const C = CV[1], x = st.x, y = C[st.h](x), m = C.s(x, y), P = lab.plane(), q = rt(7 / 3), flat = Math.abs(m) < 5e-3;
  half(P, C.up, C, {color: 'blue'}); half(P, C.lo, C, {color: 'blue'});
  if (st.s) { [[q, -2 * q], [-q, 2 * q]].forEach(([a, b]) => P.seg(a - 1, b, a + 1, b, {color: 'purple', width: 3}).point(a, b, {color: 'purple', r: 6})); [[-2 * q, q], [2 * q, -q]].forEach(([a, b]) => P.seg(a, b - 1, a, b + 1, {color: 'red', width: 3}).point(a, b, {color: 'red', r: 6})); }
  P.lineMB(m, y - m * x, {color: 'green', width: 2.6}); if (st.n) { if (flat) P.vline(x, {color: 'orange', width: 2.2, dash: '6 5'}); else P.lineMB(-1 / m, y + x / m, {color: 'orange', width: 2.2, dash: '6 5'}); } P.point(x, y, {color: 'text', r: 7}).render();
  lab.read('p', `(${num(x, 2)}, ${num(y, 3)})`); lab.read('m', num(m, 4)); lab.read('t', lineEq(m, x, y)); lab.read('n', flat ? `x = ${num(x, 2)}` : lineEq(-1 / m, x, y));
  lab.out(st.s ? 'Purple: y = −2x, where the numerator 2x + y is 0. Red: x = −2y, where the denominator x + 2y is 0.' : 'The normal line is perpendicular to the tangent: the product of the two slopes is −1.');
});

/* ---------- guided problems ---------- */
CA.guided('37', [
  {q: 'If y is a function of x, d/dx (y³) = ?', opts: ['3y²·y′', '3y²', '3y′', 'y³·y′'], correct: 0, hint: 'Chain rule.', why: 'Outside u³, inside y.', ref: {panel: 'method', what: 'the method', body: '<p>Every derivative of an expression in y carries a factor y′.</p>'}},
  {q: 'd/dx (xy²) = ?', opts: ['y² + 2xy·y′', '2xy·y′', 'y² + 2y·y′', '2y·y′'], correct: 0, hint: 'Product rule, then chain rule.', why: '1 · y² + x · 2y·y′.'},
  {q: 'For x² + y² = 100, the slope at (6, 8) is:', opts: ['−3/4', '3/4', '−4/3', '4/3'], correct: 0, hint: '2x + 2y·y′ = 0.', why: 'y′ = −x/y = −6/8.'},
  {q: 'For x² + y² = 100, the slope at (6, −8) is:', opts: ['3/4', '−3/4', '4/3', 'undefined'], correct: 0, hint: 'Same formula, other point.', why: '−6/(−8) = 3/4.', ref: {panel: 'slope', what: 'slopes on both halves of a curve', body: '<p>The value of y says which point is meant.</p>'}},
  {q: 'If xy = 12, then y′ = ?', opts: ['−y/x', 'y/x', '−x/y', '12/x'], correct: 0, hint: 'y + x·y′ = 0.', why: 'With y = 12/x this is −12/x², as expected.'},
  {q: 'If x³ + y³ = 9, the slope at (1, 2) is:', opts: ['−1/4', '−1/2', '1/4', '−4'], correct: 0, hint: '3x² + 3y²·y′ = 0.', why: 'y′ = −x²/y² = −1/4.'},
  {q: 'If sin y = x, then y′ = ?', opts: ['1/cos y', 'cos y', '−1/cos y', 'cos x'], correct: 0, hint: 'cos y · y′ = 1.', why: 'Divide by cos y.'},
  {q: 'A curve has y′ = (3x² − 3)/(2y). It has a horizontal tangent where:', opts: ['x = ±1 and y ≠ 0', 'y = 0', 'x = 0', 'x = 3'], correct: 0, hint: 'The numerator is 0.', why: '3x² − 3 = 0, and the denominator must not be 0.', ref: {panel: 'lines', what: 'horizontal and vertical tangents', body: '<p>Numerator 0: horizontal. Denominator 0: vertical.</p>'}},
  {q: 'The tangent line has slope −4/5 at a point. The normal line there has slope:', opts: ['5/4', '−5/4', '4/5', '−4/5'], correct: 0, hint: 'Negative reciprocal.', why: '(−4/5)(5/4) = −1.'},
  {q: 'The tangent line to x² + xy + y² = 3 at (1, 1) is:', opts: ['y = −x + 2', 'y = x', 'y = −x', 'y = −2x + 3'], correct: 0, hint: 'y′ = −(2x + y)/(x + 2y).', why: 'The slope is −3/3 = −1 through (1, 1).'}
]);
})();
