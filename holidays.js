'use strict';
// חגים: תאריכים לפי הלוח העברי והלועזי, ציורים, צבעים ותנועה.
const { M, HOL, PAL, add, quiet, holidayOn, holidayIn, fallOf, RND } = (() => {
const O = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const P = (f, d) => ({ f, d, k: 'none', w: 0 }), S = (k, w, d) => ({ f: 'none', d, k, w });
const burst = (k, r) => S(k, 2.6, Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); return `M${(20 + c * 6).toFixed(1)} ${(20 + s * 6).toFixed(1)}L${(20 + c * r).toFixed(1)} ${(20 + s * r).toFixed(1)}`; }).join(''));
const flower = (p, c) => [P(p, O(20, 11, 6) + O(28.5, 17, 6) + O(25, 27, 6) + O(15, 27, 6) + O(11.5, 17, 6)), P(c, O(20, 20, 5))];
const HEART = 'M20 34C6 24 4 17 6 12c3-6 11-6 14 1 3-7 11-7 14-1 2 5 0 12-14 22z';
const PUMP = [P('#4f7f2e', 'M18 5h4v8h-4z'), P('#ec7c2c', O(12, 23, 9) + O(28, 23, 9)), P('#f59547', O(20, 23, 10.5))];
const M = {
  snow: [S('#8fb0ff', 2.4, 'M20 4v32M6 12l28 16M34 12L6 28M15 6l5 5 5-5M15 34l5-5 5 5M6 18l6-3-1-6M34 22l-6 3 1 6M34 18l-6-3 1-6M6 22l6 3-1 6')],
  tree: [P('#7a4a22', 'M17 32h6v6h-6z'), P('#2f8f4e', 'M20 5l9 11h-4l7 9h-5l6 8H7l6-8H8l7-9h-4z'), P('#ffd23f', O(20, 5, 3)), P('#d3221b', O(16, 21, 1.8) + O(24, 28, 1.8)), P('#ffd23f', O(23, 17, 1.6) + O(14, 29, 1.6))],
  cane: [S('#d3221b', 6.5, 'M15 36V14a7 7 0 0 1 14 0v3'), S('#ffffff', 3, 'M13.500 31l3-2M13.500 23l3-2M15 12l3 2M22 7.500l0 3M28 12l-2 1.500')],
  gift: [P('#d3221b', 'M7 17h26v18H7z'), P('#b81a14', 'M5 12h30v6H5z'), P('#ffd23f', 'M17.500 12h5v23h-5z'), S('#ffd23f', 3, 'M20 12c-10 0-9-8-4-7 3 1 4 7 4 7s1-6 4-7c5-1 6 7-4 7')],
  dreidel: [P('#ffb27a', 'M18 3h4v10h-4z'), P('#e06a17', 'M9 12h22v14L20 38 9 26z'), P('#ffb27a', 'M9 26h22L20 38z'), S('#ffffff', 2.4, 'M18 16h4.500v7.500H16')],
  donut: [P('#c98436', 'M4 25a16 13 0 0 1 32 0c0 6-6 10-16 10S4 31 4 25z'), P('#e6ae62', 'M4 24a16 13 0 0 1 32 0c-3 4-8 3-10 1-3 3-8 3-11 0-3 3-8 3-11-1z'), P('#d3221b', O(20, 14, 5)), P('#d3221b', 'M17 15h4.500v8a2.200 2.200 0 0 1-4.500 0z'), P('#ffffff', O(11, 19, 1) + O(27, 16, 1) + O(30, 21, 1) + O(14, 23, 1) + O(25, 21, 1))],
  candle: [P('#7aa2ff', 'M15 17h10v21H15z'), P('#c6d6ff', 'M15 17h4v21h-4z'), P('#ec7c2c', 'M20 2c6 7 5 13 0 13s-6-6 0-13z'), P('#ffd23f', 'M20 8c3 4 2 6 0 6s-3-2 0-6z')],
  apple: [S('#7a4a22', 2.6, 'M20 13c0-4 1-6 3-8'), P('#4f9a3a', 'M23 10c1-5 6-6 9-5-1 5-5 7-9 5z'), P('#d3221b', 'M20 13c6-4 14-1 14 8 0 8-6 15-10 15-2 0-3-1-4-1s-2 1-4 1C12 36 6 29 6 21c0-9 8-12 14-8z')],
  honey: [P('#b5651d', 'M10 5h20v6H10z'), P('#f2a516', 'M9 11h22c3 4 4 8 4 13 0 9-4 12-15 12S5 33 5 24c0-5 1-9 4-13z'), P('#ffffff', 'M10 19h20v9H10z'), P('#f2a516', O(20, 23.5, 3))],
  pome: [P('#b3202c', 'M14 4l3 4 3-4 3 4 3-4v9H14z'), P('#d23340', O(20, 24, 13)), P('#f27b85', O(16, 22, 2) + O(22, 20, 2) + O(24, 26, 2) + O(18, 28, 2))],
  etrog: [P('#e8c11c', 'M20 5c2 0 2 3 3 4 7 4 9 11 7 18-2 6-6 9-10 9s-8-3-10-9c-2-7 0-14 7-18 1-1 1-4 3-4z'), S('#c79f0a', 1.8, 'M15 18v7M20 16v13M25 18v7')],
  lulav: [S('#3f8a35', 3, 'M20 37V9'), P('#5aa84a', 'M20 2c4 9 4 17 0 26-4-9-4-17 0-26z'), S('#3f8a35', 3, 'M20 32L9 16M20 32l11-16')],
  chain: [S('#ec7c2c', 3.6, O(12, 20, 7)), S('#2f62e0', 3.6, O(21, 20, 7)), S('#2f8f4e', 3.6, O(30, 20, 7))],
  sprout: [P('#7a4a22', 'M18 24h4v13h-4z'), P('#4f9a3a', O(20, 14, 10) + O(12, 20, 7) + O(28, 20, 7))],
  almond: flower('#f6b6c8', '#c23b62'),
  haman: [P('#c98436', 'M20 5l16 28H4z'), P('#e6ae62', 'M20 9l12 21H8z'), P('#3c2016', O(20, 23, 5))],
  mask: [P('#8a3fc0', 'M3 14c6-4 12-3 17 0 5-3 11-4 17 0 0 10-5 16-10 15-4 0-5-4-7-4s-3 4-7 4C8 30 3 24 3 14z'), P('#ffffff', 'M8 18c3-2 6-1 8 1-2 3-6 3-8-1zM32 18c-3-2-6-1-8 1 2 3 6 3 8-1z')],
  hat: [P('#a35ad6', 'M20 6l12 29H8z'), P('#ffd23f', O(20, 6, 4) + O(18, 20, 2.2) + O(23, 27, 2.2) + O(15, 30, 2.2))],
  matza: [P('#dcae6a', 'M5 5h30v30H5z'), S('#a8742f', 2, 'M11 11v0M17 11v0M23 11v0M29 11v0M11 17v0M17 17v0M23 17v0M29 17v0M11 23v0M17 23v0M23 23v0M29 23v0M11 29v0M17 29v0M23 29v0M29 29v0')],
  wine: [P('#c9a227', 'M9 5h22c0 11-4 17-9 18v9h6v4H12v-4h6v-9C13 22 9 16 9 5z'), P('#7b1f3a', 'M11 8h18c-1 7-4 11-9 11s-8-4-9-11z')],
  poppy: flower('#e0453d', '#2b1414'),
  flag: [S('#8a93a8', 2.4, 'M6 4v33'), P('#ffffff', 'M7 6h29v19H7z'), P('#0038b8', 'M7 8h29v3H7zM7 20h29v3H7z'), S('#0038b8', 1.3, 'M21.500 12l3.200 5.500h-6.400zM21.500 19.300l-3.200-5.500h6.400z')],
  david: [S('#7aa2ff', 3, 'M20 4l14 24H6zM20 36L6 12h28z')],
  fire1: [burst('#ec7c2c', 17), P('#ffd23f', O(20, 20, 3))],
  fire2: [burst('#7aa2ff', 17), P('#7aa2ff', O(20, 20, 3))],
  wheat: [S('#c9962a', 2.6, 'M20 38V14'), P('#e5b13a', 'M20 3c3 4 3 8 0 11-3-3-3-7 0-11zM20 20c1-6 5-8 9-8 0 6-4 9-9 8zM20 20c-1-6-5-8-9-8 0 6 4 9 9 8zM20 29c1-6 5-8 9-8 0 6-4 9-9 8zM20 29c-1-6-5-8-9-8 0 6 4 9 9 8z')],
  cake: [P('#f7e2a6', 'M4 18l32-6v14H4z'), P('#c98436', 'M4 26h32v7H4z'), P('#d3221b', 'M4 18l32-6v4L4 22z'), P('#d3221b', O(24, 11, 4))],
  glass: [P('#ffd98a', 'M13 9h14l-2 13c-1 3-3 4-5 4s-4-1-5-4z'), S('#8a93a8', 2.4, 'M12 4h16l-3 18c-1 3-3 4-5 4s-4-1-5-4zM20 26v10M13 36h14'), P('#ffffff', O(18, 14, 1.3) + O(22, 18, 1.3))],
  star: [P('#ffc21a', 'M20 3l5 11 12 1.500-9 8 2.500 12L20 29.500 9.500 35.500l2.500-12-9-8L15 14z')],
  heart1: [P('#d3221b', HEART)], heart2: [P('#f28ba0', HEART)],
  letter: [P('#fbd5dc', 'M4 10h32v22H4z'), S('#d3221b', 2.2, 'M5 11l15 12 15-12'), P('#d3221b', O(20, 24, 3.4))],
  clover: [S('#2f7a35', 3, 'M20 22c0 6 2 11 5 15'), P('#3f9a45', O(20, 11, 7) + O(12, 21, 7) + O(28, 21, 7) + O(20, 19, 5))],
  coin: [P('#d99a11', O(20, 20, 14)), P('#ffcb3b', O(20, 20, 11)), P('#3f9a45', O(20, 16, 3.4) + O(16, 22, 3.4) + O(24, 22, 3.4))],
  egg1: [P('#ec7c2c', 'M20 4c7 0 13 11 13 19 0 8-6 13-13 13S7 31 7 23C7 15 13 4 20 4z'), S('#ffffff', 2.6, 'M9 17l5 4 6-4 6 4 5-4M8 27l6 3 6-3 6 3 6-3')],
  egg2: [P('#7aa2ff', 'M20 4c7 0 13 11 13 19 0 8-6 13-13 13S7 31 7 23C7 15 13 4 20 4z'), P('#ffd23f', O(15, 16, 2.4) + O(25, 18, 2.4) + O(18, 25, 2.4) + O(27, 27, 2.4) + O(13, 30, 2))],
  tulip: [S('#3f8a35', 3, 'M20 37V20M20 33c-6 0-8-4-8-8M20 33c6 0 8-4 8-8'), P('#e58ad0', 'M10 5l5 4 5-6 5 6 5-4c1 11-3 17-10 17S9 16 10 5z')],
  pumpkin: [...PUMP, P('#2b1414', 'M12 18l5 4h-5zM28 18l-5 4h5zM12 26h16c-2 5-14 5-16 0z')],
  bat: [P('#5b3a8c', 'M20 14l2-4 2 5c5-5 10-5 15-2-3 1-4 5-4 9-3-2-6-1-8 1-2 1-5 3-7 7-2-4-5-6-7-7-2-2-5-3-8-1 0-4-1-8-4-9 5-3 10-3 15 2l2-5z'), P('#ffd23f', O(18, 18, 1.1) + O(22, 18, 1.1))],
  ghost: [P('#bccaf0', 'M8 36V19a12 12 0 0 1 24 0v17l-4-3-4 3-4-3-4 3-4-3z'), P('#0f1a33', O(16, 19, 2.2) + O(24, 19, 2.2))]
};
const HEB = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long' });
const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const heb = d => { const p = {}; HEB.formatToParts(d).forEach(x => { p[x.type] = x.value; }); return [p.month, +p.day]; };
const inHeb = (mo, a, b) => d => { const [m, n] = heb(d); return mo.includes(m) && n >= a && n <= b; };
const greg = (m, a, b) => d => d.getMonth() === m - 1 && d.getDate() >= a && d.getDate() <= b;
const indep = d => { const [m, n] = heb(d), w = d.getDay(); return m === 'Iyar' && (n === 5 && [2, 3, 4].includes(w) || n === 4 && w === 4 || n === 3 && w === 4 || n === 6 && w === 2); };
const easter = d => { const y = d.getFullYear(), a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), q = h + l - 7 * m + 114, e = new Date(y, Math.floor(q / 31) - 1, q % 31 + 1); return [-2, -1, 0, 1].some(k => add(e, k).getTime() === d.getTime()); };
const HOL = [
  { n: 'ראש השנה', g: 'שנה טובה!', il: 1, m: ['apple', 'honey', 'pome'], on: d => inHeb(['Tishri'], 1, 2)(d) || inHeb(['Elul'], 29, 29)(d) },
  { n: 'סוכות', g: 'חג סוכות שמח!', il: 1, m: ['etrog', 'lulav', 'chain'], on: inHeb(['Tishri'], 14, 22) },
  { n: 'חנוכה', g: 'חנוכה שמח!', il: 1, m: ['dreidel', 'donut', 'candle'], on: d => [0, 1, 2, 3, 4, 5, 6, 7].some(k => { const [m, n] = heb(add(d, -k)); return m === 'Kislev' && n === 25; }) },
  { n: 'ט״ו בשבט', g: 'ט״ו בשבט שמח!', il: 1, m: ['sprout', 'almond'], on: inHeb(['Shevat'], 15, 15) },
  { n: 'פורים', g: 'פורים שמח!', il: 1, m: ['haman', 'mask', 'hat'], on: inHeb(['Adar', 'Adar II'], 14, 15) },
  { n: 'פסח', g: 'חג פסח שמח!', il: 1, m: ['matza', 'wine', 'poppy'], on: inHeb(['Nisan'], 14, 21) },
  { n: 'יום העצמאות', g: 'יום עצמאות שמח!', il: 1, m: ['flag', 'david', 'fire2'], on: indep },
  { n: 'שבועות', g: 'חג שבועות שמח!', il: 1, m: ['wheat', 'cake', 'almond'], on: inHeb(['Sivan'], 5, 6) },
  { n: 'כריסמס', g: 'כריסמס שמח!', m: ['snow', 'snow', 'tree', 'snow', 'cane', 'snow', 'gift'], i: 'tree', on: greg(12, 20, 30) },
  { n: 'השנה החדשה', g: 'שנה אזרחית טובה!', m: ['fire1', 'glass', 'star', 'fire2'], on: d => greg(12, 31, 31)(d) || greg(1, 1, 1)(d) },
  { n: 'ולנטיין', g: 'ולנטיין שמח!', m: ['heart1', 'heart2', 'letter'], on: greg(2, 14, 14) },
  { n: 'סנט פטריק', g: 'סנט פטריק שמח!', m: ['clover', 'coin'], on: greg(3, 17, 17) },
  { n: 'פסחא', g: 'פסחא שמח!', m: ['egg1', 'egg2', 'tulip'], on: easter },
  { n: 'האלווין', g: 'האלווין שמח!', m: ['pumpkin', 'bat', 'ghost'], on: greg(10, 31, 31) }
];
const shoah = d => { const [m, n] = heb(d), w = d.getDay(); return m === 'Nisan' && (n === 27 && w !== 5 && w !== 0 || n === 26 && w === 4 || n === 28 && w === 1); };
const quiet = d => inHeb(['Tishri'], 9, 10)(d) || shoah(d) || indep(add(d, 1));
const holidayOn = (d, off = []) => quiet(d) ? undefined : HOL.find(h => !off.includes(h.n) && h.on(d));
// החג של מה שמוצג בלוח. ביום: אותו יום. בשבוע ובחודש: היום שנלחץ, ואם אין בו חג אז החג הבא בתקופה.
// בדפדוף בחצים (picked=false) היום מקרי, ולכן מחפשים מתחילת התקופה. חגי ישראל קודמים.
const holidayIn = (d, view, today, off = [], picked = true) => {
  const h = holidayOn(d, off), one = view === 'יום' || d.getTime() === today.getTime();
  if (h && (one || picked)) return { h, d };
  if (quiet(d) || one) return null;
  const a = view === 'שבוע' ? add(d, -d.getDay()) : new Date(d.getFullYear(), d.getMonth(), 1), b = view === 'שבוע' ? add(a, 6) : new Date(d.getFullYear(), d.getMonth() + 1, 0), all = [];
  for (let x = a; x <= b; x = add(x, 1)) { const k = holidayOn(x, off); if (k && !all.some(z => z.h === k)) all.push({ h: k, d: k === h ? d : x }); }
  const next = l => picked && l.find(z => z.d >= d) || l[0];
  return next(all.filter(z => z.h.il)) || next(all) || null;
};
const RND = (a, b) => a + Math.random() * (b - a);
const mix = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MOVE = { dreidel: () => 'twirl ' + RND(1.4, 2.4).toFixed(2) + 's ease-in-out', snow: () => 'turn ' + RND(14, 30).toFixed(1) + 's linear', fire1: () => 'boom ' + RND(2.2, 4).toFixed(2) + 's ease-out', fire2: () => 'boom ' + RND(2.2, 4).toFixed(2) + 's ease-out', bat: () => 'flap ' + RND(0.5, 0.9).toFixed(2) + 's ease-in-out', heart1: () => 'beat ' + RND(1.2, 2).toFixed(2) + 's ease-in-out', heart2: () => 'beat ' + RND(1.2, 2).toFixed(2) + 's ease-in-out' };
const SEEN = {};
const fallOf = (h, count) => {
  if (!h) return [];
  const key = h.n + count;
  if (SEEN[key]) return SEEN[key];
  const spots = mix(Array.from({ length: count }, (_, k) => (k + Math.random()) / count * 97));
  const kinds = mix([...h.m, ...Array.from({ length: Math.max(0, count - h.m.length) }, () => h.m[Math.floor(Math.random() * h.m.length)])]).slice(0, count);
  SEEN[key] = kinds.map((n, k) => { const t = RND(34, 62); return { x: spots[k].toFixed(1) + '%', s: Math.round(RND(16, 40)), m: M[n], a: 'fall ' + t.toFixed(1) + 's -' + RND(0, t).toFixed(1) + 's linear infinite', d: 'drift' + Math.floor(RND(0, 3)) + ' ' + RND(7, 15).toFixed(1) + 's -' + RND(0, 9).toFixed(1) + 's ease-in-out infinite', b: (MOVE[n] ? MOVE[n]() : 'swing ' + RND(4, 8).toFixed(1) + 's ease-in-out') + ' -' + RND(0, 5).toFixed(1) + 's infinite' }; });
  return SEEN[key];
};
const PAL = {'ראש השנה': '#b81a14 #8a5a00 #ffb3a8 #ffd36b', 'סוכות': '#2f7a35 #806200 #a9e08f #ffe25e', 'חנוכה': '#0038b8 #a84f06 #ffc48f #cfe0ff', 'ט״ו בשבט': '#2f7a35 #b5305c #a9e08f #ffc2d4', 'פורים': '#7a2fb0 #c0246b #dcb4ff #ffd23f', 'פסח': '#7b1f3a #85560f #ffb0c4 #f3d19b', 'יום העצמאות': '#0038b8 #1a63c4 #ffffff #a9c8ff', 'שבועות': '#2f7a35 #855900 #ffe08a #bfe8a8', 'כריסמס': '#c21f17 #1f7a3d #ffa79f #9be7b0', 'השנה החדשה': '#85560a #5b3a8c #ffd98a #ffffff', 'ולנטיין': '#c21f4a #a8326e #ffb0c4 #ffffff', 'סנט פטריק': '#1f7a3d #806200 #9be7a0 #ffe08a', 'פסחא': '#8e3f9e #a84f06 #f3c0ff #ffe25e', 'האלווין': '#a84600 #5b3a8c #ffb066 #d3b8ff'};
return { M, HOL, PAL, add, quiet, holidayOn, holidayIn, fallOf, RND };
})();
