/* Section 2.5 · Physical Applications — interactive activities */
(() => {
'use strict';
const {num} = CA, PI = Math.PI;
const I = (f, a, b) => CA.integrate(f, a, b, 4000);

/* ---------- 01 · rod ---------- */
const ROD = [
  {t: 'ρ(x) = 2 + x on [0, 4]', r: x => 2 + x, a: 0, b: 4, exT: '16', u: 'kg/m'},
  {t: 'ρ(x) = 3 (constant) on [1, 5]', r: () => 3, a: 1, b: 5, exT: '12 = 3 · (5 − 1)', u: 'kg/m'},
  {t: 'ρ(x) = 1 + x² on [0, 3]', r: x => 1 + x * x, a: 0, b: 3, exT: '12', u: 'kg/m'},
  {t: 'ρ(x) = 3e^(−x/2) on [0, 4]', r: x => 3 * Math.exp(-x / 2), a: 0, b: 4, exT: '6(1 − e<sup>−2</sup>)', u: 'kg/m'}
];
CA.lab('rod-lab', {
  controls: [{type: 'select', key: 'p', label: 'Density', value: '0', options: ROD.map((r, i) => [String(i), r.t])}, {type: 'range', key: 'n', label: 'Pieces n =', min: 1, max: 40, step: 1, value: 6}],
  plot: {w: 560, h: 360}, plotLabel: 'Density graph with the rod drawn below the axis', legend: [['blue', 'ρ(x) and the pieces ρ(xᵢ*)Δx'], ['orange', 'the rod: darker = denser']], readouts: [['s', 'Σ ρ(xᵢ*)Δx'], ['m', 'mass ∫ρ dx']]
}, (lab, st) => {
  const R = ROD[+st.p], top = Math.max(...Array.from({length: 101}, (_, i) => R.r(R.a + (R.b - R.a) * i / 100))), w = (R.b - R.a) * 0.08;
  const P = lab.plane({xmin: Math.min(0, R.a - w), xmax: R.b + w, ymin: -top * 0.35, ymax: top * 1.2, equal: false});
  const S = CA.riemann(R.r, R.a, R.b, st.n, 'mid'); CA.drawRects(P, S, {color: 'blue', fillOpacity: 0.2});
  P.curve(R.r, {color: 'blue', width: 3, from: R.a, to: R.b});
  const k = 60; for (let i = 0; i < k; i++) { const x0 = R.a + (R.b - R.a) * i / k, x1 = x0 + (R.b - R.a) / k, d = R.r((x0 + x1) / 2) / top; P.poly([[x0, -top * 0.25], [x1, -top * 0.25], [x1, -top * 0.1], [x0, -top * 0.1]], {color: 'orange', fillOpacity: 0.12 + 0.75 * d, width: 0}); }
  for (let i = 0; i <= st.n; i++) { const x = R.a + (R.b - R.a) * i / st.n; P.seg(x, -top * 0.27, x, -top * 0.08, {color: 'text', width: 1.2}); }
  P.render();
  lab.read('s', num(S.sum, 6)); lab.read('m', `${R.exT} ≈ ${num(I(R.r, R.a, R.b), 6)}`);
  lab.out(`Each piece has mass about ρ(xᵢ*)Δx (a rectangle in the graph). As n grows the sum approaches the mass ∫ ρ(x) dx.`);
});

/* ---------- 02 · disk ---------- */
const DK = [
  {t: 'ρ(x) = 10 − x², radius 3', r: x => 10 - x * x, R: 3, exT: '99π/2'},
  {t: 'ρ(x) = 5 (constant), radius 2', r: () => 5, R: 2, exT: '20π = 5 · π · 2²'},
  {t: 'ρ(x) = 4e^(−x), radius 3', r: x => 4 * Math.exp(-x), R: 3, exT: '8π(1 − 4e<sup>−3</sup>)'}
];
const ring = (P, r0, r1, o) => { const n = 72, out = [], inn = []; for (let i = 0; i <= n; i++) { const t = 2 * PI * i / n; out.push([r1 * Math.cos(t), r1 * Math.sin(t)]); inn.push([r0 * Math.cos(t), r0 * Math.sin(t)]); } P.poly(out.concat(inn.reverse()), o); };
CA.lab('disk-lab', {
  controls: [{type: 'select', key: 'p', label: 'Density', value: '0', options: DK.map((r, i) => [String(i), r.t])}, {type: 'range', key: 'n', label: 'Rings n =', min: 2, max: 30, step: 1, value: 8}, {type: 'range', key: 'i', label: 'Highlight ring', min: 1, max: 30, step: 1, value: 5}],
  plot: {xmin: -3.4, xmax: 3.4, ymin: -3.4, ymax: 3.4, w: 460, h: 460, equal: true}, plotLabel: 'Disk divided into rings; darker = denser', readouts: [['A', 'ring area π(xᵢ² − xᵢ₋₁²)'], ['a', '≈ 2πxᵢ*Δx'], ['mi', 'ring mass ≈'], ['s', 'sum of ring masses'], ['m', 'mass ∫ 2πxρ(x) dx']]
}, (lab, st) => {
  const D = DK[+st.p], n = st.n, i = Math.min(st.i, n), dx = D.R / n, top = Math.max(...Array.from({length: 101}, (_, k) => D.r(D.R * k / 100))), P = lab.plane({xmin: -D.R * 1.15, xmax: D.R * 1.15, ymin: -D.R * 1.15, ymax: D.R * 1.15});
  let S = 0; for (let k = 1; k <= n; k++) { const r0 = (k - 1) * dx, r1 = k * dx, xm = (r0 + r1) / 2; S += 2 * PI * xm * D.r(xm) * dx; ring(P, r0, r1, {color: k === i ? 'orange' : 'blue', fillOpacity: k === i ? 0.7 : 0.08 + 0.6 * D.r(xm) / top, width: k === i ? 2 : 0.6}); }
  P.render();
  const r0 = (i - 1) * dx, r1 = i * dx, xm = (r0 + r1) / 2;
  lab.read('A', num(PI * (r1 * r1 - r0 * r0), 5)); lab.read('a', num(2 * PI * xm * dx, 5)); lab.read('mi', num(2 * PI * xm * D.r(xm) * dx, 5)); lab.read('s', num(S, 6)); lab.read('m', `${D.exT} ≈ ${num(I(x => 2 * PI * x * D.r(x), 0, D.R), 6)}`);
  lab.out('A thin ring is almost a long thin rectangle: length 2πx (the circumference), width Δx. Its mass is about 2πx ρ(x)Δx.');
});

/* ---------- 03 · spring ---------- */
CA.lab('spring-lab', {
  controls: [{type: 'number', key: 'F0', label: 'Force (N)', value: 30, step: 5, min: 1}, {type: 'number', key: 's0', label: 'stretches it (cm)', value: 5, step: 1, min: 1}, {type: 'range', key: 'a', label: 'from stretch a (cm)', min: 0, max: 40, step: 1, value: 5}, {type: 'range', key: 'b', label: 'to stretch b (cm)', min: 0, max: 40, step: 1, value: 25}],
  top: '<svg id="spring-pic" role="img" aria-label="Spring stretched from a to b"></svg>', plot: {xmin: -0.02, xmax: 0.42, ymin: -10, ymax: 260, w: 540, h: 300, equal: false, xname: 'x (m)', yname: 'F (N)'}, plotLabel: 'Hooke’s law F(x) = kx; the shaded area is the work',
  readouts: [['k', 'k'], ['W', 'work W'], ['f', 'formula']]
}, (lab, st) => {
  if (!(st.F0 > 0 && st.s0 > 0)) { lab.out('Enter a positive force and stretch.', 'ca-incorrect'); return; }
  const k = st.F0 / (st.s0 / 100), a = Math.min(st.a, st.b) / 100, b = Math.max(st.a, st.b) / 100, F = x => k * x, P = lab.plane({ymax: Math.max(k * 0.42 * 1.1, 10)});
  CA.shade(P, F, a, b, {color: 'green', fillOpacity: 0.3}); P.curve(F, {color: 'blue', width: 3, from: 0, to: 0.42}).render();
  const pic = new CA.Plane(document.getElementById('spring-pic'), {xmin: -0.08, xmax: 0.72, ymin: -0.06, ymax: 0.06, w: 540, h: 110, equal: false, grid: false, tools: false, noY: true, xname: '', yname: ''});
  pic.seg(-0.06, -0.05, -0.06, 0.05, {color: 'text', width: 6});
  const L0 = 0.2, end = L0 + b, coils = 14, pts = [[-0.06, 0]]; for (let i = 1; i < coils * 2; i++) pts.push([-0.06 + (end + 0.06) * i / (coils * 2), i % 2 ? 0.03 : -0.03]); pts.push([end, 0]);
  for (let i = 0; i < pts.length - 1; i++) pic.seg(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], {color: 'blue', width: 2});
  pic.poly([[end, -0.04], [end + 0.06, -0.04], [end + 0.06, 0.04], [end, 0.04]], {color: 'orange', fillOpacity: 0.6, width: 1.5});
  pic.seg(L0, -0.055, L0, 0.055, {color: 'gray', dash: '3 3', width: 1.2}).label(L0, 0.058, 'natural length', {anchor: 'middle', size: 11, color: 'gray'}).render();
  const W = k / 2 * (b * b - a * a);
  lab.read('k', `${num(st.F0, 4)} N / ${num(st.s0 / 100, 4)} m = ${num(k, 5)} N/m`); lab.read('W', `${num(W, 5)} J`); lab.read('f', `∫<sub>${num(a, 3)}</sub><sup>${num(b, 3)}</sup> ${num(k, 5)}x dx = ${num(k / 2, 5)}(${num(b, 3)}² − ${num(a, 3)}²)`);
  lab.out(st.F0 === 30 && st.s0 === 5 && Math.min(st.a, st.b) === 5 && Math.max(st.a, st.b) === 25 ? 'Stretching the spring from 5 cm to 25 cm takes 18 J. Lengths must be in meters for the answer to come out in joules.' : 'The work is the area under F(x) = kx between the two stretches (a trapezoid).', 'ca-correct');
});

/* ---------- 04 · pumping ---------- */
/* x = depth below the top; A(x) = area of the water surface at depth x; w(x) = half-width of the drawing */
const TK = [
  {t: 'Cone, point down: 10 ft deep, top radius 5 ft', H: 10, w: x => (10 - x) / 2, A: x => PI * ((10 - x) / 2) ** 2, AT: 'π(5 − x/2)²', wT: 'radius 5 − x/2', q: 'π(5 − x/2)²'},
  {t: 'Cylinder: 8 ft deep, radius 3 ft', H: 8, w: () => 3, A: () => 9 * PI, AT: '9π', wT: 'radius 3', q: '9π'},
  {t: 'Half ball (bowl), radius 4 ft', H: 4, w: x => Math.sqrt(Math.max(0, 16 - x * x)), A: x => PI * (16 - x * x), AT: 'π(16 − x²)', wT: 'radius √(16 − x²)', q: 'π(16 − x²)'},
  {t: 'Trough 10 ft long, V-shaped ends 4 ft wide and 3 ft deep', H: 3, w: x => 2 * (1 - x / 3), A: x => 40 * (1 - x / 3), AT: '10 · 4(1 − x/3)', wT: 'width 4(1 − x/3)', q: '40(1 − x/3)'}
];
CA.lab('pump-lab', {
  controls: [{type: 'select', key: 'p', label: 'Tank, full of water', value: '0', options: TK.map((t, i) => [String(i), t.t])}, {type: 'range', key: 'd', label: 'Leave this depth of water (ft)', min: 0, max: 9, step: 0.5, value: 2, fmt: v => num(v, 1)}, {type: 'range', key: 's', label: 'Spout above the top (ft)', min: 0, max: 5, step: 0.5, value: 0, fmt: v => num(v, 1)}, {type: 'range', key: 'x', label: 'One layer at depth x = (ft)', min: 0, max: 10, step: 0.1, value: 3, fmt: v => num(v, 1)}],
  plot: {w: 520, h: 420, equal: true, xname: '', yname: ''}, plotLabel: 'Side view of the tank with one layer of water',
  legend: [['blue', 'water to pump out'], ['purple', 'water that stays'], ['orange', 'one layer'], ['red', 'distance it is lifted']], readouts: [['r', 'the layer'], ['F', 'its weight'], ['l', 'lifted'], ['f', 'integral'], ['W', 'total work']]
}, (lab, st, key) => {
  const T = TK[+st.p], H = T.H;
  if (key === null || key === 'p') { CA.setRange(st, 'd', {min: 0, max: H - 0.5, step: 0.5, value: key === null ? 2 : 0}); CA.setRange(st, 'x', {min: 0, max: H, step: 0.1, value: H * 0.3}); }
  const d = st.d, s = st.s, x = st.x, dep = H - d, W0 = T.w(0), P = lab.plane({xmin: -W0 - 2.2, xmax: W0 + 2.2, ymin: -H - 0.6, ymax: s + 1.2});
  const side = (a, b) => { const L = [], R = []; for (let i = 0; i <= 60; i++) { const t = a + (b - a) * i / 60; L.push([-T.w(t), -t]); R.push([T.w(t), -t]); } return L.concat(R.reverse()); };
  if (dep > 0) P.poly(side(0, dep), {color: 'blue', fillOpacity: 0.28, stroke: false}); if (d > 0) P.poly(side(dep, H), {color: 'purple', fillOpacity: 0.35, stroke: false});
  P.param(T.w, t => -t, 0, H, {color: 'text', width: 2.6}).param(t => -T.w(t), t => -t, 0, H, {color: 'text', width: 2.6}); if (T.w(H) > 0) P.seg(-T.w(H), -H, T.w(H), -H, {color: 'text', width: 2.6});
  const r = T.w(x), h = H / 60, on = x <= dep + 1e-9; P.poly([[-r, -x - h], [r, -x - h], [r, -x + h], [-r, -x + h]], {color: 'orange', fillOpacity: on ? 0.95 : 0.3, width: 1});
  if (s > 0) P.seg(W0, 0, W0, s, {color: 'gray', width: 4}).seg(W0, s, W0 + 0.9, s, {color: 'gray', width: 4});
  if (on) P.seg(-W0 - 0.5, -x, -W0 - 0.5, s, {color: 'red', width: 2.2, arrow: true}).label(-W0 - 0.5, (s - x) / 2, `${num(x + s, 1)} ft`, {color: 'red', anchor: 'end', dy: 4}); P.render();
  const lift = s ? `x + ${num(s, 1)}` : 'x', W = 62.4 * I(t => T.A(t) * (t + s), 0, dep);
  lab.read('r', `${T.wT}, area ${T.AT} = ${num(T.A(x), 2)} ft²`); lab.read('F', `62.4 · ${num(T.A(x), 2)} · Δx lb`); lab.read('l', on ? `${lift} = ${num(x + s, 1)} ft` : 'not pumped'); lab.read('f', `∫<sub>0</sub><sup>${num(dep, 1)}</sup> 62.4 · ${T.q} · ${s ? `(${lift})` : 'x'} dx`); lab.read('W', `≈ ${Math.round(W).toLocaleString('en-US')} ft-lb`);
  lab.out(!on ? 'This layer is below the final water level, so it stays. The upper limit of the integral is the depth where pumping stops.' : 'Only two things change from tank to tank: the area A(x) of a layer and the distance it is lifted. The setup 62.4 · A(x) · (distance) dx is always the same.', on ? '' : 'ca-incorrect');
});

/* ---------- 05 · force on a plate ---------- */
/* y = distance below the top edge of the plate; w(y) = width; the top edge is t feet under the surface */
const PL = [
  {t: 'Rectangle, 6 ft wide and 4 ft high', H: 4, w: () => 6, wT: '6'},
  {t: 'Triangle, point down: 6 ft wide at the top, 4 ft high', H: 4, w: y => 6 - 1.5 * y, wT: '6 − 1.5y'},
  {t: 'Triangle, point up: 6 ft wide at the bottom, 4 ft high', H: 4, w: y => 1.5 * y, wT: '1.5y'},
  {t: 'Half disk of radius 3 ft, flat side up', H: 3, w: y => 2 * Math.sqrt(Math.max(0, 9 - y * y)), wT: '2√(9 − y²)'}
];
CA.lab('force-lab', {
  controls: [{type: 'select', key: 'p', label: 'Plate', value: '1', options: PL.map((t, i) => [String(i), t.t])}, {type: 'range', key: 't', label: 'Top edge below the surface (ft)', min: 0, max: 8, step: 0.5, value: 2, fmt: v => num(v, 1)}, {type: 'range', key: 'n', label: 'Strips n =', min: 1, max: 30, step: 1, value: 8}, {type: 'range', key: 'i', label: 'Look at strip', min: 1, max: 30, step: 1, value: 3}],
  plot: {w: 520, h: 420, equal: true, xname: '', yname: ''}, plotLabel: 'Vertical plate under water, cut into horizontal strips', legend: [['blue', 'water: darker = more pressure'], ['orange', 'one strip'], ['green', 'size of the force on each strip (it pushes straight into the plate)']],
  readouts: [['s', 'depth of the strip'], ['w', 'width of the strip'], ['pr', 'pressure 62.4 · depth'], ['f', 'force on the strip'], ['S', 'sum of n strips'], ['F', 'force on the plate']]
}, (lab, st) => {
  const T = PL[+st.p], t = st.t, n = st.n, i = Math.min(st.i, n), dy = T.H / n, bot = t + T.H, P = lab.plane({xmin: -5.6, xmax: 6.4, ymin: -bot - 0.8, ymax: 1});
  for (let k = 0; k < 24; k++) { const a = (bot + 0.8) * k / 24; P.poly([[-30, -a], [30, -a], [30, -a - (bot + 0.8) / 24], [-30, -a - (bot + 0.8) / 24]], {color: 'blue', fillOpacity: 0.05 + 0.3 * k / 24, stroke: false}); }
  const f = y => 62.4 * (y + t) * T.w(y), mx = Math.max(...Array.from({length: 41}, (_, k) => f(T.H * k / 40))) || 1; let S = 0;
  for (let k = 1; k <= n; k++) { const y = (k - 0.5) * dy, w = T.w(y), on = k === i; S += f(y) * dy; P.poly([[-w / 2, -t - y + dy / 2], [w / 2, -t - y + dy / 2], [w / 2, -t - y - dy / 2], [-w / 2, -t - y - dy / 2]], {color: on ? 'orange' : 'gray', fillOpacity: on ? 0.95 : 0.55, width: 1}); if (n <= 16) P.seg(w / 2 + 0.1, -t - y, w / 2 + 0.1 + 1.9 * f(y) / mx, -t - y, {color: on ? 'orange' : 'green', width: 2, arrow: true}); }
  P.seg(-30, 0, 30, 0, {color: 'blue', width: 2.6}).label(-5.3, 0, 'water surface', {color: 'blue', dx: 0, dy: -6, size: 12}); const yi = (i - 0.5) * dy; P.seg(-4.2, 0, -4.2, -t - yi, {color: 'red', width: 2, arrow: true}).label(-4.2, -(t + yi) / 2, 'depth', {color: 'red', dx: 6, dy: 4, size: 12}).render();
  const sT = t ? `(y + ${num(t, 1)})` : 'y', F = I(f, 0, T.H);
  lab.read('s', `${num(t + yi, 3)} ft`); lab.read('w', `${num(T.w(yi), 3)} ft`); lab.read('pr', `${num(62.4 * (t + yi), 1)} lb/ft²`); lab.read('f', `${num(f(yi) * dy, 1)} lb`); lab.read('S', `${num(S, 1)} lb`); lab.read('F', `≈ ${num(F, 1)} lb`);
  lab.out(`F = ∫<sub>0</sub><sup>${T.H}</sup> 62.4 · ${sT} · ${T.wT === '6' || T.wT[0] === '2' || T.wT === '1.5y' ? T.wT : `(${T.wT})`} dy, where y is measured down from the top edge of the plate. Every point of a thin horizontal strip is at the same depth, so the pressure on it is constant.${+st.p === 1 || +st.p === 2 ? ' Compare the two triangles: same area, but the one with its wide side at the bottom feels more force.' : ''}`);
});
CA.stepLab('force-steps', [
  {t: 'Rectangular gate, 6 ft wide and 4 ft high, top edge 2 ft below the surface', res: '5990.4 lb', steps: [['Coordinate', 'y = distance below the top edge, 0 ≤ y ≤ 4'], ['Depth and width', 's = y + 2, w = 6'], ['Set up', 'F = ∫<sub>0</sub><sup>4</sup> 62.4 · 6(y + 2) dy'], ['Integrate', '374.4[y²/2 + 2y]<sub>0</sub><sup>4</sup> = 374.4 · 16'], ['Result', '5990.4 lb']]},
  {t: 'Triangle, point down, 6 ft wide at the top and 4 ft high, top edge at the surface', res: '998.4 lb', steps: [['Coordinate', 'y = depth, 0 ≤ y ≤ 4'], ['Width by similar triangles', 'w/6 = (4 − y)/4, so w = 6 − 1.5y'], ['Set up', 'F = 62.4∫<sub>0</sub><sup>4</sup> y(6 − 1.5y) dy'], ['Integrate', '62.4[3y² − 0.5y³]<sub>0</sub><sup>4</sup> = 62.4(48 − 32)'], ['Result', '998.4 lb']]},
  {t: 'Half disk of radius 3 ft, flat side up, at the surface', res: '1123.2 lb', steps: [['Width at depth y', 'w = 2√(9 − y²)'], ['Set up', 'F = 62.4∫<sub>0</sub><sup>3</sup> 2y√(9 − y²) dy'], ['Substitute', 'u = 9 − y², du = −2y dy, limits 9 and 0'], ['Integrate', '62.4∫<sub>0</sub><sup>9</sup> √u du = 62.4 · (2/3)(27)'], ['Result', '62.4 · 18 = 1123.2 lb']]}
]);

/* ---------- guided problems ---------- */
CA.guided('25', [
  {q: 'A rod on [0, 3] has density ρ(x) = 4 + 2x kg/m. Its mass is:', opts: ['21 kg', '10 kg', '30 kg', '15 kg'], correct: 0, hint: '∫<sub>0</sub><sup>3</sup> (4 + 2x) dx.', why: '12 + 9.', ref: {panel: 'rod', what: 'mass of a rod', body: '<p>m = ∫<sub>a</sub><sup>b</sup> ρ(x) dx.</p>'}},
  {q: 'A disk of radius 2 has radial density ρ(x) = 1 + x. Its mass is:', opts: ['28π/3', '14π/3', '4π', '12π'], correct: 0, hint: '2π∫<sub>0</sub><sup>2</sup> x(1 + x) dx.', why: '2π(2 + 8/3).', ref: {panel: 'disk', what: 'mass of a disk', body: '<p>m = ∫<sub>0</sub><sup>r</sup> 2πxρ(x) dx.</p>'}},
  {q: 'Why is there a factor 2πx in the mass of a disk?', opts: ['a thin ring at distance x has area about 2πx Δx', 'the disk has circumference 2π', 'the density doubles', 'it comes from the area πr²'], correct: 0, hint: 'Unroll the ring.', why: 'Its length is the circumference 2πx and its width is Δx.'},
  {q: 'A force of 12 N stretches a spring 0.2 m. How much work stretches it from its natural length to 0.5 m?', opts: ['7.5 J', '15 J', '6 J', '30 J'], correct: 0, hint: 'k = 12/0.2 = 60 N/m.', why: '∫<sub>0</sub><sup>0.5</sup> 60x dx = 30(0.25).', ref: {panel: 'work', what: 'Hooke’s law', body: '<p>F(x) = kx; W = ∫<sub>a</sub><sup>b</sup> F(x) dx.</p>'}},
  {q: 'For the same spring (k = 60 N/m), stretching from 0.5 m to 1 m takes:', opts: ['22.5 J', '7.5 J', '15 J', '30 J'], correct: 0, hint: '30(1² − 0.5²).', why: '30 · 0.75: three times the work of the first half meter.'},
  {q: 'A cylindrical tank of radius 2 ft and depth 5 ft is full of water. The work to pump it all over the top is:', opts: ['∫<sub>0</sub><sup>5</sup> 62.4 · 4π x dx', '∫<sub>0</sub><sup>5</sup> 62.4 · 2π x dx', '∫<sub>0</sub><sup>5</sup> 62.4 · 4π dx', '62.4 · 20π · 5'], correct: 0, hint: 'Layer area 4π, lifted x feet.', why: 'Weight 62.4 · 4πΔx times distance x. The value is 3120π ft-lb.', ref: {panel: 'pumping', what: 'pumping a tank', body: '<p>Work for a layer = 62.4 · A(x) · (distance lifted) · Δx.</p>'}},
  {q: 'The same tank is only half full: the water starts 2.5 ft below the top. Which limits change the integral correctly?', opts: ['x from 2.5 to 5', 'x from 0 to 2.5', 'x from 0 to 5', 'x from −2.5 to 0'], correct: 0, hint: 'x is the depth below the top.', why: 'There is water only between depths 2.5 and 5.'},
  {q: 'A pump lifts the water to a spout 3 ft above the top. A layer at depth x is lifted:', opts: ['x + 3 ft', 'x − 3 ft', '3 − x ft', '3x ft'], correct: 0, hint: 'Up to the top, then 3 more feet.', why: 'x ft to the top plus 3 ft.'},
  {q: 'The pressure of water 10 ft below the surface is:', opts: ['624 lb/ft²', '62.4 lb/ft²', '6.24 lb/ft²', '980 lb/ft²'], correct: 0, hint: 'Weight density times depth.', why: '62.4 · 10.', ref: {panel: 'force', what: 'pressure and depth', body: '<p>Pressure = ρs, with ρ = 62.4 lb/ft³ and s = depth.</p>'}},
  {q: 'A gate 5 ft wide and 2 ft high has its top edge at the surface of the water. The force on it is:', opts: ['624 lb', '1248 lb', '312 lb', '2496 lb'], correct: 0, hint: '62.4∫<sub>0</sub><sup>2</sup> 5y dy.', why: '62.4 · 10. Using the pressure at the bottom for the whole gate would double it.'}
]);
})();
