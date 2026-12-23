/* Section 3.10 · Related Rates — interactive activities */
(() => {
'use strict';
const {num} = CA, PI = Math.PI;

/* ---------- 01 · words to derivatives ---------- */
CA.cards('word-cards', [
  {expr: 'The radius grows at 3 cm per second.', options: ['dr/dt = 3', 'r = 3', 'dt/dr = 3'], correct: 0, why: 'a rate of change of r with respect to time.'},
  {expr: 'Water drains out at 8 liters per minute.', options: ['dV/dt = −8', 'dV/dt = 8', 'V = −8t'], correct: 0, why: 'the volume decreases, so the rate is negative.'},
  {expr: 'How fast is the top of the ladder falling?', options: ['find dy/dt', 'find y', 'find dy/dx'], correct: 0, why: 'a speed is a derivative with respect to t.'},
  {expr: 'A car drives toward the crossing at 40 mph; x is its distance to the crossing.', options: ['dx/dt = −40', 'dx/dt = 40', 'x = 40'], correct: 0, why: 'the distance x gets smaller.'},
  {expr: 'The ladder is 13 ft long.', options: ['a constant: its rate is 0', 'dL/dt = 13', 'an unknown rate'], correct: 0, why: 'it does not change, so use the number 13 from the start.'},
  {expr: 'The angle of elevation increases by 0.1 radian per second.', options: ['dθ/dt = 0.1', 'θ = 0.1t for all t', 'dθ/dx = 0.1'], correct: 0, why: 'only the rate is given, not the angle.'}
]);

/* ---------- 02 · scenes ---------- */
/* v: the quantity on the slider; dv: its constant rate; r(v): the related rate; pic draws the scene */
const box = (P, x0, y0, x1, y1, o) => P.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o);
const SC = [
  {t: 'Ladder: 13 ft long, foot slides out at 2 ft/s', v: 'x', u: 'ft', a: 0, b: 12.9, x0: 5, rate: 2, eq: 'x² + y² = 169', deq: '2x·x′ + 2y·y′ = 0', rn: 'dy/dt', ru: 'ft/s', r: x => -2 * x / Math.sqrt(169 - x * x), sol: x => `−(${num(x, 2)} · 2)/${num(Math.sqrt(169 - x * x), 3)}`, win: {xmin: -2, xmax: 16, ymin: -1.2, ymax: 14}, rw: [-14, 3],
    pic: (P, x) => { const y = Math.sqrt(169 - x * x); P.seg(0, 0, 0, 14, {color: 'gray', width: 5}).seg(-2, 0, 16, 0, {color: 'gray', width: 3}).seg(x, 0, 0, y, {color: 'orange', width: 6}).label(x / 2, 0, `x = ${num(x, 2)}`, {color: 'blue', anchor: 'middle', dx: 0, dy: 17}).label(0, y / 2, `y = ${num(y, 2)}`, {color: 'purple', anchor: 'start', dx: 8}); },
    note: 'The top falls faster and faster as the foot moves away. Near x = 13 the formula gives huge speeds: a real ladder leaves the wall before that.'},
  {t: 'Oil slick: radius grows at 3 m/min', v: 'r', u: 'm', a: 1, b: 30, x0: 20, rate: 3, eq: 'A = πr²', deq: 'A′ = 2πr·r′', rn: 'dA/dt', ru: 'm²/min', r: x => 6 * PI * x, sol: x => `2π(${num(x, 2)})(3)`, win: {xmin: -45, xmax: 45, ymin: -32, ymax: 32}, rw: [0, 600],
    pic: (P, r) => { P.draw(Q => {}); const pts = Array.from({length: 73}, (_, i) => [r * Math.cos(i * PI / 36), r * Math.sin(i * PI / 36)]); P.poly(pts, {color: 'blue', fillOpacity: 0.35, width: 2.5}).seg(0, 0, r, 0, {color: 'orange', width: 3}).label(r / 2, 0, `r = ${num(r, 1)}`, {color: 'orange', anchor: 'middle', dx: 0, dy: -8}); },
    note: 'The radius grows steadily, but each new ring is longer than the one before, so the area grows faster and faster.'},
  {t: 'Cone tank: 10 m deep, top radius 4 m, water flows in at 3 m³/min', v: 'h', u: 'm', a: 0.8, b: 10, x0: 5, rate: null, rateT: 'dV/dt = 3 m³/min', eq: 'V = 4πh³/75 (from r = 2h/5)', deq: 'V′ = (4πh²/25)·h′', rn: 'dh/dt', ru: 'm/min', r: h => 75 / (4 * PI * h * h), sol: h => `3 · 25/(4π · ${num(h, 2)}²)`, win: {xmin: -9, xmax: 9, ymin: -0.8, ymax: 11}, rw: [0, 5],
    pic: (P, h) => { const r = 0.4 * h; P.poly([[0, 0], [r, h], [-r, h]], {color: 'blue', fillOpacity: 0.4, stroke: false}).seg(0, 0, 4, 10, {color: 'text', width: 3}).seg(0, 0, -4, 10, {color: 'text', width: 3}).seg(-r, h, r, h, {color: 'blue', width: 3}).seg(5, 0, 5, h, {color: 'orange', width: 2.5, arrow: true}).label(5, h / 2, `h = ${num(h, 2)}`, {color: 'orange'}).label(0, h, `r = ${num(r, 2)}`, {color: 'blue', anchor: 'middle', dx: 0, dy: -8}); },
    note: 'The inflow is constant, but the tank gets wider, so the level rises more and more slowly.'},
  {t: 'Two cars: one drives toward the crossing at 40 mph, one drives away at 30 mph', v: 't', u: 's', a: 0, b: 90, x0: 20, rate: null, rateT: 'dx/dt = −40 mph, dy/dt = 30 mph', eq: 'z² = x² + y²', deq: '2z·z′ = 2x·x′ + 2y·y′', rn: 'dz/dt', ru: 'mph', r: t => { const x = 0.8 - 40 * t / 3600, y = 0.1 + 30 * t / 3600; return (-40 * x + 30 * y) / Math.hypot(x, y); }, sol: t => { const x = 0.8 - 40 * t / 3600, y = 0.1 + 30 * t / 3600; return `(${num(x, 3)}(−40) + ${num(y, 3)}(30))/${num(Math.hypot(x, y), 3)}`; }, win: {xmin: -1.05, xmax: 0.35, ymin: -0.12, ymax: 0.95}, rw: [-45, 40],
    pic: (P, t) => { const x = 0.8 - 40 * t / 3600, y = 0.1 + 30 * t / 3600; P.seg(-2, 0, 2, 0, {color: 'gray', width: 12, opacity: 0.35}).seg(0, -2, 0, 2, {color: 'gray', width: 12, opacity: 0.35}).seg(-x, 0, 0, y, {color: 'orange', width: 3}).point(-x, 0, {color: 'blue', r: 9}).point(0, y, {color: 'purple', r: 9}).label(-x / 2, 0, `x = ${num(x, 2)} mi`, {color: 'blue', anchor: 'middle', dx: 0, dy: 22}).label(0, y / 2, `y = ${num(y, 2)} mi`, {color: 'purple', dx: 12}).label(-x / 2, y / 2, `z = ${num(Math.hypot(x, y), 2)}`, {color: 'orange', anchor: 'end', dx: -8, dy: -6}); },
    note: 'At first the cars get closer (dz/dt < 0). Later the second car wins and the distance grows (dz/dt > 0).'},
  {t: 'Shadow: lamp 15 ft high, a 6-ft person walks away at 5 ft/s', v: 'x', u: 'ft', a: 1, b: 24, x0: 9, rate: 5, eq: 's/6 = (x + s)/15, so s = 2x/3', deq: 's′ = (2/3)x′', rn: 'ds/dt', ru: 'ft/s', r: () => 10 / 3, sol: () => '(2/3)(5)', win: {xmin: -3, xmax: 43, ymin: -3, ymax: 18}, rw: [0, 5],
    pic: (P, x) => { const s = 2 * x / 3; P.seg(-3, 0, 43, 0, {color: 'gray', width: 3}).seg(0, 0, 0, 15, {color: 'text', width: 4}).poly([[0, 15], [x + s, 0], [0, 0]], {color: 'orange', fillOpacity: 0.12, width: 1.4}).seg(x, 0, x, 6, {color: 'blue', width: 7}).seg(x, 0, x + s, 0, {color: 'text', width: 6}).label(x / 2, 0, `x = ${num(x, 1)}`, {color: 'blue', anchor: 'middle', dx: 0, dy: 19}).label(x + s / 2, 0, `s = ${num(s, 1)}`, {color: 'text', anchor: 'middle', dx: 0, dy: 19}).point(0, 15, {color: 'orange', r: 8}); },
    note: 'This rate is constant: s is a constant times x. The tip of the shadow moves at x′ + s′ = 5 + 10/3 = 25/3 ft/s.'},
  {t: 'Balloon: rises at 4 m/s, watched from 100 m away', v: 'h', u: 'm', a: 0, b: 300, x0: 100, rate: 4, eq: 'tan θ = h/100', deq: 'sec²θ·θ′ = h′/100', rn: 'dθ/dt', ru: 'rad/s', r: h => 400 / (10000 + h * h), sol: h => `(4/100)·cos²(${num(Math.atan(h / 100), 3)})`, win: {xmin: -40, xmax: 380, ymin: -30, ymax: 320}, rw: [0, 0.045],
    pic: (P, h) => { P.seg(-40, 0, 380, 0, {color: 'gray', width: 3}).seg(0, 0, 100, h, {color: 'orange', width: 2.5}).seg(100, 0, 100, h, {color: 'blue', width: 1.6, dash: '5 5'}).point(0, 0, {color: 'text', r: 7}).point(100, h, {color: 'red', r: 12}).label(100, h / 2, `h = ${num(h, 0)} m`, {color: 'blue', dx: 10}).label(0, 0, `θ = ${num(Math.atan(h / 100) * 180 / PI, 1)}°`, {color: 'orange', dx: 24, dy: -10}).label(50, 0, '100 m', {color: 'gray', anchor: 'middle', dx: 0, dy: 17}); },
    note: 'The balloon rises steadily, but you turn your head more and more slowly.'}
];
let timer = null;
const scene = CA.lab('scene-lab', {
  controls: [{type: 'select', key: 'p', label: 'Scene', value: '0', options: SC.map((s, i) => [String(i), s.t])}, {type: 'range', key: 'v', label: 'Quantity on the slider =', min: 0, max: 13, step: 0.05, value: 5, fmt: v => num(v, 2)}, {type: 'check', key: 'play', label: 'Play', value: false}],
  top: '<svg id="scene-pic" role="img" aria-label="Picture of the situation"></svg>', plot: {w: 560, h: 220, equal: false}, plotLabel: 'The related rate as a function of the quantity on the slider', readouts: [['k', 'known'], ['q', 'now'], ['e', 'equation'], ['d', 'differentiated'], ['r', 'related rate']]
}, (lab, st, key) => {
  const S = SC[+st.p]; if (key === null || key === 'p') CA.setRange(st, 'v', {min: S.a, max: S.b, step: S.b > 100 ? 1 : S.b > 50 ? 0.5 : 0.05, value: S.x0});
  st.input('v').closest('label').firstChild.textContent = `${S.v} (${S.u}) = `;
  const v = Math.min(st.v, S.b), P = new CA.Plane(document.getElementById('scene-pic'), Object.assign({w: 560, h: 330, equal: true, tools: false, grid: false, labels: false}, S.win)); S.pic(P, v); P.render();
  const Q = lab.plane({xmin: S.a, xmax: S.b, ymin: S.rw[0], ymax: S.rw[1], xname: `${S.v} (${S.u})`, yname: `${S.rn} (${S.ru})`}); Q.curve(S.r, {color: 'purple', width: 3, from: S.a, to: S.b}).point(v, S.r(v), {color: 'orange', r: 7}).render();
  lab.read('k', S.rateT || `d${S.v}/dt = ${S.rate} ${S.u === 'm' && +st.p === 1 ? 'm/min' : S.u + '/s'}`); lab.read('q', `${S.v} = ${num(v, 2)} ${S.u}`); lab.read('e', S.eq); lab.read('d', S.deq); lab.read('r', `${S.rn} = ${S.sol(v)} ≈ ${num(S.r(v), 4)} ${S.ru}`);
  lab.out(S.note);
  if (key === 'play' || key === 'p' || key === null) { clearInterval(timer); timer = null; if (st.play) timer = setInterval(() => { const w = (S.b - S.a) / 160, n = scene.state.v + Math.max(w, Number(scene.state.input('v').step)); scene.state.set('v', n > S.b ? S.a : n); }, 45); }
});

/* ---------- 03 · worked examples ---------- */
CA.stepLab('rate-steps', [
  {t: 'Balloon: air flows into a sphere at 36π cm³/s. How fast does the radius grow when r = 3 cm?', res: 'dr/dt = 1 cm/s', steps: [['Known and wanted', 'dV/dt = 36π; find dr/dt when r = 3'], ['Relate', 'V = (4/3)πr³'], ['Differentiate', 'dV/dt = 4πr²·dr/dt'], ['Substitute', '36π = 4π(9)·dr/dt'], ['Result', 'dr/dt = 1 cm/s']]},
  {t: 'Cone tank: 10 m deep, top radius 4 m, inflow 3 m³/min. How fast does the level rise at h = 5 m?', res: 'dh/dt = 3/(4π) ≈ 0.239 m/min', steps: [['Known and wanted', 'dV/dt = 3; find dh/dt when h = 5'], ['Relate', 'V = ⅓πr²h has two changing quantities, r and h'], ['Similar triangles', 'r/h = 4/10, so r = 2h/5 and V = ⅓π(4h²/25)h = 4πh³/75'], ['Differentiate', 'dV/dt = (4πh²/25)·dh/dt'], ['Substitute', '3 = (4π · 25/25)·dh/dt'], ['Result', 'dh/dt = 3/(4π) ≈ 0.239 m/min']]},
  {t: 'Rectangle: the length grows at 3 cm/s, the width shrinks at 2 cm/s. What happens to the area at 10 cm by 8 cm?', res: 'dA/dt = 4 cm²/s: the area grows', steps: [['Known and wanted', 'dl/dt = 3, dw/dt = −2; find dA/dt when l = 10, w = 8'], ['Relate', 'A = lw'], ['Differentiate (product rule)', 'dA/dt = (dl/dt)w + l(dw/dt)'], ['Substitute', '3(8) + 10(−2) = 24 − 20'], ['Result', '4 cm²/s, positive: the area is growing at that instant']]},
  {t: 'Lighthouse: 1 km from a straight shore, 2 turns per minute. How fast does the light spot move 1 km down the shore?', res: '8π km/min', steps: [['Known', 'dθ/dt = 2 turns/min = 4π rad/min'], ['Relate', 'tan θ = x/1, where x is the distance along the shore'], ['Differentiate', 'sec²θ·dθ/dt = dx/dt'], ['At x = 1', 'tan θ = 1, so sec²θ = 1 + 1 = 2'], ['Result', 'dx/dt = 2 · 4π = 8π ≈ 25.1 km/min']]},
  {t: 'Ladder: 13 ft long, foot at 5 ft sliding at 2 ft/s. How fast does the angle with the ground change?', res: 'dθ/dt = −1/6 rad/s', steps: [['Relate', 'cos θ = x/13'], ['Differentiate', '−sin θ·dθ/dt = (1/13)·dx/dt'], ['At this instant', 'y = 12, so sin θ = 12/13'], ['Substitute', '−(12/13)·dθ/dt = 2/13'], ['Result', 'dθ/dt = −2/12 = −1/6 rad/s: the angle decreases']]}
]);

/* ---------- guided problems ---------- */
CA.guided('310', [
  {q: 'If A = πr² and r depends on t, then dA/dt = ?', opts: ['2πr·dr/dt', '2πr', 'π·(dr/dt)²', '2π·dr/dt'], correct: 0, hint: 'Chain rule in t.', why: 'r is a function of t.', ref: {panel: 'strategy', what: 'the strategy', body: '<p>Differentiate the relation with respect to t. Every changing quantity gets its rate.</p>'}},
  {q: 'The side of a square grows at 2 cm/s. When the side is 5 cm, the area grows at:', opts: ['20 cm²/s', '10 cm²/s', '25 cm²/s', '4 cm²/s'], correct: 0, hint: 'dA/dt = 2s·ds/dt.', why: '2(5)(2).'},
  {q: 'A 10-ft ladder slides so that its foot moves out at 1 ft/s. When the foot is 6 ft from the wall, the top moves at:', opts: ['−3/4 ft/s', '−4/3 ft/s', '−1 ft/s', '3/4 ft/s up'], correct: 0, hint: 'y = 8 and x·x′ + y·y′ = 0.', why: 'y′ = −6(1)/8.', ref: {panel: 'explore', what: 'the ladder scene', body: '<p>x² + y² = L², so 2x·x′ + 2y·y′ = 0.</p>'}},
  {q: 'The edge of a cube grows at 0.5 cm/s. When the edge is 4 cm, the volume grows at:', opts: ['24 cm³/s', '48 cm³/s', '8 cm³/s', '6 cm³/s'], correct: 0, hint: 'dV/dt = 3s²·ds/dt.', why: '3(16)(0.5).'},
  {q: 'When should you put in the numbers for the given instant?', opts: ['after differentiating', 'before differentiating', 'before drawing the picture', 'never'], correct: 0, hint: 'Constants have derivative 0.', why: 'Otherwise the changing quantities turn into constants.'},
  {q: 'x and y are the legs of a right triangle with hypotenuse z. If x = 3, y = 4, dx/dt = 5, and dy/dt = 0, then dz/dt = ?', opts: ['3', '5', '15', '3/5'], correct: 0, hint: 'z·z′ = x·x′ + y·y′ with z = 5.', why: '15/5 = 3.'},
  {q: 'A cylindrical tank has radius 2 m. Water flows in at 6 m³/min. The level rises at:', opts: ['3/(2π) m/min', '6/(2π) m/min', '6 m/min', '24π m/min'], correct: 0, hint: 'V = 4πh, so V′ = 4π·h′.', why: '6/(4π).'},
  {q: 'For a cone tank with r = h/2, the volume in terms of h alone is:', opts: ['πh³/12', 'πh³/3', 'πh²/12', 'πh³/6'], correct: 0, hint: 'V = ⅓πr²h.', why: '⅓π(h²/4)h.', ref: {panel: 'examples', what: 'the cone tank', body: '<p>Use similar triangles to remove r before differentiating.</p>'}},
  {q: 'dV/dt = −8 L/min means:', opts: ['the volume is decreasing by 8 liters each minute', 'the volume is −8 liters', 'the volume is increasing', 'the tank is empty'], correct: 0, hint: 'The sign of a rate.', why: 'Negative rate: the quantity decreases.'},
  {q: 'xy = 24 at all times. When x = 6 and dx/dt = 3, dy/dt = ?', opts: ['−2', '2', '−8', '1/2'], correct: 0, hint: 'x′y + x·y′ = 0 and y = 4.', why: '3(4) + 6y′ = 0.'}
]);
})();
