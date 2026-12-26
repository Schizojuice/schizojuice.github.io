/* The game room: two calculators and two quizzes. The questions and points are in quizzes.js. */
const GameRoom = ({ $, crossed, play, wait, calm }) => {
const num = id => parseFloat($(id).value) || 0; // an empty box counts as 0
const nice = (n, most = 2) => n.toLocaleString(undefined, { maximumFractionDigits: most });
const make = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text !== undefined) e.textContent = text; return e; };

/* ---------- strength tester: effective damage per second ---------- */
const SWINGS = [[1, "Not even a wobble. ~~It felt that, though.~~"], [1e3, "A gentle tap! ~~The puck sighed.~~"], [1e4, "Not bad! ~~Something under the floor looked up.~~"], [1e5, "Strong! ~~Please don't hit it when it's looking.~~"], [1e6, "So close to the bell! ~~It flinched.~~"], [Infinity, "You rang the bell! ~~It wasn't a bell.~~"]];
let swings = 0;
$('damageform').onsubmit = async e => {
  e.preventDefault();
  const rate = num('d-rate'), multi = num('d-multi'), crit = num('d-crit') / 100, critDamage = num('d-critdmg'), status = num('d-status') / 100, damage = num('d-damage');
  const dps = damage * (1 + crit * (critDamage - 1)) * rate, crits = rate * multi * crit, procs = rate * multi * status;
  $('d-dps').textContent = nice(dps); $('d-crits').textContent = crits.toFixed(2); $('d-procs').textContent = procs.toFixed(2);
  const row = $('d-history').tBodies[0].insertRow(0);
  for (const t of [++swings, rate.toFixed(2), multi.toFixed(2), (crit * 100).toFixed(1) + '%', critDamage.toFixed(2), (status * 100).toFixed(1) + '%', damage.toFixed(2), nice(dps), crits.toFixed(2), procs.toFixed(2)]) row.insertCell().textContent = t;
  $('d-board').hidden = false;
  const high = Math.max(0, Math.min(1, Math.log10(Math.max(dps, 0) + 1) / 6)), puck = $('puck');
  $('tower').classList.remove('rang'); puck.style.transform = 'none'; play('step', 0, 0); await wait(calm ? 0 : 60);
  puck.style.transform = `translateY(${-high * 292}px)`; $('d-note').innerHTML = crossed(SWINGS.find(s => dps < s[0])?.[1] || SWINGS.at(-1)[1]);
  if (dps >= 1e6) { await wait(calm ? 0 : 420); play('bell'); $('tower').classList.add('rang'); }
};
$('d-clear').onclick = () => { $('d-history').tBodies[0].replaceChildren(); $('d-board').hidden = true; swings = 0; $('puck').style.transform = 'none'; $('tower').classList.remove('rang'); $('d-note').innerHTML = crossed("Scoreboard cleared! ~~It remembers.~~"); };

/* ---------- blood pressure machine: effective health ---------- */
function squeeze(n) {
  const armor = num('h-armor' + n), less = armor / (armor + 300), total = num('h-health' + n) / (1 - less) + num('h-shield' + n) / (1 - .5);
  $('h-less' + n).textContent = (less * 100).toFixed(2) + '%'; $('h-total' + n).textContent = nice(total); $('h-adapted' + n).textContent = nice(total / (1 - .9));
  return total;
}
function checkup() {
  const two = $('h-compare').checked, adapted = $('h-adapt').checked, a = squeeze(1), b = squeeze(2);
  $('h-second').hidden = !two; for (const n of [1, 2]) $('h-row' + n).hidden = !adapted;
  $('h-note').innerHTML = crossed(two && (a || b) ? (a === b ? "You're the same! ~~Exactly the same.~~" : `${a > b ? 'The first' : 'The second'} one lasts longer, by ${nice(Math.abs(a - b))}! ~~It will need to.~~`)
    : a === 0 ? "Please put your arm in the cuff. ~~It only takes one.~~" : a < 1e3 ? "You're a little fragile! ~~It can tell.~~" : a < 1e4 ? "Perfectly healthy! ~~For now.~~" : "Very healthy! ~~The machine asked how you're still standing.~~");
}
$('healthform').oninput = checkup;
$('healthform').onsubmit = e => { e.preventDefault(); checkup(); play('breath', 0); $('cuff').classList.remove('tight'); $('cuff').getBoundingClientRect(); $('cuff').classList.add('tight'); };

