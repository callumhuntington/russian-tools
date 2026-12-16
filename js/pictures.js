// Pictures for the questions and notes: colour circles, flags, family trees, clocks, and rows of icons.
// Flags: flag-icons (MIT licence); Spain and Serbia are drawn here without the coat of arms.
const COLORS = { 'красный': '#c4362b', 'синий': '#1f3fa6', 'голубой': '#7cc0ea', 'белый': '#ffffff', 'чёрный': '#1a1a1a', 'зелёный': '#2f8a43', 'жёлтый': '#f2cc1b',
  'серый': '#8f8f8f', 'коричневый': '#7a4a26', 'розовый': '#ef8fb4', 'оранжевый': '#ee8a1e', 'фиолетовый': '#7d3fa6' };
const COLORS_EN = { 'red': 'красный', 'dark blue': 'синий', 'light blue': 'голубой', 'white': 'белый', 'black': 'чёрный', 'green': 'зелёный', 'yellow': 'жёлтый',
  'grey': 'серый', 'brown': 'коричневый', 'pink': 'розовый', 'orange': 'оранжевый', 'purple': 'фиолетовый' };
const LINE = { 'жёлтый': '#d9ae00', 'голубой': '#55a9dd' };  // a little darker for thin lines on white
// The colour a word stands for: a colour word in any form (красная), or its English name. Anything else: null.
function colorOf(s) {
  const w = plain(String(s)).toLowerCase().trim();
  if (COLORS_EN[w]) return COLORS[COLORS_EN[w]];
  const k = Object.keys(COLORS).find(m => w.startsWith(m.slice(0, -2)) && /^(ый|ий|ой|ая|яя|ое|ее|ые|ие)$/.test(w.slice(m.length - 2)));
  return k ? COLORS[k] : null;
}
const dot = (s, cls = '') => { const c = colorOf(s); return c ? `<i class="cdot ${cls}" style="background:${c}"></i>` : ''; };

