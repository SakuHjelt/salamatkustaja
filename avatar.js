// =============================================================
//  PIKSELIPÄÄGENERAATTORI (50 × 50 pikseliä)
//  Jokainen osa piirretään koodilla muodoista, joten uusia
//  vaihtoehtoja voi lisätä listoihin ja piirtofunktioihin.
// =============================================================

export const INK = '#1b140e';
const W = 50;

// [nimi, perusväri, varjo]
export const SKINS = [
  ['Vaalea', '#f6d3b3', '#e0b08c'], ['Persikka', '#eebd94', '#d49a70'], ['Ruskettunut', '#cf9566', '#ad7546'],
  ['Ruskea', '#9c653a', '#7c4b26'], ['Tumma', '#6b4226', '#52301a'], ['Kalpea', '#fbe6d2', '#ecc8a6'],
  ['Vihreä', '#8fd16b', '#6aa84c'], ['Sininen', '#7db7f0', '#5a90cc'], ['Violetti', '#c59af0', '#a077cc'],
  ['Oranssi', '#ff9a3c', '#d97a22'], ['Zombi', '#b9c9a8', '#93a582'],
];
export const HAIRC = [
  ['Musta', '#2a2420', '#120e0b'], ['Ruskea', '#6b4226', '#472a16'], ['Vaalea', '#f2d16b', '#cfa640'],
  ['Punainen', '#c8502a', '#94361a'], ['Harmaa', '#a9a9a9', '#7d7d7d'], ['Valkoinen', '#f4f4ef', '#cbcbc2'],
  ['Sininen', '#3d7dde', '#2858a8'], ['Pinkki', '#ff6fb0', '#d24a88'], ['Vihreä', '#4cc36a', '#2f9149'],
  ['Violetti', '#8a55d6', '#6536a8'],
];
export const ACCENT = [
  ['Punainen', '#e8312f', '#b0201f'], ['Sininen', '#2f6fe8', '#2050b0'], ['Keltainen', '#f5c84c', '#c99d2a'],
  ['Vihreä', '#3db35a', '#2a8442'], ['Musta', '#3a3634', '#1f1d1b'], ['Valkoinen', '#f0f0f0', '#c4c4c4'],
  ['Pinkki', '#ff5fa8', '#cc3f82'], ['Oranssi', '#ff8a1f', '#cc6a10'],
];
export const HEADS = ['Pyöreä', 'Pitkä', 'Kulmikas', 'Päärynä', 'Muna', 'Leveä'];
export const HAIRS = ['Kalju', 'Lyhyt', 'Otsatukka', 'Siili', 'Irokeesi', 'Afro', 'Pitkät', 'Sivujakaus', 'Nuttura', 'Kiharat', 'Kaljuuntuva', 'Saparot',
  'Polkka', 'Poninhäntä', 'Pitkät kiharat', 'Letit', 'Sivuponnari', 'Pitkä otsatukka', 'Aaltoilevat', 'Korkea poninhäntä', 'Puolipitkät'];
export const BROWS = ['Ei', 'Tavalliset', 'Paksut', 'Vihaiset', 'Huolestuneet', 'Yhdyskulmat', 'Kohotettu'];
export const EYES = ['Pisteet', 'Isot', 'Unelias', 'Kierot', 'Iloiset', 'Pikkuruiset', 'Ripset', 'Tyhjät', 'Väsyneet', 'Vihaiset', 'Ripsiväri', 'Unelmoivat', 'Isot ripset'];
export const NOSES = ['Nappi', 'Pitkä', 'Iso', 'Peruna', 'Punainen pallo', 'Possu'];
export const MOUTHS = ['Hymy', 'Virne', 'Suora', 'O', 'Jänishampaat', 'Kieli', 'Vino', 'Surullinen', 'Irvistys', 'Kissa', 'Pusu', 'Huulet', 'Leveä hymy', 'Hymyhuulet'];
export const BEARDS = ['Ei', 'Täysparta', 'Pukinparta', 'Sänki', 'Leukaparta', 'Velhon parta'];
export const MUSTS = ['Ei', 'Tavalliset', 'Kiharat', 'Hevosenkenkä', 'Kynäviikset', 'Mursu'];
export const GLASSES = ['Ei', 'Pyöreät', 'Kulmikkaat', 'Aurinkolasit', 'Sydänlasit', 'Laskettelulasit', 'Monokkeli', '3D-lasit'];
export const HATS = ['Ei', 'Pipo', 'Lippis', 'Cowboy', 'Kruunu', 'Silinteri', 'Kuulokkeet', 'Bandana', 'Juhlahattu', 'Viikinkikypärä', 'Rusetti', 'Hiuspanta', 'Kukka', 'Tiara', 'Aurinkohattu', 'Hiussolki'];
export const LIPS = [['Ei', null, null], ['Punainen', '#d8203a', '#a3142a'], ['Pinkki', '#ff5f9e', '#d23f7c'], ['Tumma', '#7a1f3a', '#561327'],
  ['Korallinen', '#ff7a5c', '#d65a3e'], ['Violetti', '#9b4fd1', '#7432a6'], ['Nude', '#c9806e', '#a8604f']];
export const MAKEUP = ['Ei', 'Luomiväri', 'Rajaus', 'Luomiväri + rajaus', 'Posket + rajaus'];
export const EARRINGS = ['Ei', 'Nappi', 'Renkaat', 'Helmet', 'Roikkuvat', 'Tähdet', 'Isot renkaat'];
export const EXTRAS = ['Ei', 'Posket', 'Pisamat', 'Arpi', 'Laastari', 'Kyynel', 'Luomi', 'Hikipisara'];

