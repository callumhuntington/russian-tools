// Explains an ending step by step, and says what a wrong ending would have been.
// Every noun has a type (он 1, она 2…) and every adjective a number 1–5, as in the Таблица notes (notes.html#t-tipy).
const N_END = {  // type: plural, after нет, after в / на, after люблю / хочу
  'он1': ['ы', 'а', 'е', ''], 'он2': ['и', 'я', 'е', ''], 'он3': ['и', 'я', 'е', ''], 'она1': ['ы', 'ы', 'е', 'у'], 'она2': ['и', 'и', 'е', 'ю'], 'она3': ['и', 'и', 'и', ''],
  'оно1': ['а', 'а', 'е', ''], 'оно2': ['я', 'я', 'е', ''] };
const N_MODEL = {
  'он1': ['стол', 'стол{ы`}', 'стол{а`}', 'стол{е`}', 'стол'], 'он2': ['музе`й', 'музе`{и}', 'музе`{я}', 'музе`{е}', 'музе`й'], 'он3': ['слова`рь', 'словар{и`}', 'словар{я`}', 'словар{е`}', 'слова`рь'],
  'она1': ['газе`та', 'газе`т{ы}', 'газе`т{ы}', 'газе`т{е}', 'газе`т{у}'], 'она2': ['неде`ля', 'неде`л{и}', 'неде`л{и}', 'неде`л{е}', 'неде`л{ю}'], 'она3': ['тетра`дь', 'тетра`д{и}', 'тетра`д{и}', 'тетра`д{и}', 'тетра`дь'],
  'оно1': ['окно`', 'о`кн{а}', 'окн{а`}', 'окн{е`}', 'окно`'], 'оно2': ['мо`ре', 'мор{я`}', 'мо`р{я}', 'мо`р{е}', 'мо`ре'] };
const CASES = ['pl', 'gen', 'loc', 'acc'];
const CASE_IS = { pl: 'the plural', gen: 'the ending after нет', loc: 'the ending after в and на', acc: 'the ending after люблю and хочу' };
const N_HEAD = ['оди`н', 'мно`го', 'нет', 'где?', 'хочу`'];
const A_MODEL = { 1: 'но`в{ый} но`в{ая} но`в{ое} но`в{ые}', 2: 'молод{о`й} молод{а`я} молод{о`е} молод{ы`е}', 3: 'ру`сск{ий} ру`сск{ая} ру`сск{ое} ру`сск{ие}', 4: 'хоро`ш{ий} хоро`ш{ая} хоро`ш{ее} хоро`ш{ие}', 5: 'си`н{ий} си`н{яя} си`н{ее} си`н{ие}' };
const G4 = ['он', 'она', 'оно', 'они'], BASE = ['ый', 'ая', 'ое', 'ые'];
const NO_Y = /[кгхжшчщ]$/, HUSH = /[жшчщ]$/, PARTNER = { 'ы': 'и', 'а': 'я', 'у': 'ю', 'и': 'ы', 'я': 'а', 'ю': 'у' };
const MEN_A = ['папа', 'дедушка', 'дядя'];

const gOf = t => t.replace(/\d/, '');
const typeName = t => t.replace(/(\d)/, ' $1');
function nStem(w, t) { const p = plain(w); return t === 'он1' ? p : p.slice(0, -1); }
function nEnding(w, t, c) {
  let e = N_END[t][CASES.indexOf(c)];
  if (e === 'ы' && NO_Y.test(nStem(w, t))) e = 'и';
  if (c === 'loc' && /и[яе]$/.test(plain(w))) e = 'и';
  return e;
}
function aEnding(e, g) {
  const i = G4.indexOf(g), p = plain(e.w), stem = p.slice(0, -2);
  let x = BASE[i];
  if (e.t === 5) return ['ий', 'яя', 'ее', 'ие'][i];
  if (e.t === 2 && i === 0) return 'ой';
  if (x[0] === 'ы' && NO_Y.test(stem)) x = 'и' + x[1];
  if (i === 2 && HUSH.test(stem) && e.t !== 2) x = 'ее';
  return x;
}

