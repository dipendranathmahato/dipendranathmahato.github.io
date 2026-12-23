/* Section 2.3 · Volumes of Revolution: Cylindrical Shells — interactive activities */
(() => {
'use strict';
const {num, F} = CA, PI = Math.PI;
const I = (f, a, b) => CA.integrate(f, a, b, 2000);

/* ---------- 01 · unroll one shell ---------- */
const unroll = CA.lab('unroll-lab', {
  top: '<div id="unroll-v3"></div>',
  controls: [{type: 'range', key: 'c', label: 'Still curled (360° = closed tube, 0° = flat)', min: 0, max: 360, step: 5, value: 250, fmt: v => v + '°'}, {type: 'range', key: 'r', label: 'Radius x =', min: 0.6, max: 2.5, step: 0.1, value: 1.5, fmt: v => num(v, 1)}, {type: 'range', key: 'h', label: 'Height h =', min: 0.5, max: 4, step: 0.25, value: 2.5, fmt: v => num(v, 2)}, {type: 'range', key: 'd', label: 'Thickness Δx =', min: 0.05, max: 0.8, step: 0.05, value: 0.3, fmt: v => num(v, 2)}],
  readouts: [['l', 'length = 2πx'], ['h', 'height'], ['d', 'thickness'], ['V', '2πx · h · Δx'], ['E', 'outer cylinder − inner cylinder']]
}, (lab, st) => {
  if (!lab.v3) lab.v3 = new CA.View3(document.getElementById('unroll-v3'), {label: 'A cylindrical shell being unrolled into a flat slab', h: 340, yaw: -0.35, pitch: 0.42});
  const {r, h, d} = st, k = st.c / 360 / r, L = PI * r, N = 64;
  // distance u along the sheet, offset v through the wall; curvature k bends the sheet around the y-axis direction
  const at = (u, v, y) => { if (k < 1e-6) return [u, y, v]; const a = u * k, R = 1 / k; return [(R + v) * Math.sin(a), y, (R + v) * Math.cos(a) - R]; };
  lab.v3.scene(V => {
    for (let i = 0; i < N; i++) { const u0 = -L + 2 * L * i / N, u1 = u0 + 2 * L / N; [[d / 2, 'blue'], [-d / 2, 'blue']].forEach(([v, c]) => V.face([at(u0, v, 0), at(u1, v, 0), at(u1, v, h), at(u0, v, h)], {color: c, alpha: 0.82})); [0, h].forEach(y => V.face([at(u0, -d / 2, y), at(u1, -d / 2, y), at(u1, d / 2, y), at(u0, d / 2, y)], {color: 'orange', alpha: 0.95})); }
    [-L, L].forEach(u => V.face([at(u, -d / 2, 0), at(u, d / 2, 0), at(u, d / 2, h), at(u, -d / 2, h)], {color: 'green', alpha: 0.95}));
    if (st.c < 25) { V.text([0, -0.25, d], '2πx', {color: 'blue', dy: 14, size: 15}); V.text([L, h / 2, 0], 'h', {color: 'green', dx: 14, size: 15}); V.text([-L * 0.75, h, 0], 'Δx', {color: 'orange', dy: -12, size: 15}); }
  }, [-L - 0.2, L + 0.2, 0, h, st.c > 120 ? -2 * r : -r, r]);
  const V = 2 * PI * r * h * d;
  lab.read('l', num(2 * PI * r, 4)); lab.read('h', num(h, 2)); lab.read('d', num(d, 2)); lab.read('V', num(V, 5)); lab.read('E', `π(${num(r + d / 2, 3)}² − ${num(r - d / 2, 3)}²)(${num(h, 2)}) = ${num(PI * ((r + d / 2) ** 2 - (r - d / 2) ** 2) * h, 5)}`);
  lab.out(st.c === 0 ? 'Flat: a box with length 2πx, height h, and thickness Δx. The two volume readouts agree because x is the radius in the middle of the wall.' : 'Slide “still curled” down to 0° to open the tube.', st.c === 0 ? 'ca-correct' : '');
});
CA.play(unroll, 'c', {label: 'Unroll it', reverse: true});

/* ---------- 02 · shells ---------- */
/* dir 'y': strip at x with height f(x), about the y-axis; dir 'x': strip at y with length f(y), about the x-axis */
const SL = [
  {t: 'y = 4x − x³ on [0, 2], about the y-axis', dir: 'y', f: x => 4 * x - x ** 3, a: 0, b: 2, HT: '4x − x³', VT: '128π/15', top: 3.2},
  {t: 'y = 1 + x²/4 on [1, 3], about the y-axis', dir: 'y', f: x => 1 + x * x / 4, a: 1, b: 3, HT: '1 + x²/4', VT: '18π', top: 3.3},
  {t: 'y = 3e^(−x²) on [0, 2], about the y-axis', dir: 'y', f: x => 3 * Math.exp(-x * x), a: 0, b: 2, HT: '3e<sup>−x²</sup>', VT: '3π(1 − e<sup>−4</sup>)', top: 3},
  {t: 'y = 6/(1 + x²) on [0, 3], about the y-axis', dir: 'y', f: x => 6 / (1 + x * x), a: 0, b: 3, HT: '6/(1 + x²)', VT: '6π ln 10', top: 6},
  {t: 'x = 4y − y² on 0 ≤ y ≤ 4, about the x-axis', dir: 'x', f: y => 4 * y - y * y, a: 0, b: 4, HT: '4y − y²', VT: '128π/3', top: 4}
];
const shellLab = CA.solidLab('shell-lab', {
  cap3: 'The solid', cap2: 'The region that turns',
  controls: [{type: 'select', key: 'p', label: 'Region and axis', value: '0', options: SL.map((s, i) => [String(i), s.t])}, {type: 'seg', key: 'm', label: 'Show', value: 'shells', options: [['spin', 'the region spinning'], ['shells', 'n shells']]}, {type: 'range', key: 'th', label: 'Turned through', min: 0, max: 360, step: 5, value: 270, fmt: v => v + '°'}, {type: 'range', key: 'n', label: 'Shells n =', min: 1, max: 24, step: 1, value: 6}, {type: 'range', key: 's', label: 'One strip at', min: 0, max: 2, step: 0.02, value: 1.2, fmt: v => num(v, 2)}],
  view: {label: 'Solid filled with nested cylindrical shells', yaw: 0.5, pitch: 0.5}, plot: {w: 440, h: 380, equal: true}, plotLabel: 'Region under the curve with strips parallel to the axis',
  legend: [['green', 'the region'], ['blue', 'shells'], ['orange', 'one strip and its shell'], ['purple', 'axis of rotation', true]], readouts: [['r', 'radius'], ['h', 'height'], ['c', '2π · radius · height'], ['S', 'sum of n shells'], ['V', 'volume']]
}, (lab, st, key) => {
  const D = SL[+st.p], v = D.dir, ax = {dir: v, at: 0}, w = D.b - D.a, pt = (t, h) => v === 'y' ? [t, h] : [h, t], nm = v === 'y' ? 'x' : 'y';
  if (key === null || key === 'p') CA.setRange(st, 's', {min: D.a, max: D.b, step: 0.02, value: D.a + w * 0.6});
  if (key === 'm' && st.m === 'shells' && st.th < 90) st.set('th', 270, true);
  const s = st.s, n = st.n, dt = w / n, th = Math.max(0.02, st.th * PI / 180), strips = CA.strips(() => 0, D.f, D.a, D.b, 28).map(q => q.map(([t, h]) => pt(t, h)));
  lab.v3.scene(V => {
    V.axes(v === 'y' ? {x: [0, D.b + 0.7], y: [0, D.top + 0.6]} : {x: [0, D.top + 0.7], y: [0, D.b + 0.7]}); V.axisLine(ax, -0.5, D.top + 0.6);
    const box = (t0, t1, h) => v === 'y' ? [t0, t1, 0, h] : [0, h, t0, t1];
    if (st.m === 'shells') for (let i = 0; i < n; i++) { const t0 = D.a + i * dt, m = t0 + dt / 2, on = s >= t0 - 1e-9 && s <= t0 + dt + 1e-9, h = D.f(m); if (h > 1e-3) V.ring(ax, ...box(t0 + dt * 0.03, t0 + dt * 0.97, h), {color: on ? 'orange' : 'blue', alpha: on ? 0.96 : 0.62, to: th, n: 40}); }
    else { V.sweep(ax, CA.path(D.f, D.a, D.b, 28).map(([t, h]) => pt(t, h)), 0, th, {color: 'blue', alpha: 0.45}); [D.a, D.b].forEach(e => { if (e > 1e-6 && D.f(e) > 1e-3) V.sweep(ax, [pt(e, 0), pt(e, D.f(e))], 0, th, {color: 'blue', alpha: 0.4}); }); V.flap(ax, strips, 0, {color: 'green', alpha: 0.7}); if (st.th < 360) V.flap(ax, strips, th, {color: 'green', alpha: 0.6}); if (s > 0.03 && D.f(s) > 1e-3) V.ring(ax, ...box(Math.max(D.a, s - 0.03), Math.min(D.b, s + 0.03), D.f(s)), {color: 'orange', alpha: 0.95, to: th}); }
  }, v === 'y' ? [-D.b, D.b, 0, D.top, -D.b, D.b] : [0, D.top, -D.b, D.b, -D.b, D.b]);
  const P = lab.plane(v === 'y' ? {xmin: -0.5, xmax: D.b + 0.6, ymin: -0.5, ymax: D.top + 0.6} : {xmin: -0.6, xmax: D.top + 0.8, ymin: -0.6, ymax: D.b + 0.6});
  strips.forEach(q => P.poly(q, {color: 'green', fillOpacity: 0.22, stroke: false}));
  if (st.m === 'shells') for (let i = 0; i < n; i++) { const t0 = D.a + i * dt, h = D.f(t0 + dt / 2); P.poly([pt(t0, 0), pt(t0 + dt, 0), pt(t0 + dt, h), pt(t0, h)], {color: 'blue', fillOpacity: 0.14, width: 1}); }
  if (v === 'y') P.curve(D.f, {color: 'green', width: 3, from: D.a, to: D.b}).vline(0, {color: 'purple', width: 2.2}); else P.param(D.f, t => t, D.a, D.b, {color: 'green', width: 3}).hline(0, {color: 'purple', width: 2.2});
  const hs = D.f(s), e = w / 90; P.poly([pt(s - e, 0), pt(s + e, 0), pt(s + e, hs), pt(s - e, hs)], {color: 'orange', fillOpacity: 0.9, width: 1}); if (s > 0.05) P.seg(...pt(0, hs * 0.45), ...pt(s - e, hs * 0.45), {color: 'purple', width: 1.8, arrow: true}).label(...pt(s / 2, hs * 0.45), 'radius', {color: 'purple', anchor: 'middle', dx: 0, dy: v === 'y' ? -6 : 4, size: 12}); P.render();
  const g = t => 2 * PI * t * D.f(t), V = I(g, D.a, D.b), S = CA.riemann(g, D.a, D.b, n, 'mid').sum;
  lab.read('r', `${nm} = ${num(s, 2)}`); lab.read('h', `${D.HT} = ${num(hs, 4)}`); lab.read('c', num(g(s), 4)); lab.read('S', num(S, 5)); lab.read('V', `${D.VT} ≈ ${num(V, 5)}`);
  lab.out(`V = ∫ 2π${nm}(${D.HT}) d${nm}. The strip is parallel to the axis of rotation, so its thickness d${nm} is measured away from the axis. ${st.m === 'shells' ? CA.gapNote(S, V, n, 'shell') : ''}`);
});
CA.play(shellLab, 'th');
CA.stepLab('shell-steps', [
  {t: 'y = 3e^(−x²) on [0, 2], about the y-axis', res: '3π(1 − e<sup>−4</sup>)', steps: [['Shell at x', 'radius x, height 3e<sup>−x²</sup>'], ['Set up', 'V = ∫<sub>0</sub><sup>2</sup> 2πx · 3e<sup>−x²</sup> dx = 6π∫<sub>0</sub><sup>2</sup> x e<sup>−x²</sup> dx'], ['Substitute', 'u = x², x dx = du/2; x = 0 → u = 0, x = 2 → u = 4'], ['Integrate', '3π∫<sub>0</sub><sup>4</sup> e<sup>−u</sup> du = 3π[−e<sup>−u</sup>]<sub>0</sub><sup>4</sup>'], ['Result', '3π(1 − e<sup>−4</sup>) ≈ 9.25']]},
  {t: 'y = 6/(1 + x²) on [0, 3], about the y-axis', res: '6π ln 10', steps: [['Set up', 'V = ∫<sub>0</sub><sup>3</sup> 2πx · 6/(1 + x²) dx'], ['Substitute', 'u = 1 + x², x dx = du/2; limits 1 and 10'], ['Integrate', '6π∫<sub>1</sub><sup>10</sup> du/u = 6π[ln u]<sub>1</sub><sup>10</sup>'], ['Result', '6π ln 10 ≈ 43.40']]},
  {t: 'Region between x = 4y − y² and the y-axis, about the x-axis', res: '128π/3', steps: [['Strip at y', 'horizontal, parallel to the x-axis: radius y, length 4y − y²'], ['Where does the region start and end?', '4y − y² = 0 ⇒ y = 0, 4'], ['Set up', 'V = ∫<sub>0</sub><sup>4</sup> 2πy(4y − y²) dy = 2π∫<sub>0</sub><sup>4</sup> (4y² − y³) dy'], ['Integrate', '2π[4y³/3 − y⁴/4]<sub>0</sub><sup>4</sup> = 2π(256/3 − 64)'], ['Result', '2π · 64/3 = 128π/3 ≈ 134.0']]},
  {t: 'Region between y = √x and y = x/2, about the y-axis', res: '64π/15', note: 'Section 2.2 found the same volume with washers in y.', steps: [['Shell at x', 'radius x, height √x − x/2, 0 ≤ x ≤ 4'], ['Set up', 'V = 2π∫<sub>0</sub><sup>4</sup> x(√x − x/2) dx = 2π∫<sub>0</sub><sup>4</sup> (x<sup>3/2</sup> − x²/2) dx'], ['Integrate', '2π[(2/5)x<sup>5/2</sup> − x³/6]<sub>0</sub><sup>4</sup> = 2π(64/5 − 32/3)'], ['Result', '2π · 32/15 = 64π/15 ≈ 13.40']]}
]);

/* ---------- 03 · other axes ---------- */
/* V(k) = 2π|∫x·h − k∫h|; m = ∫x·h dx, A = ∫h dx (exact) */
const AX = [
  {t: 'y = √x and y = x/2, 0 ≤ x ≤ 4', f: Math.sqrt, g: x => x / 2, hT: '√x − x/2', a: 0, b: 4, m: F(32, 15), A: F(4, 3), top: 2},
  {t: 'y = 4 − x² and y = 0, 0 ≤ x ≤ 2', f: x => 4 - x * x, g: () => 0, hT: '4 − x²', a: 0, b: 2, m: F(4), A: F(16, 3), top: 4},
  {t: 'y = x + 1 and y = (x − 1)², 0 ≤ x ≤ 3', f: x => x + 1, g: x => (x - 1) ** 2, hT: '3x − x²', a: 0, b: 3, m: F(27, 4), A: F(9, 2), top: 4}
];
const axisLab = CA.solidLab('axis-lab', {
  cap3: 'The solid', cap2: 'The region and the axis',
  controls: [{type: 'select', key: 'p', label: 'Region between', value: '0', options: AX.map((s, i) => [String(i), s.t])}, {type: 'range', key: 'k', label: 'Axis of rotation x =', min: -2, max: 6, step: 0.5, value: 5, fmt: v => num(v, 1)}, {type: 'range', key: 'x', label: 'Strip at x =', min: 0, max: 4, step: 0.05, value: 1.5, fmt: v => num(v, 2)}, {type: 'range', key: 'th', label: 'Turned through', min: 0, max: 360, step: 5, value: 240, fmt: v => v + '°'}],
  view: {label: 'Region turned about a vertical line', yaw: 0.45, pitch: 0.5}, plot: {w: 440, h: 380, equal: true}, plotLabel: 'Region with a vertical strip and a vertical axis',
  legend: [['green', 'the region'], ['blue', 'the solid'], ['orange', 'strip and shell'], ['purple', 'axis of rotation', true]], readouts: [['r', 'radius'], ['h', 'height'], ['V', 'volume']]
}, (lab, st, key) => {
  const D = AX[+st.p], k = st.k, ax = {dir: 'y', at: k}, cuts = k > D.a && k < D.b, right = k >= D.b;
  if (key === null || key === 'p') CA.setRange(st, 'x', {min: D.a, max: D.b, step: 0.05, value: D.a + (D.b - D.a) * 0.4});
  const x = st.x, th = Math.max(0.02, st.th * PI / 180), q = CA.strips(D.g, D.f, D.a, D.b, 24), m = Math.max(Math.abs(D.b - k), Math.abs(D.a - k));
  lab.v3.scene(V => {
    V.axes({x: [Math.min(0, k) - 0.3, Math.max(D.b, k) + 0.6], y: [0, D.top + 0.7]}); V.axisLine(ax, -0.5, D.top + 0.7); V.flap(ax, q, 0, {color: 'green', alpha: 0.75}); if (cuts) return;
    V.sweep(ax, CA.path(D.f, D.a, D.b, 24), 0, th, {color: 'blue', alpha: 0.45}); V.sweep(ax, CA.path(D.g, D.a, D.b, 24), 0, th, {color: 'blue', alpha: 0.4});
    [D.a, D.b].forEach(e => { if (D.f(e) - D.g(e) > 1e-6 && Math.abs(e - k) > 1e-6) V.sweep(ax, [[e, D.g(e)], [e, D.f(e)]], 0, th, {color: 'blue', alpha: 0.4}); });
    if (st.th < 360) V.flap(ax, q, th, {color: 'green', alpha: 0.6}); if (D.f(x) - D.g(x) > 0.01 && Math.abs(x - k) > 0.05) V.ring(ax, x - 0.035, x + 0.035, D.g(x), D.f(x), {color: 'orange', alpha: 0.96, to: th});
  }, [k - m, k + m, 0, D.top, -m, m]);
  const P = lab.plane({xmin: Math.min(k, 0) - 0.7, xmax: Math.max(k, D.b) + 0.7, ymin: -0.7, ymax: D.top + 0.8}), h = D.f(x) - D.g(x), my = (D.f(x) + D.g(x)) / 2;
  CA.shade(P, D.f, D.a, D.b, {g: D.g, color: 'green', fillOpacity: 0.25, samples: 240}); P.curve(D.f, {color: 'green', width: 3, from: D.a, to: D.b}).curve(D.g, {color: 'green', width: 3, from: D.a, to: D.b}).vline(k, {color: 'purple', width: 2.4});
  P.poly([[x - 0.04, D.g(x)], [x + 0.04, D.g(x)], [x + 0.04, D.f(x)], [x - 0.04, D.f(x)]], {color: 'orange', fillOpacity: 0.9, width: 1}); if (!cuts) P.seg(k, my, x, my, {color: 'purple', width: 1.8, arrow: true}).label((k + x) / 2, my, 'radius', {color: 'purple', anchor: 'middle', dx: 0, dy: -7, size: 12}); P.render();
  const rT = right ? `${num(k, 1)} − x` : k === 0 ? 'x' : k > 0 ? `x − ${num(k, 1)}` : `x + ${num(-k, 1)}`;
  lab.read('h', `${D.hT} = ${num(h, 4)}`);
  if (cuts) { lab.read('r', '—'); lab.read('V', '—'); lab.out(`The line x = ${num(k, 1)} cuts through the region, so shells from the two sides overlap. Move the axis to x ≤ ${D.a} or x ≥ ${D.b}.`, 'ca-incorrect'); return; }
  let q2 = D.m.sub(D.A.mul(F(Math.round(2 * k), 2))).mul(F(2)); if (q2.v < 0) q2 = F(0).sub(q2);
  lab.read('r', `${rT} = ${num(Math.abs(x - k), 2)}`); lab.read('V', `${CA.piStr(q2)} ≈ ${num(PI * q2.v, 4)}`);
  lab.out(`V = ∫<sub>${D.a}</sub><sup>${D.b}</sup> 2π(${rT})(${D.hT}) dx. The height stays ${D.hT} wherever the axis is; only the radius changes.`);
});
CA.play(axisLab, 'th');

/* ---------- 04 · compare ---------- */
const CP = [
  {t: 'Region between y = √x and y = x/2, about the y-axis', f: Math.sqrt, g: x => x / 2, a: 0, b: 4, l: y => y * y, r: y => 2 * y, c: 0, d: 2, ax: 'y', x: ['shells', '∫<sub>0</sub><sup>4</sup> 2πx(√x − x/2) dx', x => 2 * PI * x * (Math.sqrt(x) - x / 2), 'The strip is parallel to the axis: radius x, height √x − x/2.'], y: ['washers', '∫<sub>0</sub><sup>2</sup> π[(2y)² − (y²)²] dy', y => PI * (4 * y * y - y ** 4), 'The strip is perpendicular to the axis: R = 2y, r = y².'], V: '64π/15'},
  {t: 'Region between y = √x and y = x/2, about the x-axis', f: Math.sqrt, g: x => x / 2, a: 0, b: 4, l: y => y * y, r: y => 2 * y, c: 0, d: 2, ax: 'x', x: ['washers', '∫<sub>0</sub><sup>4</sup> π[(√x)² − (x/2)²] dx', x => PI * (x - x * x / 4), 'The strip is perpendicular to the axis: R = √x, r = x/2.'], y: ['shells', '∫<sub>0</sub><sup>2</sup> 2πy(2y − y²) dy', y => 2 * PI * y * (2 * y - y * y), 'The strip is parallel to the axis: radius y, length 2y − y².'], V: '8π/3'},
  {t: 'Region under y = 4 − x², 0 ≤ x ≤ 2, about the y-axis', f: x => 4 - x * x, g: () => 0, a: 0, b: 2, l: () => 0, r: y => Math.sqrt(4 - y), c: 0, d: 4, ax: 'y', x: ['shells', '∫<sub>0</sub><sup>2</sup> 2πx(4 − x²) dx', x => 2 * PI * x * (4 - x * x), 'The strip is parallel to the axis: radius x, height 4 − x².'], y: ['disks', '∫<sub>0</sub><sup>4</sup> π(√(4 − y))² dy', y => PI * (4 - y), 'The strip is perpendicular and touches the axis: R = √(4 − y).'], V: '8π'}
];
CA.lab('compare-lab', {
  controls: [{type: 'select', key: 'p', label: 'Solid', value: '0', options: CP.map((c, i) => [String(i), c.t])}, {type: 'seg', key: 'm', label: 'Strips', value: 'x', options: [['x', 'vertical (dx)'], ['y', 'horizontal (dy)']]}, {type: 'range', key: 'n', label: 'Number of strips', min: 2, max: 30, step: 1, value: 8}],
  plot: {w: 560, h: 340, equal: true}, plotLabel: 'The region cut into vertical or horizontal strips', legend: [['green', 'the region'], ['orange', 'strips'], ['purple', 'axis of rotation', true]], readouts: [['m', 'each strip sweeps out'], ['i', 'integral'], ['S', 'sum of n pieces'], ['V', 'volume']]
}, (lab, st) => {
  const C = CP[+st.p], z = C[st.m], a = st.m === 'x' ? C.a : C.c, b = st.m === 'x' ? C.b : C.d, d = (b - a) / st.n, top = C.d + 0.5, P = lab.plane({xmin: -0.8, xmax: C.b + 0.8, ymin: -0.6, ymax: top});
  CA.shade(P, C.f, C.a, C.b, {g: C.g, color: 'green', fillOpacity: 0.2, samples: 240}); P.curve(C.f, {color: 'green', width: 3, from: C.a, to: C.b}).curve(C.g, {color: 'green', width: 3, from: C.a, to: C.b});
  for (let i = 0; i < st.n; i++) { const t0 = a + i * d, m = t0 + d / 2; P.poly(st.m === 'x' ? [[t0, C.g(m)], [t0 + d, C.g(m)], [t0 + d, C.f(m)], [t0, C.f(m)]] : [[C.l(m), t0], [C.r(m), t0], [C.r(m), t0 + d], [C.l(m), t0 + d]], {color: 'orange', fillOpacity: 0.3, width: 1.2}); }
  if (C.ax === 'y') P.vline(0, {color: 'purple', width: 2.6}); else P.hline(0, {color: 'purple', width: 2.6}); P.render();
  const S = CA.riemann(z[2], a, b, st.n, 'mid').sum;
  lab.read('m', z[0]); lab.read('i', z[1]); lab.read('S', num(S, 5)); lab.read('V', `${C.V} ≈ ${num(I(z[2], a, b), 5)}`); lab.out(`${z[3]} Switch the direction of the strips: the method changes, the volume does not.`, 'ca-correct');
});
CA.cards('method-cards', [
  {expr: 'Under y = x³ + x, 0 ≤ x ≤ 1, about the y-axis', correct: 2, why: 'You cannot easily solve y = x³ + x for x. V = ∫ 2πx(x³ + x) dx.'},
  {expr: 'Under y = x³ + x, 0 ≤ x ≤ 1, about the x-axis', correct: 0, why: 'Vertical strips are perpendicular to the axis and touch it: V = ∫ π(x³ + x)² dx.'},
  {expr: 'Between y = x² + 1 and y = x + 3, about the x-axis', correct: 1, why: 'Vertical strips with a gap below: R = x + 3, r = x² + 1.'},
  {expr: 'Between x = y² and x = y + 2, 0 ≤ y ≤ 2, about the x-axis', correct: 2, why: 'Horizontal strips are easy to describe and parallel to the x-axis: V = ∫ 2πy(y + 2 − y²) dy.'},
  {expr: 'Between x = √(sin y), 0 ≤ y ≤ π, and the y-axis, about the y-axis', correct: 0, why: 'Horizontal strips touch the axis: V = ∫ π sin y dy = 2π.'},
  {expr: 'Under y = (sin x)/x, 1 ≤ x ≤ 3, about the y-axis', correct: 2, why: 'The factor x cancels: V = ∫ 2π sin x dx.'}
], {options: ['disks', 'washers', 'shells']});

/* ---------- guided problems ---------- */
CA.guided('23', [
  {q: 'A thin shell has radius 3, height 5, and thickness 0.1. Its volume is about:', opts: ['3π', '4.5π', '1.5π', '30π'], correct: 0, hint: '2π · radius · height · thickness.', why: '2π(3)(5)(0.1) = 3π.', ref: {panel: 'unroll', what: 'the volume of one shell', body: '<p>Unrolled, the shell is a slab: 2πx long, h tall, Δx thick.</p>'}},
  {q: 'The region under y = x², 0 ≤ x ≤ 3, is rotated about the y-axis. The volume is:', opts: ['81π/2', '27π', '243π/5', '81π/4'], correct: 0, hint: '2π∫ x · x² dx.', why: '2π[x⁴/4]<sub>0</sub><sup>3</sup> = 2π · 81/4.', ref: {panel: 'shells', what: 'the shell method', body: '<p>V = ∫<sub>a</sub><sup>b</sup> 2πx f(x) dx.</p>'}},
  {q: 'The region under y = 1/x², 1 ≤ x ≤ e, is rotated about the y-axis. The volume is:', opts: ['2π', '2πe', 'π(1 − 1/e²)', 'π'], correct: 0, hint: 'x · 1/x² = 1/x.', why: '2π[ln x]<sub>1</sub><sup>e</sup> = 2π.'},
  {q: 'The region under y = sin(x²), 0 ≤ x ≤ √π, is rotated about the y-axis. The volume is:', opts: ['2π', 'π', '4π', '2π²'], correct: 0, hint: 'u = x², x dx = du/2.', why: 'π∫<sub>0</sub><sup>π</sup> sin u du = π · 2.'},
  {q: 'The region between x = 2y − y² and the y-axis is rotated about the x-axis. Which integral gives the volume?', opts: ['∫<sub>0</sub><sup>2</sup> 2πy(2y − y²) dy', '∫<sub>0</sub><sup>2</sup> π(2y − y²)² dy', '∫<sub>0</sub><sup>1</sup> 2πx(2x − x²) dx', '∫<sub>0</sub><sup>2</sup> 2π(2y − y²) dy'], correct: 0, hint: 'Horizontal strips are parallel to the x-axis.', why: 'Radius y, length 2y − y². The value is 8π/3.'},
  {q: 'For a strip at x with 0 ≤ x ≤ 2 rotated about the line x = 3, the radius is:', opts: ['3 − x', 'x − 3', 'x + 3', '3'], correct: 0, hint: 'A distance is never negative.', why: 'The axis is to the right of the region.', ref: {panel: 'axis', what: 'other axes', body: '<p>Radius = distance from the strip to the axis.</p>'}},
  {q: 'The region under y = x, 0 ≤ x ≤ 2, is rotated about x = −1. The volume is:', opts: ['28π/3', '16π/3', '4π', '14π/3'], correct: 0, hint: 'Radius x + 1, height x.', why: '2π∫<sub>0</sub><sup>2</sup> (x² + x) dx = 2π(8/3 + 2).'},
  {q: 'The region between y = 2x and y = x² is rotated about the y-axis. The volume is:', opts: ['8π/3', '4π/3', '64π/15', '16π/3'], correct: 0, hint: 'Height 2x − x² on [0, 2].', why: '2π∫<sub>0</sub><sup>2</sup> (2x² − x³) dx = 2π(16/3 − 4).'},
  {q: 'A vertical strip and a vertical axis of rotation produce:', opts: ['a shell', 'a disk', 'a washer', 'a cone'], correct: 0, hint: 'Parallel or perpendicular?', why: 'A strip parallel to the axis sweeps out a tube.', ref: {panel: 'which', what: 'choosing a method', body: '<p>Perpendicular strips give disks or washers; parallel strips give shells.</p>'}},
  {q: 'The region under y = x⁵ + 2x, 0 ≤ x ≤ 1, is rotated about the y-axis. The best method is:', opts: ['shells, because we cannot solve for x', 'washers, because there is a hole', 'disks, because the region touches the x-axis', 'none: the volume cannot be found'], correct: 0, hint: 'Try to solve y = x⁵ + 2x for x.', why: 'V = 2π∫<sub>0</sub><sup>1</sup> (x⁶ + 2x²) dx = 2π(1/7 + 2/3) = 34π/21.'}
]);
})();