/* ---------- both quizzes ask one question at a time ---------- */
function quiz(box, questions, words, finish) {
  let given = [];
  const button = (text, className, onclick) => { const b = make('button', className, text); b.type = 'button'; b.onclick = onclick; return b; };
  function start() { given = []; ask(); }
  function ask(moved) {
    const at = given.length, q = questions[at], list = make('div', 'answers');
    if (!q) { box.replaceChildren(...finish(given), button('Start over', 'btn', () => { start(); box.closest('dialog').scrollTop = 0; box.querySelector('h3').focus(); })); play('bell'); }
    else {
      const title = make('h3', '', q.text), count = make('p', 'count', `${words} ${at + 1} of ${questions.length}`);
      list.append(...q.answers.map(a => button(a.text, '', () => { play('blink', 0); given.push(a); ask(true); })));
      box.replaceChildren(count, title, list); if (at) box.append(button('‹ Back', 'btn alt', () => { given.pop(); ask(true); }));
    }
    const top = box.querySelector('h3'); if (top) { top.tabIndex = -1; if (moved) { top.focus({ preventScroll: true }); box.closest('dialog').scrollTop = 0; } }
  }
  return start;
}

/* ---------- fortune teller: which Warframe ---------- */
const warframe = quiz($('w-quiz'), WARFRAME_QUESTIONS, 'Card', given => {
  const score = Object.fromEntries(WARFRAMES.map(w => [w, 5]));
  for (const a of given) for (const [w, points] of Object.entries(a.points)) score[w] += points;
  const best = Math.max(...Object.values(score)), top = WARFRAMES.filter(w => score[w] === best), cards = make('ul', 'fates');
  cards.append(...top.map(w => make('li', '', w))); const note = make('p'); note.innerHTML = crossed(top.length > 1 ? "The cards can't decide. Pick the one that looked at you. ~~One of them did.~~" : "The cards are certain! ~~They've been waiting for you.~~");
  return [make('h3', '', top.length > 1 ? 'You should main one of these' : 'You should main'), cards, note];
});

/* ---------- arcade cabinet: which killer ---------- */
function wanted(id, score) {
  const k = KILLERS[id], li = make('li'), img = new Image(384, 768), text = make('div'), tags = make('p', 'tags'), wiki = make('a', '', 'Wiki ›');
  img.src = `assets/killers/${id}.webp`; img.alt = ''; img.loading = 'lazy'; wiki.href = k.wiki; wiki.target = '_blank'; wiki.rel = 'noopener';
  text.append(make('h4', '', k.name), make('b', 'pts', score + ' pts'), make('p', '', k.description));
  if (k.tips) { const tips = make('ul'); tips.append(...k.tips.map(t => make('li', '', t))); text.append(make('h5', '', 'Play tips'), tips); }
  if (k.dlc) tags.append(make('span', '', 'DLC')); if (k.licensed) tags.append(make('span', '', 'Licensed')); tags.append(wiki); text.append(tags); li.append(img, text); return li;
}
const killer = quiz($('k-quiz'), KILLER_QUESTIONS, 'Question', given => {
  const score = Object.fromEntries(Object.keys(KILLERS).map(k => [k, 0]));
  given.forEach((a, i) => { for (const [group, points] of Object.entries(a.points)) for (const k of KILLER_QUESTIONS[i].groups[group] || []) if (k in score) score[k] += points; });
  const all = Object.entries(score).sort((a, b) => b[1] - a[1]), top = make('ol', 'wanted'), others = make('ol', 'wanted'), more = make('details');
  top.append(...all.slice(0, 3).map(k => wanted(...k))); others.append(...all.slice(3).map(k => wanted(...k))); more.append(make('summary', '', `Everyone else (${all.length - 3})`), others);
  return [make('h3', '', `You are ${KILLERS[all[0][0]].name}`), top, more];
});
checkup();
return { warframe, killer };
};
