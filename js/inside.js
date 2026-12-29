/* Gas-N-Go: draws the inside of the station: Clark's counter, the diner, the door side, the garage, the game room, the restrooms and Clark's room.
   Everything uses the 1280 x 720 scene's own coordinates. An element with data-box="x y width height" is put there, and the svg in it
   shows that piece of the scene, so its drawing never has to be moved by hand. ROOM is each room's background, ART is everything you can press. */
{
const I = '#1d0f2e', G = '#4d8a2a', Y = '#e2a92e', O = '#d8612a', RD = '#c8382e', C = '#f3e8c8';
const r = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`, p = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const K = (w = 5) => `stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const t = (x, y, s, f, w, e = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" ${e}>${w}</text>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const floor=(a,b)=>{let s=r(0,480,1280,240,a);const rows=[480,496,518,548,590,648,730];for(let j=0;j<6;j++)for(let i=-14;i<14;i++){if((i+j)&1)continue;const X=(k,y)=>640+k*(70+(y-480)*.62);s+=p(`M${X(i,rows[j])} ${rows[j]}L${X(i+1,rows[j])} ${rows[j]}L${X(i+1,rows[j+1])} ${rows[j+1]}L${X(i,rows[j+1])} ${rows[j+1]}Z`,b)}return s};
const ceiling=(bad=1)=>r(0,0,1280,46,'#d9cfae')+[0,1,2,3,4,5,6,7,8].map(i=>r(i*160,0,2,42,'#b8ad8a')).join('')+r(0,42,1280,5,I)+[170,530,890].map((x,i)=>r(x,14,230,16,'#fffdf0',`rx="5" ${i===bad?'class="badtube" ':''}${K(4)}`)).join('');
const pine=(x,y,h,c)=>{let d='';for(let k=0;k<4;k++){const b=y-h*(.1+k*.2),w=h*.22*(1-k*.2);d+=`M${x} ${b-h*.32}L${x+w} ${b}H${x-w}Z`}return r(x-2,y-h*.1,4,h*.1,'#5a3d2a')+p(d,c)};
// what you see through the glass; it follows the sky and the clock, like everything outside
const pump = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${r(0, 0, 40, 86, '#f3ecd8', K(3))}${r(0, 0, 40, 15, c, K(2))}${r(6, 22, 28, 24, '#26221f')}${p('M40 16q24 0 16 50t-16 0', 'none', K(4))}</g>`;
const outdoors = (x, y, w, h, id, more = '') => `<clipPath id="${id}">${r(x, y, w, h, '#000')}</clipPath><g clip-path="url(#${id})">${r(x, y, w, h, '', 'style="fill:var(--sky3)"')}<g class="lay">${r(x, y + h * .62, w, h * .4, '#a7a196')}${times(Math.ceil(w / 22) + 1, i => pine(x + i * 22, y + h * .64, h * .42 + (i * 37 % 5) * h * .03, i % 2 ? '#3b8a5c' : '#22683f'))}</g><g class="building">${more}</g></g>`;
const can=(x,y,c)=>`<g transform="translate(${x} ${y})">${r(0,0,24,38,c,'rx="3" '+K(3.5))}${r(0,11,24,13,'#fffdf0',K(2))}${t(12,21,8,I,'OIL')}</g>`;
const ART = {}, ROOM = {}; let s;

/* ---------- Clark's counter ---------- */
s = '';
 s+=r(0,46,1280,440,C)+r(0,70,1280,8,G)+r(0,78,1280,8,Y)+r(0,86,1280,8,O);
 s+=r(0,300,1280,176,'#9a6638')+Array.from({length:33},(_,i)=>r(i*40+(i%3)*5,304,3,170,'#744822')).join('')+[330,385,440].map((y,i)=>p(`M${60+i*200} ${y}q60 -9 120 0t120 0M${700+i*90} ${y+12}q60 -9 120 0t120 0`,'none','stroke="#85552c" stroke-width="2.5"')).join('')+r(0,294,1280,10,'#6b4020',K(3))+r(0,466,1280,16,'#5b3619',K(4));
 s+=floor('#efe3c2','#b9682f')+ceiling();
 s+='<g transform="translate(80 0)">';
 s+=r(194,300,92,32,RD,K(4))+t(240,320,13.5,'#fff','ROAD MAPS')+r(198,332,84,206,'#c9c4b8',K(4));
 [0,1,2,3].forEach(j=>{[0,1,2].forEach(i=>{const c=['#5cc9e2',Y,G,O,'#fffdf0',RD][(i+j*2)%6];s+=r(203+i*26,340+j*49,22,38,c,K(2.5))+p(`M${206+i*26} ${362+j*49}q5 -10 9 -2t7 -6`,'none',`stroke="${I}" stroke-width="2"`)});s+=r(198,372+j*49,84,10,'#a39c8d',K(3))});
 s+=p('M206 538V556M274 538V556','none',K(6));
 s+='</g>';
 s+=`<ellipse cx="456" cy="527" rx="72" ry="9" fill="${I}" opacity=".3"/>`;
 s+=r(536,242,104,7,'#6b4020',K(3))+[552,578,604,626].map((x,i)=>`<ellipse cx="${x}" cy="${282+i%2*4}" rx="${11+i%2*3}" ry="${35+i%2*4}" fill="none" stroke="#2a2422" stroke-width="6"/>`).join('');
 s+=r(650,294,412,11,'#6b4020',K(4))+[664,692,720].map((x,i)=>can(x,254,[G,Y,G][i])).join('')+[1012,1036].map((x,i)=>can(x,254,[O,G][i])).join('');
 s+='<ellipse cx="850" cy="606" rx="240" ry="14" fill="#1d0f2e" opacity=".3"/>';
ROOM.inside = s;
s = '';
 s+='<g transform="translate(80 0)">';
 s+=`<g transform="rotate(-3 236 196)">${r(192,128,88,124,'#fffdf0',K(4))}${t(236,152,17,I,'MISSING')}${r(206,160,60,58,'#8a8199',K(3))}<g class="posterfig"><circle cx="236" cy="182" r="12" fill="${I}"/>${p('M215 217Q215 196 236 196T257 217Z',I)}<circle cx="232" cy="181" r="2.4" fill="#fff"/><circle cx="240" cy="181" r="2.4" fill="#fff"/></g>${t(236,240,14,RD,'???')}</g>`;
 s+='</g>';
ART.poster = s;
s = '';
 s+='<g transform="translate(-268 0)">';
 s+=r(312,150,200,352,'#5b3619',K(6))+`<clipPath id="c2">${r(326,164,172,330,'#000')}</clipPath><g clip-path="url(#c2)">${r(326,164,172,330,'#5f6a5a')}${r(326,164,172,150,'#c8c3a4')}${r(326,440,172,60,'#77736c')}${r(338,186,150,74,'#b58a55',K(3))}${p('M352 198v40M352 198h10M376 200v44M400 196l10 36M428 198v34M422 198h12M456 200a9 9 0 1 0 .1 0M456 218v26','none','stroke="#3a3632" stroke-width="6" stroke-linecap="round"')}${r(344,424,20,56,'#3a3632',K(3))}${p('M330 420V372Q334 352 366 348L390 306H470L498 340V420Z',O,K(5))}${p('M382 346L400 318H464L486 346Z','#8fb0b4',K(4))}<circle cx="392" cy="420" r="27" fill="${I}"/><circle cx="392" cy="420" r="13" fill="#c9c4b8"/></g>`+r(326,164,172,330,'none',K(4))+r(346,112,132,32,'#fffdf0',K(4))+t(412,134,20,G,'GARAGE');
 s+='</g>';
ART.togarage = s;
s = '';
 s+=r(566,470,14,70,'#77736c',K(4))+`<ellipse cx="573" cy="546" rx="34" ry="10" fill="${RD}" ${K(4)}/>`+p('M546 412H600L606 478H540Z',RD,K(5))+`<circle cx="573" cy="384" r="38" fill="#eafcff" ${K(5)}/>${[[556,396,Y],[574,402,'#ff3fa4'],[592,394,'#5cc9e2'],[564,380,G],[584,378,'#7a3cc9'],[573,391,O]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}" ${K(2.5)}/>`).join('')}${r(556,340,34,10,RD,K(4))}${r(562,436,22,16,'#fffdf0',K(3))}`;
ART.gumballs = s;
// sold out: every slot is empty, and one knob is stuck halfway
ART.cigarettes = r(404, 506, 12, 20, I) + r(496, 506, 12, 20, I) + r(394, 214, 124, 298, '#8a5630', 'rx="8" ' + K(6)) + r(404, 224, 104, 36, RD, 'rx="4" ' + K(4)) + t(456, 247, 14.5, '#fffdf0', 'CIGARETTES')
  + r(404, 268, 104, 92, '#2a2422', K(4)) + times(12, i => r(409 + i % 6 * 16.2, i < 6 ? 274 : 318, 13, 34, '#171210', 'stroke="#5a5048" stroke-width="1.5"'))
  + `<g transform="rotate(-5 456 314)">${r(418, 300, 76, 27, '#fffdf0', K(3))}${t(456, 319, 14, RD, 'SOLD OUT')}</g>`
  + r(404, 368, 104, 46, '#c9c4b8', K(4)) + times(6, i => `<path d="M${415.5 + i * 16.2} 380V398" ${K(3)}/><circle cx="${415.5 + i * 16.2}" cy="${i === 3 ? 404 : 399}" r="6" fill="#fffdf0" ${K(2.5)}/>`)
  + r(404, 424, 62, 14, Y, 'rx="2" ' + K(3)) + t(435, 434.5, 8.5, I, 'PULL KNOB') + r(478, 422, 28, 30, '#c9c4b8', 'rx="3" ' + K(3)) + r(490, 427, 4, 12, I) + t(492, 449, 8, I, '40¢') + r(408, 460, 96, 30, '#17120f', 'rx="3" ' + K(4)) + r(412, 464, 88, 8, '#3a3432');
s = '';
 s+=p('M742 104L700 58M742 104L792 54','none',K(4))+r(656,104,176,122,'#8a5630','rx="8" '+K(6))+r(670,116,112,96,'#2a2422','rx="16" '+K(4))+r(678,124,96,80,'#9fb0a8','rx="12"')+`<circle cx="807" cy="136" r="10" fill="#e8d7a8" ${K(3)}/><circle cx="807" cy="164" r="10" fill="#e8d7a8" ${K(3)}/>`+p('M797 186H818M797 194H818M797 202H818','none',K(3))+r(644,226,200,10,'#6b4020',K(4));
ART.tv = s;
s = '';
 s+=r(866,108,146,112,'#fffdf0',K(5))+r(866,108,146,26,RD,K(4))+t(939,127,16,'#fff','STORE POLICY')+['1. Be civil','2. Keep it clean','3. No refunds'].map((w,i)=>`<text x="876" y="${153+i*19}" font-size="14.5" fill="${I}">${w}</text>`).join('')+`<text x="876" y="210" font-size="13.5" fill="${RD}">4. Don't turn around</text>`;
ART.policy = s;
s = '';
 s+=r(1030,108,132,30,'#b58a55',K(4))+t(1096,128,12.5,I,'KEYS')+[[1050,'MEN','#5cc9e2'],[1096,'WOMEN','#ff9ec7'],[1142,'SHOWER','#d9a45c']].map(([x,w,c])=>`<g class="${w==='SHOWER'?'showertag':''}"><path d="M${x} 134v12" ${K(3)}/><circle cx="${x}" cy="150" r="5" fill="none" ${K(3)}/>${r(x-21,156,42,w==='SHOWER'?40:24,c,'rx="4" '+K(3.5))}${t(x,w==='SHOWER'?180:172,w.length>3?(w==='SHOWER'?7.6:8.8):12,I,w)}</g>`).join('');
ART.keys = s;
s = '';
 s+=r(638,418,424,184,'#a87040',K(6))+[690,742,794,846,898,950,1002].map(x=>r(x,430,3,166,'#7c4c24')).join('')+r(638,560,424,14,G)+r(638,574,424,12,Y)+r(638,586,424,14,O)+r(638,418,424,184,'none',K(6))+r(624,400,452,22,'#e8d7a8','rx="6" '+K(6));
ART.counter = s;
s = '';
 s+=`<g transform="rotate(-4 812 492)">${r(742,452,144,82,'#fffdf0','rx="7" '+K(5))}${p('M742 476V460Q742 452 750 452H878Q886 452 886 460V476Z',RD,K(3))}${t(814,470,12.5,'#fff','HELLO MY NAME IS')}${t(814,512,19,I,'SCHIZOJUICE')}</g>`;
ART.nameplate = s;
s = '';
 s+=r(676,306,80,28,'#2a2422',K(5))+r(684,310,18,20,'#fffdf0')+r(707,310,18,20,'#fffdf0')+r(730,310,18,20,'#fffdf0')+t(693,326,16,I,'?','class="flag"')+t(716,326,16,I,'?','class="flag"')+t(739,326,16,I,'?','class="flag"')+p('M664 334H768L782 384V402H650V384Z','#c79a3a',K(5))+p('M672 342H760M668 380H764','none','stroke="#8a6420" stroke-width="3"')+[0,1,2].map(j=>[0,1,2,3,4].map(i=>`<circle cx="${680+i*18}" cy="${350+j*12}" r="5" fill="#fffdf0" ${K(2.5)}/>`).join('')).join('')+p('M782 374L800 356','none',K(6))+`<circle cx="802" cy="353" r="6" fill="${RD}" ${K(3)}/>`;
ART.register = s;
s = '';
 s+=p('M812 398Q812 370 834 370T856 398Z','#d9a92e',K(4))+r(806,396,56,7,'#5b3619',K(3))+`<circle cx="834" cy="366" r="4" fill="${I}"/>`;
ART.bell = s;
s = '';
 s+=r(1086,216,68,144,'#2a2422','rx="8" '+K(5))+r(1094,224,52,14,'#c9c4b8',K(2.5))+t(1120,235,11,I,'PHONE')+`<circle cx="1124" cy="272" r="22" fill="#c9c4b8" ${K(3)}/>${Array.from({length:10},(_,i)=>`<circle cx="1124" cy="257" r="3.4" fill="${I}" transform="rotate(${i*30+20} 1124 272)"/>`).join('')}<circle cx="1124" cy="272" r="7" fill="#fffdf0"/>${p('M1096 250V300','none','stroke="#0c0614" stroke-width="13" stroke-linecap="round"')}${r(1110,312,30,30,'#c9c4b8','rx="3" '+K(3))}${p('M1096 306Q1090 390 1112 372T1106 344','none',K(4))}`;
ART.phone = s;
s = '';
 s+=r(1176,158,100,344,'#5b3619',K(6))+r(1186,168,82,330,'#7c4c24',K(4))+r(1196,184,62,40,Y,K(3))+t(1227,201,8.8,I,'EMPLOYEES')+t(1227,215,11,I,'ONLY')+`<circle cx="1198" cy="346" r="6" fill="${Y}" ${K(3)}/>`+`<g class="ajar">${r(1186,168,24,330,'#050208')}<circle cx="1194" cy="262" r="3.4" fill="#fff"/><circle cx="1204" cy="262" r="3.4" fill="#fff"/></g>`;
ART.backdoor = s;
s = '';
 s+=p('M1096 540H1240L1226 628H1110Z','#c08a4a',K(5))+p('M1096 540L1082 520L1226 516L1240 540Z','#8a5c2c',K(4))+p('M1128 532L1120 506L1140 500L1150 532Z','#5865c9',K(3))+r(1160,504,24,26,'#fffdf0',`transform="rotate(8 1172 516)" ${K(3)}`)+t(1172,523,15,I,'M','transform="rotate(8 1172 516)"')+r(1116,560,104,46,'#fffdf0',K(3))+t(1168,580,14,I,'LOST AND')+t(1168,597,14,RD,'FOUND YOU');
ART.lostbox = s;
s = '';
 s+='<g transform="translate(96 -28)">';
 s+=p('M182 566H238L268 668H152Z',Y,K(5))+t(210,596,13,I,'CAUTION')+p('M210 602L228 632H192Z',RD,K(2))+t(210,629,20,'#fff','!')+t(210,656,14,I,'WET FLOOR');
 s+='</g>';
ART.wetfloor = s;
/* ---------- the garage ---------- */
s = '';
 s+=r(0,46,1280,440,'#e9e0c2')+Array.from({length:11},(_,j)=>r(0,60+j*38,1280,2,'#cfc4a0')).join('')+Array.from({length:11*18},(_,k)=>{const j=k%11,i=k/11|0;return r(i*76+(j%2)*38,60+j*38,2,38,'#cfc4a0')}).join('')+r(0,330,1280,150,'#5f8a52')+r(0,322,1280,8,Y,K(2))+Array.from({length:4},(_,j)=>r(0,364+j*38,1280,2,'#4d7442')).join('');
 s+=r(0,480,1280,240,'#a7a196')+p('M0 560H1280M0 660H1280M300 480L120 720M640 480V720M980 480L1160 720','none','stroke="#8b857a" stroke-width="3"')+[[560,640,110],[820,600,60],[250,610,50]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.16}" fill="#4c463f" opacity=".45"/>`).join('')+ceiling();
 // the open bay door
 s+=r(24,96,310,408,'#77736c',K(6))+`<g class="bayopen">${outdoors(40,152,278,350,'bay',pump(210,360,1.04,G)+r(60,120,16,340,'#e4dcc8',K(3)))}</g>`+r(40,112,278,42,'#e6dfcc',K(4))+[0,1,2,3].map(i=>r(50+i*66,120,56,26,'#8fb0b4',K(3))).join('')+`<g class="bayshut">${times(5,j=>r(40,154+j*70,278,70,'#e6dfcc',K(4))+times(4,i=>r(50+i*66,164+j*70,56,50,'none','stroke="#b8ad8a" stroke-width="3"')))}${r(150,486,58,8,'#77736c',K(3))}</g>`+r(40,152,278,352,'none',K(5));
 // tools, every one outlined where it hangs
 s+=r(500,86,390,152,'#c49a62',K(5))+Array.from({length:17*6},(_,k)=>`<circle cx="${516+k%17*22}" cy="${100+(k/17|0)*24}" r="1.8" fill="#8a6434"/>`).join('');
 const tool=(d,w=9)=>p(d,'none',`stroke="#fffdf0" stroke-width="${w+7}" stroke-linecap="round" stroke-linejoin="round"`)+p(d,'none',`stroke="#3a3f45" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
 s+=[532,562,592].map((x,i)=>tool(`M${x} ${120}V${178+i*12}`,8)+`<circle cx="${x}" cy="118" r="10" fill="#3a3f45"/><circle cx="${x}" cy="114" r="5" fill="#c49a62"/>`).join('')+tool('M640 120V206',7)+tool('M622 118H658',14)+tool('M694 112V150',5)+p('M687 152H701V204H687Z',RD,K(3))+tool('M726 112V150',5)+p('M719 152H733V204H719Z',Y,K(3))+tool('M764 118L784 158L768 206M790 118L772 158L790 206',6)+p('M820 118V206M820 118H848','none',`stroke="#fffdf0" stroke-width="5" stroke-dasharray="7 8"`)+t(850,170,11,'#6b4020','(gone)');
 // the car, up on the lift
 s+='<ellipse cx="700" cy="584" rx="230" ry="16" fill="#1d0f2e" opacity=".35"/>'+r(676,420,48,164,'#8b857a',K(5))+r(688,420,10,164,'#c9c4b8')+r(630,572,140,18,'#55504a','rx="5" '+K(5))+r(540,408,320,16,Y,'rx="4" '+K(5));
 s+=p('M484 390V348Q486 326 520 322L574 316L620 262Q626 256 640 256H760Q774 256 782 264L828 316L896 324Q922 328 924 350V390Q924 398 914 398H494Q484 398 484 390Z',O,K(6))+p('M594 316L632 272H690V316Z','#8fb0b4',K(4))+p('M702 316V272H758L806 316Z','#8fb0b4',K(4))+p('M696 316V396M590 320V396M820 320V396','none',K(3))+r(480,374,42,12,'#c9c4b8','rx="3" '+K(4))+r(888,374,42,12,'#c9c4b8','rx="3" '+K(4))+r(486,342,12,18,RD,K(3))+`<circle cx="912" cy="350" r="9" fill="#fff6d8" ${K(3)}/>`+r(650,334,24,6,'#c9c4b8',K(2))+r(772,334,24,6,'#c9c4b8',K(2))+[566,846].map(x=>`<circle cx="${x}" cy="398" r="37" fill="#2a2422" ${K(5)}/><circle cx="${x}" cy="398" r="19" fill="#c9c4b8" ${K(4)}/><circle cx="${x}" cy="398" r="6" fill="#77736c"/>`).join('');
 // tyres and toolbox
 s+=[0,1,2].map(i=>r(878,614-i*27,104,27,'#2a2422','rx="12" '+K(4))+r(890,626-i*27,80,3,'#55504a')).join('')+r(486,606,112,52,RD,'rx="4" '+K(5))+p('M520 606V592H564V606','none',K(6))+r(486,622,112,5,I)+r(532,618,20,14,Y,K(3));
 s+=p('M604 572H668L660 598H612Z','#55504a',K(4));
 s+=r(882,524,98,36,'#fffdf0',K(4))+t(931,540,12.5,RD,'NEW TIRES')+t(931,554,10.5,I,'ASK CLARK'); // the card on the tires
ROOM.garage = s;
s = '';
 s+=r(356,376,112,184,'#fffdf0','rx="8" '+K(6))+r(356,376,112,34,G,'rx="6" '+K(5))+`<circle cx="376" cy="393" r="7" fill="#fffdf0" ${K(3)}/><circle cx="398" cy="393" r="7" fill="#fffdf0" ${K(3)}/>`+t(438,398,11,'#fff','25¢')+`<circle cx="412" cy="474" r="36" fill="#c9c4b8" ${K(5)}/><circle cx="412" cy="474" r="25" fill="#5cc9e2" ${K(4)}/>`+p('M392 480q10 -14 20 0t22 -4','none','stroke="#e9dfc0" stroke-width="8"')+r(372,528,80,20,'#e9dfc0',K(3))+t(412,542,12,I,'SHOP RAGS')+p('M352 372Q372 350 402 366T462 362L470 376H352Z','#e9dfc0',K(4));
ART.washer = s;
/* ---------- the diner ---------- */
s = '';
 s+=r(0,46,1280,300,'#f8e2a6')+Array.from({length:14*3},(_,k)=>{const x=40+(k%14)*94+(k/14|0)%2*47,y=112+(k/14|0)*84;return `<g transform="translate(${x} ${y})" opacity=".55">${[0,60,120,180,240,300].map(a=>`<ellipse cy="-9" rx="5" ry="8" fill="${k%2?'#e8903a':'#fffdf0'}" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#8a5630"/></g>`}).join('');
 s+=r(0,342,1280,128,'#74bdb0')+Array.from({length:41},(_,i)=>r(i*32,350,2,116,'#5a9f93')).join('')+r(0,334,1280,14,'#d6d8da',K(3))+r(0,339,1280,3,'#fff')+r(0,466,1280,16,'#d6d8da',K(4));
 s+=floor('#fffdf0','#2a2422')+ceiling()+`<g fill="${I}" opacity=".3"><ellipse cx="114" cy="586" rx="110" ry="12"/><ellipse cx="470" cy="574" rx="122" ry="11"/><ellipse cx="716" cy="574" rx="136" ry="11"/><ellipse cx="1056" cy="602" rx="206" ry="12"/></g>`;
 s+=r(590,84,244,92,'#c8382e','rx="46" '+K(6))+r(602,96,220,68,'none','rx="34" stroke="#ffe9a8" stroke-width="4"')+`<text x="712" y="147" font-size="52" text-anchor="middle" fill="#fffdf0" font-style="italic" letter-spacing="3">Diner</text>`;
 s+=p('M668 246H772V282Q772 318 736 318H704Q668 318 668 282Z','#fffdf0',K(6))+p('M772 258Q802 258 796 282T768 298','none',K(8))+r(650,316,140,9,'#fffdf0','rx="4" '+K(4))+[694,720,746].map(x=>p(`M${x} 236q-9 -11 0 -22t0 -22`,'none','stroke="#8a5630" stroke-width="5" stroke-linecap="round"')).join('')+t(720,292,20,RD,'COFFEE');
ROOM.diner = s;
s = '';
 s+=r(226,150,118,352,'#5b3619',K(6))+r(238,162,94,338,'#1a0d14')+`<ellipse cx="285" cy="420" rx="40" ry="70" fill="#d8612a" opacity=".35"/>`+Array.from({length:12},(_,i)=>`<path d="M${242+i*8} 164V${470+(i*7%3)*8}" stroke="${[O,Y,'#8a5630',G][i%4]}" stroke-width="5" stroke-dasharray="1 8" stroke-linecap="round"/>`).join('')+r(222,112,126,34,'#fffdf0',K(4))+t(285,135,16,RD,'GAME ROOM');
ART.togames = s;
ART.menu = r(358, 134, 216, 156, '#1b1a18', 'stroke="#8a5630" stroke-width="9"') + t(466, 162, 19, '#ffe9a8', 'TODAY')
  + [['Coffee', '15¢'], ['Pancakes (7)', '77¢'], ['Pie of the Day', '31¢'], ['The Usual', '0¢']].map(([n, c], i) => `<text x="374" y="${188 + i * 21}" font-size="14.5" fill="#fffdf0">${n}</text><text x="558" y="${188 + i * 21}" font-size="14.5" fill="#fffdf0" text-anchor="end">${c}</text>`).join('') + t(466, 276, 11.5, '#ff9ec7', 'please order something');
/* ---------- the door side ---------- */
s = '';
 s+=r(0,46,1280,440,C)+r(0,70,1280,8,G)+r(0,78,1280,8,Y)+r(0,86,1280,8,O)+r(0,300,1280,176,'#9a6638')+Array.from({length:33},(_,i)=>r(i*40+(i%3)*5,304,3,170,'#744822')).join('')+r(0,294,1280,10,'#6b4020',K(3))+r(0,466,1280,16,'#5b3619',K(4))+floor('#efe3c2','#b9682f')+ceiling();
 s+=p('M470 512H706L732 548H444Z','#5b4a36',K(4))+t(588,537,18,C,'THANK YOU, COME AGAIN');
 s+=r(738,124,500,196,'#8a5630',K(6))+outdoors(754,140,468,164,'winglass',r(754,150,468,16,'#faf5e6',K(2))+r(754,166,468,5,O)+r(754,171,468,5,Y)+r(754,176,468,5,G)+r(810,181,12,110,'#e4dcc8',K(2))+r(1130,181,12,110,'#e4dcc8',K(2))+pump(870,226,.8,G)+pump(964,226,.8,'#2f6fa8')+pump(1058,226,.8,'#3a3632'))+`<g transform="translate(1976 0) scale(-1 1)">${t(988,222,46,'#fffdf0','GAS-N-GO','opacity=".85"')}</g>`+r(754,140,468,164,'none',K(5))+p('M766 304L850 140H880L796 304Z','#fff','opacity=".25"')+r(726,316,524,14,'#6b4020',K(4));
 s+=`<ellipse cx="1040" cy="592" rx="220" ry="40" fill="${O}" ${K(5)}/><ellipse cx="1040" cy="592" rx="182" ry="29" fill="${Y}" ${K(4)}/><ellipse cx="1040" cy="592" rx="130" ry="18" fill="#8a5630" ${K(3)}/><ellipse cx="252" cy="584" rx="216" ry="13" fill="${I}" opacity=".3"/>`;
ROOM.corner = s;
ART.doorglass = outdoors(514, 146, 148, 340, 'doorglass', pump(560, 322, 1.15, '#2f6fa8'));
ART.door = p('M496 128H680V504H496ZM514 146V486H662V146Z', '#c9c4b8', 'fill-rule="evenodd" ' + K(6)) + r(510, 334, 156, 13, '#8b857a', 'rx="6" ' + K(4)) + `<g transform="rotate(-3 588 222)">${p('M560 198L588 170L616 198', 'none', K(3))}${r(538, 196, 100, 58, '#fffdf0', K(4))}${t(588, 221, 20, RD, 'OPEN', 'id="flip1"')}${t(588, 241, 12, I, 'on your side')}</g>` + p('M588 118V104', 'none', K(4)) + p('M570 128Q570 106 588 106T606 128Z', Y, K(4));
/* ---------- the game room ---------- */
s = '';
 s+=r(0,0,1280,490,'#5a3018')+Array.from({length:26},(_,i)=>r(i*50+(i%3)*6,46,4,430,'#3f200f')).join('')+r(0,0,1280,46,'#2a1710')+r(0,42,1280,5,I)+r(0,470,1280,14,'#2a1710',K(4));
 s+=r(0,484,1280,236,'#8a3a1c')+Array.from({length:60},(_,k)=>{const j=k/12|0,i=k%12,y=506+j*46,w=30+j*9,x=640+(i-5.5+(j%2)*.5)*w*3.1;return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.32}" fill="${j%2?Y:O}"/><ellipse cx="${x}" cy="${y}" rx="${w*.6}" ry="${w*.19}" fill="#5a1f10"/><ellipse cx="${x}" cy="${y}" rx="${w*.25}" ry="${w*.08}" fill="${j%2?O:Y}"/>`}).join('');
 s+=p('M0 74Q160 118 320 74T640 74T960 74T1280 74','none',K(4))+Array.from({length:25},(_,i)=>{const x=26+i*51,y=76+Math.abs(Math.sin(x/320*Math.PI))*20;return `<circle cx="${x}" cy="${y+10}" r="22" fill="${[Y,RD,G,O][i%4]}" opacity=".16"/><circle cx="${x}" cy="${y+10}" r="8" fill="${['#ffd76a','#ff7a5a','#a5e070','#ffad5a'][i%4]}" ${K(3)}/>`}).join('');
 s+=r(196,130,236,92,'#c8382e','rx="14" '+K(6))+r(206,140,216,72,'none','rx="9" stroke="#ffe9a8" stroke-width="4"')+t(314,190,32,'#fffdf0','Game Room');
 s+=[[560,300],[900,320],[314,420],[1100,320]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="220" ry="190" fill="#ffb45a" opacity=".1"/>`).join('')+`<g fill="${I}" opacity=".45"><ellipse cx="318" cy="588" rx="128" ry="12"/><ellipse cx="548" cy="590" rx="96" ry="12"/><ellipse cx="778" cy="590" rx="130" ry="12"/><ellipse cx="1104" cy="592" rx="130" ry="13"/></g>`;
ROOM.games = s;
ART.pinball = `<g transform="translate(990 176)"><path d="M36 300V404M192 300V404" stroke="#c9c4b8" stroke-width="11"/><path d="M58 290V380M170 290V380" stroke="#8b857a" stroke-width="8"/><path d="M30 6H198L190 176H38Z" fill="#c8382e" ${K(6)}/><path d="M44 48H184L178 164H50Z" fill="#17101f" ${K(4)}/><path d="M50 164Q80 128 108 150T178 140V164Z" fill="#3a4a5a"/><circle cx="114" cy="92" r="19" fill="#050308"/><path d="M80 164Q80 114 114 114T148 164Z" fill="#050308"/><circle cx="107" cy="91" r="3.4" fill="#ff3b3b"/><circle cx="121" cy="91" r="3.4" fill="#ff3b3b"/><text x="114" y="36" text-anchor="middle" font-size="19" fill="#ffe9a8" textLength="146" lengthAdjust="spacingAndGlyphs">WHICH KILLER?</text>${[0,1,2,3].map(i=>`<rect x="${56+i*13}" y="54" width="11" height="15" fill="#fffdf0" ${K(1.5)}/><text x="${61.5+i*13}" y="66" text-anchor="middle" font-size="12" fill="${I}">${[0,3,3,3][i]}</text>`).join('')}<path d="M44 178H184L214 290H14Z" fill="#2f8f8a" ${K(6)}/><path d="M56 186H172L194 278H34Z" fill="#8ed0c0"/><g ${K(3)}><circle cx="92" cy="208" r="12" fill="#e2a92e"/><circle cx="136" cy="204" r="12" fill="#c8382e"/><circle cx="116" cy="232" r="12" fill="#fffdf0"/><path d="M70 262L104 270M158 262L124 270" stroke="#fffdf0" stroke-width="8"/></g><circle cx="156" cy="238" r="5" fill="#c9c4b8" ${K(2)}/><path d="M14 290H214V322H14Z" fill="#8a5630" ${K(6)}/><rect x="86" y="296" width="42" height="20" rx="3" fill="#c9c4b8" ${K(3)}/><path d="M96 306H118" ${K(3)}/><path d="M200 306H222" ${K(6)}/><circle cx="224" cy="306" r="5" fill="#c8382e" ${K(2)}/></g>`;
ART.todiner = `<g transform="translate(34 170)">${r(4, 4, 116, 324, '#3f200f', K(6))}${r(14, 14, 96, 312, '#f8e2a6', K(4))}${r(14, 170, 96, 82, '#74bdb0')}${r(14, 164, 96, 7, '#d6d8da', K(2))}${r(14, 252, 96, 74, '#fffdf0')}${p('M14 252H38L28 276H14ZM62 252H86L90 276H61ZM28 276H61L58 326H14V312ZM90 276H110V326H98Z', '#2a2422')}${r(14, 14, 96, 312, 'none', K(4))}${r(24, 56, 76, 32, RD, 'rx="6" ' + K(4))}${t(62, 79, 19, '#fffdf0', 'DINER')}</g>`;
// a penny scale: your weight, and your fortune
ART.scale = `<g transform="translate(224 240)">${r(10, 318, 150, 28, '#8b857a', 'rx="6" ' + K(5))}${r(22, 312, 126, 12, '#2a2422', 'rx="4" ' + K(4))}${p('M56 120H114L122 316H48Z', RD, K(5))}${r(60, 140, 50, 86, '#fffdf0', 'rx="4" ' + K(3))}${t(85, 158, 11, I, 'YOUR')}${t(85, 172, 9.5, I, 'WEIGHT')}${t(85, 186, 9, I, 'AND')}${t(85, 200, 8.2, I, 'FORTUNE')}${t(85, 219, 15, RD, '1¢')}${r(70, 240, 30, 12, '#c9c4b8', 'rx="3" ' + K(3))}${p('M80 246H90', 'none', K(3))}${t(85, 278, 8.5, '#fffdf0', 'one at a')}${t(85, 289, 8.5, '#fffdf0', 'time, please')}<circle cx="85" cy="70" r="64" fill="${RD}" ${K(6)}/><circle cx="85" cy="70" r="50" fill="#fffdf0" ${K(4)}/>${times(24, i => `<path d="M85 26v${i % 2 ? 5 : 9}" stroke="${I}" stroke-width="2.5" transform="rotate(${i * 15} 85 70)"/>`)}${t(85, 100, 11, I, 'POUNDS')}<path class="needle" d="M85 78V32" stroke="${RD}" stroke-width="4" stroke-linecap="round"/><circle cx="85" cy="70" r="6" fill="${I}"/></g>`;
/* ---------- the restrooms: the same room twice, in green and in pink ---------- */
const restroom = W => {
 const A=W?'#f2b8c0':'#a9c48a',B=W?'#e59aa8':'#86a866',D=W?'#8a3a50':'#4a6a34',S=W?'#d9788a':'#5f8f7a',CU=W?[Y,O]:[O,Y];
 let s='';const art={};
 s+=r(0,46,1280,440,'#f3e8c8')+r(0,196,1280,290,A)+Array.from({length:41},(_,i)=>r(i*32,196,2,276,'#fffdf0','opacity=".75"')).join('')+Array.from({length:9},(_,j)=>r(0,204+j*32,1280,2,'#fffdf0','opacity=".75"')).join('')+r(0,186,1280,14,D,K(3))+r(0,466,1280,16,D,K(4));
 s+=[[96,332],[288,428],[352,236],[928,428],[1248,268],[416,300]].map(([x,y])=>r(x+2,y+2-(y-204)%32,30,30,B)).join('');
 s+=floor('#fffdf0',B)+`<rect y="0" width="1280" height="46" fill="#d9cfae"/>`+r(0,42,1280,5,I)+r(170,14,230,16,'#fffdf0','rx="5" '+K(4))+r(530,14,230,16,'#c9c4a4','rx="5" '+K(4))+r(890,14,230,16,'#fffdf0','rx="5" '+K(4));
 s+=r(60,72,150,82,'#c9c4b8',K(5))+'<g class="lay">'+r(70,82,130,62,'#cfe6d4')+p('M70 144V118L84 96L98 122L114 90L130 144Z','#6fae98','opacity=".6"')+p('M144 144L160 100L176 128L190 104L200 144Z','#6fae98','opacity=".6"')+'</g>'+r(133,82,5,62,'#c9c4b8',K(2));
 s+=r(20,300,34,62,'#c9c4b8','rx="4" '+K(4))+t(37,320,9,I,'SOAP')+p('M28 362L37 376L46 362Z','#77736c',K(3));
 s+=r(338,470,70,92,'#8b857a',K(5))+p('M334 470H412L404 448H342Z','#a39c8d',K(4))+p('M358 452l10 -14 12 8 10 -10 4 16Z','#fffdf0',K(3));
 s+=r(438,150,408,24,'#c9c4b8',K(4))+r(446,174,392,366,'#120a18')+[0,1,2].map(i=>{const x=438+i*136;return r(x,150,14,408,'#c9c4b8',K(4))}).join('')+r(832,150,14,408,'#c9c4b8',K(4));
 s+=p('M492 516h26v22q-22 6 -38 0q0 -10 12 -12ZM532 516h26v10q14 2 14 12q-16 6 -40 0Z','#2a2422',`stroke="#77698c" stroke-width="3"`)+r(494,496,22,22,'#3f5a36')+r(533,496,22,22,'#3f5a36');
 s+=r(976,96,180,42,'#fffdf0',K(4))+t(1066,124,20,I,'SHOWER');
 s+=`<ellipse cx="640" cy="622" rx="34" ry="8" fill="#8b857a" ${K(4)}/>`+[-16,-6,4,14].map(d=>r(640+d,617,3,10,I)).join('')+`<ellipse cx="250" cy="640" rx="86" ry="12" fill="#8fc4d6" opacity=".6"/>`;
 s+=r(727,182,105,314,'#2b2036')+r(743,196,84,250,'#3a2c48')+`<g class="lurker"><circle cx="792" cy="290" r="5" fill="#fff"/><circle cx="812" cy="290" r="5" fill="#fff"/></g>`+p('M757 470Q757 430 785 430T813 470L807 536H763Z','#fffdf0',K(4))+r(757,372,56,56,'#fffdf0','rx="5" '+K(4));
 art.backdrop=s;
 s='';
 s+=r(72,214,236,178,'#c9c4b8','rx="6" '+K(6))+r(84,226,212,154,'#b9cdd4',K(3))+`<circle cx="182" cy="298" r="30" fill="#8295a5"/>`+p('M128 380Q128 330 182 330T236 380Z','#8295a5')+`<g class="behind"><circle cx="250" cy="278" r="19" fill="#0c0714"/>${p('M214 380Q214 300 250 300T286 380Z','#0c0714')}<circle cx="244" cy="277" r="3.6" fill="#fff"/><circle cx="257" cy="277" r="3.6" fill="#fff"/></g>`+p('M96 278L140 230M96 312L176 230','none','stroke="#fff" stroke-width="7" opacity=".6"');
 s+=`<g class="fogged">${r(86,228,208,150,'#eef5f6','opacity=".93"')}<text x="190" y="314" font-size="24" fill="#5c8d9b" text-anchor="middle" transform="rotate(-4 190 304)"></text></g>`;
 art.mirror=s; s='';
 s+=p('M176 470H204V584H176Z','#c9c4b8',K(5))+p('M66 430H314Q306 500 238 500H142Q74 500 66 430Z',W?'#f7d3d8':'#c9d9a8',K(6))+r(58,420,264,16,W?'#f7d3d8':'#c9d9a8','rx="6" '+K(5))+`<path class="stream" d="M190 414V436" stroke="#8fd3ea" stroke-width="9"/>`+p('M184 420V400H190V394H210V402H200V420Z','#c9c4b8',K(4))+[158,226].map((x,i)=>`<circle cx="${x}" cy="412" r="9" fill="#fffdf0" ${K(3)}/>${t(x,416,10,i?'#2f6fa8':RD,i?'C':'H')}`).join('');
 art.sink=s; s='';
 s+=r(330,220,82,92,'#fffdf0','rx="6" '+K(5))+t(371,248,14,I,'TOWEL')+t(371,266,11,RD,'PULL DOWN')+p('M342 312H400V398Q371 420 342 398Z','#fffdf0',K(4))+p('M350 312V400M392 312V400','none','stroke="#5cc9e2" stroke-width="4"');
 art.towel=s;
 const door=(i,more)=>{const x=455+i*136;return r(x,182,116,314,S,K(5))+r(x+10,192,96,294,'none','stroke="#1d0f2e" stroke-width="2" opacity=".35"')+t(x+58,236,30,'#fffdf0',i+1)+`<circle cx="${x+98}" cy="344" r="9" fill="${RD}" ${K(3)}/><g opacity=".75">${more}</g>`};
 art.stall1=door(0,t(513,290,11,I,'for a good time,','transform="rotate(-5 513 290)"')+t(513,306,11,I,"don't call",'transform="rotate(-5 513 306)"')); art.stall2=door(1,t(649,420,12,I,"he's in 1 &#8592;",'transform="rotate(4 649 420)"'));
 art.stall3=r(727,182,105,360,'transparent')+p('M727 182L761 196V512L727 496Z',S,K(5))+t(743,246,24,'#fffdf0','3')+`<circle cx="753" cy="352" r="6" fill="${G}" ${K(3)}/>`;
 s='';
 s+=r(906,150,320,408,'#c9c4b8',K(6))+r(920,164,292,382,W?'#d9788a':'#5f8f7a')+Array.from({length:12},(_,i)=>r(920+i*25,164,2,382,'#fffdf0','opacity=".5"')).join('')+Array.from({length:15},(_,j)=>r(920,170+j*25,292,2,'#fffdf0','opacity=".5"')).join('')+p('M1140 236V204Q1140 196 1130 196H1106','none',K(11))+p('M1140 236V204Q1140 196 1130 196H1106','none','stroke="#c9c4b8" stroke-width="5"')+p('M1082 220Q1082 200 1104 200T1126 220Z','#c9c4b8',K(4))+`<g class="drops" stroke="#eafcff" stroke-width="4" stroke-linecap="round" stroke-dasharray="16 20">${p('M1088 228L1062 524M1098 228L1088 524M1110 228L1120 524M1120 228L1146 524','none')}</g>`+`<circle cx="1160" cy="330" r="13" fill="#fffdf0" ${K(4)}/>`+p('M1160 330V320','none',K(3))+r(1062,352,62,9,'#c9c4b8',K(3))+r(1074,338,24,14,'#ff9ec7','rx="5" '+K(3))+`<ellipse cx="1110" cy="530" rx="30" ry="6" fill="${I}"/>`+r(900,540,332,22,'#fffdf0',K(5));
 s+='<g class="curtain">';
 s+=r(908,178,316,8,'#c9c4b8','rx="4" '+K(3))+p('M918 186H1048Q1036 340 1056 528Q1040 540 1024 528T992 528T960 528T918 528Z',CU[0],K(5))+[0,1,2,3].map(i=>p(`M${942+i*28} 192Q${934+i*30} 350 ${944+i*28} 522`,'none',`stroke="${I}" stroke-width="3" opacity=".35"`)).join('')+[[950,250],[1008,300],[962,372],[1016,440],[952,484]].map(([x,y])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-10}" rx="6" ry="9" fill="${CU[1]}" transform="rotate(${a} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="5" fill="#fffdf0"/>`).join('')+[926,956,986,1016,1042].map(x=>`<circle cx="${x}" cy="182" r="5" fill="none" ${K(3)}/>`).join('');
 s+='</g><g class="shut">';
  s+=r(920,164,292,382,'#c9c4b8')+r(930,174,112,372,'#cfe0dc',K(5))+Array.from({length:9},(_,i)=>r(940+i*11,180,3,360,'#fff','opacity=".5"')).join('')+r(1052,174,150,372,S,K(5))+r(1066,190,122,340,'none','stroke="#1d0f2e" stroke-width="2" opacity=".35"');
  s+=r(1072,226,110,84,'#fffdf0',K(4))+t(1127,252,17,RD,'LOCKED')+t(1127,275,13,I,'ASK CLARK')+t(1127,294,13,I,'FOR THE KEY')+`<circle cx="1076" cy="376" r="13" fill="#d9b24a" ${K(4)}/><circle cx="1076" cy="373" r="3" fill="${I}"/>`+p('M1076 373V382','none',K(3));
 s+='</g>'; art.shower=s; return art;
};
for (const [id, pink] of [['men', false], ['women', true]]) { const { backdrop, ...art } = restroom(pink); ROOM[id] = backdrop; for (const [name, a] of Object.entries(art)) ART[id + '-' + name] = a; }

/* ---------- Clark's room, under the counter ---------- */
{
const c = (x, y, q, f, e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`, el = (x, y, a, b, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`, B = '#6b4020';
s = '';
 s='<defs><radialGradient id="b-lamp"><stop offset="0" stop-color="#ffc766" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient><radialGradient id="b-lava"><stop offset="0" stop-color="#ff5a3a" stop-opacity=".6"/><stop offset="1" stop-color="#ff5a3a" stop-opacity="0"/></radialGradient><radialGradient id="b-dim" cx=".5" cy=".55" r=".75"><stop offset=".5" stop-color="#1a0713" stop-opacity="0"/><stop offset="1" stop-color="#1a0713" stop-opacity=".62"/></radialGradient><clipPath id="b-wallclip"><rect x="0" y="56" width="1280" height="446"/></clipPath></defs>';
 s+=r(0,0,1280,510,'#8a5630')+times(26,i=>r(i*50+(i%3)*6,56,4,450,'#6d4122'))+times(9,i=>p(`M${40+i*140} ${110+i*83%330}q22 -26 44 0t-44 0`,'none','stroke="#774923" stroke-width="3"'));
 s+='<g clip-path="url(#b-wallclip)">'+[[RD,0],[O,24],[Y,48],[C,72]].map(([f,d])=>`<path d="M-20 ${360+d}H320A${82+d} ${82+d} 0 0 0 ${402+d} 278A${238-d} ${238-d} 0 0 1 ${878-d} 278A${82+d} ${82+d} 0 0 0 960 ${360+d}H1300" fill="none" stroke="${f}" stroke-width="25"/>`).join('')+'</g>';
 s+=r(0,0,1280,56,'#3d2413')+times(11,i=>r(i*128-14,0,30,56,'#573419',K(4)))+r(0,52,1280,8,I)+p('M0 34H1280','none','stroke="#1d0f2e" stroke-width="15"')+p('M0 34H1280','none','stroke="#b06a3a" stroke-width="8"');
 s+=r(0,502,1280,218,'#c4551f')+r(0,494,1280,14,B,K(4));
 for(let y=516,j=0;y<720;y+=11+j*.7,j++)for(let i=0;i<70;i++){const x=i*19+(j%2)*9+(i*j*7%5);s+=p(`M${x} ${y+8}q${(i*3+j)%2?4:-4} -5 ${(i*3+j)%2?2:-2} -${8+j*.35}`,'none',`stroke="${['#e07a34','#a94114','#d86a28'][(i+j*2)%3]}" stroke-width="${2.6+j*.1}" stroke-linecap="round"`)}
 s+=el(640,668,390,62,'#5f7a24',K(5))+el(640,668,335,50,Y)+el(640,668,280,39,'#7a3c1c')+el(640,668,225,29,'#8fa63a');
 s+=p('M60 0H214V56H60Z','#ffe9a8',K(6))+p('M60 0L74 56H200L214 0Z','#fff6d2')+p('M70 58H206L262 505H14Z','#ffe9a8','opacity=".16"');
 s+=p('M214 70H748V92','none',K(5))+p('M214 70H748V92','none','stroke="#d9a92e" stroke-width="2"');
 s+=el(338,566,100,10,I,'opacity=".35"')+r(256,408,166,146,'#9a5a2a',K(6))+[418,464,510].map(y=>r(266,y,146,37,'#b8733a',K(3.5))+c(302,y+18,5,Y,K(2.5))+c(376,y+18,5,Y,K(2.5))).join('')+r(248,398,182,14,'#b8733a',K(5))+p('M266 554V568M412 554V568','none',K(8));
 s+=p('M388 398V376Q400 368 412 376V398Z','#6abf2a',K(4))+p('M382 398Q400 388 420 398Z',I);
 s+=[[880,616],[926,620]].map(([x,y])=>el(x,y+6,20,10,'#5a9a1f',K(4))+el(x,y+9,10,4,I)).join('');
ROOM.basement = s;
s = '';
 s+=p('M78 40L44 560M196 40L230 560','none',K(16))+p('M78 40L44 560M196 40L230 560','none','stroke="#a87040" stroke-width="8" stroke-linecap="round"')+times(8,i=>{const y=92+i*60,q=(y-40)/520*34;return r(72-q,y,130+q*2,17,'#b98248',K(4))+r(84-q,y+3,106+q*2,5,Y)});
ART['base-ladder'] = s;
s = '';
 s+=p('M300 128H378','none',K(9))+p('M300 128H378','none',`stroke="${Y}" stroke-width="4"`)+p('M339 128V146M302 176L339 148L376 176','none',K(4))+p('M306 170L328 162L339 176L350 162L372 170L394 256L372 264L366 230V316H312V230L306 264L284 256Z','#5a9a1f',K(5))+p('M339 180V314','none','stroke="#c9c6bc" stroke-width="4" stroke-dasharray="4 3"')+p('M339 177L322 169V186ZM339 177L356 169V186Z','#d8182e',K(3))+r(348,202,20,12,'#f4ffe6',K(2));
ART['base-uniform'] = s;
s = '';
 s+=r(264,344,48,54,Y,'rx="3" '+K(4))+r(271,351,34,40,'#d9cbb0')+c(281,370,6,'#6a5a5a')+p('M272 391Q272 377 281 377T290 391Z','#6a5a5a')+c(296,378,4.5,'#4c3d5c')+p('M289 391Q289 383 296 383T303 391Z','#4c3d5c');
ART['base-photo'] = s;
s = '';
 s+=p('M324 390L366 380','none',K(12))+p('M324 390L366 380','none','stroke="#c9c4b8" stroke-width="6" stroke-linecap="round"')+c(368,379,8,'#c9c4b8',K(3))+c(370,377,3.5,I);
ART['base-wrench'] = s;
s = '';
 s+=el(640,652,226,16,I,'opacity=".4"')+p('M492 440V300Q492 232 560 232H720Q788 232 788 300V440Z','#b5852a',K(6))+times(3,j=>times(6,i=>{const x=524+i*46.4-(j%2?0:0),y=262+j*38;return c(x,y,4,'#7c5816')+(i<5?p(`M${x+4} ${y+3}L${x+42} ${y+35}M${x+42} ${y+3}L${x+4} ${y+35}`,'none','stroke="#8f681d" stroke-width="2.5"'):'')}));
 s+=p('M500 400H780L842 588H438Z','#f3e8c8',K(6));
 s+=p('M516 398Q510 352 560 356T634 358Q640 398 628 410Q560 420 516 398Z','#f6d9b0',K(5))+p('M646 398Q640 356 690 358T764 356Q774 398 760 408Q690 420 646 398Z','#f6d9b0',K(5))+[552,592,690,730].map((x,i)=>times(5,k=>`<ellipse cx="${x}" cy="${376}" rx="4.5" ry="9" fill="${i%2?RD:O}" transform="rotate(${k*72} ${x} 385)"/>`)+c(x,385,4.5,Y)).join('');
 {const L=y=>500-(y-400)*.33,R=y=>780+(y-400)*.33,ys=[430,462,498,540,588];for(let j=0;j<4;j++)for(let i=0;i<8;i++){const a=ys[j],b=ys[j+1],X=(y,k)=>L(y)+(R(y)-L(y))*k/8,f=[[RD,Y],[G,C],[O,I],[Y,RD]][(i+j*3)%4],q=k=>{const m=(k-1)/2/k,u=[a+(b-a)*m,b-(b-a)*m];return `M${X(u[0],i+m)} ${u[0]}L${X(u[0],i+1-m)} ${u[0]}L${X(u[1],i+1-m)} ${u[1]}L${X(u[1],i+m)} ${u[1]}Z`};s+=p(q(1),'#3a2417','stroke="#3a2417" stroke-width="2"')+p(q(1.22),f[0])+p(q(1.75),f[1])+p(q(3.2),f[0])}}
 s+=r(438,588,404,48,'#3a2417',K(6))+times(8,i=>{const f=[[RD,Y],[G,C],[O,I],[Y,RD]][(i+2)%4];return r(443+i*50,592,45,40,f[0])+r(452+i*50,600,27,24,f[1])+r(460+i*50,607,11,10,f[0])})+times(41,i=>p(`M${440+i*10} 638v10`,'none','stroke="#e2a92e" stroke-width="3"'))+p('M490 430L438 588M790 430L842 588','none',K(6));
ART['base-bed'] = s;
s = '';
 s+=r(424,440,62,108,'#9a5a2a',K(5))+r(432,452,46,32,'#b8733a',K(3))+c(455,468,4,Y)+p('M440 440L446 418H464L470 440Z','#c9a24a',K(4))+p('M446 418L441 368L449 336H461L469 368L464 418Z','#ffb02e',K(4))+p('M449 408Q445 392 455 390T463 408Z','#e0301e')+`<g class="blobs">${c(456,373,8,'#e0301e')}${c(453,351,5,'#e0301e')}</g>`+p('M449 336L452 322H458L461 336Z','#c9a24a',K(4));
ART['base-lava'] = s;
s = '';
 s+=r(794,440,68,108,'#9a5a2a',K(5))+r(803,452,50,32,'#b8733a',K(3))+c(828,468,4,Y)+p('M816 440Q824 408 820 392H840Q836 408 844 440Z','#fff2cf',K(4))+p('M792 394Q794 344 830 344T868 394Z','#ff8a2b',K(5))+p('M806 380Q810 360 824 356','none','stroke="#ffd59a" stroke-width="5" stroke-linecap="round"');
ART['base-lamp'] = s;
s = '';
 s+=times(24,i=>p(`M640 ${i%2?118:104}L644 152H636Z`,i%2?O:Y,`${K(2)} transform="rotate(${i*15} 640 168)"`))+c(640,168,30,'#b8dbe0',K(5))+p('M622 170Q626 152 642 150','none','stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"');
ART['base-mirror'] = s;
s = '';
 s+=p('M728 122Q734 118 734 106Q734 92 748 92T762 106Q762 118 768 122Z','#d9a92e',K(4))+c(748,127,5,I);
ART['base-bell'] = s;
s = '';
 s+=el(995,560,120,10,I,'opacity=".35"')+r(884,424,222,120,'#8a4a20',K(6))+r(896,438,58,92,'#c9a878',K(3))+r(1036,438,58,92,'#c9a878',K(3))+times(6,i=>p(`M${902} ${448+i*14}h46M1042 ${448+i*14}h46`,'none','stroke="#9a7a4c" stroke-width="3"'))+r(962,438,66,38,'#2a2422',K(3))+r(967,443,56,11,'#ffdc8a')+c(975,466,5,Y)+c(1015,466,5,Y)+r(985,460,20,11,'#0d0a0c','stroke="#c9c4b8" stroke-width="1.5"')+times(8,i=>r(964+i*8,482,7,48,[RD,Y,G,O,'#5cc9e2',C,'#7a3cc9',RD][i],K(1.8)))+p('M900 544V562M1090 544V562','none',K(8))+r(876,412,238,14,'#a85c2a',K(5));
 s+=r(912,388,120,24,'#c9c4b8',K(4))+el(962,388,42,9,'#17120f',K(3))+el(962,388,13,3.5,RD)+`<path class="platter" d="M930 388H994" fill="none" stroke="#8a8199" stroke-width="2"/>`+p('M1020 384L994 390','none',K(5));
ART['base-stereo'] = s;
s = '';
 s+=p('M1052 412V392H1094V412Z','#fffdf0',K(4))+t(1073,407,12,I,'12:00','id="flipclock"');
ART['base-clock'] = s;
s = '';
 s+=p('M906 60L880 206M906 60L932 206M906 60V206','none','stroke="#e8d7a8" stroke-width="5"')+times(4,i=>c(906,86+i*26,5,'#e8d7a8'))+p('M874 202H938L928 246H884Z',O,K(5))+times(11,i=>{const a=(i-5)*13,d=30+Math.abs(i-5)*9;return p(`M906 206Q${906+a*.8} ${178} ${906+a} ${190+d}`,'none',`stroke="${i%2?'#6fae35':'#4d8a2a'}" stroke-width="6" stroke-linecap="round"`)})+p('M890 246L906 282L922 246M906 282V310','none','stroke="#e8d7a8" stroke-width="4"')+p('M899 306L906 336L913 306Z','#e8d7a8');
ART['base-plant'] = s;
s = '';
 s+=r(980,150,92,126,'#fffdf0',K(4))+r(980,150,92,58,'#5cc9e2')+p('M982 206L1010 176L1026 192L1044 168L1070 206Z',G)+t(1026,224,13,RD,'1964','font-weight="700"')+times(4,j=>times(7,i=>r(988+i*11.2,231+j*10,8,7,'#cfc6ae')))+r(980,150,92,126,'none',K(4));
ART['base-calendar'] = s;
s = '';
 s+=r(980,300,92,66,'#1c1030',K(5))+[[RD,30],[O,23],[Y,16],['#ff3fa4',9]].map(([f,q])=>`<path d="M${1026-q} 362A${q} ${q*1.5} 0 0 1 ${1026+q} 362Z" fill="${f}"/>`).join('')+t(1026,316,9.5,'#fff','KEEP ON TRUCKIN','font-size="9"');
ART['base-poster'] = s;
s = '';
 s+=el(1190,628,72,11,I,'opacity=".4"')+p('M1190 56V170','none',K(9))+p('M1190 56V170','none','stroke="#c9c4b8" stroke-width="4" stroke-dasharray="7 4"')+p('M1190 164Q1276 200 1276 370Q1276 520 1190 520T1104 370Q1104 200 1190 164Z','#c98f4a',K(6))+times(7,i=>p(`M1190 168Q${1112+i*26} 330 1190 516`,'none','stroke="#8f5f28" stroke-width="3"'))+times(6,i=>p(`M${1122-i%3*5} ${238+i*44}Q1190 ${256+i*44} ${1258+i%3*5} ${238+i*44}`,'none','stroke="#8f5f28" stroke-width="3"'))+el(1190,366,60,112,'#3a2010',K(5))+p('M1134 400Q1190 372 1246 400Q1248 478 1190 480T1134 400Z','#7d9a2c',K(5))+el(1190,362,38,42,O,K(4))+c(1190,362,6,Y,K(3));
ART['base-chair'] = s;
s = '';
 s+='<g transform="translate(886 0)">';
 s+=el(150,684,112,14,I,'opacity=".4"')+p('M40 676Q28 610 96 574Q138 552 176 576Q262 612 260 668Q256 696 150 694T40 676Z','#e2a92e',K(6))+p('M96 580Q140 610 178 580M134 598Q120 640 84 664M150 598Q180 630 216 650','none','stroke="#a87414" stroke-width="5" stroke-linecap="round"');
 s+='</g>';
ART['base-beanbag'] = s;
ART['base-glow'] = r(0,0,1280,720,'url(#b-dim)') + r(0,0,1280,720,'#12061c','class="unlit"') + `<g class="lampglow">${c(828,370,170,'url(#b-lamp)')}${c(828,370,230,'url(#b-lamp)','opacity=".55"')}</g>` + c(454,380,120,'url(#b-lava)') + c(454,370,130,'url(#b-lava)','opacity=".6"');
ART.underdoor = `<path d="M922 432H1050V596H922Z" fill="#160a08" ${K(5)}/><path d="M930 596L948 470H1024L1042 596Z" fill="#ffb347" opacity=".55"/><path d="M948 500V596M1024 500V596" ${K(9)}/><path d="M948 500V596M1024 500V596" stroke="#b98248" stroke-width="4"/>${[520,548,576].map(y=>r(944,y,84,9,'#b98248',K(3))).join('')}<path d="M922 432L896 444V616L922 596Z" fill="#8a5630" ${K(5)}/><path d="M896 577L922 562V574L896 590Z" fill="${G}"/><path d="M896 590L922 574V585L896 603Z" fill="${Y}"/><circle cx="902" cy="530" r="4" fill="${Y}" ${K(2.5)}/>`;
}

/* ---------- put it all in its place ---------- */
for (const el of document.querySelectorAll('[data-room]')) { el.setAttribute('viewBox', '0 0 1280 720'); el.innerHTML = ROOM[el.dataset.room]; }
for (const el of document.querySelectorAll('[data-box]')) {
  const [x, y, w, h] = el.dataset.box.split(' '); el.style.cssText += `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  for (const svg of el.matches('svg') ? [el] : el.querySelectorAll('svg[data-art]')) { svg.setAttribute('viewBox', el.dataset.box); svg.innerHTML = ART[svg.dataset.art]; }
}
}