export const PARTS = [
  ['he', 'Pään muoto', HEADS], ['sk', 'Iho', SKINS.map(s => s[0])],
  ['hs', 'Hiukset', HAIRS], ['hc', 'Hiusten väri', HAIRC.map(s => s[0])],
  ['br', 'Kulmakarvat', BROWS], ['ey', 'Silmät', EYES],
  ['mk', 'Meikki', MAKEUP], ['no', 'Nenä', NOSES],
  ['mo', 'Suu', MOUTHS], ['lp', 'Huulipuna', LIPS.map(s => s[0])],
  ['be', 'Parta', BEARDS], ['mu', 'Viikset', MUSTS],
  ['gl', 'Lasit', GLASSES], ['ea', 'Korvakorut', EARRINGS],
  ['ha', 'Päähine', HATS],
  ['ac', 'Asusteiden väri', ACCENT.map(s => s[0])], ['ex', 'Erikoiset', EXTRAS],
];

const rnd = n => Math.floor(Math.random() * n);
const pick = arr => arr[rnd(arr.length)];
const maybe = (p, arr) => Math.random() < p ? pick(arr) : 0;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

const FEM_HAIR = [2, 5, 6, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const MASC_HAIR = [0, 1, 2, 3, 4, 5, 7, 9, 10, 20];
const FEM_EYES = [0, 1, 2, 4, 6, 6, 10, 10, 11, 12, 12];
const MASC_EYES = [0, 1, 2, 3, 4, 5, 7, 8, 9];
const FEM_MOUTH = [0, 1, 3, 10, 11, 11, 12, 13, 13];
const MASC_MOUTH = range(0, 9);
const FEM_HATS = [1, 6, 8, 10, 11, 12, 13, 14, 15];
const MASC_HATS = range(1, 9);

/** gender: 'f' (nainen), 'm' (mies) tai tyhjä (arvotaan, naisia hieman useammin) */
export function randomAvatar(gender) {
  const g = gender || (Math.random() < 0.55 ? 'f' : 'm');
  const f = g === 'f';
  const a = {
    he: rnd(HEADS.length),
    sk: Math.random() < 0.78 ? rnd(6) : rnd(SKINS.length),
    hs: pick(f ? FEM_HAIR : MASC_HAIR),
    hc: Math.random() < 0.65 ? rnd(6) : rnd(HAIRC.length),
    br: Math.random() < 0.15 ? 0 : pick(f ? [1, 1, 3, 4, 6] : range(1, BROWS.length - 1)),
    ey: pick(f ? FEM_EYES : MASC_EYES),
    mk: f ? maybe(0.55, range(1, MAKEUP.length - 1)) : 0,
    no: f ? pick([0, 0, 0, 1, 2, 4, 5]) : rnd(NOSES.length),
    mo: pick(f ? FEM_MOUTH : MASC_MOUTH),
    lp: f ? maybe(0.6, range(1, LIPS.length - 1)) : maybe(0.03, range(1, LIPS.length - 1)),
    be: f ? 0 : maybe(0.4, range(1, BEARDS.length - 1)),
    mu: f ? 0 : maybe(0.35, range(1, MUSTS.length - 1)),
    gl: maybe(0.4, range(1, GLASSES.length - 1)),
    ea: maybe(f ? 0.65 : 0.15, range(1, EARRINGS.length - 1)),
    ha: maybe(f ? 0.5 : 0.5, f ? FEM_HATS : MASC_HATS),
    ac: rnd(ACCENT.length),
    ex: maybe(0.4, range(1, EXTRAS.length - 1)),
  };
  return a;
}

export function normAvatar(a) {
  const o = {};
  for (const [k, , opts] of PARTS) {
    const v = a && Number.isInteger(a[k]) ? a[k] : 0;
    o[k] = ((v % opts.length) + opts.length) % opts.length;
  }
  return o;
}

// Pään perusmuodot: ylä- ja alareuna sekä puolileveys
const HEAD_GEOM = [
  { T: 10, B: 44, W: () => 14, p: 2.2 },
  { T: 7, B: 45, W: () => 11.5, p: 2.4 },
  { T: 10, B: 43, W: () => 13.5, p: 5 },
  { T: 10, B: 44, W: t => 10.5 + 5 * t, p: 2.6 },
  { T: 8, B: 44, W: t => 15 - 4.5 * t, p: 2.3 },
  { T: 13, B: 43, W: () => 16, p: 3 },
];

const EYE_PATS = [
  ['......', '......', '..pp..', '..pp..', '......'],
  ['.kkkk.', 'kwwwwk', 'kwppwk', 'kwppwk', '.kkkk.'],
  ['......', 'kkkkkk', 'kwppwk', '.kkkk.', '......'],
  ['.kkkk.', 'kwwwwk', 'kwwwpk', 'kwwwpk', '.kkkk.'],
  ['......', '..kk..', '.k..k.', 'k....k', '......'],
  ['......', '......', '...p..', '......', '......'],
  ['k.k.k.', '.kkkk.', 'kwppwk', 'kwppwk', '.kkkk.'],
  ['.kkkk.', 'kwwwwk', 'kwwwwk', 'kwwwwk', '.kkkk.'],
  ['......', 'kkkkkk', 'kwppwk', '.kkkk.', '.ssss.'],
  ['kk....', '.kkk..', 'kwwpkk', 'kwwppk', '.kkkk.'],
  ['kk....', '.kkkkk', 'kwppwk', 'kwppwk', '.kkkk.'],
  ['k.....', '.kkkkk', 'kkppkk', '.kkkk.', '......'],
  ['k.k.k.', 'kkkkkk', 'kwppwk', 'kwppwk', '.kkkk.'],
];
const BLINK_PAT = ['......', '......', '.kkkk.', '......', '......'];
const BROW_PATS = [null, ['.hhhh.', '......'], ['hhhhh.', 'hhhhhh'], ['hhh...', '..hhhh'], ['...hhh', 'hhhh..'], ['hhhhhh', '......'], ['.hhhh.', '......']];
const NOSE_PATS = [
  ['......', '..ss..'],
  ['..ss..', '..ss..', '..ss..', '.ssss.'],
  ['..ss..', '.ssss.', 'ssssss', '.k..k.'],
  ['.kkkk.', 'kffffk', 'kfffsk', '.kkkk.'],
  ['.kkkk.', 'krwrrk', 'krrrrk', '.kkkk.'],
  ['.kkkk.', 'kskksk', 'kssssk', '.kkkk.'],
];
const MOUTH_PATS = [
  ['k........k', '.k......k.', '..kkkkkk..'],
  ['kkkkkkkkkk', 'kwwwwwwwwk', '.krrrrrrk.', '..kkkkkk..'],
  ['..kkkkkk..'],
  ['...kkkk...', '..krrrrk..', '..krrrrk..', '...kkkk...'],
  ['.kkkkkkkk.', '...kwwk...', '...kkkk...'],
  ['k........k', '.kkkkkkkk.', '...kttk...', '...kttk...', '....kk....'],
  ['........kk', 'kkk....k..', '...kkkk...'],
  ['..kkkkkk..', '.k......k.', 'k........k'],
  ['kkkkkkkkkk', 'kwwkwwkwwk', 'kkkkkkkkkk'],
  ['k...kk...k', '.k.k..k.k.', '..k....k..'],
  ['....ll....', '...lrrl...', '....ll....'],
  ['..llllll..', '.lLkkkkLl.', '..LLLLLL..'],
  ['.llllllll.', 'lkwwwwwwkl', '.lkkkkkkl.', '..LLLLLL..'],
  ['l........l', '.llkkkkll.', '..LLLLLL..'],
];
const TALK_PATS = [
  null,
  ['..kkkkkk..', '..krrrrk..', '..kkkkkk..'],
  ['.kkkkkkkk.', '.krrrrrrk.', '.krrttrrk.', '..kkkkkk..'],
  ['.kkkkkkkk.', 'kwwwwwwwwk', 'krrrrrrrrk', 'krrrttrrrk', '.kkkkkkkk.'],
];
const MUST_PATS = [
  null,
  ['..kkkkkkkk..', '.khhhhhhhhk.', '..kkkkkkkk..'],
  ['...kkkkkk...', '.kkhhhhhhkk.', 'khhkkkkkkhhk', 'kk........kk'],
  ['..kkkkkkkk..', '.khhhhhhhhk.', '.khkkkkkkhk.', '.khk....khk.', '.khk....khk.', '.kk......kk.'],
  ['...kkkkkk...'],
  ['.kkkkkkkkkk.', 'khhhhhhhhhhk', 'khhhhhhhhhhk', 'khkhkhkhhkhk', '.k.k.k..k.k.'],
];

const cache = new Map();

/**
 * Palauttaa 50×50 värilistan (null = läpinäkyvä).
 * mood: { talk: 0-3, blink: bool, face: 'grin' | 'sad' | 'o', tear: bool }
 */
export function headPixels(avIn, mood = {}) {
  const av = normAvatar(avIn);
  const px = new Array(W * W).fill(null);
  const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < W && y >= 0 && y < W && c) px[y * W + x] = c; };
  const mask = pred => { const m = new Uint8Array(W * W); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (pred(x, y)) m[y * W + x] = 1; return m; };
  const at = (m, x, y) => x >= 0 && x < W && y >= 0 && y < W && m[y * W + x] === 1;
  const union = (...ms) => { const o = new Uint8Array(W * W); for (const m of ms) if (m) for (let i = 0; i < o.length; i++) o[i] |= m[i]; return o; };
  function shape(m, fill, shade, outline = INK) {
    if (!m) return;
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++)
      if (!at(m, x, y) && (at(m, x - 1, y) || at(m, x + 1, y) || at(m, x, y - 1) || at(m, x, y + 1))) set(x, y, outline);
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++)
      if (at(m, x, y)) set(x, y, shade && (!at(m, x + 1, y + 2) || !at(m, x + 2, y + 1)) ? shade : fill);
  }
  function dilate(m, g) {
    const o = new Uint8Array(W * W);
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
      let hit = false;
      for (let j = -g; j <= g && !hit; j++) for (let i = -g; i <= g; i++) if (i * i + j * j <= g * g + 0.5 && at(m, x + i, y + j)) { hit = true; break; }
      if (hit) o[y * W + x] = 1;
    }
    return o;
  }
  function pat(rows, ax, ay, map, mirror = false) {
    rows.forEach((r, j) => {
      for (let i = 0; i < r.length; i++) {
        const c = map[r[i]]; if (!c) continue;
        set(mirror ? 49 - (ax + i) : ax + i, ay + j, c);
      }
    });
  }
  const pair = (rows, ax, ay, map) => { pat(rows, ax, ay, map); pat(rows, ax, ay, map, true); };

  // --- geometria ---
  const g = HEAD_GEOM[av.he]; const T = g.T, B = g.B, Hh = B - T;
  const hw = y => { if (y < T || y > B) return -1; const t = (y - T) / Hh; return g.W(t) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * t - 1), g.p)), 1 / g.p); };
  const dx = x => x + 0.5 - 25;
  const ax = x => Math.abs(dx(x));
  const head = mask((x, y) => ax(x) <= hw(y + 0.5));
  const d1 = dilate(head, 1), d2 = dilate(head, 2), d3 = dilate(head, 3);
  const eyeY = Math.round(T + 0.47 * Hh), noseY = Math.round(T + 0.63 * Hh), mouthY = Math.round(T + 0.79 * Hh);
  const hwE = hw(eyeY);

  const [, sf, ssd] = SKINS[av.sk];
  const [, hf, hsd] = HAIRC[av.hc];
  const [, af, asd] = ACCENT[av.ac];

  // --- hiukset (taka- ja etuosa) ---
  let back = null, front = null;
  const post = [];   // pienet lisäyksellä piirrettävät yksityiskohdat (ponnarilenkit ym.)
  const longBack = (wave = 0) => mask((x, y) => (at(d3, x, y) && y <= eyeY) ||
    (y > eyeY && y <= 48 && ax(x) <= hwE + 3 + (wave ? Math.sin(y / 2.2) * wave : 0) - (y > 44 ? y - 44 : 0)));
  switch (av.hs) {
    case 1: front = mask((x, y) => at(d1, x, y) && (y <= T + 5 || (ax(x) >= hw(y) - 2 && y <= eyeY - 1))); break;
    case 2:
      front = mask((x, y) => at(d1, x, y) && y <= eyeY + 3 && (y <= T + Math.round(Hh * 0.27) - (x % 3 === 0 ? 1 : 0) || ax(x) >= hw(y) - 2));
      back = mask((x, y) => at(d2, x, y) && y <= eyeY + 6); break;
    case 3: front = mask((x, y) => (at(d1, x, y) && y <= T + 4) ||
      (y < T + 1 && y >= T - 5 && ax(x) <= hw(T + 4) - 1 && Math.abs(((dx(x) + 40) % 5) - 2.5) <= (y - (T - 5)) * 0.55)); break;
    case 4: front = mask((x, y) => ax(x) <= 2.5 && y >= T - 8 + ax(x) && y <= T + 7 && (at(d1, x, y) || y < T + 2)); break;
    case 5: {
      const r = hw(T + Hh * 0.3) + 8, cy = T + 9;
      back = mask((x, y) => dx(x) ** 2 + ((y + 0.5 - cy) * 1.05) ** 2 <= r * r && y <= eyeY + 4);
      front = mask((x, y) => at(d1, x, y) && y <= T + 4); break;
    }
    case 6:
      back = mask((x, y) => (at(d3, x, y) && y <= eyeY) || (y > eyeY && y <= 48 && ax(x) <= hwE + 3 - (y > 44 ? y - 44 : 0)));
      front = mask((x, y) => at(d1, x, y) && (y <= T + 5 + (dx(x) < 0 ? Math.min(4, -dx(x) * 0.4) : 0) || (ax(x) >= hw(y) - 1 && y <= B))); break;
    case 7: front = mask((x, y) => at(d1, x, y) && (y <= T + 4 + (dx(x) < -1 ? Math.min(5, -dx(x) * 0.5) : 0) || (ax(x) >= hw(y) - 2 && y <= eyeY - 2))); break;
    case 8: front = mask((x, y) => (at(d1, x, y) && y <= T + 5) || dx(x) ** 2 + (y + 0.5 - (T - 3)) ** 2 <= 16); break;
    case 9:
      back = mask((x, y) => at(d3, x, y) && y <= eyeY + 3 && (at(d2, x, y) || (x * 7 + y * 3) % 4 !== 0));
      front = mask((x, y) => at(d1, x, y) && y <= T + 5 + ((x >> 1) % 2)); break;
    case 10: front = mask((x, y) => at(d1, x, y) && ax(x) >= hw(y) - 3 && y >= eyeY - 7 && y <= eyeY + 1); break;
    case 11: {
      front = mask((x, y) => at(d1, x, y) && y <= T + 5);
      const ox = hwE + 5, cy = eyeY - 2;
      back = mask((x, y) => (ax(x) - ox) ** 2 + (y + 0.5 - cy) ** 2 <= 13 || (ax(x) >= hwE - 1 && ax(x) <= ox && Math.abs(y + 0.5 - cy) <= 1.5)); break;
    }
    case 12:   // polkka
      back = mask((x, y) => (at(d2, x, y) && y <= mouthY + 1) || (y > eyeY && y <= mouthY + 1 && ax(x) <= hwE + 2.5));
      front = mask((x, y) => at(d1, x, y) && (y <= T + 5 + (dx(x) < 0 ? Math.min(4, -dx(x) * 0.45) : 0) || (ax(x) >= hw(y) - 1.5 && y <= mouthY + 1))); break;
    case 13: {  // poninhäntä sivulla takana
      front = mask((x, y) => at(d1, x, y) && (y <= T + 5 || (ax(x) >= hw(y) - 2 && y <= eyeY - 2)));
      const cxAt = u => hwE + 2.5 + Math.sin(u / 7) * 1.5;
      back = mask((x, y) => { const u = y - (T + 5); if (u < 0 || u > Hh + 1) return false; return Math.abs(dx(x) - cxAt(u)) <= Math.max(1.3, 3.4 - u * 0.065); });
      post.push(() => { for (let y = T + 5; y <= T + 6; y++) for (let x = 0; x < W; x++) if (Math.abs(dx(x) - cxAt(y - T - 5)) <= 2.5 && !at(head, x, y)) set(x, y, af); });
      break;
    }
    case 14:   // pitkät kiharat
      back = mask((x, y) => { if (y <= eyeY) return at(d3, x, y) && (at(d2, x, y) || (x * 7 + y * 3) % 4 !== 0); if (y > 48) return false; return ax(x) <= hwE + 5 - (y > 44 ? y - 44 : 0) - (((x >> 1) + (y >> 1)) % 2); });
      front = mask((x, y) => at(d1, x, y) && (y <= T + 5 + ((x >> 1) % 2) || (ax(x) >= hw(y) - 1 && y <= B))); break;
    case 15: {  // letit
      front = mask((x, y) => at(d1, x, y) && (y <= T + 5 || (ax(x) >= hw(y) - 2 && y <= eyeY + 1)));
      const bx = hwE + 1.5;
      back = mask((x, y) => y >= eyeY - 2 && y <= 47 && Math.abs(ax(x) - bx) <= (y % 3 === 0 ? 1.6 : 2.5));
      post.push(() => { for (let y = 44; y <= 45; y++) for (let x = 0; x < W; x++) if (Math.abs(ax(x) - bx) <= 2) set(x, y, af); });
      post.push(() => { for (let y = T; y <= T + 4; y++) set(24, y, hsd); }, 'front');
      break;
    }
    case 16: {  // sivuponnari
      front = mask((x, y) => at(d1, x, y) && (y <= T + 4 + (dx(x) > 1 ? Math.min(4, dx(x) * 0.4) : 0) || (ax(x) >= hw(y) - 2 && y <= eyeY - 2)));
      const cxAt = u => -(hwE + 3.5) - Math.sin(u / 6) * 1.2;
      back = mask((x, y) => { const u = y - (eyeY - 6); if (u < 0 || u > Hh * 0.7) return false; return Math.abs(dx(x) - cxAt(u)) <= Math.max(1.3, 3.6 - u * 0.085); });
      post.push(() => { for (let y = eyeY - 6; y <= eyeY - 5; y++) for (let x = 0; x < W; x++) if (Math.abs(dx(x) - cxAt(0)) <= 2.6 && !at(head, x, y)) set(x, y, af); });
      break;
    }
    case 17:   // pitkä otsatukka
      back = longBack();
      front = mask((x, y) => at(d1, x, y) && y <= B && (y <= T + Math.round(Hh * 0.27) - (x % 3 === 0 ? 1 : 0) || ax(x) >= hw(y) - 1.5)); break;
    case 18:   // aaltoilevat pitkät, syvä sivujakaus
      back = longBack(1.3);
      front = mask((x, y) => at(d1, x, y) && (y <= T + 4 + (dx(x) > 0 ? Math.min(7, dx(x) * 0.55) : 0) || (ax(x) >= hw(y) - 1.2 && y <= B))); break;
    case 19: {  // korkea poninhäntä
      front = mask((x, y) => at(d1, x, y) && (y <= T + 5 || (ax(x) >= hw(y) - 2 && y <= eyeY - 2)));
      back = mask((x, y) => { const u = y - (T - 6); if (u < 0 || u > 20) return false; const cx = 3 + u * 0.45; return Math.abs(dx(x) - cx) <= 2.2 + Math.sin(u / 20 * Math.PI) * 1.6; });
      post.push(() => { for (let x = 0; x < W; x++) if (Math.abs(dx(x) - 3.5) <= 2) { set(x, T - 4, af); set(x, T - 3, af); } }, 'front');
      break;
    }
    case 20:   // puolipitkät
      back = mask((x, y) => (at(d2, x, y) && y <= eyeY) || (y > eyeY && y <= B - 1 && ax(x) <= hwE + 2.5));
      front = mask((x, y) => at(d1, x, y) && (y <= T + 5 + (dx(x) > 0 ? Math.min(3, dx(x) * 0.35) : 0) || (ax(x) >= hw(y) - 1.5 && y <= B - 1))); break;
  }
  const runPost = when => { for (let i = 0; i < post.length; i++) { const fn = post[i]; const tag = typeof post[i + 1] === 'string' ? post[i + 1] : 'back'; if (typeof fn !== 'function') continue; if (tag === when) fn(); } };

  shape(back, hf, hsd);
  runPost('back');

  // --- korvat ja pää ---
  const earY = eyeY + 2, earX = hw(earY) + 1;
  shape(mask((x, y) => ((ax(x) - earX) / 2.5) ** 2 + ((y + 0.5 - earY) / 3.5) ** 2 <= 1), sf, ssd);
  shape(head, sf, ssd);

  // --- korvakorut ---
  const sym = (dv, y, c) => { const x = Math.floor(24.5 + dv); set(x, y, c); set(49 - x, y, c); };
  const GOLD = '#f5c84c', GOLD2 = '#c99d2a';
  const ly = earY + 3;
  switch (av.ea) {
    case 1: sym(earX, ly, GOLD); sym(earX, ly + 1, GOLD2); break;
    case 2: for (const [ox, oy] of [[0, 0], [-1, 1], [1, 1], [-1, 2], [1, 2], [0, 3]]) sym(earX + ox, ly + oy, GOLD); break;
    case 3: sym(earX, ly, '#ffffff'); sym(earX, ly + 1, '#e2e2ea'); sym(earX - 1, ly, INK); sym(earX + 1, ly, INK); sym(earX, ly + 2, INK); break;
    case 4: for (let i = 0; i < 4; i++) sym(earX, ly + i, GOLD); sym(earX, ly + 4, af); sym(earX - 1, ly + 5, af); sym(earX, ly + 5, af); sym(earX + 1, ly + 5, af); sym(earX, ly + 6, af); break;
    case 5: sym(earX, ly, GOLD); sym(earX, ly + 1, af); sym(earX - 1, ly + 2, af); sym(earX, ly + 2, '#ffffff'); sym(earX + 1, ly + 2, af); sym(earX, ly + 3, af); break;
    case 6: for (let a = 0; a < 16; a++) { const t = a / 16 * Math.PI * 2; sym(earX + Math.cos(t) * 2.6, ly + 3 + Math.sin(t) * 3, GOLD); } break;
  }

  // --- parta ---
  const beardRegion = (x, y) => at(d1, x, y) && y <= B + 1 && (y >= mouthY - 3 || (y >= eyeY + 1 && ax(x) >= hw(y) - 3));
  switch (av.be) {
    case 1: shape(mask((x, y) => beardRegion(x, y) || (y > B && y <= B + 3 && ax(x) <= hw(B - 3) - 2 - (y - B) * 2)), hf, hsd); break;
    case 2: shape(mask((x, y) => ax(x) <= 3 && y >= mouthY + 3 && y <= B + 4 - ax(x) * 0.5), hf, hsd); break;
    case 3: for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (beardRegion(x, y) && at(head, x, y) && (x + 2 * y) % 3 === 0) set(x, y, hsd); break;
    case 4: shape(mask((x, y) => beardRegion(x, y) && y >= eyeY + 2 && (!at(head, x, y) || !at(head, x - 2, y) || !at(head, x + 2, y) || !at(head, x, y + 2))), hf, hsd); break;
    case 5: shape(mask((x, y) => (beardRegion(x, y) && y >= mouthY - 3) || (y >= mouthY && y <= 49 && ax(x) <= hw(mouthY) * (1 - (y - mouthY) / (53 - mouthY)))), hf, hsd); break;
  }

  // --- erikoiset ---
  switch (av.ex) {
    case 1: for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (((ax(x) - 7.5) / 2.2) ** 2 + ((y + 0.5 - (mouthY - 3)) / 1.3) ** 2 <= 1) set(x, y, '#ef7f86'); break;
    case 2: for (const [ox, oy] of [[-8, -4], [-6, -5], [-7, -2], [-5, -3], [-9, -2]]) { set(24.5 + ox, mouthY + oy, ssd); set(24.5 - ox, mouthY + oy, ssd); } break;
    case 3: for (let i = 0; i <= 8; i++) { const x = 15 + i * 0.6, y = eyeY + 1 + i; set(x, y, INK); if (i % 2 === 0) { set(x - 1, y, INK); set(x + 1, y, INK); } } break;
    case 4: shape(mask((x, y) => { const cx = 32.5, cy = eyeY + 5; return (Math.abs(x + 0.5 - cx) <= 2.6 && Math.abs(y + 0.5 - cy) <= 1) || (Math.abs(x + 0.5 - cx) <= 1 && Math.abs(y + 0.5 - cy) <= 2.6); }), '#f0c896', '#d9a970'); break;
    case 5: set(30, eyeY + 3, INK); set(30, eyeY + 4, INK); set(29, eyeY + 4, INK); set(31, eyeY + 4, INK); set(30, eyeY + 5, INK); break;
    case 6: set(29, mouthY - 2, INK); break;
    case 7: shape(mask((x, y) => { const cx = 34.5, cy = T + 7; const r = (y + 0.5 - cy); return r >= -2.5 && r <= 2 && Math.abs(x + 0.5 - cx) <= (r < 0 ? (r + 2.5) * 0.6 : 1.6); }), '#7fd0ff', '#4aa8e0'); break;
  }

  // --- meikki ---
  if (av.mk === 1 || av.mk === 3) pair(['.hhhh.', 'hhhhhh'], 16, eyeY - 3, { h: af === '#f0f0f0' ? '#b99ad6' : af });
  if (av.mk === 4) for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (((ax(x) - 7.5) / 2.2) ** 2 + ((y + 0.5 - (mouthY - 3)) / 1.3) ** 2 <= 1) set(x, y, '#ef8a96');

  // --- silmät ja kulmat ---
  const eyeMap = { k: INK, w: '#ffffff', p: INK, s: ssd };
  pair(mood.blink ? BLINK_PAT : EYE_PATS[av.ey], 16, eyeY - 2, eyeMap);
  if (av.mk >= 2 && !mood.blink) { set(15, eyeY - 1, INK); set(14, eyeY - 2, INK); set(34, eyeY - 1, INK); set(35, eyeY - 2, INK); }
  if (mood.tear) { set(18, eyeY + 3, '#7fd0ff'); set(18, eyeY + 4, '#7fd0ff'); set(31, eyeY + 4, '#7fd0ff'); set(31, eyeY + 5, '#7fd0ff'); }
  const browRows = BROW_PATS[av.br];
  if (browRows) {
    const bm = { h: hsd };
    pat(browRows, 16, eyeY - 5, bm);
    pat(browRows, 16, eyeY - (av.br === 6 ? 7 : 5), bm, true);
    if (av.br === 5) for (let x = 21; x <= 28; x++) set(x, eyeY - 5, hsd);
  }

  // --- nenä ---
  pat(NOSE_PATS[av.no], 22, noseY - 1, { s: ssd, k: INK, f: sf, r: '#e8312f', w: '#ffd0d0' });

  // --- suu ---
  let mouth = MOUTH_PATS[av.mo];
  if (mood.face === 'grin') mouth = MOUTH_PATS[1];
  if (mood.face === 'sad') mouth = MOUTH_PATS[7];
  if (mood.face === 'o') mouth = MOUTH_PATS[3];
  if (mood.talk) mouth = TALK_PATS[mood.talk];
  const [, lipC, lipS] = LIPS[av.lp];
  pat(mouth, 20, mouthY - 1, { k: lipC || INK, r: '#5a1620', w: '#ffffff', t: '#ff7b8f', l: lipC || '#c9706a', L: lipS || '#a85a54' });
  if (lipC) {   // huulipuna paksuntaa alahuulta
    for (let y = mouthY + 4; y >= mouthY - 1; y--) for (let x = 20; x <= 29; x++) {
      const c = px[y * W + x], below = px[(y + 1) * W + x];
      if (c === lipC && (below === sf || below === ssd)) set(x, y + 1, lipS);
    }
  }

  // --- viikset ---
  if (MUST_PATS[av.mu]) pat(MUST_PATS[av.mu], 19, mouthY - 3, { k: INK, h: hf });

  // --- lasit ---
  const arms = (col = INK) => { for (let x = 0; x < W; x++) if (ax(x) >= 10.5 && ax(x) <= hwE + 0.6) set(x, eyeY - 1, col); };
  const lensRect = (x, y) => ax(x) >= 2 && ax(x) <= 9.5 && y >= eyeY - 2 && y <= eyeY + 2;
  switch (av.gl) {
    case 1: for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const r = Math.hypot(ax(x) - 6, y + 0.5 - (eyeY + 0.5)); if (r >= 3.4 && r <= 4.4) set(x, y, INK); }
      for (let x = 22; x <= 27; x++) set(x, eyeY - 1, INK); arms(); break;
    case 2: for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { if (ax(x) >= 1.5 && ax(x) <= 10.5 && y >= eyeY - 3 && y <= eyeY + 3 && !(ax(x) > 2.5 && ax(x) < 9.5 && y > eyeY - 3 && y < eyeY + 3)) set(x, y, af); }
      for (let x = 23; x <= 26; x++) set(x, eyeY - 2, af); arms(af); break;
    case 3: shape(mask(lensRect), '#141420', null); set(16, eyeY - 1, '#6a7f99'); set(17, eyeY - 2, '#6a7f99'); set(28, eyeY - 1, '#6a7f99'); set(29, eyeY - 2, '#6a7f99');
      for (let x = 23; x <= 26; x++) set(x, eyeY - 1, INK); arms(); break;
    case 4: shape(mask((x, y) => { const X = (ax(x) - 6) / 4.2, Y = -(y + 0.5 - eyeY) / 4.2 + 0.25; return (X * X + Y * Y - 1) ** 3 - X * X * Y ** 3 <= 0; }), '#ff5fa8', '#d93f86');
      for (let x = 23; x <= 26; x++) set(x, eyeY - 1, INK); arms(); break;
    case 5: shape(mask((x, y) => ax(x) <= 11.5 && y >= eyeY - 3 && y <= eyeY + 2), '#ffb02e', null);
      for (let x = 0; x < W; x++) if (ax(x) <= 11.5) { set(x, eyeY + 1, '#ff7a2e'); set(x, eyeY + 2, '#ff7a2e'); }
      set(16, eyeY - 2, '#fff1c4'); set(17, eyeY - 2, '#fff1c4');
      for (let y = eyeY - 2; y <= eyeY + 1; y++) for (let x = 0; x < W; x++) if (ax(x) > 12.5 && ax(x) <= hwE + 0.8) set(x, y, af); break;
    case 6: for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const r = Math.hypot(dx(x) - 6, y + 0.5 - (eyeY + 0.5)); if (r >= 3.4 && r <= 4.4) set(x, y, '#d4a017'); }
      for (let i = 0; i < 9; i += 2) set(34 + i * 0.3, eyeY + 4 + i, '#d4a017'); break;
    case 7: shape(mask((x, y) => lensRect(x, y) && dx(x) < 0), '#e8312f', null, '#f4f4f4'); shape(mask((x, y) => lensRect(x, y) && dx(x) > 0), '#29c5e6', null, '#f4f4f4');
      for (let x = 23; x <= 26; x++) set(x, eyeY - 1, '#f4f4f4'); arms('#f4f4f4'); break;
  }

  // --- etuhiukset ---
  shape(front, hf, hsd);
  runPost('front');

  // --- päähine ---
  const hT = hw(T + 8) + 2;
  switch (av.ha) {
    case 1: {
      const dome = mask((x, y) => (dx(x) / hT) ** 2 + ((y + 0.5 - (T + 8)) / 11) ** 2 <= 1 && y <= T + 8);
      shape(dome, af, asd);
      for (let y = T + 5; y <= T + 8; y++) for (let x = 0; x < W; x++) if (at(dome, x, y) && x % 2 === 0) set(x, y, asd);
      shape(mask((x, y) => dx(x) ** 2 + (y + 0.5 - (T - 3)) ** 2 <= 12), '#f4f4ef', '#cfcfc8'); break;
    }
    case 2: {
      const r = hw(T + 6) + 2;
      shape(union(mask((x, y) => (dx(x) / r) ** 2 + ((y + 0.5 - (T + 6)) / 9) ** 2 <= 1 && y <= T + 6),
        mask((x, y) => y >= T + 5 && y <= T + 7 && dx(x) >= 0 && dx(x) <= r + 7)), af, asd);
      set(24, T - 3, asd); set(25, T - 3, asd); break;
    }
    case 3: {
      shape(union(mask((x, y) => ax(x) <= 8.5 && y >= T - 7 && y <= T + 3 && !(y === T - 7 && ax(x) < 3)),
        mask((x, y) => (dx(x) / (hw(T + 3) + 9)) ** 2 + ((y + 0.5 - (T + 3.5)) / 2.4) ** 2 <= 1)), '#8a5a2b', '#6b4220');
      for (let x = 0; x < W; x++) if (ax(x) <= 8) { set(x, T + 1, af); set(x, T + 2, af); } break;
    }
    case 4:
      shape(mask((x, y) => ax(x) <= 10 && ((y >= T - 3 && y <= T + 2) || (y >= T - 8 && y < T - 3 && Math.abs(((dx(x) + 10) % 5) - 2.5) <= (y - (T - 8)) * 0.5))), '#f5c84c', '#c99d2a');
      for (const o of [-6, 0, 6]) { set(24.5 + o, T - 1, '#e8312f'); set(24.5 + o, T, '#e8312f'); } break;
    case 5:
      shape(union(mask((x, y) => ax(x) <= 8 && y >= T - 14 && y <= T + 3), mask((x, y) => (dx(x) / 13) ** 2 + ((y + 0.5 - (T + 3.5)) / 1.6) ** 2 <= 1)), '#2a2a2e', '#151518');
      for (let x = 0; x < W; x++) if (ax(x) <= 7.5) { set(x, T, af); set(x, T + 1, af); } break;
    case 6:
      shape(mask((x, y) => at(d3, x, y) && !at(d1, x, y) && y <= eyeY - 3), af, asd);
      shape(mask((x, y) => ax(x) >= hwE - 0.5 && ax(x) <= hwE + 3.5 && y >= eyeY - 2 && y <= eyeY + 6), af, asd);
      for (let y = eyeY - 1; y <= eyeY + 5; y++) for (let x = 0; x < W; x++) if (Math.abs(ax(x) - (hwE - 1)) < 0.6) set(x, y, INK); break;
    case 7: {
      const cap = mask((x, y) => at(d1, x, y) && y <= T + 6);
      shape(union(cap, mask((x, y) => (dx(x) - (hw(T + 5) + 2.5)) ** 2 + (y + 0.5 - (T + 6)) ** 2 <= 5),
        mask((x, y) => dx(x) > hw(T + 5) + 2 && dx(x) < hw(T + 5) + 7 && y >= T + 6 && y <= T + 9 - (dx(x) - hw(T + 5) - 2) * 0.3)), af, asd);
      for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (at(cap, x, y) && (x + y) % 4 === 0 && x % 2 === 0) set(x, y, '#ffffff'); break;
    }
    case 8: {
      const cone = mask((x, y) => y >= T - 14 && y <= T + 3 && ax(x) <= (y - (T - 14)) * 0.38);
      shape(cone, af, null);
      for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) if (at(cone, x, y) && ((y - x + 100) % 6) < 2) set(x, y, '#f5c84c');
      shape(mask((x, y) => dx(x) ** 2 + (y + 0.5 - (T - 15)) ** 2 <= 6), '#f4f4ef', null); break;
    }
    case 9: {
      const hb = hw(T + 4);
      shape(mask((x, y) => { const u = ax(x) - hb; if (u < 0 || u > 7) return false; const yc = T + 3 - u * u * 0.22; return Math.abs(y + 0.5 - yc) <= 2.6 - u * 0.28; }), '#f4ecd8', '#cbbf9f');
      const r = hw(T + 7) + 2;
      shape(mask((x, y) => (dx(x) / r) ** 2 + ((y + 0.5 - (T + 7)) / 10) ** 2 <= 1 && y <= T + 7), '#9aa0a8', '#6b7078');
      for (let x = 0; x < W; x++) if (ax(x) <= r - 1 && (x % 4 === 1)) set(x, T + 5, INK);
      for (let y = T - 3; y <= T + 7; y++) { set(24, y, '#6b7078'); set(25, y, '#6b7078'); } break;
    }
    case 10:   // rusetti
      shape(mask((x, y) => { const X = dx(x) - 6.5, Y = y + 0.5 - (T + 2.5); const a = Math.abs(X); return (a <= 5.5 && a >= 1 && Math.abs(Y) <= a * 0.7 + 0.3) || (a < 1.5 && Math.abs(Y) < 1.5); }), af, asd);
      set(30, T + 2, asd); set(31, T + 2, asd); break;
    case 11: shape(mask((x, y) => at(d2, x, y) && ax(x) <= hw(T + 5) + 1.5 && Math.abs((y + 0.5) - (T + 4 + ax(x) * 0.22)) <= 1.1), af, null); break;
    case 12: {  // kukka
      const fx = -8, fy = T + 4;
      shape(mask((x, y) => { const X = dx(x) - fx, Y = y + 0.5 - fy; for (let i = 0; i < 5; i++) { const t = i / 5 * Math.PI * 2 - Math.PI / 2; if ((X - Math.cos(t) * 2.7) ** 2 + (Y - Math.sin(t) * 2.7) ** 2 <= 3.2) return true; } return false; }), af, asd);
      for (const [ox, oy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) set(Math.floor(24.5 + fx) + ox - 1, fy + oy - 1, af === '#f5c84c' ? '#ffffff' : '#f5c84c');
      break;
    }
    case 13: {  // tiara
      const tm = mask((x, y) => ax(x) <= 8 && ((y >= T + 1 && y <= T + 2) || (y >= T - 3 && y < T + 1 && (ax(x) <= (y - (T - 3)) * 0.6 || Math.abs(ax(x) - 5) <= (y - (T - 1)) * 0.6))));
      shape(tm, '#e6e6f0', '#b6b6c8');
      set(24, T - 1, af); set(25, T - 1, af); set(24, T, af); set(25, T, af); break;
    }
    case 14: {  // aurinkohattu
      const r = hw(T + 5);
      shape(union(mask((x, y) => (dx(x) / (r - 1)) ** 2 + ((y + 0.5 - (T + 5)) / 8) ** 2 <= 1 && y <= T + 5),
        mask((x, y) => (dx(x) / (r + 11)) ** 2 + ((y + 0.5 - (T + 5.5)) / 2.6) ** 2 <= 1)), '#e9cf8a', '#c9a95c');
      for (let x = 0; x < W; x++) if (ax(x) <= r - 1.5) { set(x, T + 2, af); set(x, T + 3, af); }
      break;
    }
    case 15:   // hiussolki
      shape(mask((x, y) => dx(x) >= 4 && dx(x) <= 10 && Math.abs((y + 0.5) - (T + 6 - (dx(x) - 4) * 0.35)) <= 0.9), af, null); break;
  }
  return px;
}

