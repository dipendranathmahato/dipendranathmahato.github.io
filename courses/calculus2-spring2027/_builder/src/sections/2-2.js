/* Section 2.2 · Determining Volumes by Slicing — interactive activities */
(() => {
'use strict';
const {num, F} = CA, PI = Math.PI;
const I = (f, a, b) => CA.integrate(f, a, b, 2000);
const loop = (r, n = 40) => Array.from({length: n}, (_, i) => [r * Math.cos(2 * PI * i / n), r * Math.sin(2 * PI * i / n)]);
/* a slab: the outline q = [[u, v], …] pushed from x0 to x1; place(x, u, v) gives the point in space */
const slab = (S, x0, x1, q0, q1, place, o) => {
  const n = q0.length, A = q0.map(([u, v]) => place(x0, u, v)), B = q1.map(([u, v]) => place(x1, u, v));
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; S.face([A[i], A[j], B[j], B[i]], Object.assign({}, o, {edge: o.edge && n < 12})); }
  if (!o.open) { S.face(A, o); S.face(B, o); }
};

/* ---------- 01 · slicing ---------- */
const sq = s => [[-s / 2, -s / 2], [s / 2, -s / 2], [s / 2, s / 2], [-s / 2, s / 2]];
const SO = [
  {t: 'Square pyramid, base side 4, height 6', a: 0, b: 6, q: x => sq(2 * x / 3), A: x => 4 * x * x / 9, nm: x => `square, side 2x/3 = ${num(2 * x / 3, 3)}`, AT: '4x²/9', VT: '32', m: 2.2, top: 18, note: '⅓ · 16 · 6 = 32'},
  {t: 'Cone, base radius 3, height 6', a: 0, b: 6, q: x => loop(x / 2), A: x => PI * x * x / 4, nm: x => `disk, radius x/2 = ${num(x / 2, 3)}`, AT: 'πx²/4', VT: '18π', m: 3, top: 30, note: '⅓ · 9π · 6 = 18π'},
  {t: 'Ball of radius 3', a: -3, b: 3, q: x => loop(Math.sqrt(Math.max(0, 9 - x * x))), A: x => PI * (9 - x * x), nm: x => `disk, radius √(9 − x²) = ${num(Math.sqrt(9 - x * x), 3)}`, AT: 'π(9 − x²)', VT: '36π', m: 3, top: 32, note: '(4/3)π · 3³ = 36π'},
  {t: 'Twisted tower: squares of side 2 that turn along the axis', a: 0, b: 6, q: x => { const c = Math.cos(x * PI / 12), s = Math.sin(x * PI / 12); return sq(2).map(([u, v]) => [u * c - v * s, u * s + v * c]); }, A: () => 4, nm: () => 'square, side 2 (turned)', AT: '4', VT: '24', m: 1.5, top: 6, note: 'every slice has area 4, so turning the slices does not change the volume: 4 · 6 = 24'}
];
CA.solidLab('slice-lab', {
  cap3: 'The solid', cap2: 'Area of each slice',
  controls: [{type: 'select', key: 'p', label: 'Solid', value: '0', options: SO.map((s, i) => [String(i), s.t])}, {type: 'range', key: 'x', label: 'Slice at x =', min: 0, max: 6, step: 0.05, value: 4, fmt: v => num(v, 2)}, {type: 'range', key: 'n', label: 'Slices n (0 = smooth solid)', min: 0, max: 30, step: 1, value: 0}],
  view: {label: 'Solid cut perpendicular to the x-axis', yaw: -0.6, pitch: 0.35}, plot: {w: 440, h: 380, equal: false, yname: 'A(x)'}, plotLabel: 'Graph of the cross-sectional area A(x)',
  legend: [['orange', 'the slice at x'], ['blue', 'the solid; area under A(x)']], readouts: [['s', 'slice at x'], ['A', 'area A(x)'], ['R', 'sum of n slices'], ['V', 'volume ∫ A(x) dx']]
}, (lab, st, key) => {
  const S = SO[+st.p], pl = (x, u, v) => [x, v, u];
  if (key === null || key === 'p') CA.setRange(st, 'x', {min: S.a, max: S.b, step: 0.05, value: S.a + (S.b - S.a) * 0.65});
  const x = st.x, n = st.n, w = S.b - S.a, dx = n ? w / n : w / 36;
  lab.v3.scene(V => {
    V.axes({x: [S.a - 0.4, S.b + 0.9], y: [0, S.m + 0.5]});
    const N = n || 36;
    for (let i = 0; i < N; i++) { const x0 = S.a + i * dx, x1 = x0 + dx, m = (x0 + x1) / 2; if (n) slab(V, x0, x1, S.q(m), S.q(m), pl, {color: 'blue', alpha: 0.5, edge: true}); else slab(V, x0, x1, S.q(x0), S.q(x1), pl, {color: 'blue', alpha: 0.34, open: i > 0 && i < N - 1}); }
    const h = Math.min(0.09, w / 60), c = Math.max(S.a + 0.02, Math.min(S.b - 0.02, x)), g = S.q(c).map(([u, v]) => [u * 1.015, v * 1.015]); slab(V, c - h, c + h, g, g, pl, {color: 'orange', alpha: 0.97, edge: true});
  }, [S.a, S.b, -S.m, S.m, -S.m, S.m]);
  const P = lab.plane({xmin: S.a - w * 0.08, xmax: S.b + w * 0.08, ymin: -S.top * 0.06, ymax: S.top});
  if (n) CA.drawRects(P, CA.riemann(S.A, S.a, S.b, n, 'mid'), {color: 'blue', dots: false}); else CA.shade(P, S.A, S.a, S.b, {color: 'blue'});
  P.curve(S.A, {color: 'blue', width: 3, from: S.a, to: S.b}).seg(x, 0, x, S.A(x), {color: 'orange', width: 3.4}).point(x, S.A(x), {color: 'orange', r: 6}).render();
  lab.read('s', S.nm(x)); lab.read('A', `${S.AT} = ${num(S.A(x), 4)}`); lab.read('R', n ? num(CA.riemann(S.A, S.a, S.b, n, 'mid').sum, 5) : 'set n above 0'); lab.read('V', `${S.VT}${/π/.test(S.VT) ? ' ≈ ' + num(I(S.A, S.a, S.b), 4) : ''}`);
  lab.out(`The volume is the area under y = A(x). Check with geometry: ${S.note}.`, 'ca-correct');
});

/* ---------- 02 · base and shape ---------- */
const BA = [
  {t: 'under y = √x, 0 ≤ x ≤ 4', a: 0, b: 4, lo: () => 0, hi: Math.sqrt, wT: '√x', w2: '∫<sub>0</sub><sup>4</sup> x dx = 8', q: F(8), bd: [0, 4, 0, 2]},
  {t: 'the disk x² + y² ≤ 9', a: -3, b: 3, lo: x => -Math.sqrt(Math.max(0, 9 - x * x)), hi: x => Math.sqrt(Math.max(0, 9 - x * x)), wT: '2√(9 − x²)', w2: '∫<sub>−3</sub><sup>3</sup> 4(9 − x²) dx = 144', q: F(144), bd: [-3, 3, -3, 3]},
  {t: 'the triangle under y = 2 − x/2, 0 ≤ x ≤ 4', a: 0, b: 4, lo: () => 0, hi: x => 2 - x / 2, wT: '2 − x/2', w2: '∫<sub>0</sub><sup>4</sup> (2 − x/2)² dx = 16/3', q: F(16, 3), bd: [0, 4, 0, 2]},
  {t: 'between y = x² and y = 4', a: -2, b: 2, lo: x => x * x, hi: () => 4, wT: '4 − x²', w2: '∫<sub>−2</sub><sup>2</sup> (4 − x²)² dx = 512/15', q: F(512, 15), bd: [-2, 2, 0, 4]}
];
/* each shape: outline above a segment of length w (u along the base from 0 to w, v = height) */
const SH = {
  sq: {t: 'squares', q: w => [[0, 0], [w, 0], [w, w], [0, w]], c: 1, AT: 'w²', V: q => q.toString(), h: 1},
  semi: {t: 'semicircles', q: w => Array.from({length: 19}, (_, i) => [w / 2 - w / 2 * Math.cos(PI - PI * i / 18), w / 2 * Math.sin(PI * i / 18)]), c: PI / 8, AT: 'πw²/8', V: q => CA.piStr(q.div(8)), h: 0.5},
  eq: {t: 'equilateral triangles', q: w => [[0, 0], [w, 0], [w / 2, w * Math.sqrt(3) / 2]], c: Math.sqrt(3) / 4, AT: '√3 w²/4', V: q => { const k = q.div(4); return `${k.n === 1 ? '' : k.n}√3${k.d === 1 ? '' : '/' + k.d}`; }, h: 0.87},
  ri: {t: 'right isosceles triangles (leg w)', q: w => [[0, 0], [w, 0], [0, w]], c: 0.5, AT: 'w²/2', V: q => q.div(2).toString(), h: 1}
};
CA.solidLab('base-lab', {
  cap3: 'The solid', cap2: 'The base, seen from above',
  controls: [{type: 'select', key: 'b', label: 'Base', value: '0', options: BA.map((s, i) => [String(i), s.t])}, {type: 'select', key: 's', label: 'Slices are', value: 'sq', options: Object.entries(SH).map(([k, v]) => [k, v.t])}, {type: 'range', key: 'x', label: 'Slice at x =', min: 0, max: 4, step: 0.05, value: 2.5, fmt: v => num(v, 2)}, {type: 'range', key: 'n', label: 'Slices n (0 = smooth solid)', min: 0, max: 30, step: 1, value: 14}],
  view: {label: 'Solid standing on a flat base', yaw: -0.5, pitch: 0.5}, plot: {w: 440, h: 380, equal: true}, plotLabel: 'The base region with the width at x',
  legend: [['green', 'the base'], ['blue', 'the solid'], ['orange', 'the slice at x']], readouts: [['w', 'width w at x'], ['A', 'area of the slice'], ['q', '∫ w² dx'], ['V', 'volume']]
}, (lab, st, key) => {
  const B = BA[+st.b], H = SH[st.s], W = x => B.hi(x) - B.lo(x);
  if (key === null || key === 'b') CA.setRange(st, 'x', {min: B.a, max: B.b, step: 0.05, value: B.a + (B.b - B.a) * 0.62});
  const x = st.x, n = st.n || 40, dx = (B.b - B.a) / n, mw = Math.max(...Array.from({length: 41}, (_, i) => W(B.a + (B.b - B.a) * i / 40)));
  const pl = (X, u, v) => [X, v, -u], out = (m, k = 1) => { const w = W(m); return H.q(w).map(([u, v]) => [B.lo(m) + u, v * k]); };
  lab.v3.scene(V => {
    V.axes({x: [Math.min(0, B.a) - 0.3, B.b + 0.8], z: [Math.max(0, -B.bd[2]) + 0.2, -(B.bd[3] + 0.7)], names: {z: 'y', y: '·'}});
    CA.strips(B.lo, B.hi, B.a, B.b, 30).forEach(q => V.face(q.map(([X, Y]) => [X, 0, -Y]), {color: 'green', alpha: 0.5, flat: true, bias: -0.03}));
    for (let i = 0; i < n; i++) { const x0 = B.a + i * dx, m = x0 + dx / 2; if (st.n) slab(V, x0 + dx * 0.04, x0 + dx * 0.96, out(m), out(m), pl, {color: 'blue', alpha: 0.42, edge: true}); else slab(V, x0, x0 + dx, out(x0), out(x0 + dx), pl, {color: 'blue', alpha: 0.32, open: i > 0 && i < n - 1}); }
    const c = Math.max(B.a + 0.02, Math.min(B.b - 0.02, x)); slab(V, c - 0.035, c + 0.035, out(c), out(c), pl, {color: 'orange', alpha: 0.98, edge: true});
  }, [B.a, B.b, 0, mw * H.h, -B.bd[3], -B.bd[2]]);
  const P = lab.plane({xmin: B.bd[0] - 0.6, xmax: B.bd[1] + 0.6, ymin: B.bd[2] - 0.6, ymax: B.bd[3] + 0.6});
  CA.shade(P, B.hi, B.a, B.b, {g: B.lo, color: 'green', fillOpacity: 0.25, samples: 300}); P.curve(B.hi, {color: 'green', width: 3, from: B.a, to: B.b}).curve(B.lo, {color: 'green', width: 3, from: B.a, to: B.b});
  P.seg(x, B.lo(x), x, B.hi(x), {color: 'orange', width: 4}).label(x, (B.lo(x) + B.hi(x)) / 2, 'w', {color: 'orange', dy: 4}).render();
  const vt = H.V(B.q), v = B.q.v * H.c;
  lab.read('w', `${B.wT} = ${num(W(x), 4)}`); lab.read('A', `${H.AT} = ${num(H.c * W(x) ** 2, 4)}`); lab.read('q', B.w2); lab.read('V', `${vt}${/[π√/]/.test(vt) ? ' ≈ ' + num(v, 4) : ''}`);
  lab.out('Changing the shape of the slices only changes the constant in front of w². The integral of w² depends on the base alone.');
});

/* ---------- 03 · disks ---------- */
/* dir 'x': y = f(x) about the x-axis; dir 'y': x = f(y) about the y-axis */
const DK = [
  {t: 'y = √x on [0, 4], about the x-axis', dir: 'x', f: Math.sqrt, a: 0, b: 4, RT: '√x', VT: '8π', m: 2},
  {t: 'y = 2 + sin x on [0, 2π], about the x-axis (a vase)', dir: 'x', f: x => 2 + Math.sin(x), a: 0, b: 2 * PI, RT: '2 + sin x', VT: '9π²', m: 3},
  {t: 'y = 2e^(−x/4) on [0, 4], about the x-axis', dir: 'x', f: x => 2 * Math.exp(-x / 4), a: 0, b: 4, RT: '2e<sup>−x/4</sup>', VT: '8π(1 − e<sup>−2</sup>)', m: 2},
  {t: 'x = 2 − y²/2 on 0 ≤ y ≤ 2, about the y-axis', dir: 'y', f: y => 2 - y * y / 2, a: 0, b: 2, RT: '2 − y²/2', VT: '64π/15', m: 2},
  {t: 'x = √y on 0 ≤ y ≤ 4, about the y-axis (a bowl)', dir: 'y', f: Math.sqrt, a: 0, b: 4, RT: '√y', VT: '8π', m: 2}
];
const diskLab = CA.solidLab('disk-lab', {
  cap3: 'The solid', cap2: 'The region that turns',
  controls: [{type: 'select', key: 'p', label: 'Region and axis', value: '0', options: DK.map((s, i) => [String(i), s.t])}, {type: 'seg', key: 'm', label: 'Show', value: 'spin', options: [['spin', 'the region spinning'], ['disks', 'n disks']]}, {type: 'range', key: 'th', label: 'Turned through', min: 0, max: 360, step: 5, value: 235, fmt: v => v + '°'}, {type: 'range', key: 'n', label: 'Disks n =', min: 1, max: 30, step: 1, value: 8}, {type: 'range', key: 's', label: 'One disk at', min: 0, max: 4, step: 0.05, value: 2.5, fmt: v => num(v, 2)}],
  view: {label: 'Solid of revolution', yaw: -0.5, pitch: 0.3}, plot: {w: 440, h: 380, equal: true}, plotLabel: 'Region under the curve with one strip',
  legend: [['green', 'the region'], ['blue', 'the solid'], ['orange', 'one strip and its disk'], ['purple', 'axis of rotation', true]], readouts: [['R', 'radius R'], ['A', 'disk area πR²'], ['S', 'sum of n disks'], ['V', 'volume']]
}, (lab, st, key) => {
  const D = DK[+st.p], v = D.dir, ax = {dir: v, at: 0}, w = D.b - D.a, pt = (t, r) => v === 'x' ? [t, r] : [r, t];
  if (key === null || key === 'p') CA.setRange(st, 's', {min: D.a, max: D.b, step: 0.05, value: D.a + w * 0.62});
  if (key === 'th') st.set('m', 'spin', true); if (key === 'n') st.set('m', 'disks', true);
  const s = st.s, n = st.n, dt = w / n, th = st.th * PI / 180;
  const strips = CA.strips(() => 0, D.f, D.a, D.b, 26).map(q => q.map(([t, r]) => pt(t, r)));
  const box = v === 'x' ? [Math.min(0, D.a), D.b, -D.m, D.m, -D.m, D.m] : [-D.m, D.m, Math.min(0, D.a), D.b, -D.m, D.m];
  lab.v3.scene(V => {
    V.axes(v === 'x' ? {x: [-0.4, D.b + 0.9], y: [0, D.m + 0.6]} : {x: [0, D.m + 0.7], y: [-0.3, D.b + 0.7]}); V.axisLine(ax, D.a - 0.5, D.b + 0.7);
    const rc = (t0, t1, r) => v === 'x' ? [t0, t1, 0, r] : [0, r, t0, t1];
    if (st.m === 'spin') {
      if (th > 0) V.sweep(ax, CA.path(D.f, D.a, D.b, 26).map(([t, r]) => pt(t, r)), 0, th, {color: 'blue', alpha: 0.5});
      V.flap(ax, strips, 0, {color: 'green', alpha: 0.75}); if (th > 0 && st.th < 360) V.flap(ax, strips, th, {color: 'green', alpha: 0.6});
      if (st.th === 360) [D.a, D.b].forEach(e => { if (D.f(e) > 1e-6) V.sweep(ax, [pt(e, 0), pt(e, D.f(e))], 0, 2 * PI, {color: 'blue', alpha: 0.5}); });
      const h = 0.045; V.ring(ax, ...rc(Math.max(D.a, s - h), Math.min(D.b, s + h), Math.max(0.02, D.f(s) * 1.012)), {color: 'orange', alpha: 0.95, to: th > 0 ? th : 0.02});
    } else for (let i = 0; i < n; i++) { const t0 = D.a + i * dt, m = t0 + dt / 2, on = s >= t0 - 1e-9 && s <= t0 + dt + 1e-9; V.ring(ax, ...rc(t0 + dt * 0.03, t0 + dt * 0.97, D.f(m)), {color: on ? 'orange' : 'blue', alpha: on ? 0.95 : 0.6, n: 36}); }
  }, box);
  const P = lab.plane(v === 'x' ? {xmin: -0.6, xmax: D.b + 0.6, ymin: -0.8, ymax: D.m + 0.9} : {xmin: -0.8, xmax: D.m + 0.9, ymin: -0.6, ymax: D.b + 0.6});
  strips.forEach(q => P.poly(q, {color: 'green', fillOpacity: 0.25, stroke: false}));
  if (v === 'x') P.curve(D.f, {color: 'green', width: 3, from: D.a, to: D.b}).hline(0, {color: 'purple', width: 2.2}); else P.param(D.f, t => t, D.a, D.b, {color: 'green', width: 3}).vline(0, {color: 'purple', width: 2.2});
  if (st.m === 'disks') for (let i = 0; i < n; i++) { const t0 = D.a + i * dt, r = D.f(t0 + dt / 2); P.poly([pt(t0, 0), pt(t0 + dt, 0), pt(t0 + dt, r), pt(t0, r)], {color: 'blue', fillOpacity: 0.12, width: 1}); }
  P.poly([pt(s - 0.04, 0), pt(s + 0.04, 0), pt(s + 0.04, D.f(s)), pt(s - 0.04, D.f(s))], {color: 'orange', fillOpacity: 0.85, width: 1}).label(...pt(s, D.f(s) / 2), 'R', {color: 'orange', dx: v === 'x' ? 9 : 0, dy: v === 'x' ? 4 : -9}).render();
  const A = t => PI * D.f(t) ** 2, V = I(A, D.a, D.b);
  lab.read('R', `${D.RT} = ${num(D.f(s), 4)}`); lab.read('A', num(A(s), 4)); lab.read('S', num(CA.riemann(A, D.a, D.b, n, 'mid').sum, 5)); lab.read('V', `${D.VT} ≈ ${num(V, 5)}`);
  lab.out(`V = ∫ π(${D.RT})² d${v}. The strip is perpendicular to the axis of rotation, so its thickness is d${v}. ${st.m === 'disks' ? CA.gapNote(CA.riemann(A, D.a, D.b, n, 'mid').sum, V, n, 'disk') : ''}`);
});
CA.play(diskLab, 'th');
CA.stepLab('disk-steps', [
  {t: 'y = 1 + x²/4 on [0, 2], about the x-axis', res: '56π/15', steps: [['Slice', 'a disk of radius R = 1 + x²/4, thickness dx'], ['Set up', 'V = π∫<sub>0</sub><sup>2</sup> (1 + x²/4)² dx'], ['Expand', '(1 + x²/4)² = 1 + x²/2 + x⁴/16'], ['Antiderivative', 'π[x + x³/6 + x⁵/80]<sub>0</sub><sup>2</sup>'], ['Evaluate', 'π(2 + 8/6 + 32/80) = π(2 + 4/3 + 2/5)'], ['Result', '56π/15 ≈ 11.73']]},
  {t: 'y = 2 + sin x on [0, 2π], about the x-axis', res: '9π²', steps: [['Set up', 'V = π∫<sub>0</sub><sup>2π</sup> (2 + sin x)² dx'], ['Expand', '4 + 4 sin x + sin²x'], ['Use sin²x = (1 − cos 2x)/2', '4 + 4 sin x + 1/2 − (cos 2x)/2'], ['Antiderivative', 'π[(9/2)x − 4 cos x − (sin 2x)/4]<sub>0</sub><sup>2π</sup>'], ['Evaluate', 'the cosine and sine terms return to the same value, leaving π · (9/2) · 2π'], ['Result', '9π² ≈ 88.83']]},
  {t: 'Region between x = 2 − y²/2 and the y-axis, 0 ≤ y ≤ 2, about the y-axis', res: '64π/15', steps: [['Slice', 'horizontal disks: radius R = 2 − y²/2, thickness dy'], ['Set up', 'V = π∫<sub>0</sub><sup>2</sup> (2 − y²/2)² dy'], ['Expand', '4 − 2y² + y⁴/4'], ['Antiderivative', 'π[4y − 2y³/3 + y⁵/20]<sub>0</sub><sup>2</sup>'], ['Evaluate', 'π(8 − 16/3 + 8/5)'], ['Result', '64π/15 ≈ 13.40']]},
  {t: 'y = 6 − x² on [0, 2], about the x-axis', res: '232π/5', steps: [['Slice', 'R = 6 − x²'], ['Set up', 'V = π∫<sub>0</sub><sup>2</sup> (36 − 12x² + x⁴) dx'], ['Antiderivative', 'π[36x − 4x³ + x⁵/5]<sub>0</sub><sup>2</sup>'], ['Evaluate', 'π(72 − 32 + 32/5) = π · 232/5'], ['Result', '232π/5 ≈ 145.8']]}
]);

/* ---------- 04 · washers ---------- */
/* V(k) for the axis y = k outside the region: π|∫(f² − g²) − 2k∫(f − g)|; c2, c1 are those two integrals */
const WS = [
  {t: 'y = √x and y = x/2, 0 ≤ x ≤ 4', f: Math.sqrt, g: x => x / 2, fT: '√x', gT: 'x/2', a: 0, b: 4, c2: F(8, 3), c1: F(4, 3), lo: 0, hi: 2, win: [-0.6, 4.6]},
  {t: 'y = 4 − x² and y = 2 − x, −1 ≤ x ≤ 2', f: x => 4 - x * x, g: x => 2 - x, fT: '4 − x²', gT: '2 − x', a: -1, b: 2, c2: F(108, 5), c1: F(9, 2), lo: 0, hi: 4, win: [-2, 3]},
  {t: 'y = 3 and y = 1 + x²/2, −2 ≤ x ≤ 2', f: () => 3, g: x => 1 + x * x / 2, fT: '3', gT: '1 + x²/2', a: -2, b: 2, c2: F(352, 15), c1: F(16, 3), lo: 1, hi: 3, win: [-3, 3]}
];
const kT = k => k === 0 ? 'the x-axis' : `y = ${num(k, 2)}`;
const minus = (T, k) => k === 0 ? T : k > 0 ? `${T} − ${num(k, 2)}` : `${T} + ${num(-k, 2)}`;
const washLab = CA.solidLab('washer-lab', {
  cap3: 'The solid', cap2: 'The region and the axis',
  controls: [{type: 'select', key: 'p', label: 'Region between', value: '0', options: WS.map((s, i) => [String(i), s.t])}, {type: 'range', key: 'k', label: 'Axis of rotation y =', min: -3, max: 6, step: 0.5, value: 0, fmt: v => num(v, 1)}, {type: 'range', key: 'x', label: 'Washer at x =', min: 0, max: 4, step: 0.05, value: 1.5, fmt: v => num(v, 2)}, {type: 'range', key: 'th', label: 'Turned through', min: 0, max: 360, step: 5, value: 230, fmt: v => v + '°'}],
  view: {label: 'Solid with a hole', yaw: -0.65, pitch: 0.28}, plot: {w: 440, h: 380, equal: true}, plotLabel: 'Region between two curves with the axis of rotation',
  legend: [['blue', 'far curve and radius R'], ['red', 'near curve and radius r'], ['orange', 'one washer'], ['purple', 'axis of rotation', true]], readouts: [['R', 'R (far)'], ['r', 'r (near)'], ['A', 'washer area π(R² − r²)'], ['V', 'volume'], ['bad', 'wrong setup π∫(R − r)² dx']]
}, (lab, st, key) => {
  const W = WS[+st.p], k = st.k;
  if (key === null || key === 'p') CA.setRange(st, 'x', {min: W.a, max: W.b, step: 0.05, value: W.a + (W.b - W.a) * 0.4});
  const x = st.x, ax = {dir: 'x', at: k}, th = st.th * PI / 180, cuts = k > W.lo + 1e-9 && k < W.hi - 1e-9, below = k <= W.lo + 1e-9;
  const far = below ? W.f : W.g, near = below ? W.g : W.f, m = Math.max(Math.abs(W.hi - k), Math.abs(W.lo - k)), q = CA.strips(W.g, W.f, W.a, W.b, 26);
  lab.v3.scene(V => {
    V.axes({x: [Math.min(0, W.a) - 0.4, W.b + 0.9], y: [Math.min(0, k), Math.max(W.hi, k) + 0.6]}); V.axisLine(ax, W.a - 0.6, W.b + 0.8);
    V.flap(ax, q, 0, {color: 'green', alpha: 0.7}); if (cuts || th === 0) return;
    V.sweep(ax, CA.path(far, W.a, W.b, 24), 0, th, {color: 'blue', alpha: 0.42}); V.sweep(ax, CA.path(near, W.a, W.b, 24), 0, th, {color: 'red', alpha: 0.5});
    if (st.th < 360) V.flap(ax, q, th, {color: 'green', alpha: 0.6}); const lo = Math.min(W.f(x), W.g(x)), hi = Math.max(W.f(x), W.g(x)); if (hi - lo > 0.01) V.ring(ax, x - 0.05, x + 0.05, lo, hi, {color: 'orange', alpha: 0.96, to: th});
  }, [W.a, W.b, k - m, k + m, -m, m]);
  const lo = Math.min(k, 0, W.lo) - 0.6, hi = Math.max(k, W.hi) + 0.7, P = lab.plane({xmin: W.win[0], xmax: W.win[1], ymin: lo, ymax: hi}), y1 = far(x), y0 = near(x);
  CA.shade(P, W.f, W.a, W.b, {g: W.g, color: 'green', fillOpacity: 0.25, samples: 240}); P.curve(far, {color: 'blue', width: 3}).curve(near, {color: 'red', width: 3}).hline(k, {color: 'purple', width: 2.4});
  if (!cuts) { P.poly([[x - 0.05, y0], [x + 0.05, y0], [x + 0.05, y1], [x - 0.05, y1]], {color: 'orange', fillOpacity: 0.85, width: 1}); P.seg(x + 0.16, k, x + 0.16, y1, {color: 'blue', width: 2, arrow: true}).label(x + 0.16, (k + y1) / 2, 'R', {color: 'blue', dy: 4}); if (Math.abs(y0 - k) > 0.05) P.seg(x - 0.16, k, x - 0.16, y0, {color: 'red', width: 2, arrow: true}).label(x - 0.16, (k + y0) / 2, 'r', {color: '#d63d28', anchor: 'end', dy: 4}); }
  P.render();
  if (cuts) { ['R', 'r', 'A', 'V', 'bad'].forEach(c => lab.read(c, '—')); lab.out(`The line y = ${num(k, 1)} runs through the range of the region, so “far” and “near” change from place to place and one washer formula is not enough. Move the axis to y ≤ ${W.lo} or y ≥ ${W.hi}.`, 'ca-incorrect'); return; }
  const R = Math.abs(y1 - k), r = Math.abs(y0 - k), rt = (T, c) => below ? minus(T, k) : `${num(k, 1)} − (${T})`, V = W.c2.sub(W.c1.mul(F(Math.round(4 * k), 2))), av = V.v < 0 ? F(0).sub(V) : V, bad = PI * I(t => (W.f(t) - W.g(t)) ** 2, W.a, W.b);
  lab.read('R', `${rt(below ? W.fT : W.gT)} = ${num(R, 3)}`); lab.read('r', `${rt(below ? W.gT : W.fT)} = ${num(r, 3)}`); lab.read('A', num(PI * (R * R - r * r), 4)); lab.read('V', `${CA.piStr(av)} ≈ ${num(PI * av.v, 4)}`); lab.read('bad', `${num(bad, 4)} (too small)`);
  lab.out(`About ${kT(k)}: V = π∫ [(${rt(below ? W.fT : W.gT)})² − (${rt(below ? W.gT : W.fT)})²] dx. ${below ? 'The axis is below the region, so the upper curve is the far one.' : 'The axis is above the region, so the lower curve is the far one.'}`);
});
CA.play(washLab, 'th');
CA.stepLab('washer-steps', [
  {t: 'y = 4 − x² and y = 2 − x about the x-axis', res: '108π/5', steps: [['Where do the curves meet?', '4 − x² = 2 − x ⇒ (x + 1)(x − 2) = 0 ⇒ x = −1, 2'], ['Far and near', 'R = 4 − x², r = 2 − x'], ['Set up', 'V = π∫<sub>−1</sub><sup>2</sup> [(4 − x²)² − (2 − x)²] dx'], ['Expand', '(16 − 8x² + x⁴) − (4 − 4x + x²) = 12 + 4x − 9x² + x⁴'], ['Antiderivative', 'π[12x + 2x² − 3x³ + x⁵/5]<sub>−1</sub><sup>2</sup>'], ['Evaluate', 'π(72/5 − (−36/5))'], ['Result', '108π/5 ≈ 67.86']]},
  {t: 'y = √x and y = x/2 about the line y = −1', res: '16π/3', steps: [['Distances from y = −1', 'R = √x − (−1) = √x + 1, r = x/2 + 1'], ['Set up', 'V = π∫<sub>0</sub><sup>4</sup> [(√x + 1)² − (x/2 + 1)²] dx'], ['Expand', '(x + 2√x + 1) − (x²/4 + x + 1) = 2√x − x²/4'], ['Antiderivative', 'π[(4/3)x<sup>3/2</sup> − x³/12]<sub>0</sub><sup>4</sup>'], ['Evaluate', 'π(32/3 − 16/3)'], ['Result', '16π/3 ≈ 16.76']]},
  {t: 'y = √x and y = x/2 about the line y = 2', res: '8π/3', steps: [['The axis is above the region', 'the lower curve is now the far one'], ['Distances from y = 2', 'R = 2 − x/2, r = 2 − √x'], ['Set up', 'V = π∫<sub>0</sub><sup>4</sup> [(2 − x/2)² − (2 − √x)²] dx'], ['Expand', '(4 − 2x + x²/4) − (4 − 4√x + x) = −3x + x²/4 + 4√x'], ['Antiderivative', 'π[−3x²/2 + x³/12 + (8/3)x<sup>3/2</sup>]<sub>0</sub><sup>4</sup>'], ['Evaluate', 'π(−24 + 16/3 + 64/3)'], ['Result', '8π/3 ≈ 8.38']]},
  {t: 'y = √x and y = x/2 about the y-axis', res: '64π/15', steps: [['Horizontal washers', 'write the curves as x = y² (near the axis) and x = 2y (far), 0 ≤ y ≤ 2'], ['Set up', 'V = π∫<sub>0</sub><sup>2</sup> [(2y)² − (y²)²] dy'], ['Antiderivative', 'π[4y³/3 − y⁵/5]<sub>0</sub><sup>2</sup>'], ['Evaluate', 'π(32/3 − 32/5)'], ['Result', '64π/15 ≈ 13.40']]}
]);
CA.cards('radii-cards', [
  {expr: 'About the x-axis', options: ['R = √x, r = x/2', 'R = x/2, r = √x', 'R = √x − x/2, r = 0'], correct: 0, why: '√x is above x/2 on (0, 4), so it is farther from y = 0.'},
  {expr: 'About y = −3', options: ['R = √x + 3, r = x/2 + 3', 'R = √x − 3, r = x/2 − 3', 'R = 3 − √x, r = 3 − x/2'], correct: 0, why: 'distance from −3 up to y is y − (−3) = y + 3.'},
  {expr: 'About y = 5', options: ['R = 5 − x/2, r = 5 − √x', 'R = 5 − √x, r = 5 − x/2', 'R = √x − 5, r = x/2 − 5'], correct: 0, why: 'from above, the lower curve x/2 is the far one.'},
  {expr: 'About the y-axis (washers)', options: ['R = 2y, r = y²', 'R = y², r = 2y', 'R = √x, r = x/2'], correct: 0, why: 'horizontal washers use x as a function of y; for 0 &lt; y &lt; 2, 2y &gt; y².'}
]);

/* ---------- guided problems ---------- */
CA.guided('22', [
  {q: 'A solid runs from x = 0 to x = 2, and its slice at x has area 3x² + 1. Its volume is:', opts: ['10', '13', '12', '8'], correct: 0, hint: 'V = ∫ A(x) dx.', why: '[x³ + x]<sub>0</sub><sup>2</sup> = 8 + 2.', ref: {panel: 'slicing', what: 'volume by slicing', body: '<p>V = ∫<sub>a</sub><sup>b</sup> A(x) dx.</p>'}},
  {q: 'A pyramid of height 9 has a square base of side 3. With x measured from the tip, the slice at x has area:', opts: ['x²/9', 'x²/3', '9x²', '3x'], correct: 0, hint: 'Similar triangles: s/x = 3/9.', why: 's = x/3, so A = x²/9. (Then V = 27.)'},
  {q: 'The base is the region under y = 3 − x, 0 ≤ x ≤ 3. Slices perpendicular to the x-axis are squares. The volume is:', opts: ['9', '27', '9/2', '18'], correct: 0, hint: 'w = 3 − x and A = w².', why: '∫<sub>0</sub><sup>3</sup> (3 − x)² dx = 27/3.', ref: {panel: 'base', what: 'solids built on a base', body: '<p>The width w(x) of the base is one side of the slice.</p>'}},
  {q: 'Same base, y = 3 − x on [0, 3], but the slices are semicircles with diameter on the base. The volume is:', opts: ['9π/8', '9π/2', '9π', '9π/4'], correct: 0, hint: 'A = πw²/8.', why: '(π/8) · 9.'},
  {q: 'Rotate the region under y = 3x, 0 ≤ x ≤ 2, about the x-axis. The volume is:', opts: ['24π', '6π', '12π', '36π'], correct: 0, hint: 'π∫ 9x² dx.', why: 'π[3x³]<sub>0</sub><sup>2</sup> = 24π, a cone of radius 6 and height 2.', ref: {panel: 'disk', what: 'the disk method', body: '<p>V = ∫<sub>a</sub><sup>b</sup> π[f(x)]² dx.</p>'}},
  {q: 'Rotate the region under y = eˣ, 0 ≤ x ≤ 1, about the x-axis. The volume is:', opts: ['π(e² − 1)/2', 'π(e − 1)²', 'π(e² − 1)', 'πe²/2'], correct: 0, hint: '(eˣ)² = e<sup>2x</sup>.', why: 'π[e<sup>2x</sup>/2]<sub>0</sub><sup>1</sup>.'},
  {q: 'The region between x = 3√y and the y-axis, 0 ≤ y ≤ 2, is rotated about the y-axis. Which integral gives the volume?', opts: ['π∫<sub>0</sub><sup>2</sup> 9y dy', 'π∫<sub>0</sub><sup>2</sup> 3√y dy', 'π∫<sub>0</sub><sup>2</sup> 9x² dx', '2π∫<sub>0</sub><sup>2</sup> 9y dy'], correct: 0, hint: 'Horizontal disks, radius 3√y.', why: '(3√y)² = 9y. The value is 18π.'},
  {q: 'The region between y = x and y = x² is rotated about the x-axis. The volume is:', opts: ['2π/15', 'π/6', 'π/30', '8π/15'], correct: 0, hint: 'R = x, r = x² on [0, 1].', why: 'π(1/3 − 1/5). The wrong setup (R − r)² would give π/30.', ref: {panel: 'washer', what: 'the washer method', body: '<p>V = ∫<sub>a</sub><sup>b</sup> π(R² − r²) dx.</p>'}},
  {q: 'The region between y = x and y = x² is rotated about y = −2. The radii are:', opts: ['R = x + 2, r = x² + 2', 'R = x − 2, r = x² − 2', 'R = x² + 2, r = x + 2', 'R = 2 − x², r = 2 − x'], correct: 0, hint: 'Distance from −2 up to each curve.', why: 'x ≥ x² on [0, 1], so y = x is farther away.'},
  {q: 'The region between y = x and y = x² is rotated about y = 1. The radii are:', opts: ['R = 1 − x², r = 1 − x', 'R = 1 − x, r = 1 − x²', 'R = x − 1, r = x² − 1', 'R = 1 + x, r = 1 + x²'], correct: 0, hint: 'The axis is above the region.', why: 'The lower curve y = x² is farther from y = 1.'}
]);
})();