function nounSteps(e) {
  const p = plain(e.w), g = gOf(e.t), L = nStem(e.w, e.t).slice(-1), last = p.slice(-1), end = nEnding(e.w, e.t, e.c), out = [];
  out.push(MEN_A.includes(p) ? `${e.w} is a man, but it ends in -${last}, so its endings are like an она word.`
    : e.t === 'он1' ? `${e.w} ends in a consonant, so it is он.` : last === 'ь' ? `${e.w} ends in -ь. These can be он or она, so each one is learnt: this one is ${g}.` : `${e.w} ends in -${last}, so it is ${g}.`);
  if (e.c === 'loc') {
    out.push('After в and на, nearly every word takes -е.');
    out.push(/и[яе]$/.test(p) ? `Words in -ия and -ие are the exception: -ии.` : e.t === 'она3' ? 'она words in -ь are the exception: -и.' : e.t === 'он1' ? 'Add it to the end.' : `It replaces the -${last}.`);
  } else if (e.c === 'acc') {
    out.push('After люблю and хочу, она words in -а and -я change.');
    out.push(`-а becomes -у and -я becomes -ю, so here -${end}.`);
  } else {
    const pair = (e.c === 'pl' ? g !== 'оно' : g === 'она') ? ['ы', 'и'] : ['а', 'я'];
    out.push(e.c === 'pl' ? (g === 'оно' ? 'The plural of оно words: -а or -я.' : 'The plural of он and она words: -ы or -и.') : g === 'она' ? 'After нет, она words take -ы or -и.' : 'After нет, он and оно words take -а or -я.');
    out.push(end === 'и' && N_END[e.t][CASES.indexOf(e.c)] === 'ы' ? `Which one? ы is never written after ${L}, so -и.`
      : end === pair[1] ? `Which one? The word ends in -${last}, so the soft one: -${end}.` : `Which one? Nothing soft here (no -й, -ь, -я, -е), so -${end}.`);
  }
  if (e.x) out.push(`Also: ${e.x}.`);
  return out;
}
function adjSteps(e) {
  const i = G4.indexOf(e.g), p = plain(e.w), stem = p.slice(0, -2), L = stem.slice(-1), end = aEnding(e, e.g), b = BASE[i];
  const out = [e.m ? `${e.n} ends in -а or -я but is a man: он.` : `${e.n} is ${e.g}.`, `For ${e.g}, start from -${b}.`];
  if (e.t === 5) out.push(`${e.w} is one of the soft -ний adjectives: -${b} becomes -${end}.`);
  else if (e.t === 2 && i === 0) out.push('The ending is stressed, so -ый becomes -ой.');
  else if (b[0] === 'ы' && end[0] === 'и') out.push(`Check the letter before it: ы is never written after ${L}, so -${end}.`);
  else if (end === 'ее') out.push(`Check the letter before it: after ${L}, -ое becomes -ее.`);
  else if (i === 2 && HUSH.test(stem)) out.push(`After ${L} it would be -ее, but this ending is stressed, so -ое stays.`);
  else out.push(`Check the letter before it: ${L}. Nothing to change, so -${end}.`);
  return out;
}
const endingSteps = e => e.k === 'a' ? adjSteps(e) : nounSteps(e);