/* ---------- Piirto ja välimuisti ---------- */
const rgbCache = {};
function rgb(h) {
  if (rgbCache[h]) return rgbCache[h];
  const n = parseInt(h.slice(1), 16);
  return (rgbCache[h] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]);
}

export function drawHead(canvas, av, mood = {}) {
  const px = headPixels(av, mood);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, W);
  for (let i = 0; i < px.length; i++) {
    if (!px[i]) continue;
    const [r, g, b] = rgb(px[i]);
    img.data[i * 4] = r; img.data[i * 4 + 1] = g; img.data[i * 4 + 2] = b; img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

let urlCanvas;
export function avatarURL(av, mood = {}) {
  const key = JSON.stringify([normAvatar(av), mood]);
  if (cache.has(key)) return cache.get(key);
  urlCanvas ||= Object.assign(document.createElement('canvas'), { width: W, height: W });
  urlCanvas.getContext('2d').clearRect(0, 0, W, W);
  drawHead(urlCanvas, av, mood);
  const url = urlCanvas.toDataURL();
  cache.set(key, url);
  return url;
}

/** Puolikokoinen (25×25) versio bussianimaatioon. Ääriviivat säilyvät. */
const smallCache = new Map();
export function headSmall(av, mood = {}) {
  const key = JSON.stringify([normAvatar(av), mood]);
  if (smallCache.has(key)) return smallCache.get(key);
  const px = headPixels(av, mood);
  const S = 25, out = new Array(S * S).fill(null);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const cs = [px[(2 * y) * W + 2 * x], px[(2 * y) * W + 2 * x + 1], px[(2 * y + 1) * W + 2 * x], px[(2 * y + 1) * W + 2 * x + 1]];
    const filled = cs.filter(Boolean);
    if (filled.length < 2) continue;
    const ink = filled.filter(c => c === INK).length;
    if (ink >= 2) { out[y * S + x] = INK; continue; }
    const counts = {};
    for (const c of filled) if (c !== INK) counts[c] = (counts[c] || 0) + 1;
    out[y * S + x] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || INK;
  }
  smallCache.set(key, out);
  return out;
}
