/* Section 4.7 · Newton's Method — interactive activities */
(() => {
'use strict';
const {num} = CA, SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(c => SUB[c]).join('');
/* iterate from x0; stops when f′ is 0 or a value is not finite */
const iterate = (f, d, x0, n) => { const X = [x0]; for (let i = 0; i < n; i++) { const x = X[i], m = d(x), y = f(x); if (!Number.isFinite(y) || !Number.isFinite(m) || Math.abs(m) < 1e-10) break; const z = x - y / m; if (!Number.isFinite(z) || Math.abs(z) > 1e12) break; X.push(z); } return X; };
const draw = (P, f, d, X) => { X.forEach((x, i) => { const y = f(x); if (!Number.isFinite(y)) return; P.seg(x, 0, x, y, {color: 'gray', width: 1.5, dash: '4 4'}).point(x, y, {color: 'orange', r: 5}); if (i < X.length - 1) P.seg(x, y, X[i + 1], 0, {color: 'green', width: 2.2}); }); X.forEach((x, i) => { if (i < 4) P.point(x, 0, {color: i === X.length - 1 ? 'red' : 'blue', r: 5.5, label: 'x' + sub(i), labelOpt: {dy: f(x) >= 0 ? 18 : -9, dx: 0, anchor: 'middle'}}); else P.point(x, 0, {color: 'red', r: 4}); }); return P; };
const table = (f, d, X, root) => `<div class="ca-scroll-x"><table class="ca-data-table"><tr><th>n</th><th>xₙ</th><th>f(xₙ)</th><th>f′(xₙ)</th>${root === undefined ? '' : '<th>error</th>'}</tr>${X.map((x, i) => `<tr><td>${i}</td><td>${num(x, 10)}</td><td>${CA.sig(f(x), 4)}</td><td>${CA.sig(d(x), 6)}</td>${root === undefined ? '' : `<td>${Math.abs(x - root) < 5e-15 ? '0' : Math.abs(x - root) < 1e-4 ? Math.abs(x - root).toExponential(1).replace('e-', ' · 10⁻').replace(/⁻(\d+)$/, (_, q) => CA.sup(-q)) : num(Math.abs(x - root), 5)}</td>`}</tr>`).join('')}</table></div>`;

/* ---------- 01 · steps toward a root ---------- */
const NW = [
  {t: 'f(x) = x² − 5 (root √5)', f: x => x * x - 5, d: x => 2 * x, root: Math.sqrt(5), x0: 1, lo: 0.4, hi: 5, win: [-0.5, 7, -7, 22]},
  {t: 'f(x) = x³ − 10 (root ∛10)', f: x => x ** 3 - 10, d: x => 3 * x * x, root: Math.cbrt(10), x0: 1.2, lo: 0.8, hi: 4, win: [-0.5, 5, -14, 45]},
  {t: 'f(x) = cos x − x', f: x => Math.cos(x) - x, d: x => -Math.sin(x) - 1, root: 0.7390851332151607, x0: 0, lo: -0.6, hi: 2.4, win: [-1, 3, -3.2, 1.8]},
  {t: 'f(x) = eˣ − 3 (root ln 3)', f: x => Math.exp(x) - 3, d: Math.exp, root: Math.log(3), x0: 0, lo: -0.4, hi: 3, win: [-0.8, 3.4, -4, 14]}
];
CA.lab('newton-lab', {
  controls: [{type: 'select', key: 'p', label: 'Equation f(x) = 0', value: '0', options: NW.map((q, i) => [String(i), q.t])}, {type: 'range', key: 'x', label: 'First guess x₀ =', min: 0.4, max: 5, step: 0.1, value: 1, fmt: v => num(v, 1)}, {type: 'range', key: 'n', label: 'Steps', min: 0, max: 6, step: 1, value: 1}],
  plot: {w: 560, h: 380, equal: false}, plotLabel: 'Curve with the tangent lines of Newton’s method', legend: [['blue', 'y = f(x)'], ['green', 'tangent line down to the axis'], ['red', 'latest guess']], bottom: '<div id="newton-table"></div>'
}, (lab, st, key) => {
  const Q = NW[+st.p]; if (key === null || key === 'p') CA.setRange(st, 'x', {min: Q.lo, max: Q.hi, step: 0.1, value: Q.x0});
  const X = iterate(Q.f, Q.d, st.x, st.n), [a, b, c, e] = Q.win, P = lab.plane({xmin: Math.min(a, ...X.map(v => v - 0.3)), xmax: Math.max(b, ...X.map(v => v + 0.3)), ymin: c, ymax: Math.max(e, ...X.slice(0, 1).map(v => Q.f(v) * 1.1))}); P.curve(Q.f, {color: 'blue', width: 3.2}); draw(P, Q.f, Q.d, X).render();
  document.getElementById('newton-table').innerHTML = table(Q.f, Q.d, X, Q.root); const er = Math.abs(X[X.length - 1] - Q.root);
  lab.out(st.n === 0 ? 'Press the steps slider forward: the tangent line at x₀ leads to x₁.' : er < 1e-9 ? `After ${X.length - 1} steps the guess agrees with the root to at least 9 decimal places.` : 'Look at the error column: near the root, the number of correct digits roughly doubles in each step.', er < 1e-9 ? 'ca-correct' : '');
});

/* ---------- 02 · worked examples ---------- */
CA.stepLab('newton-steps', [
  {t: '√5 from x₀ = 2', res: '√5 ≈ 2.2360680', steps: [['Equation', 'f(x) = x² − 5, f′(x) = 2x'], ['Formula', 'xₙ₊₁ = xₙ − (xₙ² − 5)/(2xₙ) = ½(xₙ + 5/xₙ)'], ['x₁', '½(2 + 2.5) = 2.25'], ['x₂', '½(2.25 + 5/2.25) = 2.2361111'], ['x₃', '½(2.2361111 + 5/2.2361111) = 2.2360680'], ['Stop', 'x₄ gives the same digits']]},
  {t: 'cos x = x from x₀ = 1', res: 'x ≈ 0.7390851', steps: [['Equation', 'f(x) = cos x − x, f′(x) = −sin x − 1'], ['Formula', 'xₙ₊₁ = xₙ + (cos xₙ − xₙ)/(sin xₙ + 1)'], ['x₁', '1 + (0.5403023 − 1)/(1.8414710) = 0.7503639'], ['x₂', '0.7391129'], ['x₃', '0.7390851'], ['Stop', 'x₄ gives the same digits (use radians!)']]},
  {t: '∛10 from x₀ = 2', res: '∛10 ≈ 2.1544347', steps: [['Equation', 'f(x) = x³ − 10, f′(x) = 3x²'], ['x₁', '2 − (8 − 10)/12 = 2.1666667'], ['x₂', '2.1545036'], ['x₃', '2.1544347'], ['Check', '2.1544347³ ≈ 10.0000']]},
  {t: 'Where is x⁴/4 + x − x² smallest near x = −1.5? (a critical point)', res: 'x ≈ −1.6180', steps: [['Set the derivative equal to 0', 'g′(x) = x³ − 2x + 1 = 0'], ['Newton for f = g′', 'f(x) = x³ − 2x + 1, f′(x) = 3x² − 2'], ['x₁ from x₀ = −1.5', '−1.5 − 0.625/4.75 = −1.6315789'], ['x₂', '−1.6181836'], ['x₃', '−1.6180340'], ['Remark', 'the exact value is −(1 + √5)/2']]}
]);

/* ---------- 03 · failures ---------- */
const BAD = [
  {t: 'f(x) = x³ − 5x: a cycle from x₀ = 1', f: x => x ** 3 - 5 * x, d: x => 3 * x * x - 5, x0: 1, lo: -3, hi: 3, win: [-3.2, 3.2, -9, 9], why: 'From x₀ = 1 the guesses jump between 1 and −1 forever. Move x₀ a little and look again.'},
  {t: 'f(x) = ∛x: the guesses run away', f: Math.cbrt, d: x => 1 / (3 * Math.cbrt(x) ** 2), x0: 0.5, lo: -2, hi: 2, win: [-9, 9, -2.6, 2.6], why: 'Each step gives xₙ₊₁ = −2xₙ. The tangent line at the root is vertical, and the guesses move away.'},
  {t: 'f(x) = x² − 5: a horizontal tangent at x₀ = 0', f: x => x * x - 5, d: x => 2 * x, x0: 0, lo: -3, hi: 3, win: [-6, 6, -7, 20], why: 'At x₀ = 0 the tangent line is horizontal: there is no next guess. Very close to 0 the next guess is very far away.'},
  {t: 'f(x) = x³ − 3x + 1: which of the three roots?', f: x => x ** 3 - 3 * x + 1, d: x => 3 * x * x - 3, x0: 1.1, lo: -2.5, hi: 2.5, win: [-3, 3, -5, 6], why: 'Small changes of x₀ near ±1, where the tangent line is nearly horizontal, can lead to different roots.'},
  {t: 'f(x) = x² + 1: no root at all', f: x => x * x + 1, d: x => 2 * x, x0: 0.6, lo: -3, hi: 3, win: [-4, 4, -2, 12], why: 'There is no real root, so the guesses wander without settling.'}
];
CA.lab('fail-lab', {
  controls: [{type: 'select', key: 'p', label: 'Case', value: '0', options: BAD.map((q, i) => [String(i), q.t])}, {type: 'range', key: 'x', label: 'First guess x₀ =', min: -3, max: 3, step: 0.05, value: 1, fmt: v => num(v, 2)}, {type: 'range', key: 'n', label: 'Steps', min: 1, max: 12, step: 1, value: 4}],
  plot: {w: 560, h: 340, equal: false}, plotLabel: 'Newton’s method in a difficult case', bottom: '<div id="fail-table"></div>'
}, (lab, st, key) => {
  const Q = BAD[+st.p]; if (key === null || key === 'p') CA.setRange(st, 'x', {min: Q.lo, max: Q.hi, step: 0.05, value: Q.x0});
  const X = iterate(Q.f, Q.d, st.x, st.n), [a, b, c, e] = Q.win, P = lab.plane({xmin: a, xmax: b, ymin: c, ymax: e}); P.curve(Q.f, {color: 'blue', width: 3.2}); if (Math.abs(Q.d(st.x)) < 1e-10) P.hline(Q.f(st.x), {color: 'green', width: 2.2}); draw(P, Q.f, Q.d, X).render();
  document.getElementById('fail-table').innerHTML = table(Q.f, Q.d, X); const l = X[X.length - 1], y = Math.abs(Q.f(l)), stuck = X.length < st.n + 1 && y > 1e-9;
  lab.out(stuck ? `The method stops: f′(${num(l, 3)}) is 0 or undefined, so there is no next guess.` : y < 1e-6 ? `From this start the method finds the root x ≈ ${num(l, 6)}. ${Q.why}` : Q.why, y < 1e-6 ? 'ca-correct' : 'ca-incorrect');
});

/* ---------- 04 · your own ---------- */
CA.lab('own-lab', {
  controls: [{type: 'text', key: 'f', label: 'f(x) =', value: 'x^3 + x - 1'}, {type: 'text', key: 'x', label: 'x₀ =', value: '1'}, {type: 'range', key: 'n', label: 'Steps', min: 0, max: 12, step: 1, value: 5}],
  plot: {w: 560, h: 340, equal: false}, plotLabel: 'Newton’s method for your function', bottom: '<div id="own-table"></div>'
}, (lab, st) => {
  const E = CA.expr(st.f), x0 = CA.expr(st.x) ? CA.expr(st.x).f(0) : NaN, T = document.getElementById('own-table');
  if (!E || !Number.isFinite(x0) || !Number.isFinite(E.f(x0))) { T.innerHTML = ''; lab.plane({xmin: -5, xmax: 5, ymin: -5, ymax: 5}).render(); lab.out('Type a function of x and a number where it is defined.', 'ca-incorrect'); return; }
  const d = x => CA.deriv(E.f, x, 1e-6), X = iterate(E.f, d, x0, st.n), near = X.filter(v => Math.abs(v) < 60), lo = Math.min(...near, x0) - 1.2, hi = Math.max(...near, x0) + 1.2, Y = CA.fitY(E.f, lo, hi, {clip: Math.max(20, Math.abs(E.f(x0)) * 2)}), P = lab.plane({xmin: lo, xmax: hi, ymin: Y.ymin, ymax: Y.ymax});
  P.curve(E.f, {color: 'blue', width: 3.2, samples: 1500}); draw(P, E.f, d, X).render(); T.innerHTML = table(E.f, d, X); const l = X[X.length - 1], ok = Math.abs(E.f(l)) < 1e-8;
  lab.out(ok ? `f(${num(l, 8)}) ≈ 0: a root, to the digits shown.` : 'Not at a root yet. Add steps, or try another first guess from the graph.', ok ? 'ca-correct' : '');
});

/* ---------- guided problems ---------- */
CA.guided('47', [
  {q: 'The formula of Newton’s method is xₙ₊₁ =', opts: ['xₙ − f(xₙ)/f′(xₙ)', 'xₙ + f(xₙ)/f′(xₙ)', 'xₙ − f′(xₙ)/f(xₙ)', 'f(xₙ)/f′(xₙ)'], correct: 0, hint: 'Where does the tangent line cross the x-axis?', why: '0 = f(xₙ) + f′(xₙ)(x − xₙ).', ref: {panel: 'idea', what: 'one step of the method', body: '<p>Set y = 0 in the equation of the tangent line.</p>'}},
  {q: 'f(x) = x² − 7 and x₀ = 3. Then x₁ = ?', opts: ['8/3', '10/3', '7/3', '3'], correct: 0, hint: 'f(3) = 2, f′(3) = 6.', why: '3 − 2/6.'},
  {q: 'To approximate √11, use f(x) =', opts: ['x² − 11', '√x − 11', 'x − 11', 'x² + 11'], correct: 0, hint: 'The root should be √11.', why: 'x² − 11 = 0 at x = √11.'},
  {q: 'To solve eˣ = 4 − x, use f(x) =', opts: ['eˣ + x − 4', 'eˣ − 4', '4 − x', 'eˣ(4 − x)'], correct: 0, hint: 'Move everything to one side.', why: 'f(x) = 0 is the same equation.', ref: {panel: 'speed', what: 'writing f(x) = 0', body: '<p>Write the equation as f(x) = 0 first.</p>'}},
  {q: 'f(x) = x³ − 2 and x₀ = 1. Then x₁ = ?', opts: ['4/3', '2/3', '5/3', '1/3'], correct: 0, hint: 'f(1) = −1, f′(1) = 3.', why: '1 + 1/3.'},
  {q: 'The method cannot take a step from xₙ if:', opts: ['f′(xₙ) = 0', 'f(xₙ) &lt; 0', 'xₙ = 0', 'f′(xₙ) &lt; 0'], correct: 0, hint: 'Division.', why: 'The tangent line is horizontal.', ref: {panel: 'fail', what: 'when the method fails', body: '<p>Horizontal tangents, cycles, and guesses that run away.</p>'}},
  {q: 'For f(x) = x² − a, the method becomes xₙ₊₁ =', opts: ['½(xₙ + a/xₙ)', 'xₙ + a/xₙ', '½(xₙ − a/xₙ)', '2xₙ − a'], correct: 0, hint: 'x − (x² − a)/(2x).', why: 'x/2 + a/(2x): the average of x and a/x.'},
  {q: 'Near a root with f′ ≠ 0, each step usually:', opts: ['about doubles the number of correct digits', 'adds one correct digit', 'halves the error', 'changes the root'], correct: 0, hint: 'Look at the error column in the lab.', why: 'The new error is about a constant times the square of the old one.'},
  {q: 'f(x) = x³ − 5x and x₀ = 1. Then x₁ and x₂ are:', opts: ['−1 and 1', '1 and 1', '0 and 0', '−1 and 0'], correct: 0, hint: 'f(1) = −4, f′(1) = −2.', why: '1 − 2 = −1, and by symmetry back to 1: a cycle.'},
  {q: 'If f(x₀) = 0, then x₁ =', opts: ['x₀', '0', 'undefined', '−x₀'], correct: 0, hint: 'f(x₀)/f′(x₀) = 0.', why: 'You are already at a root.'}
]);
})();
