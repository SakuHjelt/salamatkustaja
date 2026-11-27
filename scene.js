// =============================================================
//  BUSSIANIMAATIO (240 × 135 pikseliä)
//  Muunnelmat:
//   'caught'   salamatkustaja jätetään tienvarteen
//   'comeback' salamatkustaja jätetään, mutta juoksee takaisin kyytiin
//   'innocent' syytön jätetään, salamatkustaja virnistää ikkunassa
//   'escape'   bussi ajaa ohi pysähtymättä, salamatkustaja kyydissä
// =============================================================
import { headSmall, INK } from './avatar.js';

const W = 240, H = 135;
const BUS_W = 150, BUS_Y = 47, STOP_X = 40;
const GROUND = { x: 0, y: 109 };   // tienvarteen jätetyn pään yläreuna

const hexCache = {};
const rgb = h => hexCache[h] || (hexCache[h] = (n => [(n >> 16) & 255, (n >> 8) & 255, n & 255])(parseInt(h.slice(1), 16)));
const lerp = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));
const easeOut = t => 1 - (1 - t) ** 3;
const easeIn = t => t * t * t;
const clamp01 = t => Math.min(1, Math.max(0, t));

function makeRand(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

/* ---------- Taustakuva lasketaan kerran ---------- */
let BG = null;
function background() {
  if (BG) return BG;
  const d = new Uint8ClampedArray(W * H * 4);
  const put = (x, y, c) => { if (x < 0 || x >= W || y < 0 || y >= H) return; const [r, g, b] = rgb(c); const i = (y * W + x) * 4; d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255; };
  const sky = ['#1d1533', '#2a1b42', '#40224f', '#5d2a55', '#82355a', '#ab475f', '#d25e60', '#ec8461'];
  const band = 70 / sky.length;
  for (let y = 0; y < 70; y++) for (let x = 0; x < W; x++) {
    const f = y / band, i = Math.floor(f), frac = f - i;
    const c = (frac > 0.75 && (x + y) % 2 === 0 && i + 1 < sky.length) ? sky[i + 1] : sky[i];
    put(x, y, c);
  }
  const r = makeRand(7);
  for (let i = 0; i < 40; i++) { const x = Math.floor(r() * W), y = Math.floor(r() * 30); put(x, y, r() > 0.7 ? '#fff4d6' : '#b9a6d6'); }
  // aurinko
  for (let y = 50; y < 70; y++) for (let x = 160; x < 200; x++) {
    if ((x - 180) ** 2 + (y - 70) ** 2 <= 16 * 16 && !(y > 58 && (y % 4 === 0))) put(x, y, y < 60 ? '#ffd27a' : '#ffb05c');
  }
  // kaukaiset kukkulat
  for (let x = 0; x < W; x++) { const top = Math.round(64 + 3 * Math.sin(x / 17) + 2 * Math.sin(x / 7 + 1)); for (let y = top; y < 70; y++) put(x, y, '#2a1b33'); }
  // pelto
  for (let y = 70; y < 92; y++) for (let x = 0; x < W; x++) put(x, y, (x * 13 + y * 7) % 23 === 0 ? '#4d3a33' : (y < 74 ? '#33242c' : '#3b2a2a'));
  // yksinäinen liikennemerkki
  for (let y = 76; y < 92; y++) put(216, y, '#7a7a82');
  for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (Math.abs(x) + Math.abs(y) <= 4) put(216 + x, 74 + y, Math.abs(x) + Math.abs(y) === 4 ? INK : '#e6c84a');
  put(216, 73, INK); put(216, 74, INK); put(216, 76, INK);
  // tie
  for (let y = 92; y < 122; y++) for (let x = 0; x < W; x++) put(x, y, (y === 93 || y === 120) ? '#55555c' : '#2b2b31');
  for (let x = 0; x < W; x++) if (x % 14 < 7) { put(x, 106, '#e0c860'); put(x, 107, '#e0c860'); }
  // piennar
  for (let y = 122; y < H; y++) for (let x = 0; x < W; x++) put(x, y, (x * 5 + y * 11) % 17 === 0 ? '#6d7a3a' : '#5a4632');
  for (let x = 4; x < W; x += 19) { put(x, 121, '#6d7a3a'); put(x + 1, 120, '#6d7a3a'); put(x + 2, 121, '#6d7a3a'); }
  BG = d; return d;
}

/* ---------- Piirtoapuja ---------- */
function painter(img) {
  const d = img.data;
  const put = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x >= W || y < 0 || y >= H || !c) return; const [r, g, b] = rgb(c); const i = (y * W + x) * 4; d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255; };
  const rect = (x0, y0, w, h, c) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) put(x, y, c); };
  const circle = (cx, cy, r, c) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) put(x, y, c); };
  const head = (px, x0, y0, clip) => {
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
      const c = px[y * 25 + x]; if (!c) continue;
      const X = Math.round(x0) + x, Y = Math.round(y0) + y;
      if (clip && (X < clip.x0 || X > clip.x1 || Y < clip.y0 || Y > clip.y1)) continue;
      put(X, Y, c);
    }
  };
  return { put, rect, circle, head };
}