const FLAGS = {"ru":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#fff\" d=\"M0 0h640v160H0z\"/><path fill=\"#0039a6\" d=\"M0 160h640v160H0z\"/><path fill=\"#d52b1e\" d=\"M0 320h640v160H0z\"/></svg>",
  "eng":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#fff\" d=\"M0 0h640v480H0z\"/><path fill=\"#ce1124\" d=\"M281.6 0h76.8v480h-76.8z\"/><path fill=\"#ce1124\" d=\"M0 201.6h640v76.8H0z\"/></svg>",
  "sct":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#0065bd\" d=\"M0 0h640v480H0z\"/><path stroke=\"#fff\" stroke-width=\".6\" d=\"m0 0 5 3M0 3l5-3\" transform=\"scale(128 160)\"/></svg>",
  "ie":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><g fill-rule=\"evenodd\" stroke-width=\"1pt\"><path fill=\"#fff\" d=\"M0 0h640v480H0z\"/><path fill=\"#169b62\" d=\"M0 0h213.3v480H0z\"/><path fill=\"#ff883e\" d=\"M426.7 0H640v480H426.7z\"/></g></svg>",
  "fr":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#002654\" d=\"M0 0h213.3v480H0z\"/><path fill=\"#fff\" d=\"M213.3 0h213.4v480H213.3z\"/><path fill=\"#ce1126\" d=\"M426.7 0H640v480H426.7z\"/></svg>",
  "de":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#ffce00\" d=\"M0 320h640v160H0z\"/><path fill=\"#000001\" d=\"M0 0h640v160H0z\"/><path fill=\"#dd0000\" d=\"M0 160h640v160H0z\"/></svg>",
  "it":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><g fill-rule=\"evenodd\" stroke-width=\"1pt\"><path fill=\"#fff\" d=\"M0 0h640v480H0z\"/><path fill=\"#009246\" d=\"M0 0h213.3v480H0z\"/><path fill=\"#ce2b37\" d=\"M426.7 0H640v480H426.7z\"/></g></svg>",
  "hu":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><g fill-rule=\"evenodd\"><path fill=\"#ce2939\" d=\"M0 0h640v160H0z\"/><path fill=\"#fff\" d=\"M0 160h640v160H0z\"/><path fill=\"#477050\" d=\"M0 320h640v160H0z\"/></g></svg>",
  "at":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#fff\" d=\"M0 160h640v160H0z\"/><path fill=\"#c8102e\" d=\"M0 0h640v160H0zm0 320h640v160H0z\"/></svg>",
  "pl":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><g fill-rule=\"evenodd\"><path fill=\"#fff\" d=\"M0 0h640v240H0z\"/><path fill=\"#dc143c\" d=\"M0 240h640v240H0z\"/></g></svg>",
  "cn":"<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" viewBox=\"0 0 640 480\"><defs><path id=\"cn-a\" fill=\"#ff0\" d=\"M-.6.8 0-1 .6.8-1-.3h2z\"/></defs><path fill=\"#ee1c25\" d=\"M0 0h640v480H0z\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"matrix(71.9991 0 0 72 120 120)\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"rotate(239 133.7 -44)scale(23.99992 23.99978)\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"rotate(-98.1 185.6 -77)scale(24 23.9997)\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"rotate(-74 255.4 -107)scale(23.99998 23.99972)\"/><use xlink:href=\"#cn-a\" width=\"30\" height=\"20\" transform=\"rotate(-51.3 344.8 -141.8)scale(23.99989 23.99982)\"/></svg>",
  "jp":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><defs><clipPath id=\"jp-a\"><path fill-opacity=\".7\" d=\"M-88 32h640v480H-88z\"/></clipPath></defs><g fill-rule=\"evenodd\" stroke-width=\"1pt\" clip-path=\"url(#jp-a)\" transform=\"translate(88 -32)\"><path fill=\"#fff\" d=\"M-128 32h720v480h-720z\"/><circle cx=\"523.1\" cy=\"344.1\" r=\"194.9\" fill=\"#bc002d\" transform=\"translate(-168.4 8.6)scale(.76554)\"/></g></svg>",
  "us":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#bd3d44\" d=\"M0 0h640v480H0\"/><path stroke=\"#fff\" stroke-width=\"37\" d=\"M0 55.3h640M0 129h640M0 203h640M0 277h640M0 351h640M0 425h640\"/><path fill=\"#192f5d\" d=\"M0 0h364.8v258.5H0\"/><marker id=\"us-a\" markerHeight=\"30\" markerWidth=\"30\"><path fill=\"#fff\" d=\"m14 0 9 27L0 10h28L5 27z\"/></marker><path fill=\"none\" marker-mid=\"url(#us-a)\" d=\"m0 0 16 11h61 61 61 61 60L47 37h61 61 60 61L16 63h61 61 61 61 60L47 89h61 61 60 61L16 115h61 61 61 61 60L47 141h61 61 60 61L16 166h61 61 61 61 60L47 192h61 61 60 61L16 218h61 61 61 61 60z\"/></svg>",
  "ca":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#fff\" d=\"M150.1 0h339.7v480H150z\"/><path fill=\"#d52b1e\" d=\"M-19.7 0h169.8v480H-19.7zm509.5 0h169.8v480H489.9zM201 232l-13.3 4.4 61.4 54c4.7 13.7-1.6 17.8-5.6 25l66.6-8.4-1.6 67 13.9-.3-3.1-66.6 66.7 8c-4.1-8.7-7.8-13.3-4-27.2l61.3-51-10.7-4c-8.8-6.8 3.8-32.6 5.6-48.9 0 0-35.7 12.3-38 5.8l-9.2-17.5-32.6 35.8c-3.5.9-5-.5-5.9-3.5l15-74.8-23.8 13.4q-3.2 1.3-5.2-2.2l-23-46-23.6 47.8q-2.8 2.5-5 .7L264 130.8l13.7 74.1c-1.1 3-3.7 3.8-6.7 2.2l-31.2-35.3c-4 6.5-6.8 17.1-12.2 19.5s-23.5-4.5-35.6-7c4.2 14.8 17 39.6 9 47.7\"/></svg>",
  "ua":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><g fill-rule=\"evenodd\" stroke-width=\"1pt\"><path fill=\"#0057b8\" d=\"M0 0h640v240H0z\"/><path fill=\"gold\" d=\"M0 240h640v240H0z\"/></g></svg>",
  "cz":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#fff\" d=\"M0 0h640v240H0z\"/><path fill=\"#d7141a\" d=\"M0 240h640v240H0z\"/><path fill=\"#11457e\" d=\"M360 240 0 0v480z\"/></svg>",
  "es":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#c60b1e\" d=\"M0 0h640v120H0z\"/><path fill=\"#ffc400\" d=\"M0 120h640v240H0z\"/><path fill=\"#c60b1e\" d=\"M0 360h640v120H0z\"/></svg>",
  "rs":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><path fill=\"#c6363c\" d=\"M0 0h640v160H0z\"/><path fill=\"#0c4076\" d=\"M0 160h640v160H0z\"/><path fill=\"#fff\" d=\"M0 320h640v160H0z\"/></svg>"};
