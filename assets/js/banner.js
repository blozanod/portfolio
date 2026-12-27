/*
 * banner.js — the moving strip at the top of the page.
 *
 * It paints a small landscape for the season, then shows the left part the way
 * a camera sensor sees it: one color per pixel, in a repeating pattern called a
 * Bayer mosaic. Moving the mouse over the strip moves the edge between the two.
 *
 * PAL holds each season's colors and how its snow, petals, fireflies or leaves
 * move. Nothing here needs editing to update the site.
 */
(function () {
'use strict';

const PAL = {
  winter: { sky: ['#7f9fbd','#9db6cc','#c0d0dc','#e6e0da'], sun: '#fff3d0', sunY: 9, far: '#8198ad', near: '#e9eef2', low: '#ffffff', trunk: '#3a3330', crown: ['#24434d','#2f5560','#ffffff'], bits: ['#ffffff','#eef4f8'], n: 95, vx: .10, vy: .36, sway: .10 },
  spring: { sky: ['#7db8dc','#a3cfe4','#cbe3e8','#f3e1e4'], sun: '#fff6d6', sunY: 6, far: '#7fae86', near: '#6fa653', low: '#4f8340', trunk: '#5a4030', crown: ['#eb93b1','#f4b6c9','#d96a92'], bits: ['#f8cdd9','#eb93b1','#ffffff'], n: 40, vx: .34, vy: .15, sway: .16 },
  summer: { sky: ['#1d3a66','#46608c','#a7758a','#f3a56c'], sun: '#ffd98a', sunY: 15, far: '#33506a', near: '#2a5a3c', low: '#1d4230', trunk: '#191719', crown: ['#1c4937','#2a6345','#143629'], bits: ['#fff27a'], n: 52, glow: true },
  autumn: { sky: ['#7fa6c4','#9dbacb','#c9cdbb','#ecc894'], sun: '#fff0c2', sunY: 7, far: '#94704a', near: '#bb8a3a', low: '#93682a', trunk: '#4a2f1d', crown: ['#c2541a','#dd8a1f','#9c2f16'], bits: ['#c2541a','#dd8a1f','#9c2f16','#e9a63a'], n: 40, vx: .26, vy: .22, sway: .34, wide: true }
};
const TREES = [[6,5],[13,3],[25,4],[38,5],[45,3],[57,4],[71,5],[77,3],[90,5],[97,4],[111,3],[122,5],[129,4],[143,3],[151,5]];
const ROWS = 28;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
function paintScene(season, W) {
  const p = PAL[season], out = new Uint8ClampedArray(W * ROWS * 3), ground = x => 22 + Math.round(1.2 * Math.sin(x / 17 + 1));
  const color = (x, y) => {
    for (const [t, r] of TREES) {
      const tx = t + 160 * Math.round((x - t) / 160), base = ground(tx), dx = Math.abs(x - tx);
      if (season === 'winter') {
        const k = y - (base - r * 2), half = Math.floor((k % 4 + k / 3) * 0.6);
        if (k >= 0 && k < r * 2 && dx <= half) return k % 4 === 0 || (x < tx && dx === half) ? p.crown[2] : p.crown[x > tx ? 0 : 1];
      } else {
        const cy = base - r - 2;
        if (dx * dx + (y - cy) ** 2 <= r * r * 0.72) return p.crown[x < tx && y < cy ? 1 : hash(x, y) > 0.72 ? 2 : 0];
      }
      if (x === tx && y >= base - 3 && y <= base) return p.trunk;
    }
    if (y >= ground(x) + 3) return p.low;
    if (y >= ground(x)) return p.near;
    if (y >= 17 + Math.round(1.6 * Math.sin(x / 13) + 1.2 * Math.sin(x / 29 + 2))) return p.far;
    if ((x - Math.round(W * 0.74)) ** 2 + (y - p.sunY) ** 2 <= 9.5) return p.sun;
    return p.sky[Math.max(0, Math.min(3, Math.floor((y + hash(x, y) - 0.5) / 4.4)))];
  };
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < W; x++) out.set(rgb(color(x, y)), (y * W + x) * 3);
  return out;
}
function startBand(canvas, getSeason) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), g = canvas.getContext('2d');
  let W = 0, season = '', scene, bits, img, edge, aim = 0.24, last = 0, raf = 0, t = 0, seen = true;
  const columns = () => Math.max(40, Math.round((canvas.clientWidth || 1280) * ROWS / (canvas.clientHeight || 224)));
  const setup = () => {
    const first = !W;
    W = columns(); season = getSeason();
    const p = PAL[season]; canvas.width = W; canvas.height = ROWS; img = g.createImageData(W, ROWS); scene = paintScene(season, W);
    bits = Array.from({ length: Math.round(p.n * W / 160) }, (_, i) => ({ x: hash(i, 1) * W, y: p.glow ? 11 + hash(i, 2) * 15 : hash(i, 2) * ROWS, k: 0.6 + hash(i, 3) * 0.8, a: hash(i, 4) * 6.28, c: rgb(p.bits[i % p.bits.length]) }));
    if (first) edge = calm.matches ? aim * W : W + 16;
  };
  const draw = () => {
    const p = PAL[season], f = scene.slice();
    const put = (x, y, c, m) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= W || y >= ROWS) return; const i = (y * W + x) * 3; for (let j = 0; j < 3; j++) f[i + j] += (c[j] - f[i + j]) * m; };
    for (const b of bits) {
      if (p.glow) {
        const m = Math.max(0, Math.sin(t * 0.9 * b.k + b.a)) ** 3, x = b.x + 3 * Math.sin(t * 0.25 + b.a), y = b.y + 1.5 * Math.sin(t * 0.4 + b.a * 2);
        put(x, y, b.c, m); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(x + u, y + v, b.c, m * 0.45);
      } else {
        put(b.x, b.y, b.c, 1); if (p.wide && Math.sin(t * 2.2 * b.k + b.a) > 0) put(b.x + 1, b.y, b.c, 1);
      }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3, o = (y * W + x) * 4, raw = hash(x * 3, y * 5) < 1 - (x - edge + 14) / 28, k = y % 2 ? (x % 2 ? 2 : 1) : (x % 2 ? 1 : 0);
      for (let j = 0; j < 3; j++) img.data[o + j] = raw ? (j === k ? f[i + j] : f[i + j] * 0.55) : f[i + j];
      img.data[o + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  };
  const step = now => {
    raf = requestAnimationFrame(step);
    if (!seen || now - last < 66) return;
    last = now; t += 0.066;
    if (getSeason() !== season) setup();
    const p = PAL[season];
    if (!p.glow) for (const b of bits) {
      b.x += p.vx * b.k + p.sway * Math.sin(t * 1.4 + b.a); b.y += p.vy * b.k;
      if (b.y > ROWS) { b.y = -1; b.x = Math.random() * W; } if (b.x > W) b.x -= W; if (b.x < 0) b.x += W;
    }
    edge += (aim * W - edge) * 0.07; draw();
  };
  const go = () => { cancelAnimationFrame(raf); if (calm.matches) { edge = aim * W; draw(); } else raf = requestAnimationFrame(step); };
  setup(); draw(); go(); calm.addEventListener('change', go);
  const ro = new ResizeObserver(() => { if (columns() !== W) { setup(); draw(); } }); ro.observe(canvas);
  const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(canvas);
  const follow = e => { const r = canvas.getBoundingClientRect(); aim = (e.clientX - r.left) / r.width; };
  canvas.addEventListener('pointermove', follow);
  canvas.addEventListener('pointerleave', () => { aim = 0.24; });
}
startBand(document.getElementById('banner'), () => document.documentElement.dataset.season);
})();
