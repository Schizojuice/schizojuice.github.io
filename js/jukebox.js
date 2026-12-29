/* The jukebox. Every song is written out here and played by instruments made of plain tones and noise, so there are no audio files.
   A song is a list of bars: [chords, tune]. A tune's marks share the bar evenly: a note, "-" to hold it, "." for silence.
   Each section says which band plays: drums (x hit, X hard, o soft), bass (steps of the chord), and who plays the chords and the tune. */
const Jukebox = (() => {
const SOUL = [['Cmaj7', 'E5 - G5 - . E5 D5 C5'], ['Am9', 'A4 - C5 - E5 - - .'], ['Dm9', '. D5 F5 - A5 - G5 F5'], ['G11', 'E5 - D5 - . . G4 A4'],
  ['Cmaj7', 'E5 - G5 - C6 - B5 G5'], ['Am9', 'A5 - - E5 G5 - E5 .'], ['Dm9', 'F5 - E5 D5 - C5 D5 -'], ['G11', 'C5 - - - - - . .']];
const BLUES = ['Am7', 'Am7', 'Am7', 'Am7', 'Dm7', 'Dm7', 'Am7', 'Am7', 'F7', 'E7#9', 'Am7', 'E7#9'];
const over = (chords, tunes) => chords.map((c, i) => [c, tunes[i] || '.']);
const SONGS = [
  { code: 'A1', name: 'Open All Night', by: 'The Pump Islanders', style: 'Soul', bpm: 106, level: .52, front: 1.55, parts: { // smooth soul with strings, just before disco
    intro: { drums: { k: 'x...x...x...x...', h: '..x...x...x...x.', s: '............x.xx' }, bass: 'R . . . . . R . 5 . . . 8 . 5 .', chords: [['rhodes', 'X - - - - - - - . . x . . . . .']], lead: 'strings',
      bars: [['Cmaj7', 'G5 - - - - - - -'], ['Am9', 'E5 - - - - - - -'], ['Dm9', 'F5 - - - A5 - - -'], ['G11', 'G5 - - - - - . .']] },
    verse: { drums: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', o: '..............x.' }, bass: 'R . . R . . 8 . 5 . . 5 7 . 5 .', chords: [['rhodes', 'X - - . . . x . . . X - - . . .'], ['chick', '. . . . x . . . . . . . x . . x']], lead: 'sax', bars: SOUL },
    chorus: { drums: { k: 'x...x...x...x...', s: '....X.......X...', h: 'x.x.x.x.x.x.x.x.', o: '..x...x...x...x.', t: 'x.xxx.xxx.xxx.xx' }, bass: 'R . 8 . R . 8 . R . 8 . 5 . a .', chords: [['rhodes', 'X - - - - - x . . . X - - - . .'], ['chick', '. . . . x . . . . . . . x . . .']], lead: 'strings', answer: 'horns',
      bars: [['Fmaj7', 'A5 - - - G5 - E5 -'], ['Em7', 'G5 - - - - - D5 E5', '. . . . B4 . D5 .'], ['Dm9', 'F5 - - E5 - D5 - C5'], ['G11', 'D5 - - - - - G4 A4', '. . . . G4 . A4 C5'],
        ['Fmaj7', 'A5 - - - C6 - A5 -'], ['Em7', 'B5 - - - G5 - E5 -', '. . . . B4 . D5 .'], ['Dm9', 'F5 - E5 - D5 - C5 -'], ['G11', 'D5 . D5 . D5 E5 - .', 'G4 . G4 . G4 A4 - .']] } },
    form: ['intro', 'verse', 'chorus', 'verse', 'chorus'] },
  { code: 'A2', name: "Don't Drink the Juice", by: 'The Flavors', style: 'Funk', bpm: 102, level: .63, front: 1.7, swing: .04, parts: { // wah, horns and a bass that won't sit still
    intro: { drums: { k: 'x.....x..x......', s: '....X..o.o..X..o', h: 'x.x.x.x.x.x.x.x.', b: 'x...x...x...x...' }, bass: 'R . . R . . b3 4 . . 5 . 7 . 8 .', chords: [['clav', '. . x x . x . . x . x x . x . x']], lead: 'horns', bars: over(['E7#9', 'E7#9', 'E7#9', 'E7#9'], ['.', '.', '.', '. . . . . . . . B4 . D5 . E5 . . .']) },
    verse: { drums: { k: 'x.....x..x......', s: '....X..o.o..X..o', h: 'x.xxx.x.x.xxx.x.', o: '......x.........' }, bass: 'R . . R . . b3 4 . . 5 . 7 . 8 .', chords: [['clav', 'x . x x . x . . x . x x . x . x']], lead: 'horns',
      bars: over(['E7#9', 'E7#9', 'E7#9', 'E7#9', 'A9', 'A9', 'E7#9', 'E7#9'], ['. . . . E5 . D5 E5 . . . . . . . .', '. . . . G5 . E5 D5 . B4 . . . . . .', '. . . . E5 . D5 E5 . . . . . . . .', '. . . . . . . . B4 . D5 . E5 - . .',
        '. . . . G5 . E5 G5 . . . . . . . .', '. . . . A5 . G5 E5 . C#5 . . . . . .', '. . . . E5 . D5 E5 . . . . . . . .', '. . . . . . . . B4 B4 . D5 . E5 - .']) },
    chorus: { drums: { k: 'x..x..x.x..x....', s: '....X.......X..o', h: 'x.x.x.x.x.x.x.x.', t: '..x...x...x...x.' }, bass: 'R . R . . R . 8 R . . R . 5 7 8', chords: [['clav', '. . x . . x x . . . x . . x x .'], ['organ', 'X - - - - - - - - - - - - - . .']], lead: 'horns', // Don't. Drink. The. Juice.
      bars: over(['G9', 'A9', 'Em7', 'Em7', 'G9', 'A9', 'C9', 'B7#9'], ['B4 - . . D5 - . . F5 . D5 . . . . .', 'C#5 - . . E5 - . . G5 . E5 . . . . .', 'E5 - - - - - . . . . D5 . B4 . D5 .', 'E5 . . . . . . . . . . . . . . .',
        'B4 - . . D5 - . . F5 . D5 . . . . .', 'C#5 - . . E5 - . . G5 . E5 . . . . .', 'G5 - - - - - E5 . D5 . C5 . . . . .', 'B4 . B4 . . D#5 . . F#5 - A5 - . . . .']) },
    break: { drums: { k: 'x.x....o..x.....', s: '....X..o.o..X.oo', h: 'xxxxxxxxxxxxxxxx', c: 'x..xx.x.x..xx.x.' }, bass: 'R . . . . . . . . . 7 8 . . . .', chords: [], lead: 'clav', bars: over(['E7#9', 'E7#9', 'E7#9', 'E7#9'], ['.', 'E4 . G4 . . E4 . D4 E4 . . . . . . .', '.', 'E4 . G4 . A4 . Bb4 B4 . D5 . E5 . . . .']) } },
    form: ['intro', 'verse', 'chorus', 'break', 'verse', 'chorus'] },
  { code: 'B1', name: 'Stall 1 (Is Always Taken)', by: 'Knock Twice', style: 'Hard rock', bpm: 134, level: .54, swing: .05, parts: { // fuzz, an organ, and two knocks from inside
    intro: { drums: { n: '............x.x.' }, bass: '.', chords: [], lead: 'fuzz', bars: over(['E5', 'E5', 'E5', 'E5'], ['E2 E2 G2 E2 A2 G2 . .', 'E2 E2 G2 E2 Bb2 A2 . .', 'E2 E2 G2 E2 A2 G2 . .', 'E2 E2 G2 E2 Bb2 A2 . .']) },
    verse: { drums: { k: 'x.x.....x.x.....', s: '....X.......X...', h: 'x.x.x.x.x.x.x.x.', n: '............x.x.' }, bass: 'R R b3 R 4 b3 R .', chords: [['power', 'R R b3 R 4 b3 . .']], lead: 'fuzzlead', bars: over(['E5', 'E5', 'E5', 'E5', 'A5', 'A5', 'E5', 'E5'],
      ['.', '. . . . . . B4 D5', 'E5 - - - D5 - B4 -', '. . . . . . . .', 'E5 - - G5 - E5 - .', 'D5 - C5 - A4 - - .', '. . B4 D5 E5 - - -', '.']) },
    chorus: { drums: { k: 'x...x.x.x...x.x.', s: '....X.......X...', o: 'x...x...x...x...', b: 'x.x.x.x.x.x.x.x.' }, bass: 'R R R R R R R a', chords: [['power', 'R - - R - R R .'], ['organ', 'X - - - - - - -']], lead: 'fuzzlead', bars: over(['C5', 'D5', 'E5', 'E5', 'C5', 'D5', 'B5', 'B5'],
      ['G5 - - - E5 - - -', 'A5 - - - F#5 - - -', 'B5 - - - - - G5 -', 'E5 - - - - - . .', 'G5 - - - E5 - G5 -', 'A5 - - - F#5 - A5 -', 'B5 - - - - - - -', 'B5 . . . . . . .']) },
    solo: { drums: { k: 'x.x...x.x.x.....', s: '....X.......X..x', h: 'x.x.x.x.x.x.x.x.', o: 'x...............' }, bass: 'R R b3 R 4 b3 R .', chords: [['power', 'R R b3 R 4 b3 R .']], lead: 'fuzzlead', bars: over(['E5', 'E5', 'E5', 'E5', 'A5', 'A5', 'E5', 'E5'],
      ['E5 - - - G5 - A5 -', 'B5 - A5 G5 E5 - D5 E5', 'G5 E5 D5 B4 D5 E5 G5 A5', 'B5 - - - - - D6 B5', 'C6 - A5 - G5 - E5 -', 'G5 A5 C6 A5 G5 E5 D5 C5', 'B4 D5 E5 G5 Bb5 A5 G5 E5', 'E5 - - - - - . .']) } },
    form: ['intro', 'verse', 'chorus', 'solo', 'chorus'] },
  { code: 'B2', name: 'Waltz for a Wet Floor', by: 'Mop & Bucket', style: 'Jazz blues', bpm: 128, beats: 3, level: .58, swing: .15, parts: { // a minor blues in three, for the last hour before closing
    intro: { drums: { r: 'X.xxx.', h: '..x...' }, bass: 'R 5 8', chords: [], lead: 'rhodes', bars: over(['Am7', 'Am7', 'Am7', 'E7#9'], ['.', '.', '. . . . E5 G5', 'G#5 - - D5 - -']) },
    head: { drums: { r: 'X.xxx.', h: '..x...', w: 'x.xx.x', k: 'o.....' }, bass: 'R 3 5', chords: [['rhodes', '. . x . . x'], ['rhodes', 'X - . . . .']], lead: 'mute', bars: over(BLUES, ['A4 - C5 - D5 -', 'Eb5 D5 C5 - A4 -', 'G4 - A4 - - -', '. . . . E4 G4', 'A4 - C5 - D5 -', 'F5 - Eb5 D5 C5 -', 'A4 - - - - -', '. . G4 A4 C5 D5', 'Eb5 - - D5 C5 -', 'D5 - B4 - G#4 -', 'A4 - - - - -', '. . . . E4 G4']) },
    keys: { drums: { r: 'X.xxx.', h: '..x...', w: 'x.xx.x', k: 'o....o', s: '...o..' }, bass: 'R 5 a', chords: [['rhodes', 'x . . x . .']], lead: 'keys', bars: over(BLUES, ['E5 G5 A5 G5 E5 D5', 'C5 - Eb5 D5 C5 A4', '. . C5 D5 Eb5 E5', 'G5 - E5 - . .', 'F5 A5 C6 A5 F5 D5', 'Eb5 D5 C5 A4 G4 A4', 'C5 - - A4 C5 D5', 'E5 - - - . .', 'C5 Eb5 F5 A5 G5 F5 Eb5 C5 A4', 'G#4 B4 D5 F5 E5 D5', 'C5 A4 G4 E4 G4 A4', '. . . . . .']) },
    horn: { drums: { r: 'X.xxxx', h: '..x...', w: 'x.xx.x', k: 'o..o..', s: '.o...o' }, bass: 'R 3 a', chords: [['rhodes', '. x . . x .']], lead: 'sax', bars: over(BLUES, ['. . E4 G4 A4 C5', 'D5 - - Eb5 D5 C5', 'A4 - C5 - A4 G4', 'A4 - - - - .', 'D5 - F5 - A5 -', 'G5 F5 Eb5 D5 C5 A4', 'E5 - - - D5 C5', 'A4 - - - . .', 'A5 - G5 Eb5 - C5', 'B4 - D5 - F5 E5', 'A4 - - G4 A4 -', '. . . . . .']) },
    end: { drums: { r: 'X.....', w: 'x.....' }, bass: 'R - -', chords: [['rhodes', 'X - - - - -']], lead: 'mute', bars: over(['Am7', 'Dm7', 'E7#9', 'Am9'], ['E5 - - C5 - -', 'A4 - - F4 - -', 'G#4 - - - B4 -', 'A4 - - - - -']) } },
    form: ['intro', 'head', 'keys', 'horn', 'head', 'end'] },
  { code: 'C1', name: 'Exit 0', by: 'Long Drive Home', style: 'Country', bpm: 100, level: .82, front: 1.3, parts: { // a trucker song about an exit nobody comes back from
    intro: { drums: { w: 'x.xxx.xxx.xxx.xx' }, bass: 'R - - - 5 - - -', chords: [['strum', '. . x . . . x x']], lead: 'steel', bars: over(['D', 'G', 'A7', 'D'], ['A5 - - F#5 - - D5 -', 'B4 - - - D5 - - -', 'C#5 - - - E5 - - -', 'D5 - - - - - . .']) },
    verse: { drums: { k: 'x.......x.......', s: '....o.......o...', w: 'x.xxx.xxx.xxx.xx' }, bass: 'R - - . 5 - - .', chords: [['strum', '. . x x . . x x']], lead: 'twang', bars: over(['D', 'D', 'G', 'D', 'D', 'Bm', 'Em', 'A7'],
      ['F#4 - A4 - D5 - - A4', 'B4 - A4 - F#4 - - .', 'G4 - B4 - D5 - - B4', 'A4 - - - - - . .', 'F#4 - A4 - D5 - - E5', 'F#5 - D5 - B4 - - .', 'G4 - B4 - E5 - D5 -', 'C#5 - - - - - A4 .']) },
    chorus: { drums: { k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', w: 'x.xxx.xxx.xxx.xx' }, bass: 'R - - . 5 - a .', chords: [['strum', 'x . x x . x x x']], lead: 'steel', bars: over(['G', 'A', 'D', 'Bm', 'G', 'D', 'A7', 'D'],
      ['B4 - - D5 - - G5 -', 'E5 - - C#5 - - A4 -', 'F#5 - - - D5 - A4 -', 'D5 - - - - - . .', 'G5 - - F#5 - - D5 -', 'F#5 - - - A5 - F#5 -', 'E5 - - - C#5 - E5 -', 'D5 - - - - - . .']) },
    end: { drums: { w: 'x...x...x...x...' }, bass: 'R - - - - - - -', chords: [['strum', 'x . . . . . . .']], lead: 'steel', bars: over(['Bb', 'Bb', 'D', 'D'], ['F5 - - - D5 - - -', 'Bb4 - - - C5 - - -', 'D5 - - - - - - -', '.']) } }, // the wrong exit
    form: ['intro', 'verse', 'chorus', 'verse', 'chorus', 'end'] },
  // the first song, backwards
  { code: 'C2', name: '', by: '', style: '', secret: true, bpm: 58, flat: -140, level: .52, parts: {
    all: { drums: {}, bass: 'R - - - - - - -', chords: [['organ', 'X - - - - - - -']], lead: 'saw', bars: SOUL.map(([c, tune]) => [c, tune.split(' ').filter(n => n !== '-').reverse().flatMap(n => [n, '-']).concat(Array(8).fill('.')).slice(0, 8).join(' ')]).reverse() } }, form: ['all', 'all'] },
];
for (const s of SONGS) s.score = s.form.flatMap(name => s.parts[name].bars.map((b, i, all) => ({ part: s.parts[name], bar: b, last: i === all.length - 1 })));

/* ---------- reading the notes ---------- */
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, KIND = { '': [0, 4, 7], m: [0, 3, 7], 5: [0, 7, 12], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], m9: [0, 3, 7, 10, 14], 9: [0, 4, 7, 10, 14], 11: [0, 5, 7, 10, 14], '7#9': [0, 4, 10, 15] };
const cls = (l, sign) => STEP[l] + (sign === '#') - (sign === 'b');
const midi = n => { const [, l, sign, oct] = n.match(/^([A-G])([#b]?)(\d)$/); return cls(l, sign) + 12 * (+oct + 1); };
const hz = m => 440 * 2 ** ((m - 69) / 12);
const chordOf = name => { const [, l, sign, kind] = name.match(/^([A-G])([#b]?)(.*)$/); return { root: cls(l, sign), tones: KIND[kind] }; };
const voicing = ({ root, tones }, low) => (tones.length > 4 ? tones.slice(1) : tones).map(t => { let m = root + t; while (m < low) m += 12; while (m >= low + 12) m -= 12; return m; }).sort((a, b) => a - b); // close together, wherever the hand already is
function degree(mark, { root, tones }, nextRoot) { // a step of the chord, for the bass and the riffs
  const base = root + (root < 4 ? 36 : 24); // from low E up
  if (mark === 'a') { const to = nextRoot + (nextRoot < 4 ? 36 : 24); return to - 1; } // leans into the next chord
  const third = tones.find(t => t === 3 || t === 4) ?? 7, seventh = tones.includes(11) ? 11 : 10;
  return base + { R: 0, b3: 3, 3: third, 4: 5, 5: 7, 7: seventh, 8: 12 }[mark];
}
/** Calls back with every note of a tune: which mark, when it starts and how long it's held, as parts of the bar. */
function read(tune, hit) {
  const marks = tune.split(' ');
  marks.forEach((m, i) => { if (m === '-' || m === '.') return; let len = 1; while (marks[i + len] === '-') len++; hit(m, i / marks.length, len / marks.length, marks.length); });
}

function make(ctx, out, changed) {
  const sound = ctx.createGain(), tone = ctx.createBiquadFilter(), wow = ctx.createOscillator(), depth = ctx.createGain(), rate = ctx.sampleRate;
  tone.type = 'lowpass'; tone.frequency.value = 6000; sound.gain.value = 1; sound.connect(tone).connect(out);
  wow.frequency.value = .6; depth.gain.value = 5; wow.connect(depth); wow.start(); // an old record, a little uneven
  const buffer = (channels, seconds, fill) => { const b = ctx.createBuffer(channels, Math.ceil(seconds * rate), rate); for (let c = 0; c < channels; c++) fill(b.getChannelData(c)); return b; };
  const noise = buffer(1, 2, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
  const room = buffer(2, 1.3, d => { for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / rate * 5.5); });
  const FUZZ = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 9));
  const strings = {}; // plucked strings, each worked out once: a burst of noise going round a loop and losing its edge
  function string(m, bright) {
    const key = m + '/' + bright; if (strings[key]) return strings[key];
    const f = hz(m), size = Math.max(2, Math.floor(rate / f + .5)), loop = new Float32Array(size); let smooth = 0;
    for (let i = 0; i < size; i++) loop[i] = smooth += (Math.random() * 2 - 1 - smooth) * bright;
    const mean = loop.reduce((a, b) => a + b, 0) / size; let top = 0; for (let i = 0; i < size; i++) { loop[i] -= mean; top = Math.max(top, Math.abs(loop[i])); }
    const keep = .5 * .001 ** (1 / (f * (m < 50 ? 3.2 : 2.2)));
    const b = buffer(1, 2, d => { for (let i = 0, at = 0; i < d.length; i++) { const after = at + 1 === size ? 0 : at + 1; d[i] = loop[at] / top; loop[at] = (loop[at] + loop[after]) * keep; at = after; } });
    return strings[key] = { b, speed: f * (size - .5) / rate };
  }
  let record = null, rig = null, song = -1, next = 0, bar = 0, loops = 0, timer, slow = 1, flat = 0;

  /* ---------- the band ---------- */
  function setUp() { // the amplifiers and the room, new for every record
    const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; }, filter = (type, f, q, to) => { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; x.Q.value = q; x.connect(to); return x; };
    const side = (where, to) => { const p = ctx.createStereoPanner(); p.pan.value = where; p.connect(to); return p; };
    record = ctx.createGain(); record.connect(sound);
    const echo = ctx.createConvolver(); echo.buffer = room; echo.connect(gain(.5, record));
    const seat = (where, wet) => { const g = ctx.createGain(); g.connect(side(where, record)); if (wet) g.connect(gain(wet, echo)); return g; };
    const amp = (to, cut) => { const shaper = ctx.createWaveShaper(); shaper.curve = FUZZ; shaper.oversample = '2x'; shaper.connect(filter('highpass', 95, .7, filter('lowpass', cut, .9, to))); return shaper; };
    rig = { drums: seat(0, .12), bass: seat(0, 0), left: seat(-.35, .2), right: seat(.38, .22), middle: seat(.05, .34), back: seat(-.1, .6) };
    rig.fuzz = amp(gain(.13, seat(-.3, .1)), 3000); rig.fuzzlead = amp(gain(.15, seat(.25, .35)), 3600);
  }
  const shape = (g, t, points) => { g.gain.setValueAtTime(0, t); for (const [at, v, how] of points) how ? g.gain.setTargetAtTime(v, t + at, how) : g.gain.linearRampToValueAtTime(v, t + at); };
  function osc(type, f, t, end, to, more = 0) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = flat + more; depth.connect(o.detune); o.connect(to); o.onended = () => { try { depth.disconnect(o.detune); } catch {} o.disconnect(); }; o.start(t); o.stop(end); return o; }
  const amount = (to) => { const g = ctx.createGain(); g.gain.value = 0; g.connect(to); return g; };
  function filt(type, f, q, to) { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; x.Q.value = q; x.connect(to); return x; }
  function vibrato(o, t, end, speed, cents, after) { const l = ctx.createOscillator(), g = ctx.createGain(); l.frequency.value = speed; g.gain.setValueAtTime(0, t); g.gain.setValueAtTime(0, t + after); g.gain.linearRampToValueAtTime(cents, t + after + .25); l.connect(g); for (const x of o) g.connect(x.detune); l.start(t); l.stop(end); }
  function pluck(m, t, len, v, to, bright) { const s = string(m, bright), n = ctx.createBufferSource(), g = amount(to); n.buffer = s.b; n.playbackRate.value = s.speed; n.detune.value = flat; depth.connect(n.detune); shape(g, t, [[.002, v], [len, 0, .05]]); n.connect(g); n.onended = () => { try { depth.disconnect(n.detune); } catch {} g.disconnect(); }; n.start(t); n.stop(t + Math.min(1.9, len + .35)); }
  function hiss(t, len, v, type, f, q, to) { const n = ctx.createBufferSource(), g = amount(to); n.buffer = noise; n.connect(filt(type, f, q, g)); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); n.onended = () => g.disconnect(); n.start(t, Math.random() * 1.5, len + .02); }
  let slide = 0; // where the steel guitar's bar was
  const PLAY = {
    bass(m, t, len, v) { const g = amount(rig.bass), f = filt('lowpass', 900, 1, g); f.frequency.setValueAtTime(1300, t); f.frequency.setTargetAtTime(380, t + .01, .07); shape(g, t, [[.006, .34 * v], [.03, .24 * v, .12], [len * .9, 0, .03]]); osc('sawtooth', hz(m), t, t + len + .2, f); osc('triangle', hz(m), t, t + len + .2, g); },
    upright(m, t, len, v) { pluck(m, t, len * 1.05, .5 * v, rig.bass, .12); const g = amount(rig.bass); shape(g, t, [[.01, .26 * v], [.05, .1 * v, .2], [len, 0, .05]]); osc('sine', hz(m), t, t + len + .3, g); },
    rhodes(m, t, len, v, seat = rig.left) { // a tone bar and the little bell it makes
      const g = amount(seat), end = t + len + .5; shape(g, t, [[.005, .15 * v], [.02, .06 * v, .5], [len, 0, .07]]);
      const c = osc('sine', hz(m), t, end, g), mod = amount(c.frequency); mod.gain.setValueAtTime(hz(m) * 1.1 * v, t); mod.gain.setTargetAtTime(hz(m) * .16, t, .18); osc('sine', hz(m), t, end, mod);
      const b = amount(g); shape(b, t, [[.002, .22], [.004, 0, .05]]); osc('sine', hz(m) * 7, t, t + .4, b); },
    keys(m, t, len, v) { PLAY.rhodes(m, t, len, 1.5 * v, rig.right); },
    clav(m, t, len, v, f0 = 0) { const g = amount(rig.left), wah = filt('bandpass', 700, 3.2, g), at = f0 || 500 + 1500 * (.5 + .5 * Math.sin(t * 2.6)); wah.frequency.setValueAtTime(at * .7, t); wah.frequency.linearRampToValueAtTime(at * 1.6, t + .07); shape(g, t, [[.003, .3 * v], [.01, .1 * v, .06], [Math.min(len, .16), 0, .02]]); osc('sawtooth', hz(m), t, t + .4, wah); osc('square', hz(m), t, t + .4, wah, 5); },
    chick(m, t, len, v) { pluck(m, t, .035, .3 * v, rig.right, .9); },
    strum(m, t, len, v, i = 0) { pluck(m, t + i * .012, .5, .17 * v, rig.left, .75); },
    twang(m, t, len, v) { pluck(m, t, len + .1, .5 * v, rig.right, .95); pluck(m, t + .11, len, .12 * v, rig.back, .95); },
    organ(m, t, len, v) { const g = amount(rig.right); shape(g, t, [[.02, .035 * v], [len, 0, .04]]); const o = [[.5, 1], [1, 1], [1.5, .5], [2, .5], [4, .22]].map(([k, a]) => { const d = amount(g); d.gain.value = a; return osc('sine', hz(m) * k, t, t + len + .25, d); }); vibrato(o, t, t + len + .25, 6.2, 9, 0); },
    strings(m, t, len, v) { const g = amount(rig.back), f = filt('lowpass', 2600, .5, g); shape(g, t, [[.13, .05 * v], [Math.max(.14, len), 0, .12]]); const o = [[-9, 1], [0, 1], [8, 1], [4, .5]].map(([c, k]) => osc('sawtooth', hz(m) * k, t, t + len + .7, f, c)); vibrato(o, t, t + len + .7, 5.4, 10, .15); },
    horns(m, t, len, v) { for (const [k, seat, d] of [[1, rig.right, -5], [.5, rig.middle, 6]]) { const g = amount(seat), f = filt('lowpass', 800, 1.4, g); f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(3400, t + .045); f.frequency.setTargetAtTime(1700, t + .05, .1); shape(g, t, [[.025, .1 * v], [.05, .075 * v, .1], [len * .9, 0, .03]]); osc('sawtooth', hz(m) * k, t, t + len + .25, f, d); osc('sawtooth', hz(m) * k, t, t + len + .25, f, d + 9); } },
    sax(m, t, len, v) { const g = amount(rig.middle), f = filt('lowpass', 1900, 1.2, filt('peaking', 1150, 1.4, g)); f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(2300, t + .07); f.frequency.setTargetAtTime(1500, t + .08, .25); shape(g, t, [[.045, .12 * v], [.09, .09 * v, .25], [len * .95, 0, .045]]); const end = t + len + .35, o = [osc('sawtooth', hz(m), t, end, f), osc('square', hz(m), t, end, f, 4)]; for (const x of o) { x.detune.setValueAtTime(flat - 45, t); x.detune.linearRampToValueAtTime(flat, t + .07); } vibrato(o, t, end, 5.1, 16, .22); hiss(t, .12, .012 * v, 'bandpass', 2200, .8, g.context === ctx ? rig.middle : rig.middle); },
    mute(m, t, len, v) { const g = amount(rig.middle), f = filt('bandpass', 1500, 1.7, g), body = filt('peaking', 2600, 2, f); shape(g, t, [[.03, .3 * v], [.08, .22 * v, .2], [len * .95, 0, .04]]); const end = t + len + .3, o = [osc('sawtooth', hz(m), t, end, body), osc('sawtooth', hz(m), t, end, body, 3)]; for (const x of o) { x.detune.setValueAtTime(flat - 30, t); x.detune.linearRampToValueAtTime(flat, t + .06); } vibrato(o, t, end, 5.3, 20, .25); const low = amount(rig.middle); shape(low, t, [[.04, .035 * v], [len * .95, 0, .04]]); osc('triangle', hz(m), t, end, low); },
    steel(m, t, len, v) { const g = amount(rig.back), end = t + len + .6, f = filt('lowpass', 2600, .6, g); shape(g, t, [[.04, .15 * v], [.1, .09 * v, .6], [len, 0, .12]]); const o = [osc('triangle', hz(m), t, end, f), osc('sawtooth', hz(m), t, end, amountOf(.22, f), 2)], from = slide && Math.abs(slide - m) < 8 ? (slide - m) * 100 : -200; for (const x of o) { x.detune.setValueAtTime(flat + from, t); x.detune.linearRampToValueAtTime(flat, t + .13); } slide = m; vibrato(o, t, end, 5.6, 17, .2); },
    saw(m, t, len, v) { PLAY.steel(m, t, len, 1.3 * v); PLAY.rhodes(m - 12, t, len, .8 * v); },
    fuzz(m, t, len, v) { const g = amount(rig.fuzz); shape(g, t, [[.004, .3], [len * .82, 0, .015]]); for (const k of [0, 7, 12]) osc('sawtooth', hz(m + k), t, t + len + .1, g, k); },
    fuzzlead(m, t, len, v) { const g = amount(rig.fuzzlead); shape(g, t, [[.006, .25], [len * .96, 0, .03]]); const end = t + len + .25, o = [osc('sawtooth', hz(m), t, end, g), osc('square', hz(m), t, end, g, 7)]; for (const x of o) { x.detune.setValueAtTime(flat - 110, t); x.detune.linearRampToValueAtTime(flat, t + .07); } vibrato(o, t, end, 5.8, 24, .2); },
  };
  PLAY.power = PLAY.fuzz;
  function amountOf(v, to) { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; }
  const HIT = {
    k(t, v) { const g = amount(rig.drums), o = ctx.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(48, t + .07); shape(g, t, [[.002, .6 * v], [.03, 0, .06]]); o.connect(g); o.start(t); o.stop(t + .4); hiss(t, .012, .1 * v, 'lowpass', 2500, .5, rig.drums); },
    s(t, v) { const g = amount(rig.drums), o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(230, t); o.frequency.exponentialRampToValueAtTime(165, t + .05); shape(g, t, [[.001, .28 * v], [.01, 0, .035]]); o.connect(g); o.start(t); o.stop(t + .25); hiss(t, .06 + .12 * v, .26 * v, 'bandpass', 2300, .5, rig.drums); },
    h(t, v) { hiss(t, .045, .07 * v, 'highpass', 7500, .7, rig.drums); },
    o(t, v) { hiss(t, .24, .06 * v, 'highpass', 6500, .7, rig.drums); },
    r(t, v) { hiss(t, .32, .032 * v, 'bandpass', 5600, 1.5, rig.drums); const g = amount(rig.drums); shape(g, t, [[.001, .012 * v], [.002, 0, .1]]); osc('square', 3170, t, t + .4, g); },
    w(t, v) { hiss(t, .09, .05 * v, 'bandpass', 3800, .6, rig.drums); }, // brushes
    t(t, v) { hiss(t, .06, .045 * v, 'bandpass', 8800, 2.5, rig.drums); }, // tambourine
    c(t, v) { const g = amount(rig.left), o = ctx.createOscillator(); o.frequency.setValueAtTime(330, t); o.frequency.exponentialRampToValueAtTime(260, t + .05); shape(g, t, [[.002, .16 * v], [.01, 0, .06]]); o.connect(g); o.start(t); o.stop(t + .35); }, // conga
    b(t, v) { const g = amount(rig.right), f = filt('bandpass', 850, 2.5, g); shape(g, t, [[.001, .09 * v], [.01, 0, .05]]); osc('square', 562, t, t + .3, f); osc('square', 845, t, t + .3, f); }, // cowbell
    n(t, v) { const g = amount(rig.back), o = ctx.createOscillator(); o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(120, t + .04); shape(g, t, [[.001, .7 * v], [.008, 0, .035]]); o.connect(g); o.start(t); o.stop(t + .25); hiss(t, .03, .3 * v, 'lowpass', 1600, .5, rig.back); }, // somebody knocking on a stall door
  };

  /* ---------- playing it ---------- */
  function playBar(s, i, t, length) { // one bar of the song
    const { part, bar: [name, tune, answer], last } = s.score[i], beats = s.beats || 4, chord = chordOf(name), after = chordOf(s.score[(i + 1) % s.score.length].bar[0]);
    const when = (x, marks) => { // swing: the off beats come late, but notes in threes are already right
      const beat = x * beats, whole = Math.floor(beat + 1e-6), off = beat - whole, late = marks / beats % 3 === 0 ? 0 : s.swing || 0;
      return t + length * (whole + (off < .5 ? off * (1 + 2 * late) : .5 + late + (off - .5) * (1 - 2 * late))) / beats;
    };
    const human = () => .88 + Math.random() * .24;
    for (const [kind, hits] of Object.entries(part.drums)) [...hits].forEach((h, k) => { if (h !== '.') HIT[kind](when(k / hits.length, hits.length) + Math.random() * .004, { x: .75, X: 1, o: .32 }[h] * human()); });
    if (last && part.drums.s && !part.drums.w) for (const [k, v] of [[13, .5], [14, .7], [15, .85]]) HIT.s(when(k / 16, 16), v); // a fill into the next part
    const low = s.beats === 3 || part.chords.some(([who]) => who === 'strum') ? 'upright' : 'bass';
    read(part.bass, (m, at, len, n) => PLAY[low](degree(m, chord, after.root), when(at, n), len * length, human()));
    for (const [who, rhythm] of part.chords) read(rhythm, (m, at, len, n) => {
      if (who === 'power') return PLAY.fuzz(degree(m, chord, after.root) + 12 * (chord.root > 8 ? 0 : 0), when(at, n), len * length, 1);
      const v = (m === 'X' ? 1 : .8) * human(), low = { strum: 55, chick: 64, clav: 55, organ: 57 }[who] || 57; if (who === 'organ' && chord.tones === KIND[5]) return [0, 7, 12].forEach(k => PLAY.organ(chord.root + 48 + k, when(at, n), len * length, v));
      voicing(chord, low).forEach((x, k) => PLAY[who](x, when(at, n), len * length, v, who === 'strum' ? k : undefined));
    });
    read(tune, (m, at, len, n) => PLAY[part.lead](midi(m), when(at, n), len * length, (s.front || 1) * human())); // the tune, out in front
    if (answer) read(answer, (m, at, len, n) => PLAY[part.answer](midi(m), when(at, n), len * length, .8 * human()));
    for (let k = 0; k < 3; k++) hiss(t + Math.random() * length, .01, .02, 'highpass', 3000, .7, record); // the needle
  }
  const lengthOf = s => 60 / s.bpm * (s.beats || 4) / slow;
  const tune = s => { flat = (s.flat || 0) + (slow < 1 ? -90 : 0); record.gain.value = s.level; };
  function ahead() {
    if (ctx.state !== 'running') return;
    if (next < ctx.currentTime) next = ctx.currentTime + .05;
    while (next < ctx.currentTime + 1) {
      const s = SONGS[song]; tune(s); playBar(s, bar, next, lengthOf(s)); next += lengthOf(s);
      if (++bar === s.score.length) { bar = 0; if (++loops === 2) { const n = SONGS.filter(x => !x.secret); play(SONGS.indexOf(n[(n.indexOf(s) + 1) % n.length]), next + .8); return; } }
    }
  }
  function stop(at = ctx.currentTime) {
    clearInterval(timer); if (record) { const old = record; old.gain.setTargetAtTime(0, at, .05); setTimeout(() => old.disconnect(), (at - ctx.currentTime) * 1000 + 600); }
    record = null; song = -1; changed(song);
  }
  function play(n, at = ctx.currentTime + .5) {
    stop(Math.max(ctx.currentTime, at - .5)); setUp(); slide = 0; song = n; next = at; bar = loops = 0; timer = setInterval(ahead, 200); changed(song);
  }
  return { play, stop, get song() { return song; }, slowly(on) { slow = on ? .8 : 1; },
    hear(freq, volume) { tone.frequency.setTargetAtTime(freq, ctx.currentTime, .15); sound.gain.setTargetAtTime(volume, ctx.currentTime, .15); } };
}
return { SONGS, make };
})();
