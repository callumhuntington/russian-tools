// A small picture for a word: digits for numbers, a strip of the week for days, a calendar page for months,
// a clock for times, a circle for colours, a flag for countries, cities and languages, or an icon.
const NUMS = { 'ноль': 0, 'один': 1, 'одна': 1, 'одно': 1, 'два': 2, 'две': 2, 'три': 3, 'четыре': 4, 'пять': 5, 'шесть': 6, 'семь': 7, 'восемь': 8, 'девять': 9, 'десять': 10, 'одиннадцать': 11, 'двенадцать': 12, 'тринадцать': 13,
  'четырнадцать': 14, 'пятнадцать': 15, 'шестнадцать': 16, 'семнадцать': 17, 'восемнадцать': 18, 'девятнадцать': 19, 'двадцать': 20, 'тридцать': 30, 'сорок': 40, 'пятьдесят': 50, 'шестьдесят': 60, 'семьдесят': 70, 'восемьдесят': 80,
  'девяносто': 90, 'сто': 100, 'двести': 200, 'триста': 300, 'четыреста': 400, 'пятьсот': 500, 'тысяча': 1000 };
const DAYS = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'], DAYS_IN = { 'среду': 3, 'пятницу': 5, 'субботу': 6 };
const MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const visKey = s => plain(s).toLowerCase().replace(/[.!?…]+$/, '').trim();
const size = n => n === 0 ? 1 : Math.floor(Math.log10(n)) + 1;
// The number words at the start of a list of words: [value, how many words]. "двадцать пять" is one number, "два три" is two.
function readNumber(ws) {
  let v = null, k = 0, last = 0;
  for (const w of ws) {
    const n = NUMS[w];
    if (n === undefined || (k && (n === 0 || last === 0 || size(n) >= size(last) || (last < 20)))) break;
    v = (v || 0) + n; last = n; k++;
  }
  return k ? [v, k] : null;
}
// Every number written in words in a Russian text: [[words, value], …]
function numbersIn(s) {
  const ws = s.match(/[а-яё`]+|[^а-яё`\s]+/gi) || [], low = ws.map(w => plain(w).toLowerCase()), out = [];
  for (let i = 0; i < ws.length; i++) { const r = readNumber(low.slice(i)); if (r) { out.push([ws.slice(i, i + r[1]).join(' '), r[0]]); i += r[1] - 1; } }
  return out;
}
const weekSvg = d => `<svg class="v-week" viewBox="0 0 46 16">${[...Array(7).keys()].map(i => `<rect x="${i * 6.6 + 0.6}" y="${i === d - 1 ? 0.8 : 4}" width="5.2" height="${i === d - 1 ? 14.4 : 8}" rx="1.6" class="${i === d - 1 ? 'on' : ''}"/>`).join('')}</svg>`;
const monthSvg = m => `<svg class="v-month" viewBox="0 0 26 26"><rect x="1" y="2.5" width="24" height="22.5" rx="4"/><path d="M1 9V6.5a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4V9z"/><text x="13" y="21.2">${m}</text></svg>`;
function visual(word) {
  const k = visKey(word), ws = k.split(' '), bare = k.replace(/^(в|во|на|из) /, '');
  if (dot(word)) return `<span class="vis">${dot(word)}</span>`;
  const n = readNumber(ws);
  if (n && n[1] === ws.length - 1 && /^час(а|ов)?$/.test(ws[ws.length - 1]) && n[0] >= 1 && n[0] <= 12) return `<span class="vis">${clockSvg(n[0])}</span>`;
  if (n && (n[1] === ws.length || (n[1] === ws.length - 1 && /^(рубл|год|лет)/.test(ws[ws.length - 1])))) return `<span class="vis v-num">${n[0]}</span>`;
  const d = DAYS.indexOf(bare) + 1 || DAYS_IN[bare];
  if (d) return `<span class="vis">${weekSvg(d)}</span>`;
  const m = MONTHS.indexOf(k) + 1;
  if (m) return `<span class="vis">${monthSvg(m)}</span>`;
  if (VIS_FLAG[k]) return `<span class="vis v-flag">${FLAGS[VIS_FLAG[k]]}</span>`;
  if (VIS_ICON[k]) return `<span class="vis v-icon">${ICONS[VIS_ICON[k]]}</span>`;
  return '';
}
// Roughly how wide it is, for deciding whether the answers fit two to a row.
const visWidth = v => !v ? 0 : /v-week/.test(v) ? 46 : /v-num/.test(v) ? 24 : 28;