const flagSvg = code => `<span class="flagpic">${FLAGS[code]}</span>`;

// ── Family trees ── [id, x, row, m / f]; couples share a line, children hang from it.
const TREES = {
  1: { rows: 4, n: [['ded', 92, 0, 'm'], ['bab', 136, 0, 'f'], ['dya', 42, 1, 'm'], ['tet', 100, 1, 'f'], ['mam', 190, 1, 'f'], ['pap', 234, 1, 'm'],
      ['cou', 20, 2, 'm'], ['cof', 64, 2, 'f'], ['bro', 162, 2, 'm'], ['me', 212, 2, 'm'], ['sis', 262, 2, 'f'], ['nep', 240, 3, 'm'], ['nie', 284, 3, 'f']],
    pairs: [['ded', 'bab'], ['mam', 'pap']], kids: [[['ded', 'bab'], ['dya', 'tet', 'mam']], [['dya'], ['cou', 'cof']], [['mam', 'pap'], ['bro', 'me', 'sis']], [['sis'], ['nep', 'nie']]] },
  2: { rows: 4, n: [['tst', 178, 0, 'm'], ['tsc', 222, 0, 'f'], ['me', 156, 1, 'm'], ['zhe', 200, 1, 'f'], ['nev', 72, 2, 'f'], ['syn', 116, 2, 'm'], ['doc', 222, 2, 'f'], ['zya', 266, 2, 'm'], ['vnu', 94, 3, 'm'], ['vna', 244, 3, 'f']],
    pairs: [['tst', 'tsc'], ['me', 'zhe'], ['nev', 'syn'], ['doc', 'zya']], kids: [[['tst', 'tsc'], ['zhe']], [['me', 'zhe'], ['syn', 'doc']], [['nev', 'syn'], ['vnu']], [['doc', 'zya'], ['vna']]] },
  3: { rows: 3, n: [['sve', 98, 0, 'm'], ['svk', 142, 0, 'f'], ['muz', 120, 1, 'm'], ['me', 164, 1, 'f'], ['a', 120, 2, 'm'], ['b', 164, 2, 'f']],
    pairs: [['sve', 'svk'], ['muz', 'me']], kids: [[['sve', 'svk'], ['muz']], [['muz', 'me'], ['a', 'b']]] },
};
// hi: people in red · pk: outlined · num: people to number, in order
function treeSvg(id, hi, pk, num) {
  const T = TREES[id], GAP = 64, at = Object.fromEntries(T.n.map(n => [n[0], { x: n[1], y: 26 + n[2] * GAP }]));
  const xs = T.n.map(n => n[1]), x0 = Math.min(...xs) - 18, W = Math.max(...xs) + 18 - x0, H = 26 + (T.rows - 1) * GAP + 26;
  let lines = '';
  T.pairs.forEach(([a, b]) => { lines += `M${at[a].x} ${at[a].y + 2}H${at[b].x}`; });
  T.kids.forEach(([par, kids]) => {
    const px = par.reduce((s, p) => s + at[p].x, 0) / par.length, py = at[par[0]].y + (par.length > 1 ? 2 : 22), my = at[kids[0]].y - 27;
    lines += `M${px} ${py}V${my}` + kids.map(k => `M${px} ${my}H${at[k].x}V${at[k].y - 20}`).join('');
  });
  const who = T.n.map(([k, x, , g]) => {
    const { y } = at[k], c = hi.includes(k) ? 'hi' : k === 'me' ? 'me' : k === pk ? 'pk' : '';
    const body = g === 'm' ? `<rect x="${x - 8}" y="${y - 5}" width="16" height="22" rx="5"/>` : `<path d="M${x - 3.5} ${y - 5}h7l7.5 20.5q.6 1.5-1.2 1.5h-19.6q-1.8 0-1.2-1.5z" stroke-linejoin="round"/>`;
    return `<g class="${c}"><circle cx="${x}" cy="${y - 12.5}" r="5.8"/>${body}${k === 'me' ? `<text x="${x}" y="${y + 11}">я</text>` : num && num.includes(k) ? `<text class="n" x="${x}" y="${y + 11}">${num.indexOf(k) + 1}</text>` : ''}</g>`;
  }).join('');
  return `<svg class="tree" viewBox="${x0} 0 ${W} ${H}" style="max-width:${Math.round(W * 1.12)}px"><path class="ln" d="${lines}"/>${who}</svg>`;
}

