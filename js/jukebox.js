/* The jukebox. Every song is written out here and played with plain tones, so there are no audio files.
   A song is a list of bars: [chord, tune]. The tune has one mark per half beat: a note, "-" to hold it, "." for silence. */
const Jukebox = (() => {
const NIGHT = [['C', 'E5 - G5 - E5 - D5 C5'], ['Am', 'A4 - C5 - E5 - - .'], ['F', 'F5 - A5 - F5 - E5 D5'], ['G', 'D5 - G4 - B4 - D5 .'],
  ['C', 'E5 - G5 - C6 - B5 G5'], ['Am', 'A5 - E5 - C5 - - .'], ['G', 'F5 - D5 - B4 - G4 -'], ['C', 'C5 - - - - - . .']];
const SONGS = [
  { code: 'A1', name: 'Open All Night', by: 'The Pump Islanders', bpm: 96, voice: 'triangle', drums: true, bars: NIGHT },
  { code: 'A2', name: "Don't Drink the Juice", by: 'The Flavors', bpm: 122, voice: 'bell', drums: true, bars: [['G', 'B4 D5 G5 - D5 - B4 -'], ['C', 'C5 E5 G5 - E5 - C5 -'], ['D', 'A4 D5 F#5 - E5 - D5 -'], ['G', 'B4 - G4 - D5 - . .'],
    ['G', 'B4 D5 G5 - B5 - G5 -'], ['C', 'E5 G5 C6 - B5 - G5 -'], ['D', 'F#5 - E5 - D5 - A4 -'], ['G', 'G4 - - - G5 - . .']] },
  { code: 'B1', name: 'Stall 1 (Is Always Taken)', by: 'Knock Twice', bpm: 148, voice: 'square', drums: true, bars: [['Em', 'E4 E4 G4 E4 A4 G4 E4 .'], ['Em', 'E4 E4 G4 E4 B4 A4 G4 .'], ['A', 'A4 A4 C#5 A4 E5 C#5 A4 .'], ['Em', 'E4 E4 G4 E4 A4 G4 E4 .'],
    ['C', 'C5 - G4 - E5 - C5 -'], ['D', 'D5 - A4 - F#5 - D5 -'], ['B', 'B4 - D#5 - F#5 - A5 -'], ['Em', 'E5 - - . E4 . . .']] },
  { code: 'B2', name: 'Waltz for a Wet Floor', by: 'Mop & Bucket', bpm: 126, voice: 'triangle', bars: [['Am', 'E5 - C5 - A4 -'], ['Dm', 'F5 - D5 - A4 -'], ['E', 'E5 - B4 - G#4 -'], ['Am', 'A4 - - - C5 -'],
    ['F', 'A5 - F5 - C5 -'], ['C', 'G5 - E5 - C5 -'], ['E', 'B4 - D5 - G#4 -'], ['Am', 'A4 - - - - .']] },
  { code: 'C1', name: 'Exit 0', by: 'Long Drive Home', bpm: 74, voice: 'sine', bars: [['Dm', 'D5 - - A4 - - F5 -'], ['Bb', 'F5 - D5 - - - Bb4 -'], ['F', 'A4 - C5 - - - F5 -'], ['C', 'E5 - - - D5 - C5 -'],
    ['Dm', 'D5 - - F5 - - A5 -'], ['Bb', 'Bb5 - A5 - F5 - D5 -'], ['A', 'C#5 - E5 - - - A4 -'], ['Dm', 'D5 - - - - - . .']] },
  // the first song, backwards
  { code: 'C2', name: '', by: '', secret: true, bpm: 58, voice: 'sine', flat: -140, bars: NIGHT.map(([c, tune]) => [c, tune.split(' ').filter(n => n !== '-').reverse().flatMap(n => [n, '-']).concat(Array(8).fill('.')).slice(0, 8).join(' ')]).reverse() },
];
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const pitch = n => { const [, l, sign, oct] = n.match(/^([A-G])([#b]?)(\d)$/); return 440 * 2 ** ((STEP[l] + (sign === '#') - (sign === 'b') + (oct - 4) * 12 - 9) / 12); };

function make(ctx, out, changed) {
  const sound = ctx.createGain(), tone = ctx.createBiquadFilter(), wow = ctx.createOscillator(), depth = ctx.createGain();
  tone.type = 'lowpass'; tone.frequency.value = 4200; sound.gain.value = 1; sound.connect(tone).connect(out);
  wow.frequency.value = .6; depth.gain.value = 7; wow.connect(depth); wow.start(); // an old record, a little uneven
  const crackle = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), noise = crackle.getChannelData(0);
  for (let i = 0; i < noise.length; i++) noise[i] = Math.random() * 2 - 1;
  let record = null, song = -1, next = 0, bar = 0, loops = 0, timer, slow = 1;
  function note(t, freq, len, volume, type, flat = 0) {
    for (const [m, v] of type === 'bell' ? [[1, 1], [2.01, .35], [4.1, .12]] : [[1, 1]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type === 'bell' ? 'sine' : type; o.frequency.value = freq * m; o.detune.value = flat; depth.connect(o.detune);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume * v, t + .015); g.gain.setTargetAtTime(type === 'bell' ? 0 : volume * v * .5, t + .03, .22); g.gain.setTargetAtTime(0, t + len * .88, .04);
      o.connect(g).connect(record); o.onended = () => { depth.disconnect(o.detune); g.disconnect(); }; o.start(t); o.stop(t + len + .3);
    }
  }
  function brush(t, volume, freq) {
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = crackle; f.type = 'highpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(volume, t); g.gain.exponentialRampToValueAtTime(.0001, t + .09); n.connect(f).connect(g).connect(record); n.onended = () => g.disconnect(); n.start(t, Math.random() * .8, .1);
  }
  function playBar(s, t, half) {
    const [chord, tune] = s.bars[bar], marks = tune.split(' '), n = marks.length, [, root, minor] = chord.match(/^([A-G][#b]?)(m?)$/), base = pitch(root + '2'), flat = (s.flat || 0) + (slow < 1 ? -90 : 0);
    const at = i => t + half * (i + (s.drums && i % 2 ? .16 : 0)); // the off beats drag a little
    marks.forEach((m, i) => { if (m === '-' || m === '.') return; let len = 1; while (marks[i + len] === '-') len++; note(at(i), pitch(m), len * half, s.voice === 'square' ? .055 : .17, s.voice, flat); });
    note(at(0), base, half * 1.8, .2, 'triangle', flat); if (n === 8) note(at(4), base * 1.5, half * 1.8, .16, 'triangle', flat);
    for (const i of n === 6 ? [2, 4] : [2, 6]) for (const k of [0, minor ? 3 : 4, 7]) note(at(i), base * 2 * 2 ** (k / 12), half * 1.1, .05, 'triangle', flat);
    if (s.drums) { for (let i = 0; i < n; i++) brush(at(i), i % 2 ? .02 : .035, 7000); brush(at(2), .1, 1800); brush(at(6), .1, 1800); }
    for (let i = 0; i < 3; i++) brush(t + Math.random() * half * n, .012, 3000);
  }
  function ahead() {
    if (ctx.state !== 'running') return;
    if (next < ctx.currentTime) next = ctx.currentTime + .05;
    while (next < ctx.currentTime + 1) {
      const s = SONGS[song], half = 30 / s.bpm / slow; playBar(s, next, half); next += half * s.bars[bar][1].split(' ').length;
      if (++bar === s.bars.length) { bar = 0; if (++loops === 4) { const n = SONGS.filter(x => !x.secret); play(SONGS.indexOf(n[(n.indexOf(s) + 1) % n.length]), next + .8); return; } }
    }
  }
  function stop(at = ctx.currentTime) {
    clearInterval(timer); if (record) { const old = record; old.gain.setTargetAtTime(0, at, .05); setTimeout(() => old.disconnect(), (at - ctx.currentTime) * 1000 + 600); }
    record = null; song = -1; changed(song);
  }
  function play(n, at = ctx.currentTime + .5) {
    stop(Math.max(ctx.currentTime, at - .5)); record = ctx.createGain(); record.connect(sound); song = n; next = at; bar = loops = 0; timer = setInterval(ahead, 200); changed(song);
  }
  return { play, stop, get song() { return song; }, slowly(on) { slow = on ? .8 : 1; },
    hear(freq, volume) { tone.frequency.setTargetAtTime(freq, ctx.currentTime, .15); sound.gain.setTargetAtTime(volume, ctx.currentTime, .15); } };
}
return { SONGS, make };
})();
