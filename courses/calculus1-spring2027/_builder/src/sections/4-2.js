/* Section 4.2 · The Mean Value Theorem — interactive activities */
(() => {
'use strict';
const {num} = CA;

/* ---------- 02 · secant and tangents ---------- */
const FN = [
  {t: 'f(x) = x³ − x', f: x => x ** 3 - x, d: x => 3 * x * x - 1, win: [-2.4, 2.6, -6, 9], a: 0, b: 2, lo: -2, hi: 2.2},
  {t: 'f(x) = √x', f: x => Math.sqrt(Math.max(0, x)), d: x => 0.5 / Math.sqrt(x), win: [-0.5, 10, -0.4, 3.8], a: 1, b: 9, lo: 0, hi: 9.6},
  {t: 'f(x) = x + 2 sin x', f: x => x + 2 * Math.sin(x), d: x => 1 + 2 * Math.cos(x), win: [-0.6, 10.5, -1, 11], a: 0, b: 9.4, lo: 0, hi: 10},
  {t: 'f(x) = x + 1/x (Rolle when a = 0.5, b = 2)', f: x => x + 1 / x, d: x => 1 - 1 / (x * x), win: [0, 4.4, 0, 5], a: 0.5, b: 2, lo: 0.3, hi: 4.2},
  {t: 'f(x) = |x − 1| (corner at 1)', f: x => Math.abs(x - 1), d: x => x > 1 ? 1 : x < 1 ? -1 : NaN, win: [-2.4, 4.4, -0.8, 3.8], a: -1, b: 3, lo: -2, hi: 4, bad: 1, kind: 'not differentiable at x = 1'},
  {t: 'f(x) = 1/x (break at 0)', f: x => 1 / x, d: x => -1 / (x * x), win: [-3.4, 3.4, -4, 4], a: -1, b: 2, lo: -3, hi: 3, bad: 0, kind: 'not continuous at x = 0', br: [0]},
  {t: 'f(x) = ∛x (vertical tangent at 0)', f: Math.cbrt, d: x => 1 / (3 * Math.cbrt(x) ** 2), win: [-3.4, 8.8, -2, 2.8], a: -1, b: 8, lo: -3, hi: 8.5, bad: 0, kind: 'not differentiable at x = 0'}
];
CA.lab('mvt-lab', {
  controls: [{type: 'select', key: 'p', label: 'Function', value: '0', options: FN.map((s, i) => [String(i), s.t])}, {type: 'range', key: 'a', label: 'a =', min: -2, max: 2, step: 0.1, value: 0, fmt: v => num(v, 1)}, {type: 'range', key: 'b', label: 'b =', min: -2, max: 2.2, step: 0.1, value: 2, fmt: v => num(v, 1)}],
  plot: {w: 560, h: 380, equal: false}, plotLabel: 'Graph with a secant line and parallel tangent lines', legend: [['blue', 'y = f(x)'], ['orange', 'secant line'], ['green', 'parallel tangent lines']], readouts: [['m', 'secant slope'], ['c', 'c with f′(c) = this slope'], ['h', 'hypotheses on [a, b]']]
}, (lab, st, key) => {
  const S = FN[+st.p]; if (key === null || key === 'p') { CA.setRange(st, 'a', {min: S.lo, max: S.hi, step: 0.1, value: S.a}); CA.setRange(st, 'b', {min: S.lo, max: S.hi, step: 0.1, value: S.b}); }
  const a = Math.min(st.a, st.b), b = Math.max(st.a, st.b), [x0, x1, y0, y1] = S.win, P = lab.plane({xmin: x0, xmax: x1, ymin: y0, ymax: y1}), isBreak = S.br && (Math.abs(a) < 1e-9 || Math.abs(b) < 1e-9);
  P.curve(S.f, {color: 'blue', width: 3.2, breaks: S.br || [], from: +st.p === 1 ? 0 : +st.p === 3 ? 0.05 : undefined, samples: 1500});
  if (b - a < 0.05 || isBreak) { P.render(); lab.read('m', '—'); lab.read('c', '—'); lab.read('h', '—'); lab.out(isBreak ? 'f is not defined at x = 0. Choose other endpoints.' : 'Move a and b apart.', 'ca-incorrect'); return; }
  const m = (S.f(b) - S.f(a)) / (b - a), bad = S.bad !== undefined && (S.br ? S.bad >= a && S.bad <= b : S.bad > a + 1e-9 && S.bad < b - 1e-9), g = x => S.d(x) - m, cs = [], n = 4000; let px = a + (b - a) * 0.37 / n, pv = g(px);
  for (let i = 1; i < n; i++) { const x = a + (b - a) * (i + 0.37) / n, v = g(x); if (Number.isFinite(v) && Number.isFinite(pv) && pv * v < 0 && Math.abs(pv) + Math.abs(v) < 5) { let l = px, r = x; for (let k = 0; k < 50; k++) { const q = (l + r) / 2; if (g(l) * g(q) <= 0) r = q; else l = q; } if (Math.abs(g((l + r) / 2)) < 1e-3) cs.push((l + r) / 2); } px = x; pv = v; }
  P.lineMB(m, S.f(a) - m * a, {color: 'orange', width: 2.4}); cs.forEach(c => P.lineMB(m, S.f(c) - m * c, {color: 'green', width: 2, dash: '7 5'}).point(c, S.f(c), {color: 'green', r: 7, label: `c ≈ ${num(c, 3)}`})); P.point(a, S.f(a), {color: 'orange', r: 7}).point(b, S.f(b), {color: 'orange', r: 7}).render();
  lab.read('m', num(m, 4)); lab.read('c', cs.length ? cs.map(c => num(c, 4)).join(', ') : 'none'); lab.read('h', bad ? `<span class="ca-bad">${S.kind}</span>` : '<span class="ca-ok">both hold</span>');
  lab.out(bad ? (cs.length ? `A hypothesis fails (${S.kind}), so the theorem promises nothing. Here a point c exists anyway.` : `A hypothesis fails (${S.kind}), and there is no c. The theorem does not apply, so this is no contradiction.`) : Math.abs(m) < 1e-9 ? 'The endpoints have the same height: this is Rolle’s theorem, with a horizontal tangent at c.' : `f is continuous on [a, b] and differentiable inside, so at least one c is guaranteed.${cs.length > 1 ? ` Here there are ${cs.length}.` : ''}`, bad ? 'ca-incorrect' : 'ca-correct');
});
CA.cards('hyp-cards', [
  {expr: 'f(x) = x⁴ − 2x on [−1, 3]', correct: 0, why: 'every polynomial is differentiable everywhere.'},
  {expr: 'f(x) = 1/(x − 2) on [0, 5]', correct: 1, why: 'f blows up at x = 2, inside the interval.'},
  {expr: 'f(x) = 1/(x − 2) on [3, 5]', correct: 0, why: 'the bad point 2 is outside [3, 5].'},
  {expr: 'f(x) = |x| on [−2, 1]', correct: 2, why: 'there is a corner at 0.'},
  {expr: 'f(x) = √x on [0, 4]', correct: 0, why: 'continuous on [0, 4] and differentiable on (0, 4). The endpoint 0 may have a vertical tangent.'},
  {expr: 'f(x) = x<sup>2/3</sup> on [−1, 1]', correct: 2, why: 'there is a cusp at 0.'}
], {options: ['applies', 'no: not continuous', 'no: not differentiable']});

/* ---------- 03 · speed camera ---------- */
CA.lab('camera-lab', {
  controls: [{type: 'range', key: 'd', label: 'Distance between the cameras (mi)', min: 1, max: 20, step: 0.5, value: 8, fmt: v => num(v, 1)}, {type: 'range', key: 't', label: 'Time between the photos (min)', min: 2, max: 20, step: 0.25, value: 6, fmt: v => num(v, 2)}],
  plot: {w: 560, h: 260, equal: false, xname: 't (min)', yname: 's (mi)'}, plotLabel: 'Position of the car against time', legend: [['blue', 'one possible trip'], ['orange', 'average speed']], readouts: [['v', 'average speed'], ['m', 'fastest moment of this trip']]
}, (lab, st) => {
  const {d, t} = st, avg = d / t * 60, k = 0.35, s = x => d * (x / t - k * Math.sin(2 * Math.PI * x / t) / (2 * Math.PI)), P = lab.plane({xmin: -t * 0.05, xmax: t * 1.08, ymin: -d * 0.08, ymax: d * 1.12});
  P.curve(s, {color: 'blue', width: 3.2, from: 0, to: t}).seg(0, 0, t, d, {color: 'orange', width: 2.4, dash: '7 5'}).point(0, 0, {color: 'orange', r: 7, label: 'camera 1'}).point(t, d, {color: 'orange', r: 7, label: 'camera 2'}); [0.25, 0.75].forEach(u => P.point(u * t, s(u * t), {color: 'green', r: 6})); P.render();
  lab.read('v', `${num(avg, 1)} mph`); lab.read('m', `${num(avg * (1 + k), 1)} mph`);
  lab.out(avg > 70 ? `The average is ${num(avg, 1)} mph. By the Mean Value Theorem the speedometer showed exactly this value at some moment, so the driver broke the 70 mph limit. (In this trip it happens at the green points.)` : `The average is ${num(avg, 1)} mph, which is not above 70. The photos prove nothing: the driver may or may not have been faster than 70 at some moment.`, avg > 70 ? 'ca-correct' : '');
});
CA.stepLab('mvt-steps', [
  {t: 'Find c for f(x) = x³ − x on [0, 2]', res: 'c = 2/√3 ≈ 1.155', steps: [['Check the hypotheses', 'a polynomial: continuous and differentiable everywhere'], ['Secant slope', '(f(2) − f(0))/(2 − 0) = 6/2 = 3'], ['Solve f′(c) = 3', '3c² − 1 = 3 ⇒ c² = 4/3 ⇒ c = ±2/√3'], ['Keep the c in (0, 2)', 'c = 2/√3 ≈ 1.155']]},
  {t: 'Show that x³ + x − 1 = 0 has exactly one real solution', res: 'exactly one solution, between 0 and 1', steps: [['At least one', 'f(0) = −1 &lt; 0 and f(1) = 1 &gt; 0, so f has a zero in (0, 1) by the Intermediate Value Theorem'], ['Suppose there were two', 'f(p) = f(q) = 0 with p &lt; q'], ['Rolle’s theorem', 'then f′(c) = 0 for some c between p and q'], ['Impossible', 'f′(x) = 3x² + 1 ≥ 1 is never 0'], ['Conclusion', 'exactly one solution']]},
  {t: 'f(0) = 2 and f′(x) ≤ 3 for all x. How large can f(4) be?', res: 'f(4) ≤ 14', steps: [['Mean Value Theorem on [0, 4]', 'f(4) − f(0) = f′(c)(4 − 0)'], ['Use the bound', 'f(4) = 2 + 4f′(c) ≤ 2 + 12'], ['Result', 'f(4) ≤ 14, and f(x) = 2 + 3x reaches it']]},
  {t: 'Show that |sin b − sin a| ≤ |b − a|', res: 'true for all a and b', steps: [['Mean Value Theorem for sin x', 'sin b − sin a = cos c · (b − a)'], ['Take absolute values', '|sin b − sin a| = |cos c| · |b − a|'], ['Use |cos c| ≤ 1', '|sin b − sin a| ≤ |b − a|']]},
  {t: 'Show that sin²x + cos²x is constant', res: 'the constant is 1', steps: [['Differentiate', '2 sin x cos x + 2 cos x(−sin x) = 0 for all x'], ['Derivative 0 on an interval', 'the function is constant'], ['Find the constant', 'at x = 0: 0 + 1 = 1']]}
]);

/* ---------- guided problems ---------- */
CA.guided('42', [
  {q: 'For f(x) = x² on [1, 5], the c of the Mean Value Theorem is:', opts: ['3', '2', '√5', '6'], correct: 0, hint: 'The secant slope is 24/4 = 6.', why: '2c = 6.', ref: {panel: 'mvt', what: 'the Mean Value Theorem', body: '<p>f′(c) = (f(b) − f(a))/(b − a).</p>'}},
  {q: 'Rolle’s theorem needs f continuous on [a, b], differentiable on (a, b), and:', opts: ['f(a) = f(b)', 'f(a) = 0', 'f′(a) = f′(b)', 'f increasing'], correct: 0, hint: 'Equal heights.', why: 'Then some tangent line is horizontal.', ref: {panel: 'rolle', what: 'Rolle’s theorem', body: '<p>f(a) = f(b) gives c with f′(c) = 0.</p>'}},
  {q: 'For f(x) = x² − 6x on [0, 6], Rolle’s theorem gives c =', opts: ['3', '6', '0', '−3'], correct: 0, hint: 'f(0) = f(6) = 0.', why: '2c − 6 = 0.'},
  {q: 'Why does the theorem not apply to f(x) = 1/x on [−1, 1]?', opts: ['f is not continuous at 0', 'f(−1) ≠ f(1)', 'f is decreasing', 'f′ is never 0'], correct: 0, hint: 'Look inside the interval.', why: 'f is not even defined at 0.'},
  {q: 'A car covers 130 miles in 2 hours. At some moment its speed was exactly:', opts: ['65 mph', '130 mph', '60 mph', 'we cannot say'], correct: 0, hint: 'Average velocity.', why: '130/2 = 65.', ref: {panel: 'consequences', what: 'the speed camera', body: '<p>The average rate is attained at some moment.</p>'}},
  {q: 'If f′(x) = 0 for all x in an interval, then f is:', opts: ['constant on the interval', 'zero on the interval', 'increasing', 'not continuous'], correct: 0, hint: 'f(q) − f(p) = f′(c)(q − p).', why: 'All values are equal, but not necessarily 0.'},
  {q: 'f′(x) = g′(x) for all x, f(1) = 7, and g(1) = 4. Then f(10) − g(10) = ?', opts: ['3', '30', '0', '11'], correct: 0, hint: 'f − g is constant.', why: 'It equals 7 − 4 everywhere.'},
  {q: 'f(1) = 10 and f′(x) ≥ 2 for all x. The smallest possible value of f(6) is:', opts: ['20', '12', '10', '22'], correct: 0, hint: 'f(6) = 10 + 5f′(c).', why: '10 + 5(2).'},
  {q: 'For f(x) = 1/x on [1, 4], the c of the Mean Value Theorem is:', opts: ['2', '5/2', '1/4', '√2'], correct: 0, hint: 'The secant slope is (1/4 − 1)/3 = −1/4.', why: '−1/c² = −1/4, and c &gt; 0.'},
  {q: 'The Mean Value Theorem says that some tangent line is:', opts: ['parallel to the secant line', 'perpendicular to the secant line', 'the same as the secant line', 'horizontal'], correct: 0, hint: 'Equal slopes.', why: 'f′(c) equals the secant slope. It is horizontal only if f(a) = f(b).'}
]);
})();