function drawBus(p, bx, { doorOpen, riders, dist }) {
  bx = Math.round(bx);
  const y0 = BUS_Y, y1 = BUS_Y + 62;
  // pyöräkotelot
  for (const wx of [30, 118]) p.circle(bx + wx, y1, 11, '#1b1820');
  // kori
  for (let y = y0; y < y1; y++) for (let x = bx; x < bx + BUS_W; x++) {
    if (y < y0 + 10 && x > bx + BUS_W - (y0 + 10 - y)) continue;           // viisto keula
    const wheelCut = [30, 118].some(wx => (x - bx - wx) ** 2 + (y - y1) ** 2 <= 121);
    if (wheelCut) continue;
    let c = '#ece6d6';
    if (y >= y1 - 9) c = '#2d2a33';
    else if (y >= y0 + 45 && y < y0 + 50) c = '#ff3b5c';
    else if (y >= y0 + 51 && y < y0 + 53) c = '#ff3b5c';
    else if (y === y0 + 1 || x === bx + 1) c = '#fffaf0';
    p.put(x, y, c);
  }
  // ääriviivat
  for (let x = bx; x < bx + BUS_W - 10; x++) p.put(x, y0 - 1, INK);
  for (let i = 0; i <= 10; i++) p.put(bx + BUS_W - 10 + i, y0 - 1 + i, INK);
  for (let y = y0; y < y1; y++) { p.put(bx - 1, y, INK); if (y >= y0 + 10) p.put(bx + BUS_W, y, INK); }
  // ikkunat ja matkustajat
  for (let i = 0; i < 4; i++) {
    const wx = bx + 8 + i * 31, wy = y0 + 8;
    p.rect(wx - 1, wy - 1, 29, 28, INK);
    p.rect(wx, wy, 27, 26, '#9cc9dc');
    p.put(wx + 2, wy + 2, '#e6f6fb'); p.put(wx + 3, wy + 2, '#e6f6fb'); p.put(wx + 2, wy + 3, '#e6f6fb');
    const rider = riders[i];
    if (rider) p.head(rider, wx + 1, wy + 3, { x0: wx, x1: wx + 26, y0: wy, y1: wy + 25 });
    else for (let y = wy + 12; y < wy + 26; y++) for (let x = wx + 6; x < wx + 20; x++) if ((x - wx - 13) ** 2 / 49 + (y - wy - 16) ** 2 / 25 <= 1 || (y > wy + 20)) p.put(x, y, '#7fb0c6');
  }
  // ovi
  const dx0 = bx + 128;
  p.rect(dx0 - 1, y0 + 7, 15, 52, INK);
  if (doorOpen) p.rect(dx0, y0 + 8, 13, 50, '#1b1820');
  else { p.rect(dx0, y0 + 8, 13, 24, '#9cc9dc'); p.rect(dx0, y0 + 33, 13, 25, '#e2dbc9'); p.rect(dx0 + 6, y0 + 8, 1, 50, INK); }
  // tuulilasi ja valot
  p.rect(bx + 142, y0 + 10, 7, 24, '#9cc9dc');
  for (let y = y0 + 10; y < y0 + 34; y++) p.put(bx + 141, y, INK);
  p.rect(bx + 146, y1 - 12, 4, 3, '#fff2a8');
  p.rect(bx, y1 - 13, 2, 4, '#e8312f');
  // pyörät
  for (const wx of [30, 118]) {
    const cx = bx + wx, cy = y1;
    p.circle(cx, cy, 9, '#1b1b1f'); p.circle(cx, cy, 5, '#8a8a92'); p.circle(cx, cy, 2, '#cfcfd6');
    const a = dist / 9;
    for (let r = 2; r <= 5; r++) p.put(cx + Math.cos(a) * r, cy + Math.sin(a) * r, '#2b2b31');
  }
}

function drawTumbleweed(p, x, t) {
  const y = 112 - Math.abs(Math.sin(t / 180)) * 6, a = t / 150;
  for (let i = 0; i < 26; i++) {
    const ang = a + i * 2.4, r = 2 + (i % 4);
    p.put(x + Math.cos(ang) * r, y + Math.sin(ang) * r, i % 3 ? '#a07a45' : '#7a5a30');
  }
}