// What the wrong ending would have been right for. x: the ending typed or picked.
function endingDiag(e, x) {
  if (x === 'pl') return `${e.pl} is the plural. Here you need the ending after нет.`;
  if (e.k === 'n' && (x === '=' || (e.t !== 'он1' && x === plain(e.w).slice(-1))))
    return e.c === 'pl' ? `${e.w} is one. Here there is more than one.` : `That is the word unchanged. ${{ gen: 'After нет', loc: 'After в and на', acc: 'After люблю and хочу' }[e.c]} it has to change.`;
  if (!x || !/^[а-яё]{1,3}$/.test(x)) return '';
  if (e.k === 'a') {
    const right = aEnding(e, e.g), stem = plain(e.w).slice(0, -2), L = stem.slice(-1);
    if (x === right) return '';
    if (x[0] === 'ы' && NO_Y.test(stem)) return `-${x}: ы is never written after ${L}. Use и.`;
    const other = G4.find(g => g !== e.g && aEnding(e, g) === x);
    if (other) return `-${x} is the ${other} ending. ${e.n} is ${e.g}.`;
    if (x === 'ие' && e.g === 'они') return `-ие is an они ending, but only after к, г, х, ж, ш, ч, щ (ру\`сские) and in soft adjectives (си\`ние). After ${L} it is -ые.`;
    if (x === 'ий' && e.g === 'он') return `-ий is an он ending, but only after к, г, х, ж, ш, ч, щ and in soft adjectives. Here it is -${right}.`;
    if (x === 'ее' && e.g === 'оно') return `-ее is an оно ending, but only after ж, ш, ч, щ and in soft adjectives. After ${L} it is -ое.`;
    if (x === 'яя' && e.g === 'она') return '-яя is only for soft adjectives like си`ний. Here it is -ая.';
    if (x === BASE[G4.indexOf(e.g)]) return `-${x} is the usual ${e.g} ending, but this adjective changes it to -${right}.`;
    if (x === 'ой' && e.g === 'он') return `-ой is only for a stressed ending (молодо\`й). Here it is -${right}.`;
    const of = { 'он': ['ый', 'ий', 'ой'], 'она': ['ая', 'яя'], 'оно': ['ое', 'ее'], 'они': ['ые', 'ие'] }, whose = G4.find(g => of[g].includes(x));
    if (whose && whose !== e.g) return `-${x} is an ${whose} ending. ${e.n} is ${e.g}, so -${of[e.g].slice(0, -1).join(', -')} or -${of[e.g].slice(-1)}.`;
    return '';
  }
  const right = nEnding(e.w, e.t, e.c), g = gOf(e.t), stem = nStem(e.w, e.t), last = plain(e.w).slice(-1);
  if (x === right) return '';
  if (x === 'ы' && NO_Y.test(stem)) return `-ы: ы is never written after ${stem.slice(-1)}. Use и.`;
  if (PARTNER[x] === right) return /[ыау]/.test(x) ? `-${x} and -${right} are partners, so you had the right idea. The word ends in -${last}, so take the soft one: -${right}.` : `-${x} and -${right} are partners, so you had the right idea. This word doesn't end in -й, -ь, -я or -е, so take -${right}.`;
  const c = CASES.find(k => k !== e.c && nEnding(e.w, e.t, k) === x);
  if (c) return `-${x} is ${CASE_IS[c]}. Here you need ${CASE_IS[e.c]}.`;
  if (e.c === 'pl' && /[ыи]/.test(x) && g === 'оно') return `-${x} is the plural for он and она words. оно words take -а or -я.`;
  if (e.c === 'pl' && /[ая]/.test(x)) return `-${x} is the plural for оно words. ${e.w} is ${g}.`;
  if (e.c === 'gen' && /[ыи]/.test(x)) return `-${x} after нет is for она words. ${e.w} is ${g}.`;
  if (e.c === 'gen' && /[ая]/.test(x)) return `-${x} after нет is for он and оно words. ${e.w} changes like an она word.`;
  return '';
}
// The row of the table this word follows, with the form asked for marked.
function endingRow(e) {
  const cells = e.k === 'a' ? A_MODEL[e.t].split(' ') : N_MODEL[e.t], head = e.k === 'a' ? G4 : N_HEAD, on = e.k === 'a' ? G4.indexOf(e.g) : CASES.indexOf(e.c) + 1;
  return `<table class="erow"><tr>${head.map((h, i) => `<th${i === on ? ' class="on"' : ''}>${mixed(h)}</th>`).join('')}</tr><tr>${cells.map((c, i) => `<td${i === on ? ' class="on"' : ''}>${mixed(c)}</td>`).join('')}</tr></table>`;
}
const endingType = e => e.k === 'a' ? `тип ${e.t}` : `тип: ${typeName(e.t)}`;
