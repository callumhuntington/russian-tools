// «Вы выбрали»: after a wrong choice, what the chosen option means, with its picture where there is one.
// Meanings: GLOSS (single words, data/bank.js) and MEAN (phrases, forms, English options, data/meanings.js; "!" = why it isn't right).
const TREE_OF = {};
BANK.forEach(i => { if (i.type === 'kartin' && i.p.tree && i.p.hi.length === 1) (TREE_OF[i.p.tree] = TREE_OF[i.p.tree] || {})[plain(i.o[i.a]).toLowerCase()] = i.p.hi[0]; });
const treeIdOf = (o, t) => (TREE_OF[t] || {})[plain(o).toLowerCase()];
const meanKey = o => plain(o).replace(/[!.?…]+$/, '').toLowerCase();
// An adjective in any form (дли`нная, се`рая маши`на): its meaning and which words the form goes with.
const FORM_OF = { 'ый': 'он', 'ий': 'он', 'ой': 'он', 'ая': 'она`', 'яя': 'она`', 'ое': 'оно`', 'ее': 'оно`', 'ые': 'они`', 'ие': 'они`' };
const ADJ_STEM = {};
Object.keys(GLOSS).forEach(w => { if (/(ый|ий|ой)$/.test(w) && !/ /.test(w)) ADJ_STEM[w.slice(0, -2)] = GLOSS[w]; });
function adjMeaning(o) {
  const [w] = plain(o).toLowerCase().split(' '), end = w.slice(-2), m = FORM_OF[end] && ADJ_STEM[w.slice(0, -2)];
  return m ? `${m} (the ${FORM_OF[end]} form)` : '';
}
function pickedRow(it, o) {
  const k = meanKey(o), en = !isRu(o), letter = it.type === 'zvuk' && /^[а-яё]$/.test(k);
  if (it.type === 'udarenie') return '';
  let m = letter ? MEAN['#' + k] : MEAN[k] || GLOSS[k] || adjMeaning(o);
  if (it.type === 'kartin' && it.e && it.e.k === 'n') m = '';  // endings have their own line, «Ваш ответ»
  if (!m || m === o) return '';
  const v = visual(en ? m.split(',')[0] : o), img = /v-num/.test(v) && /^\d+$/.test(m) ? '' : v;
  const why = m[0] === '!';
  const note = treeIdOf(o, it.p.tree) ? ' <span class="en">(outlined on the tree)</span>' : '';
  return `<span class="pk">${img}<span>${t(o)} ${why ? `<span class="mix">— ${mixed(m.slice(1))}</span>` : `<span class="en">— ${mixed(m)}</span>`}${note}</span></span>`;
}
