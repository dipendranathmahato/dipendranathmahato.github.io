/* Calculus II — small 3D drawing library for solids, slices, shells, and surfaces of revolution.
   No external code: an orthographic view on a canvas that students can turn by dragging.
   World axes: x to the right, y up, z toward the viewer. Loaded after calc-core.js on the Chapter 2 pages. */
(() => {
'use strict';
const CA = window.CA, PI = Math.PI;
const NAMES = ['orange', 'blue', 'green', 'purple', 'gray', 'text', 'axis', 'bg'];
const toRGB = c => { c = c.trim(); if (c[0] === '#') { if (c.length === 4) c = '#' + [...c.slice(1)].map(h => h + h).join(''); return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); } return (c.match(/\d+/g) || [128, 128, 128]).slice(0, 3).map(Number); };
const VIEWS = [];

class View3 {
  /* host: element; o: {label, h, yaw, pitch, bounds:[x0,x1,y0,y1,z0,z1]} */
  constructor(host, o = {}) {
    this.host = host; this.o = Object.assign({h: 360, yaw: -0.55, pitch: 0.42}, o);
    host.classList.add('ca-v3');
    host.innerHTML = `<canvas role="img" tabindex="0" aria-label="${CA.esc(this.o.label || 'Solid in three dimensions')}"></canvas><div class="ca-plot-tools" role="toolbar" aria-label="Turn the solid"><span class="ca-pt-group"><button type="button" data-a="l" aria-label="Turn left" title="Turn left">↺</button><button type="button" data-a="r" aria-label="Turn right" title="Turn right">↻</button></span><span class="ca-pt-group"><button type="button" data-a="u" aria-label="Tilt up" title="Tilt up">↑</button><button type="button" data-a="d" aria-label="Tilt down" title="Tilt down">↓</button></span><button type="button" class="ca-pt-reset" data-a="0">Reset view</button><span class="ca-pt-note"><i aria-hidden="true" class="fa-regular fa-hand"></i> Drag the picture to turn it.</span></div>`;
    this.cv = host.querySelector('canvas'); this.g = this.cv.getContext('2d');
    this.yaw = this.o.yaw; this.pitch = this.o.pitch; this.fn = null; this.bounds = this.o.bounds || [-1, 1, -1, 1, -1, 1];
    const turn = (dy, dp) => { this.yaw += dy; this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch + dp)); this.paint(); };
    host.querySelector('.ca-plot-tools').addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (!a) return; if (a === 'l') turn(-0.26, 0); if (a === 'r') turn(0.26, 0); if (a === 'u') turn(0, 0.2); if (a === 'd') turn(0, -0.2); if (a === '0') { this.yaw = this.o.yaw; this.pitch = this.o.pitch; this.paint(); } });
    this.cv.addEventListener('keydown', e => { const k = {ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1]}[e.key]; if (k) { e.preventDefault(); turn(...k); } });
    let last = null;
    this.cv.addEventListener('pointerdown', e => { last = [e.clientX, e.clientY]; try { this.cv.setPointerCapture(e.pointerId); } catch (_) {} });
    this.cv.addEventListener('pointermove', e => { if (!last) return; const dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; turn(dx * 0.011, e.pointerType === 'touch' ? 0 : dy * 0.009); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => this.cv.addEventListener(t, () => { last = null; }));
    VIEWS.push(this);
    if (window.ResizeObserver) new ResizeObserver(() => { if (this.cv.clientWidth !== this._w) this.paint(); }).observe(this.cv);
  }
  colors() { const s = getComputedStyle(this.cv); this.C = {red: [214, 61, 40]}; NAMES.forEach(n => { this.C[n] = toRGB(s.getPropertyValue('--cp-' + n) || '#888'); }); }
  /* fn(view) adds faces and lines; bounds keep the scale steady while sliders move */
  scene(fn, bounds) { this.fn = fn; if (bounds) this.bounds = bounds; this.paint(); return this; }
  rot([x, y, z]) { const [cx, cy, cz] = this.ctr; x -= cx; y -= cy; z -= cz; const X = x * this.cyw + z * this.syw, Z = -x * this.syw + z * this.cyw; return [X, y * this.cp - Z * this.sp, y * this.sp + Z * this.cp]; }
  px(r) { return [this.W / 2 + r[0] * this.k, this.H / 2 - r[1] * this.k]; }
  /* ---- primitives ---- */
  face(pts, o = {}) { // any planar polygon, given as a list of [x, y, z]
    const R = pts.map(p => this.rot(p)); let d = 0; R.forEach(r => { d += r[2]; }); d = d / R.length + (o.bias || 0);
    const a = R[0], b = R[1], c = R[R.length > 3 ? 3 : 2], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const m = Math.hypot(...n) || 1;
    const lit = Math.abs(n[0] * 0.32 + n[1] * 0.52 + n[2] * 0.79) / m;
    this.items.push({d, k: 'f', P: R.map(r => this.px(r)), c: o.color || 'orange', a: o.alpha ?? 0.9, s: o.flat ? 1 : 0.64 + 0.42 * lit, e: o.edge, ew: o.edgeWidth}); return this;
  }
  line(pts, o = {}) { // polyline; pieces are depth-sorted unless o.top
    for (let i = 0; i + 1 < pts.length; i++) { const a = this.rot(pts[i]), b = this.rot(pts[i + 1]); this.items.push({d: o.top ? 1e6 : (a[2] + b[2]) / 2 + (o.bias ?? 0.02 * this.R), k: 'l', P: [this.px(a), this.px(b)], c: o.color || 'text', a: o.alpha ?? 1, w: o.width || 2, dash: o.dash}); } return this;
  }
  text(p, t, o = {}) { const r = this.rot(p); this.items.push({d: 2e6, k: 't', P: this.px(r), t, c: o.color || 'text', dx: o.dx || 0, dy: o.dy || 0, size: o.size || 13, al: o.align || 'center'}); return this; }
  dot(p, o = {}) { const r = this.rot(p); this.items.push({d: 1.5e6, k: 'd', P: this.px(r), c: o.color || 'orange', r: o.r || 4}); return this; }
  cut(a, b, n) { return Array.from({length: n + 1}, (_, i) => a.map((v, j) => v + (b[j] - v) * i / n)); }
  axes({x, y, z, names = {}} = {}) {
    const g = {color: 'axis', width: 1.4, alpha: 0.9};
    const one = (r, f, nm) => { if (!r) return; this.line(this.cut(f(r[0]), f(r[1]), 14), g); this.text(f(r[1]), nm, {dx: 9, dy: -7, size: 13}); const st = CA.Plane.nice(r[1] - r[0], 4.5); for (let t = Math.ceil(r[0] / st) * st; t < r[1] - st * 0.35; t += st) if (Math.abs(t) > 1e-9) { const p = f(t), q = p.slice(); this.line([p, p.map((v, i) => v + (i === (nm === (names.y || 'y') ? 0 : 1) ? -0.02 * this.R : 0))], Object.assign({}, g)); this.text(q, CA.num(t, 2), {size: 10.5, dx: nm === (names.y || 'y') ? -10 : 0, dy: nm === (names.y || 'y') ? 0 : 12, color: 'gray'}); } };
    one(x, t => [t, 0, 0], names.x || 'x'); one(y, t => [0, t, 0], names.y || 'y'); one(z, t => [0, 0, t], names.z || 'z'); return this;
  }
  paint() {
    if (!this.fn) return; const w = this.cv.clientWidth || 520, narrow = w < 430, h = narrow ? Math.min(this.o.h, 300) : this.o.h, dpr = Math.min(2, window.devicePixelRatio || 1);
    this._w = w; this.cv.style.height = h + 'px'; if (this.cv.width !== Math.round(w * dpr) || this.cv.height !== Math.round(h * dpr)) { this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); }
    this.W = w; this.H = h; this.colors(); const B = this.bounds; this.ctr = [(B[0] + B[1]) / 2, (B[2] + B[3]) / 2, (B[4] + B[5]) / 2];
    this.cyw = Math.cos(this.yaw); this.syw = Math.sin(this.yaw); this.cp = Math.cos(this.pitch); this.sp = Math.sin(this.pitch); this.k = 1; this.items = [];
    // scale: the box must fit at every angle of turning (steady size while dragging)
    const hx = (B[1] - B[0]) / 2, hy = (B[3] - B[2]) / 2, hz = (B[5] - B[4]) / 2, rad = Math.hypot(hx, hz), tall = hy * Math.abs(this.cp) + rad * Math.abs(this.sp);
    this.R = Math.hypot(hx, hy, hz); this.k = Math.min((w / 2 - 20) / rad, (h / 2 - 18) / Math.max(hy, Math.min(tall, this.R)));
    this.fn(this); this.items.sort((a, b) => a.d - b.d);
    const g = this.g; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); g.fillStyle = `rgb(${this.C.bg})`; g.fillRect(0, 0, w, h); g.lineJoin = 'round'; g.lineCap = 'round';
    const css = (c, a, s = 1) => { const q = Array.isArray(c) ? c : this.C[c] || this.C.orange; return `rgba(${q.map(v => Math.max(0, Math.min(255, Math.round(s <= 1 ? v * s : v + (255 - v) * (s - 1) * 1.6)))).join(',')},${a})`; };
    for (const t of this.items) {
      if (t.k === 'f') { g.beginPath(); t.P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = css(t.c, t.a, t.s); g.fill(); if (t.e) { g.strokeStyle = css(t.e === true ? t.c : t.e, Math.min(1, t.a + 0.25), 0.6); g.lineWidth = t.ew || 0.7; g.stroke(); } else if (t.a > 0.85) { g.strokeStyle = g.fillStyle; g.lineWidth = 0.8; g.stroke(); } }
      else if (t.k === 'l') { g.beginPath(); g.moveTo(...t.P[0]); g.lineTo(...t.P[1]); g.strokeStyle = css(t.c, t.a); g.lineWidth = t.w; g.setLineDash(t.dash || []); g.stroke(); g.setLineDash([]); }
      else if (t.k === 'd') { g.beginPath(); g.arc(t.P[0], t.P[1], t.r, 0, 2 * PI); g.fillStyle = css(t.c, 1); g.fill(); g.strokeStyle = css('bg', 1); g.lineWidth = 1.5; g.stroke(); }
      else { g.font = `700 ${t.size}px Inter, system-ui, sans-serif`; g.textAlign = t.al; g.textBaseline = 'middle'; g.strokeStyle = css('bg', 0.9); g.lineWidth = 3.5; g.strokeText(t.t, t.P[0] + t.dx, t.P[1] + t.dy); g.fillStyle = css(t.c, 1); g.fillText(t.t, t.P[0] + t.dx, t.P[1] + t.dy); }
    }
    this.painted = this.items.length;
  }

  /* ---- solids of revolution. ax = {dir: 'x' | 'y', at}: the line y = at (dir x) or x = at (dir y).
     A point of the plane (x, y) turned by the angle φ about the axis: ---- */
  spin(ax, x, y, phi) { const c = Math.cos(phi), s = Math.sin(phi); return ax.dir === 'x' ? [x, ax.at + (y - ax.at) * c, (y - ax.at) * s] : [ax.at + (x - ax.at) * c, y, (x - ax.at) * s]; }
  /* surface swept by the plane curve pts = [[x, y], …] for φ from p0 to p1 */
  sweep(ax, pts, p0, p1, o = {}) { const n = o.n || Math.max(2, Math.ceil(Math.abs(p1 - p0) / (2 * PI) * 44)); for (let j = 0; j < n; j++) { const a = p0 + (p1 - p0) * j / n, b = p0 + (p1 - p0) * (j + 1) / n; for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; this.face([this.spin(ax, x0, y0, a), this.spin(ax, x1, y1, a), this.spin(ax, x1, y1, b), this.spin(ax, x0, y0, b)], o); } } return this; }
  /* the plane region itself, placed at angle φ; strips = [[x0,y0],[x1,y1],[x2,y2],[x3,y3]] quads */
  flap(ax, strips, phi, o = {}) { strips.forEach(q => this.face(q.map(([x, y]) => this.spin(ax, x, y, phi)), Object.assign({flat: true}, o))); return this; }
  /* one disk or washer or shell: the rectangle [x0,x1]×[y0,y1] turned all the way round */
  ring(ax, x0, x1, y0, y1, o = {}) {
    const near = ax.dir === 'x' ? Math.min(Math.abs(y0 - ax.at), Math.abs(y1 - ax.at)) : Math.min(Math.abs(x0 - ax.at), Math.abs(x1 - ax.at)), solid = near < 1e-6, n = o.n || 40, p1 = o.to || 2 * PI, O = Object.assign({}, o, {n: Math.max(2, Math.ceil(n * p1 / (2 * PI)))});
    const sides = [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]];
    sides.forEach(s => { const onAxis = solid && s.every(([x, y]) => Math.abs((ax.dir === 'x' ? y : x) - ax.at) < 1e-6); if (!onAxis) this.sweep(ax, s, 0, p1, O); }); return this;
  }
  axisLine(ax, a, b, o = {}) { const f = t => ax.dir === 'x' ? [t, ax.at, 0] : [ax.at, t, 0]; return this.line([f(a), f(b)], Object.assign({color: 'purple', width: 2.2, dash: [7, 5], top: true}, o)); }
}
CA.View3 = View3;
/* repaint when the site switches between light and dark */
new MutationObserver(() => VIEWS.forEach(v => v.paint())).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});

