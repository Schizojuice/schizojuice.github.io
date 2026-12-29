/* Draws the station outside, stuck in 1973, and moves the animals around. Has to load before store.js. */
{
const $ = id => document.getElementById(id);
const r = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
const p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
const t = (x, y, size, f, words, more = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" text-anchor="middle" ${more}>${words}</text>`;
const wide = w => `textLength="${w}" lengthAdjust="spacingAndGlyphs"`; // so it fits its sign in any font
const fade = (id, stops) => `<linearGradient id="${id}" x2="0" y2="1">${stops.map(([at, c, o = 1]) => `<stop offset="${at}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</linearGradient>`;
const INK = '#2a2422', CREAM = '#f3ecd8', GREEN = '#4d8a2a', GOLD = '#e2a92e', ORANGE = '#d8612a', RED = '#b8302a';
let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647; // the same forest every time

/* ---------- the forest ---------- */
const pine = (x, y, h, c, l) => {
  const w = h * .21; let d = '', e = '';
  for (let k = 0; k < 5; k++) {
    const b = y - h * (.1 + k * .165), W = w * (1 - k * .17), T = b - h * (k === 4 ? .24 : .27);
    d += `M${x} ${T}L${x + W} ${b}Q${x} ${b + h * .035} ${x - W} ${b}Z`; e += `M${x} ${T}L${x - W} ${b}L${x - W * .35} ${b}Z`;
  }
  return r(x - h * .018, y - h * .12, h * .036, h * .12, '#5a3d2a') + p(d, c) + p(e, l, 'opacity=".55"');
};
const leafy = (x, y, h, c, l) => `<g transform="translate(${x} ${y}) scale(${h / 100})">${p('M-4 0L-3 -40L-16 -56L-12 -58L0 -46L12 -60L16 -57L3 -40L5 0Z', '#6b4a33')}<g fill="${c}"><circle cx="-18" cy="-62" r="18"/><circle cx="18" cy="-60" r="19"/><circle cx="0" cy="-78" r="22"/><circle cx="0" cy="-56" r="16"/></g><g fill="${l}" opacity=".7"><circle cx="-21" cy="-68" r="9"/><circle cx="12" cy="-68" r="9"/><circle cx="-5" cy="-87" r="10"/></g></g>`;
const fern = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#5fb04a" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M0 0Q-8 -12 -17 -9M0 0Q-5 -16 -10 -18M0 0Q0 -14 1 -21M0 0Q5 -16 11 -17M0 0Q8 -11 17 -8"/></g>`;
const mushroom = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${r(-1.8, -7, 3.6, 7, '#fff3dc')}${p('M-7 -6Q0 -17 7 -6Z', '#d8392e')}<circle cx="-2" cy="-9" r="1.2" fill="#fff"/><circle cx="2.6" cy="-8" r="1" fill="#fff"/></g>`;
const gap = x => Math.abs(x - 1155), road = y => [1135 - (y - 430) * .914, 1175 + (y - 430) * 1.328]; // where the trees part, and the edges of the road
const mist = (y, h, o) => r(0, y, 1280, h, 'url(#s-mist)', `opacity="${o}"`);

let land = `<defs>${fade('s-mist', [[0, '#e4f2e6', 0], [.8, '#e4f2e6', .8], [1, '#e4f2e6', 0]])}${fade('s-ground', [[0, '#3f8a45'], [.35, '#4f9440'], [1, '#3a6f33']])}</defs>`
  + `<g transform="translate(0 370)">${p('M0 40L70 14L150 34L250 4L340 30L450 8L560 34L680 14L790 36L900 2L1000 28L1100 10L1200 32L1280 16V80H0Z', '#8fb8c4')}${p('M0 60L90 38L170 52L260 28L360 50L470 34L560 55L660 40L760 58L880 30L990 48L1080 36L1180 52L1280 40V80H0Z', '#79aab0')}${p('M0 70L140 58L300 66L420 56L600 68L780 60L940 70L1120 58L1280 66V80H0Z', '#6fa68c')}</g>`
  + r(0, 430, 1280, 290, 'url(#s-ground)')
  + p('M1135 430H1175L1560 720H870Z', '#6b6964') + p('M1135 430H1139L882 720H870Z', '#d8d2c2')
  + `<g fill="#e0b040"><path d="M1154 440H1156L1157 447H1155ZM1158 470H1161L1163 486H1160ZM1167 520H1172L1176 548H1171ZM1183 600H1191L1198 650H1189ZM1205 700H1216L1222 720H1210Z"/></g>`
  + p('M0 540Q300 522 700 524L1048 526L985 595L905 682L870 720H0Z', '#a7a196') + p('M0 540Q300 522 700 524L1048 526', 'none', 'stroke="#c4bdae" stroke-width="3"')
  + '<path d="M0 640L880 612M210 536L60 720M700 526L640 720" fill="none" stroke="#857e72" stroke-width="1.5" opacity=".7"/>';
for (let i = 0; i < 9; i++) land += `<ellipse cx="${120 + R() * 720}" cy="${560 + R() * 140}" rx="${14 + R() * 34}" ry="${3 + R() * 5}" fill="#4c463f" opacity="${.12 + R() * .16}"/>`; // oil
land += '<path d="M150 676Q400 640 640 646T842 634" fill="none" stroke="#1d1a18" stroke-width="4"/>'; // the hose that rings the bell
for (let x = -10; x < 1300; x += 17 + R() * 9) land += pine(x, 438, (105 + R() * 50) * Math.min(1, .3 + gap(x) / 130), '#6fae98', '#93cbb0');
land += mist(350, 95, .55);
for (let x = -16; x < 1310; x += 25 + R() * 15) {
  if (gap(x) < 48) continue;
  const h = (135 + R() * 55) * Math.min(1, .45 + gap(x) / 220);
  land += R() > .24 ? pine(x, 450, h, '#3b8a5c', '#62b070') : leafy(x, 450, h * .8, '#6aa83e', '#a3d256');
}
land += mist(380, 80, .35);
for (let i = 0; i < 760; i++) { // grass and flowers
  const y = 452 + R() * R() * 180, x = R() * 1280, [a, b] = road(y);
  if ((x > a - 6 && x < b + 6) || (y > 524 && x < a)) continue;
  const h = 3 + (y - 430) * .055 + R() * 2;
  land += `<path d="M${x} ${y}l-${h * .4} -${h}M${x} ${y}v-${h * 1.2}M${x} ${y}l${h * .4} -${h}" stroke="${['#4f9a3c', '#6fb548', '#8fcb55', '#3f8438', '#a5d662'][i % 5]}" stroke-width="${.7 + h * .07}" fill="none"/>`;
  if (i % 9 === 0) land += `<circle cx="${x + 1}" cy="${y - h * 1.2}" r="${.9 + h * .12}" fill="${['#fff', '#ffe05a', '#c98ae8'][i / 9 % 3]}"/>`;
}
$('land').innerHTML = land;

// the nearest trees are separate, so they can sway
const tree = (draw, x, y, h) => `<svg class="abs lay sway" style="left:${x - h * .25}px;top:${y - h * 1.08}px;width:${h * .5}px;height:${h * 1.12}px;--d:${5 + R() * 4}s;--dl:-${R() * 9}s" viewBox="${-h * .25} ${-h * 1.08} ${h * .5} ${h * 1.12}"><ellipse rx="${h * .17}" ry="4" fill="#123018" opacity=".35"/>${draw(h)}</svg>`;
$('trees').innerHTML = [[-4, 492, 215], [88, 474, 185], [150, 484, 215], [232, 472, 190], [300, 486, 220], [362, 474, 185], [1008, 470, 175], [1048, 484, 190], [1262, 470, 180], [1296, 490, 220]].map(a => tree(h => pine(0, 0, h, '#22683f', '#469850'), ...a)).join('')
  + [[118, 478, 120], [268, 482, 125]].map(([x, y, h]) => tree(() => leafy(0, 0, h, '#58993a', '#97cc4e'), x, y, h)).join('')
  + `<svg class="abs full lay" viewBox="0 0 1280 720">${[[84, 500, .9], [136, 512, 1.1], [176, 498, .9], [240, 508, 1.1], [288, 514, 1], [318, 500, .9], [1040, 506, .9], [1060, 488, .7], [1254, 494, .9], [1272, 506, 1]].map(a => fern(...a)).join('')}${[[116, 520, 1], [123, 522, .7], [302, 518, .9], [1034, 518, .8]].map(a => mushroom(...a)).join('')}</svg>`;

/* ---------- the building ---------- */
const stripes = y => r(380, y, 580, 5, GREEN) + r(380, y + 5, 580, 4, GOLD) + r(380, y + 9, 580, 4, ORANGE);
let mart = `<defs>${fade('s-shade', [[0, '#000', .1], [.2, '#000', 0], [1, '#7a5a30', .12]])}${fade('s-bay', [[0, '#000', .35], [1, '#a07840', .3]])}</defs>`
  + `<g stroke="#4b3b30"><path d="M1215 440V404M1207 410H1223" stroke-width="3"/><path d="M1262 466V372" stroke-width="6"/><path d="M1242 382H1280M1246 394H1280" stroke-width="3.5"/><path d="M1150 416Q1185 418 1209 410Q1236 406 1246 382M1150 420Q1188 424 1221 410Q1250 408 1276 382" stroke-width="1.2" fill="none"/></g>`
  + '<ellipse cx="672" cy="533" rx="310" ry="7" fill="#000" opacity=".28"/>' + r(380, 340, 580, 192, CREAM) + r(380, 340, 580, 192, 'url(#s-shade)');
for (let x = 409; x < 960; x += 29) mart += r(x, 356, 1, 174, '#cfc6ae');
for (let y = 380; y < 530; y += 25) mart += r(380, y, 580, 1, '#cfc6ae');
mart += r(374, 332, 592, 10, '#d9d2c0') + stripes(342) + r(380, 524, 580, 8, '#8b857a')
  + t(454, 379, 12.5, RED, 'MECHANIC ON DUTY', wide(127)) + t(599, 379, 12.5, RED, 'TIRES') + t(673, 379, 12.5, RED, 'LUBE')
  // the open bay, with a car up on stands
  + r(394, 388, 120, 142, '#8a8478') + r(398, 392, 112, 138, '#2b2622') + r(398, 392, 112, 138, 'url(#s-bay)') + r(398, 392, 112, 9, '#d8d0bc') + [400, 438, 476].map(x => r(x, 394, 32, 5, '#7f98a0')).join('')
  + r(404, 420, 100, 2, '#5b5148') + [[408, 9], [420, 5], [429, 12], [445, 6], [455, 9], [492, 8]].map(([x, h]) => r(x, 420 - h, 5, h, '#93877a')).join('')
  + '<path d="M470 425v12M478 425v16M486 425v9M462 425v14" stroke="#4a4038" stroke-width="2"/><g fill="none" stroke="#171310" stroke-width="5"><circle cx="409" cy="437" r="8"/><circle cx="409" cy="452" r="8"/></g>'
  + p('M418 494V474Q419 466 428 464L436 446Q437 443 442 443H474Q479 443 480 446L488 464Q497 466 498 474V494Z', '#8c4a36') + p('M433 463L440 448H476L483 463Z', '#4a565a') + r(415, 486, 86, 7, '#c9c4b8') + r(422, 472, 14, 8, '#c23a2c') + r(480, 472, 14, 8, '#c23a2c') + r(447, 476, 22, 9, '#d9b24a') + r(423, 493, 13, 22, '#14110f') + r(480, 493, 13, 22, '#14110f') + p('M448 520L453 496H463L468 520Z', RED)
  // the closed one
  + r(568, 388, 126, 142, '#8a8478') + r(572, 392, 118, 138, '#e6dfcc');
for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) mart += r(576 + i * 28.6, 396 + j * 27, 24, 21, j % 4 ? '#55666a' : '#d6ceb8', 'stroke="#a9a08c"') + (j % 4 ? p(`M${578 + i * 28.6} ${415 + j * 27}l10 -17h6l-10 17Z`, '#b9c8c6', 'opacity=".5"') : '');
for (let i = 0; i < 4; i++) mart += r(520, 518 - i * 11, 44, 11, '#1d1a18', 'rx="5"') + r(524, 523 - i * 11, 36, 1.5, '#4a4541');
mart += r(714, 402, 160, 92, '#b9b3a5') + r(892, 402, 54, 128, '#b9b3a5')
  + r(876, 430, 15, 20, '#fffaf0', 'stroke="#8a8478"') + t(883.5, 437, 4, INK, 'REST') + t(883.5, 442, 3.6, INK, 'ROOMS') + p('M880 446h6l-2-2m2 2l-2 2', 'none', `stroke="${INK}" stroke-width=".8"`);
{ let shut = r(398, 392, 112, 138, '#e6dfcc');
for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) shut += r(402 + i * 27, 396 + j * 27, 23, 21, j % 4 ? '#55666a' : '#d6ceb8', 'stroke="#a9a08c"') + (j % 4 ? p(`M${404 + i * 27} ${415 + j * 27}l10 -17h6l-10 17Z`, '#b9c8c6', 'opacity=".5"') : '');
shut += `<g transform="rotate(2 454 462)">${p('M432 452L454 436L476 452', 'none', 'stroke="#5b5148" stroke-width="1.5"')}${r(424, 451, 60, 24, '#fffdf0', 'stroke="#8a2a22"')}${t(454, 461, 8, RED, 'MECHANIC', wide(44))}${t(454, 471, 8, RED, 'AT LUNCH', wide(42))}</g>`;
mart += `<g class="lunch">${shut}</g>`; }
$('mart').innerHTML = mart;
$('signpost').innerHTML = `<svg viewBox="1022 468 60 52" aria-hidden="true">${r(1046, 470, 5, 48, '#7a5638') + p('M1024 472H1070L1080 482L1070 492H1024Z', '#b58a55', 'stroke="#6b4a30" stroke-width="1.5"') + t(1049, 480.5, 7.5, '#3a2414', 'PICNIC', wide(28)) + t(1049, 489, 7.5, '#3a2414', 'AREA', wide(20))}</svg>`;
$('martsign').innerHTML = r(1, 1, 146, 26, '#fffaf0', 'stroke="#8a8478" stroke-width="2"') + t(74, 21, 20, GREEN, 'GAS-N-GO', wide(110));

// the office window, with Clark in it unless he's at lunch
let shelves = '';
for (let k = 0; k < 3; k++) { shelves += r(84, 26 + k * 20, 64, 2, '#7a6a50'); for (let i = 0; i < 8; i++) shelves += r(86 + i * 7.7, 14 + k * 20, 5.5, 12, [GREEN, GOLD, '#c9c4b8', ORANGE, '#3b6a8f'][(i * 2 + k) % 5]); }
const glass = fade('s-glass', [[0, '#8fa9a6'], [1, '#5b6c68']]);
$('office').innerHTML = `<defs>${glass}</defs>${r(0, 0, 152, 84, 'url(#s-glass)')}<rect class="lamp" width="152" height="84" fill="#ffe3a6"/>`
  + `<g id="wclark" transform="translate(10 1) scale(.25)">${document.querySelector('#clark .bob').outerHTML.replace(/ id="\w+"/g, '')}</g>`
  + r(6, 56, 72, 28, '#6d5136') + r(60, 44, 16, 12, '#a79f8f') + r(62, 46, 12, 4, '#3a3632')
  + shelves + p('M2 84L40 0H58L20 84ZM68 84L106 0H113L75 84Z', '#fff', 'opacity=".18"');
$('doorway').innerHTML = r(0, 0, 46, 121, 'url(#s-glass)') + '<rect class="lamp" width="46" height="121" fill="#ffe3a6"/>' + r(0, 62, 46, 6, '#d8d2c2')
  + `<circle cx="23" cy="28" r="10" fill="none" stroke="#3a6a2c" stroke-width="6"/>${p('M23 36l-6 6 6-2 6 2Z', RED)}${p('M2 120L30 2H38L10 120Z', '#fff', 'opacity=".18"')}`
  + `<g class="lunch">${r(0, 0, 46, 61, '#cdbf9a')}${[8, 16, 24, 32, 40, 48, 56].map(y => r(0, y, 46, 1, '#a99a74')).join('')}</g>`
  + `<g class="lunch padlock">${p('M36 68V63Q36 58 40 58T44 63V68', 'none', 'stroke="#77736c" stroke-width="2"')}${r(33.5, 67, 13, 11, '#d9a92e', 'rx="1.5" stroke="#6b4a1a"')}<circle cx="40" cy="72" r="1.6" fill="#3a2414"/></g>`
  + `<g class="lunch" transform="rotate(-3 23 40)">${r(3, 20, 40, 38, '#fffdf0', 'stroke="#8a2a22"')}${t(23, 31, 9, RED, 'OUT TO', wide(33))}${t(23, 41, 9, RED, 'LUNCH', wide(33))}${t(23, 52, 6.6, INK, 'BACK 12:30', wide(36))}</g>`;

/* ---------- the pumps, the canopy and the signs ---------- */
$('forecourt').innerHTML = [252, 632].map(x => r(x, 290, 18, 252, '#e4dcc8') + r(x, 290, 5, 252, '#fff', 'opacity=".5"') + r(x + 13, 290, 5, 252, '#000', 'opacity=".14"') + r(x, 500, 18, 42, GREEN) + r(x, 494, 18, 6, GOLD)).join('')
  + [186, 334, 518].map(x => r(x - 26, 527, 96, 8, '#cfc8b8') + r(x - 26, 533, 96, 4, '#8d8678')).join('')
  + r(388, 500, 26, 28, 'none', 'stroke="#6b655a" stroke-width="2"') + [0, 1, 2, 3, 4, 5].map(i => r(390 + i % 3 * 8, 503 + (i / 3 | 0) * 13, 6.5, 10, [GOLD, GREEN, '#c9c4b8'][(i % 3 + (i / 3 | 0)) % 3])).join('')
  + r(176, 288, 518, 9, '#c9c1ae');
const PUMPS = [['LEADED', GREEN, '38.9', '94', 'CONTAINS LEAD'], ['UNLEADED', '#2f6fa8', '40.9', '91', 'NO LEAD'], ['DIESEL', '#3a3632', '34.9', '', 'DIESEL FUEL ONLY']];
PUMPS.forEach(([name, c, price, octane, note], i) => {
  const dial = (y, words, n, cls = '') => r(15, y, 23, 6.4, '#f4eedc') + t(26.5, y + 5.4, 6.2, '#161210', n, `letter-spacing=".6" ${cls}`) + t(9.6, y + 4.6, 2.6, '#e8dfca', words);
  $('pump' + (i + 1)).innerHTML = `<svg viewBox="0 0 64 90" aria-hidden="true">${r(1, 1, 44, 88, CREAM, 'rx="2" stroke="#8a8478"')}<g transform="translate(1 1)">${r(0, 0, 44, 14, c)}${t(22, 10.2, 8, '#fff', name, wide(name.length * 4.9))}`
    + r(4, 17, 36, 27, '#26221f', 'rx="1.5"') + dial(19, 'SALE', '0 0 0', 'class="sale"') + dial(27, 'GAL', '0 0 0') + dial(35, 'PRICE', price)
    + r(3, 47, 15, 11, '#fff8dc', 'stroke="#555" stroke-width=".5"') + t(10.5, 51, 2.9, INK, 'CEILING') + t(10.5, 56.4, 4.6, INK, price)
    + r(20, 47, 10, 11, '#f2c62c', 'stroke="#222" stroke-width=".5"') + t(25, octane ? 51 : 54, 2.6, INK, octane ? 'OCTANE' : 'TRUCKS') + t(25, 56.6, 5, INK, octane) + t(36, 58, 13, c, i + 1)
    + r(0, 63, 44, 3, GREEN) + r(0, 66, 44, 3, GOLD) + r(0, 69, 44, 3, ORANGE) + t(22, 81, 4, INK, note) + r(44, 22, 6, 16, '#9a9488')
    + '<path d="M47 24C66 16 66 80 52 80S46 60 48 38" fill="none" stroke="#1b1817" stroke-width="3.5"/>'
    + (octane ? '' : `<g transform="rotate(-8 22 54)">${r(2, 44, 40, 21, '#c8281e')}${t(22, 53, 8, '#fff', 'OUT OF', wide(28))}${t(22, 62, 8, '#fff', 'ORDER', wide(26))}</g>`) + '</g></svg>';
});
const price = (y, name, cents) => `<text x="12" y="${y}" font-size="12.5" fill="${INK}" ${name === 'UNLEADED' ? wide(69) : ''}>${name}</text><text x="120" y="${y + 5}" font-size="22" fill="${cents ? INK : RED}" text-anchor="end" ${cents ? '' : 'id="juice"'}>${cents || '??'}</text><text x="122" y="${y - 4}" font-size="12" fill="${cents ? INK : RED}">${cents ? '9' : '¢'}</text>` + (cents ? r(122, y - 2, 8, 1.4, INK) + r(10, y + 9, 126, 1, '#cfc7b4') : '');
$('pricesign').innerHTML = `<svg viewBox="0 0 146 186" aria-hidden="true">${r(2, 2, 142, 182, '#fbf6e8', 'rx="12" stroke="#cfc7b4" stroke-width="4"')}<g transform="translate(2 2)">${p('M12 2H130Q140 2 140 12V46H2V12Q2 2 12 2Z', GREEN)}${t(71, 33, 25, '#fff', 'GAS-N-GO', wide(131))}${r(2, 46, 138, 4, GOLD)}${r(2, 50, 138, 4, ORANGE)}${price(72, 'LEADED', '38')}${price(99, 'UNLEADED', '40')}${price(126, 'DIESEL', '34')}${price(153, 'JUICE')}${t(71, 174, 8, '#7a6f60', 'SNACKS · ICE · MAPS', wide(102))}</g></svg>`;
$('board').innerHTML = `<ellipse cx="62" cy="86" rx="68" ry="6" fill="#000" opacity=".25"/><g transform="translate(10 8)"><path d="M10 0L-2 78M92 0L104 78" stroke="#8a6a42" stroke-width="6"/><g transform="rotate(-1.5 50 30)">${r(-8, -6, 118, 64, '#f6efd9', 'stroke="#8a6a42" stroke-width="3"')}${t(51, 14, 16, RED, '10 GAL. LIMIT', wide(88))}${t(51, 31, 12.5, INK, 'NEED A HAND?', wide(77))}${t(51, 48, 11, INK, 'ASK CLARK', wide(53))}</g></g>`;
// the phone booth: its own little light comes on when it gets dark
$('booth').innerHTML = `<g class="lay">${r(0, 0, 54, 122, '#b7bdbd')}${r(4, 17, 46, 100, '#8fb0b4')}</g><g class="bulb">${r(0, 0, 54, 14, '#f4fbff')}${r(4, 17, 46, 100, '#e8f6da')}</g><g class="lay">${r(0, 0, 54, 14, '#e9f0f0', 'class="cap"')}${r(25, 17, 3, 100, '#b7bdbd')}${r(4, 70, 46, 3, '#b7bdbd')}</g>${t(27, 10.5, 9.5, '#234a78', 'PHONE', wide(35))}${r(32, 28, 13, 24, '#1d1b1b', 'rx="1"')}<circle cx="38.5" cy="43" r="4" fill="#8d8b84"/><path d="M32 31v14" stroke="#000" stroke-width="3"/>${p('M6 114L22 19H25V28L11 114Z', '#fff', 'opacity=".3"')}`;

/* ---------- everything that lives here ---------- */
const coat = '#b0713f';
const DEER = `<div class="flip"><svg viewBox="-34 -64 72 66"><g class="legs" stroke="#8a5630" stroke-width="2.6" stroke-linecap="round"><path d="M-11 -20V-1"/><path d="M-7 -20V-1"/><path d="M7 -20V-1"/><path d="M11 -20V-1"/></g>${p('M-15 -28Q-14 -33 -6 -32H9Q15 -32 15 -25Q15 -17 9 -17H-9Q-15 -17 -15 -28Z', coat)}<path class="tail" d="M-14 -30l-5 4 5 4Z" fill="#fff3dc"/><g class="neck">${p('M7 -29L13 -47H20L16 -23Z', coat)}
<g class="side">${p('M13 -54Q19 -57 24 -51L31 -47Q32 -43 28 -43L18 -43Q12 -46 13 -54Z', coat)}<path d="M14 -53l-7 -5 3 8Z" fill="#8a5630"/><circle class="eye" cx="22" cy="-49.5" r="1.2" fill="#1d0f2e"/><circle cx="30.6" cy="-46" r="1.2" fill="#1d0f2e"/></g>
<g class="front"><path class="ear" d="M12 -53l-6 -4 3 7ZM22 -53l6 -4 -3 7Z" fill="#8a5630"/><ellipse cx="17" cy="-49" rx="5" ry="6" fill="${coat}"/><ellipse cx="17" cy="-45" rx="2.6" ry="2.8" fill="#e8cfae"/><circle class="eye" cx="14.6" cy="-50" r="1.1" fill="#1d0f2e"/><circle class="eye" cx="19.4" cy="-50" r="1.1" fill="#1d0f2e"/><circle cx="17" cy="-44" r="1" fill="#1d0f2e"/></g></g></svg></div>`;
const RABBIT = `<div class="flip"><svg viewBox="-12 -20 24 22"><g class="hopper"><path d="M4 -13L3 -20L6 -19L7 -12ZM7 -12L8 -19L10 -18L9 -11Z" fill="#8f7257"/><ellipse cx="-1" cy="-5" rx="7" ry="5" fill="#a98a6a"/><circle cx="6" cy="-10" r="4" fill="#a98a6a"/><circle cx="-8" cy="-5" r="2.4" fill="#fff"/><circle cx="7.4" cy="-10.6" r=".9" fill="#1d0f2e"/><path d="M-5 0H2M4 0H7" stroke="#8f7257" stroke-width="2" stroke-linecap="round"/></g></svg></div>`;
$('critters').innerHTML = `<div class="critter deer lay looking" id="deer1">${DEER}</div><div class="critter deer lay looking" id="deer2">${DEER}</div><div class="critter rabbit lay" id="rabbit" hidden>${RABBIT}</div>`
  + ['#ff9a3c', '#fff0a0', '#9ad0ff'].map((c, i) => `<div class="abs butterfly" style="left:${[150, 292, 1050][i]}px;top:${[478, 488, 484][i]}px;--d:${11 + i * 3}s"><i style="background:${c}"></i><i style="background:${c}"></i></div>`).join('');
$('birds').innerHTML = [[0, 12], [32, 0], [58, 18], [84, -4], [110, 22]].map(([x, y], i) => `<svg style="left:${x}px;top:${y + 10}px;animation-delay:-${i * .17}s" viewBox="-10 -9 20 12"><path d="M-9 -4Q-4 -7 0 0Q4 -7 9 -4" fill="none" stroke="#3a3f52" stroke-width="2" stroke-linecap="round"/></svg>`).join('');
$('fireflies').innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="left:${i < 13 ? 84 + R() * 285 : 1030 + R() * 50}px;top:${425 + R() * 85}px;--x:${R() * 40 - 20}px;--y:${R() * 30 - 20}px;--d:${4 + R() * 5}s;--dl:-${R() * 9}s"></i>`).join('');
$('watchers').innerHTML = [[131, 436, 1], [246, 420, .8], [318, 446, 1.1], [1030, 440, .9], [1086, 436, .5], [1244, 446, .9], [566, 316, .8]].map(([x, y, k], i) => `<b style="left:${x}px;top:${y}px;scale:${k};--dl:-${i * 1.3}s"><i></i><i></i></b>`).join(''); // only from 3 to 4 AM

{
// ---- out back: the wall with the restrooms, and the picnic table where Clark has lunch
let b = `<defs>${fade('b-g', [[0, '#4f9a45'], [.4, '#5aa544'], [1, '#3a7a35']])}${fade('b-m', [[0, '#e4f2e6', 0], [.8, '#e4f2e6', .8], [1, '#e4f2e6', 0]])}${''}<filter id="b-s"><feGaussianBlur stdDeviation="7"/></filter></defs>` + r(0, 380, 1280, 340, 'url(#b-g)');
for (let x = 330; x < 1310; x += 24 + R() * 12) b += pine(x, 408, 190 + R() * 80, '#6fae98', '#93cbb0');
b += r(0, 270, 1280, 145, 'url(#b-m)', 'opacity=".6"');
for (let x = 340; x < 1320; x += 42 + R() * 24) b += R() > .3 ? pine(x, 428, 260 + R() * 90, '#3b8a5c', '#62b070') : leafy(x, 428, 230 + R() * 50, '#6aa83e', '#a3d256');
b += r(0, 330, 1280, 110, 'url(#b-m)', 'opacity=".35"');
for (const [x, y, h] of [[505, 452, 370], [1130, 456, 390], [1240, 486, 470]]) b += `<ellipse cx="${x}" cy="${y}" rx="${h * .16}" ry="8" fill="#123018" opacity=".35"/>` + pine(x, y, h, '#22683f', '#469850');
b += leafy(1010, 446, 270, '#58993a', '#97cc4e');
for (let i = 0; i < 620; i++) { const y = 432 + R() * 288, x = R() * 1280; if (x < 440 && y < 560) continue; const h = 5 + (y - 420) * .05 + R() * 3; b += `<path d="M${x} ${y}l-${h * .4} -${h}M${x} ${y}v-${h * 1.2}M${x} ${y}l${h * .4} -${h}" stroke="${['#4f9a3c', '#6fb548', '#8fcb55', '#3f8438', '#a5d662'][i % 5]}" stroke-width="${1 + h * .06}" fill="none"/>`; if (i % 8 === 0) b += `<circle cx="${x + 1}" cy="${y - h * 1.2}" r="${1 + h * .14}" fill="${['#fff', '#ffe05a', '#c98ae8'][i / 8 % 3]}"/>`; }
b += [[470, 520, 2], [560, 470, 1.4], [1080, 500, 1.7], [1210, 560, 2.4], [1150, 660, 2.6], [500, 690, 2.4]].map(a => fern(...a)).join('') + [[528, 540, 2], [552, 548, 1.4], [1180, 620, 2.2]].map(a => mushroom(...a)).join('');
// the back wall, with the restrooms
let wall = `<defs>${fade('b-w', [[0, '#000', .12], [.15, '#000', 0], [1, '#7a5a30', .16]])}</defs>` + p('M0 556H452L560 720H0Z', '#a7a196') + p('M0 556H452L560 720', 'none', 'stroke="#c4bdae" stroke-width="3"') + r(0, 150, 440, 408, CREAM) + r(0, 150, 440, 408, 'url(#b-w)');
for (let x = 40; x < 440; x += 50) wall += r(x, 186, 1.5, 372, '#cfc6ae'); for (let y = 230; y < 550; y += 44) wall += r(0, y, 440, 1.5, '#cfc6ae');
wall += r(0, 136, 456, 16, '#d9d2c0') + r(0, 152, 440, 10, GREEN) + r(0, 162, 440, 8, GOLD) + r(0, 170, 440, 8, ORANGE) + r(0, 544, 440, 14, '#8b857a') + r(424, 152, 9, 396, '#b9b3a5') + p('M424 540h9l14 10h-12Z', '#a39c8d');
[['MEN', 24], ['WOMEN', 142]].forEach(([w, x]) => { wall += r(x, 300, 96, 250, '#8a8478') + r(x + 7, 307, 82, 243, '#5f8f7a') + r(x + 15, 318, 66, 90, '#548270') + r(x + 15, 424, 66, 110, '#548270') + `<circle cx="${x + 78}" cy="432" r="5" fill="#d9d2c0"/>` + r(x + 14, 270, 68, 23, '#fffaf0', 'stroke="#8a8478" stroke-width="2"') + t(x + 48, 287, 15, INK, w, wide(w.length * 11)); });
wall += r(268, 300, 96, 250, '#8a8478') + r(275, 307, 82, 243, '#a34a34') + r(287, 322, 58, 66, '#55666a') + p('M290 386L320 324H334L304 386Z', '#b9c8c6', 'opacity=".5"') + '<circle cx="346" cy="432" r="5" fill="#d9d2c0"/>' + t(316, 292, 11, RED, 'EMPLOYEES ONLY', wide(92)) ;
for (let i = 0; i < 4; i++) wall += r(376, 538 - i * 20, 72, 20, '#1d1a18', 'rx="9"') + r(382, 547 - i * 20, 60, 2, '#4a4541');
// the table, and lunch
b += '<ellipse cx="800" cy="640" rx="330" ry="26" fill="#123018" opacity=".4" filter="url(#b-s)"/>';
const wood = '#b98550', dark = '#8a5c34', line = 'stroke="#5b3a20" stroke-width="3" stroke-linejoin="round"';
b += p('M560 520H1040V538H560Z', dark, line); // the far bench; Clark sits between this and the table
$('pclark').innerHTML = `<svg viewBox="0 0 250 262" aria-hidden="true"><g class="legs">${[96, 154].map(x => `<g>${r(x - 18, 280, 36, 112, '#39452f', 'stroke="#1d0f2e" stroke-width="5"')}<path d="M${x - 22} 408V394Q${x} 380 ${x + 22} 394V408Z" fill="#1d0f2e"/></g>`).join('')}</g>${document.querySelector('#clark .bob').outerHTML.replace(/ id="\w+"/g, '')}<g class="carried" stroke="#1d0f2e" stroke-width="5" stroke-linejoin="round"><path d="M196 214Q232 236 226 274" fill="none" stroke-width="30"/><path d="M196 214Q232 236 226 274" fill="none" stroke="#5a9a1f" stroke-width="20"/><path d="M182 322Q182 296 226 296T270 322V362H182Z" fill="#c8382e"/><path d="M182 324H270" fill="none"/><path d="M212 297Q212 283 226 283T240 297" fill="none"/><circle cx="226" cy="281" r="13" fill="#3a2a55"/></g></svg><span class="hint">Sit with Clark</span>`;
let table = '<defs><filter id="b-t"><feGaussianBlur stdDeviation="7"/></filter></defs>';
table += p('M620 520L560 640H584L650 520ZM980 520L1040 640H1016L950 520Z', dark, line);
table += p('M590 462H1010L1060 520H540Z', wood, line) + '<path d="M578 476H1022M565 491H1035M552 506H1048" stroke="#8a5c34" stroke-width="3"/>' + p('M540 520H1060V534H540Z', dark, line);
table += `<g class="lunch" stroke="#1d0f2e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
 <g class="arms"><path d="M716 484Q712 452 752 446L772 462Q750 470 750 488Z" fill="#5a9a1f"/><path d="M886 484Q890 452 850 446L830 462Q852 470 852 488Z" fill="#5a9a1f"/>
 <path d="M768 436H834L838 462H764Z" fill="#fff3dc"/><path d="M764 451H838" stroke="#6abf2a" stroke-width="7"/><path d="M766 459H836" stroke="#d8602a" stroke-width="4"/><path d="M766 436Q801 420 836 436L838 446H764Z" fill="#e0b070"/><path d="M818 432Q826 428 838 440L830 446Q818 444 818 432Z" fill="#fffdf0" stroke="none"/>
 <circle cx="764" cy="454" r="12" fill="#3a2a55"/><circle cx="840" cy="454" r="12" fill="#3a2a55"/></g>
 <g transform="translate(905 420)"><rect y="16" width="26" height="64" rx="4" fill="#4d8a2a"/><path d="M0 34H26M0 62H26" stroke="#e2a92e"/><path d="M2 16L5 0H21L24 16Z" fill="#c9c4b8"/></g>
 <g transform="translate(950 436)"><path d="M0 18L6 4H30L36 18V66H0Z" fill="#8be03a"/><path d="M6 4V-3H30V4" fill="#c8ff7a"/><ellipse cx="18" cy="40" rx="12" ry="9" fill="#fff" stroke-width="3"/><circle cx="18" cy="40" r="5" fill="#7a3cc9" stroke="none"/></g>
 <path d="M868 496Q860 480 875 480Q880 477 886 480Q900 481 892 497Q880 506 868 496Z" fill="#d8182e"/><path d="M880 480Q881 473 886 471" fill="none"/>
 <path d="M700 494L738 488L752 502L712 508Z" fill="#fffdf0" stroke-width="3"/></g>`;
table += p('M520 582H1080L1096 600H504Z', wood, line) + p('M504 600H1096V612H504Z', dark, line) + p('M572 612H598L590 660H564ZM1002 612H1028L1036 660H1010Z', dark, line);
// sun through the leaves
table += '<g fill="#fff6c0" opacity=".16" filter="url(#b-t)"><ellipse cx="640" cy="500" rx="60" ry="14"/><ellipse cx="930" cy="590" rx="80" ry="14"/><ellipse cx="700" cy="680" rx="110" ry="18"/><ellipse cx="1130" cy="600" rx="70" ry="14"/><ellipse cx="480" cy="640" rx="60" ry="14"/></g>';
table += `<g class="pail" stroke="#1d0f2e" stroke-width="4" stroke-linejoin="round"><g class="shutpail"><g transform="translate(600 432)"><path d="M0 26Q0 0 44 0T88 26V66H0Z" fill="#c8382e"/><path d="M0 28H88M44 28V38" fill="none"/><path d="M30 0Q30 -13 44 -13T58 0" fill="none"/><rect x="24" y="42" width="40" height="15" fill="#f4ffe6" stroke-width="2.5"/><text x="44" y="54" font-size="11" text-anchor="middle" fill="#1d0f2e" stroke="none">CLARK</text></g></g><g class="openpail" transform="translate(600 432)"><path d="M0 28Q-4 -22 44 -24T88 28Z" fill="#8e241c"/><path d="M0 28H88V66H0Z" fill="#c8382e"/><path d="M4 28Q44 40 84 28L80 18H8Z" fill="#050308"/></g></g>`;
// the ice chest, also under the window
$('icebox').innerHTML = `<svg viewBox="0 0 74 54" aria-hidden="true">${r(2, 51, 70, 4, '#000', 'opacity=".3"')}${r(1, 8, 72, 44, '#f1f4f2', 'rx="3" stroke="#8a949a" stroke-width="1.5"')}${r(1, 3, 72, 9, '#d5dde0', 'rx="3" stroke="#8a949a" stroke-width="1.5"')}${p('M37 4V11', 'none', 'stroke="#8a949a" stroke-width="1.2"')}${r(16, 6, 9, 2.5, '#77808a', 'rx="1"')}${r(49, 6, 9, 2.5, '#77808a', 'rx="1"')}<text x="37" y="38" font-size="25" text-anchor="middle" fill="#2f6fa8" textLength="42" lengthAdjust="spacingAndGlyphs">ICE</text>${p('M15 18.5H59V20.5Q57 24 54.5 21.5T49 22T43 21.5T38 23T32 21.5T27 22T21 21.5T17 22.5T15 20Z', '#fff')}<text x="37" y="47" font-size="6.5" text-anchor="middle" fill="#c8382e">10 LB. BAG 50¢</text></svg>`;
// the snack machine under the office window: pull a knob
$('snackbox').innerHTML = `<svg viewBox="0 0 48 92" aria-hidden="true">${r(3, 88, 42, 4, '#000', 'opacity=".3"')}${r(1, 1, 46, 87, '#b8302a', 'rx="3" stroke="#6b1a16" stroke-width="1.5"')}${r(4, 4, 40, 12, '#fffaf0', 'rx="1"')}<text x="24" y="13" font-size="9" text-anchor="middle" fill="#b8302a" textLength="34" lengthAdjust="spacingAndGlyphs">SNACKS</text>${r(4, 19, 40, 40, '#2a2422')}${['#8be03a', '#b8612a', '#a56be0', '#ff9ec7', '#5cc9e2', '#e8556f', '#6abf2a', '#f2d43a'].map((f, i) => r(7 + i % 4 * 9, 22 + (i >> 2) * 19, 7, 12, f) + r(7 + i % 4 * 9, 35 + (i >> 2) * 19, 7, 1.5, '#c9c4b8') + `<circle cx="${8.5 + i * 4.4}" cy="64" r="1.7" fill="#e6dfcc"/><path d="M${8.5 + i * 4.4} 64v4" stroke="#e6dfcc" stroke-width="1"/>`).join('')}${r(6, 72, 24, 10, '#17120f')}${r(34, 71, 9, 11, '#c9c4b8')}<text x="38.5" y="78.5" font-size="5" text-anchor="middle" fill="#2a2422">25¢</text></svg>`;
$('b-forest').innerHTML = b; $('b-table').innerHTML = table; $('b-wall').innerHTML = wall;
$('b-critters').innerHTML = `<div class="critter rabbit lay" id="rabbit2">${RABBIT}</div><div class="critter deer lay looking" id="deer3">${DEER}</div>`;
$('b-flies').innerHTML = Array.from({ length: 22 }, () => `<i style="left:${470 + R() * 780}px;top:${380 + R() * 260}px;--x:${R() * 80 - 40}px;--y:${R() * 60 - 40}px;--d:${4 + R() * 5}s;--dl:-${R() * 9}s"></i>`).join('');
}
const wait = ms => new Promise(done => setTimeout(done, ms)), rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const day = () => +document.documentElement.style.getPropertyValue('--day');
const away = view => document.hidden || $(view).hidden;
const startled = () => document.body.classList.contains('at3') || $('scene').classList.contains('off'); // then they stop, and look at you
const put = (el, x, y, k, seconds = 0) => { el.style.transition = seconds ? `transform ${seconds}s linear` : 'none'; el.style.transform = `translate(${x}px,${y}px) scale(${k})`; };
async function wander(el, x, y, k, spots, speed, view = 'view-out') {
  put(el, x, y, k); if (calm) return;
  const pose = name => { el.classList.remove('looking', 'grazing', 'walking'); if (name) el.classList.add(name); };
  const rest = async ms => { for (const end = Date.now() + ms; Date.now() < end && !startled();) await wait(250); };
  await wait(rand(1500, 4000));
  while (true) {
    if (away(view) || startled()) { pose('looking'); await wait(700); continue; }
    const next = pick(spots), what = Math.random();
    if (what < .45) { pose('grazing'); await rest(rand(4000, 9000)); }
    else if (what < .65 || next === x) { pose('looking'); await rest(rand(2000, 5000)); }
    else {
      const seconds = Math.abs(next - x) / speed; el.querySelector('.flip').style.transform = next < x ? 'scaleX(-1)' : '';
      pose('walking'); el.offsetWidth; put(el, next, y, k, seconds); x = next; await wait(seconds * 1000); pose(); await rest(rand(500, 1500));
    }
  }
}
wander($('deer1'), 142, 508, .95, [128, 146, 162, 290, 306], 24);
wander($('deer2'), 1078, 472, .5, [1040, 1056, 1070, 1082], 10);
$('deer3').querySelector('.flip').style.transform = 'scaleX(-1)';
wander($('deer3'), 1150, 560, 2.5, [1125, 1150, 1185, 1215], 34, 'view-picnic');
async function hop(el, stops, y, k, speed, view, hides) { // out front it goes from one hiding place to another: the booth and the pumps
  let x = stops[0]; put(el, x, y, k); if (calm) return;
  while (true) {
    await wait(rand(9000, 26000)); if (away(view) || startled()) continue;
    const next = pick(stops.filter(s => s !== x)), middle = x + (next - x) * rand(.35, .6);
    el.querySelector('.flip').style.transform = next < x ? 'scaleX(-1)' : ''; el.hidden = false; el.offsetWidth;
    for (const to of [middle, next]) { const s = Math.abs(to - x) / speed; el.classList.add('hopping'); put(el, to, y, k, s); x = to; await wait(s * 1000); el.classList.remove('hopping'); await wait(to === next ? 0 : rand(1200, 3200)); }
    el.hidden = hides;
  }
}
hop($('rabbit'), [47, 208, 356], 520, 1.1, 58, 'view-out', true);
hop($('rabbit2'), [520, 640, 1090], 672, 3, 130, 'view-picnic', false);
async function fly() {
  const el = $('birds');
  for (let soon = 2500; ; soon = rand(14000, 40000)) {
    await wait(soon); if (away('view-out') || startled() || day() < .35) continue;
    const back = Math.random() < .5, y = rand(110, 215), s = rand(18, 28), k = rand(.6, 1);
    put(el, back ? 1320 : -150, y, k); el.hidden = false; el.offsetWidth; put(el, back ? -150 : 1320, y + rand(-50, 40), k, s); await wait(s * 1000); el.hidden = true;
  }
}
if (!calm) fly();
}