function clockSvg(h) {
  const a = (h % 12) * 30 * Math.PI / 180, tick = i => { const t = i * Math.PI / 6, r = i % 3 ? 42 : 39; return `M${(50 + 45 * Math.sin(t)).toFixed(1)} ${(50 - 45 * Math.cos(t)).toFixed(1)}L${(50 + r * Math.sin(t)).toFixed(1)} ${(50 - r * Math.cos(t)).toFixed(1)}`; };
  return `<svg class="clock" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47"/><path class="tk" d="${[...Array(12).keys()].map(tick).join('')}"/>
    ${[[12, 50, 23], [3, 80, 54.5], [6, 50, 86], [9, 20, 54.5]].map(([n, x, y]) => `<text x="${x}" y="${y}">${n}</text>`).join('')}
    <path class="hm" d="M50 50V27"/><path class="hh" d="M50 50L${(50 + 15 * Math.sin(a)).toFixed(1)} ${(50 - 15 * Math.cos(a)).toFixed(1)}"/><circle class="c" cx="50" cy="50" r="3"/></svg>`;
}
const pencilSvg = len => `<svg viewBox="0 0 ${len} 20" style="width:${len}px;height:20px" class="pen"><path d="M1.5 3.5a2 2 0 0 1 2-2H${len - 16}L${len - 1.5} 10L${len - 16} 18.5H3.5a2 2 0 0 1-2-2zM9 1.5v17M${len - 16} 1.5v17"/></svg>`;

// A row of pictures. i icon · s size · c colour · d greyed out · u underlined (the one asked about) · x crossed out · txt label · big text · pen pencil · coin rouble
function picsRow(ps) {
  return `<span class="pics${ps.some(p => p.coin) ? ' coins' : ''}">${ps.map(p => {
    const inner = p.coin ? '<span class="coin">₽</span>' : p.pen ? pencilSvg(p.pen) : p.big ? `<span class="bigtx">${esc(p.big)}</span>`
      : `<span class="pi" style="width:${p.s}px;height:${p.s}px${p.c ? `;color:${LINE[p.c] || COLORS[p.c]}` : ''}">${ICONS[p.i] || ''}${p.x ? '<svg class="xx" viewBox="0 0 24 24"><path d="M2.5 21.5L21.5 2.5"/></svg>' : ''}</span>`;
    return `<span class="pw${p.d ? ' d' : ''}${p.u ? ' u' : ''}">${inner}${p.txt ? `<span class="ptx">${esc(p.txt)}</span>` : ''}</span>`;
  }).join('')}</span>`;
}
function pictureHtml(p) {
  if (p.fl) return flagSvg(p.fl);
  if (p.tree) return treeSvg(p.tree, p.hi);
  if (p.clock) return clockSvg(p.clock);
  if (p.pics) return picsRow(p.pics);
  return '';
}