/* A lab with a 3D view next to a flat graph. spec as in CA.lab, plus view: {label, h, yaw, pitch}, legend3.
   update(lab, st, key) may use lab.v3 and lab.plane. */
CA.solidLab = (id, spec, update) => {
  let made = false;
  const s = Object.assign({}, spec, {top: `${spec.top || ''}<div class="ca-side"><figure class="ca-side-3d"><figcaption>${spec.cap3 || 'The solid'}</figcaption><div id="${id}-v3"></div></figure><figure class="ca-side-2d" id="${id}-2d"><figcaption>${spec.cap2 || 'The region'}</figcaption></figure></div>`});
  return CA.lab(id, s, (lab, st, key) => {
    if (!made) { made = true; const cell = document.getElementById(id + '-2d'); if (lab.svg) cell.append(lab.svg); else cell.remove(); const lg = lab.box.querySelector('.ca-plot-legend'); if (lg) lab.box.querySelector('.ca-side').after(lg); CA.lastView = null; lab.v3 = new View3(document.getElementById(id + '-v3'), spec.view || {}); }
    update(lab, st, key);
  });
};
/* ▶ button that moves a slider from its minimum to its maximum (or back, with reverse) */
CA.play = (lab, key, {label = 'Spin the region', ms = 2600, reverse = false} = {}) => {
  const el = lab.state.input(key), wrap = el.closest('label'), b = document.createElement('button'); b.type = 'button'; b.className = 'ca-btn ca-btn-outline ca-play'; b.innerHTML = `<i aria-hidden="true" class="fa-solid fa-play"></i> ${label}`; wrap.after(b);
  let run = null;
  b.addEventListener('click', () => {
    const a = Number(reverse ? el.max : el.min), z = Number(reverse ? el.min : el.max), sp = Number(el.step) || 1; if (run) { cancelAnimationFrame(run); run = null; return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { lab.state.set(key, z); return; }
    const t0 = performance.now(), tick = t => { const u = Math.max(0, Math.min(1, (t - t0) / ms)), v = a + (z - a) * u; lab.state.set(key, u === 1 ? z : Math.round(v / sp) * sp); run = u < 1 ? requestAnimationFrame(tick) : null; }; run = requestAnimationFrame(tick);
  }); return b;
};
/* quads that fill the region between y = lo(x) and y = hi(x) on [a, b] */
CA.strips = (lo, hi, a, b, n = 24) => Array.from({length: n}, (_, i) => { const x0 = a + (b - a) * i / n, x1 = a + (b - a) * (i + 1) / n; return [[x0, lo(x0)], [x1, lo(x1)], [x1, hi(x1)], [x0, hi(x0)]]; });
CA.path = (f, a, b, n = 24) => Array.from({length: n + 1}, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; });
/* one sentence about how close a sum of n pieces is to the exact value */
CA.gapNote = (sum, exact, n, piece) => { const g = Math.abs(sum - exact), many = `${n} ${piece}${n === 1 ? '' : 's'}`; return g < 1e-7 * Math.max(1, Math.abs(exact)) ? `Here ${many} measured at midpoints already give the exact value. Try another choice to see the sum close in.` : `With ${many} the sum is off by ${CA.sig(g, 2)}.`; };
/* q (a number) as an exact multiple of π when it is a simple fraction: 8 -> "8π", 8/3 -> "8π/3" */
CA.piTimes = (q, maxDen = 420) => { const f = CA.simpleFrac(q, maxDen); return f ? CA.piStr(f) : null; };
})();