const QMARK = ['.kkk.', 'k...k', '....k', '...k.', '..k..', '.....', '..k..'];
function drawQuestion(p, x, y) {
  QMARK.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === 'k') { p.put(x + i, y + j, '#ffffff'); } }));
}

/* ---------- Käsikirjoitus ---------- */
function timeline(variant) {
  if (variant === 'escape') return { end: 5200 };
  if (variant === 'comeback') return { end: 7600 };
  return { end: 8400 };
}

function busX(variant, t) {
  if (variant === 'escape') return lerp(-160, 300, t / 4800);
  if (t < 2000) return lerp(-160, STOP_X, easeOut(t / 2000));
  if (variant === 'comeback') {
    if (t < 3400) return STOP_X;
    if (t < 5200) return lerp(STOP_X, STOP_X + 30, easeIn((t - 3400) / 1800));
    return lerp(STOP_X + 30, 300, easeIn((t - 5200) / 1800));
  }
  if (t < 3400) return STOP_X;
  return lerp(STOP_X, 300, easeIn((t - 3400) / 2000));
}

/**
 * opts: { variant, dropped: avatar | null, riders: [avatar...] (virnistävät kyydissä) }
 * Palauttaa { skip, stop }.
 */
export function playBusScene(canvas, opts, onDone) {
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const bg = background();
  const v = opts.variant;
  const { end } = timeline(v);
  const riderPx = (opts.riders || []).slice(0, 3).map(a => headSmall(a, { face: 'grin' }));
  const droppedAv = opts.dropped;
  const pDrop = mood => headSmall(droppedAv, mood);
  const gx = STOP_X + 165;    // tienvarren kohta bussin keulan edessä
  let start = null, raf = 0, finished = false, forced = false;

  function frame(now) {
    if (start === null) start = now;
    let t = forced ? end : now - start;
    if (t >= end) t = end;
    img.data.set(bg);
    const p = painter(img);
    const bx = busX(v, t);
    const dist = bx - (-160);

    // ikkunoiden matkustajat: virnistäjät takaikkunoissa, pudotettava etuikkunassa
    const riders = [riderPx[0] || null, riderPx[1] || null, riderPx[2] || null, null];
    let dropped = null;   // { x, y, px }
    let doorOpen = false;
    let showQ = false;

    if (v !== 'escape' && droppedAv) {
      const hopS = 2300, hopE = 2900;
      doorOpen = t >= 2000 && t < 3100;
      if (t < hopS) riders[3] = pDrop({});
      else if (t < hopE) {
        const k = (t - hopS) / (hopE - hopS);
        dropped = { x: lerp(bx + 122, gx, k), y: lerp(60, GROUND.y, k) - Math.sin(k * Math.PI) * 18, px: pDrop({ face: 'o' }) };
      } else if (v === 'comeback') {
        doorOpen = (t >= 2000 && t < 3100) || (t >= 4700 && t < 5300);
        const chaseS = 3500, chaseE = 4950;
        if (t < chaseS) dropped = { x: gx, y: GROUND.y, px: pDrop({ face: 'o' }) };
        else if (t < chaseE) {
          const k = (t - chaseS) / (chaseE - chaseS);
          const tx = bx + 122, ty = 62;
          dropped = { x: lerp(gx, tx, k), y: lerp(GROUND.y, ty, k * k) - Math.abs(Math.sin(k * Math.PI * 4)) * 7, px: pDrop({ face: 'grin' }) };
        } else riders[3] = pDrop({ face: 'grin' });
      } else {
        const mood = v === 'innocent' ? { face: 'o' } : (t < 3400 ? { face: 'o' } : { face: 'sad', tear: true });
        dropped = { x: gx, y: GROUND.y, px: pDrop(mood) };
        showQ = v === 'innocent' && t > 3600;
      }
    }

    drawBus(p, bx, { doorOpen, riders, dist });
    if (v !== 'comeback' && v !== 'escape' && t > 5300) drawTumbleweed(p, lerp(-12, 252, (t - 5300) / 2800), t);
    if (dropped) p.head(dropped.px, dropped.x, dropped.y);
    if (showQ) drawQuestion(p, gx + 23, GROUND.y - 9);

    ctx.putImageData(img, 0, 0);
    if (t >= end) { if (!finished) { finished = true; onDone && onDone(); } return; }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return {
    skip() { forced = true; },
    stop() { cancelAnimationFrame(raf); },
  };
}
