// Sounds for the Starting Soon, Be Right Back, Ending Soon and Just Chatting scenes, and for Clark. Keep it in the same folder as them.
// Everything is made from noise and tones, so there are no audio files.
// In OBS, tick "Control audio via OBS" on each browser source: then only the scene on screen is heard, with its own volume slider.

/* ===== SETTINGS (0 = silent) ===== */
const STATION_VOLUME = 0.8;   // the three gas station scenes
const CHATTING_VOLUME = 0.5;  // whispers and blinks on Just Chatting
const HOST_CLARK_VOLUME = 1.8; // Clark muttering in place of your voice during Clark Mode
const CLARK_VOLUME = 0.9;     // Clark muttering when he pops up
/* ================================= */

const SceneSounds = (() => {
  const rnd = (a, b) => a + Math.random() * (b - a);

  function kit(ctx, out) {
    const buffer = (seconds, fill) => {
      const b = ctx.createBuffer(1, Math.round(ctx.sampleRate * seconds), ctx.sampleRate);
      fill(b.getChannelData(0), ctx.sampleRate);
      return b;
    };
    const noise = buffer(4, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
    const curve = (param, t, points) => points.forEach(([at, v], i) => i ? param.linearRampToValueAtTime(v, t + at) : param.setValueAtTime(v, t + at));
    const chain = (...nodes) => { nodes.reduce((a, b) => a.connect(b)); return nodes.at(-1); };
    const gain = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const pan = v => { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, v)); return p; };
    const filter = (type, freq, q = 1) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f; };
    const osc = (type, freq) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq; return o; };
    const loop = (b, rate = 1) => { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; return s; };
    // one-off sounds: each point is [seconds after the start, value]
    function hiss(t, volume, type, q, freq, where = 0) {
      const n = loop(noise), g = gain(0), f = filter(type, 1000, q);
      curve(g.gain, t, volume); curve(f.frequency, t, freq);
      chain(n, f, g, pan(where), out);
      n.start(t, rnd(0, 3)); n.stop(t + volume.at(-1)[0]);
    }
    function tone(t, type, freq, volume, where = 0) {
      const o = osc(type, 440), g = gain(0);
      curve(o.frequency, t, freq); curve(g.gain, t, volume);
      chain(o, g, pan(where), out);
      o.start(t); o.stop(t + volume.at(-1)[0]);
    }
    // struck metal: [how long after, pitch] for each hit, and [multiple of the pitch, volume, seconds] for its overtones
    const ring = (t, hits, parts, where) => {
      for (const [at, f] of hits) for (const [m, v, len] of parts)
        tone(t + at, 'sine', [[0, f * m], [len, f * m * .985]], [[0, 0], [.006, v], [len * .3, v * .35], [len, 0]], where);
    };
    // the shop door: ding, dong, a little flat
    const chime = (t, where = .1, volume = 1) => ring(t, [[0, 659], [.42, 512]], [[1, .13 * volume, 1.5], [2.01, .045 * volume, .9], [3.9, .02 * volume, .4]], where);
    return { ctx, out, buffer, noise, chain, gain, pan, filter, osc, loop, hiss, tone, ring, chime };
  }

  /* ---------- the gas station ---------- */
  function station(ctx, out) {
    const k = kit(ctx, out), { chain, gain, pan, filter, osc, loop, hiss, tone } = k;
    const fadeTo = (g, v, t, seconds) => { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, seconds / 3); };

    // night wind, slowly rising and falling
    for (const [rate, freq, where, speed] of [[.5, 300, -.5, .061], [.37, 420, .5, .083]]) {
      const n = loop(k.noise, rate), g = gain(.2), lfo = osc('sine', speed), depth = gain(.11);
      chain(lfo, depth, g.gain); chain(n, filter('lowpass', freq, .6), g, pan(where), out);
      n.start(); lfo.start();
    }
    // crickets: short bursts of pulses, each cricket with its own pitch and rhythm
    const crickets = gain(1); crickets.connect(out);
    for (const [pitch, every, pulses, volume, where] of [[4150, .92, 4, .024, -.8], [4480, 1.27, 3, .016, .75], [3920, 1.71, 5, .012, .1]]) {
      const song = k.buffer(every * 7, (d, rate) => {
        for (let c = 0; c < 7; c++) {
          if (c === 5 && pulses !== 4) continue; // one of them loses count
          const start = c * every + rnd(0, .05);
          for (let p = 0; p < pulses; p++) for (let i = 0, from = Math.round((start + p * .042) * rate), len = Math.round(.028 * rate); i < len; i++)
            if (from + i < d.length) d[from + i] = Math.sin(i / rate * pitch * 2 * Math.PI) * Math.sin(i / len * Math.PI) ** 2;
        }
      });
      const s = loop(song); chain(s, gain(volume), pan(where), crickets); s.start();
    }
    // canopy lights
    const buzz = gain(1); chain(buzz, pan(-.25), out);
    for (const [type, freq, cut, volume] of [['sawtooth', 120, 1500, .035], ['sawtooth', 120.6, 700, .03], ['sine', 120, 400, .03]]) {
      const o = osc(type, freq); chain(o, filter('bandpass', cut, .8), gain(volume), buzz); o.start();
    }
    // the vending machine never turns off
    for (const [type, freq, volume] of [['sine', 60, .035], ['triangle', 119.4, .03], ['sine', 179.2, .012], ['sine', 241, .006]]) {
      const o = osc(type, freq); chain(o, gain(volume), pan(.6), out); o.start();
    }

    let lit = true;
    return {
      lights(t, on) {
        if (on === lit) return;
        lit = on;
        fadeTo(buzz, on ? 1 : 0, t, .012);
        hiss(t, [[0, on ? .3 : .2], [.02, 0]], 'bandpass', 2, [[0, on ? 2600 : 1700]], -.25);
        if (on) hiss(t, [[0, .09], [.09, 0]], 'bandpass', 3, [[0, 3800]], -.25);
      },
      blackout(t) { // the breaker goes, and the crickets notice
        tone(t, 'sine', [[0, 120], [.25, 36]], [[0, .7], [.45, 0]]);
        hiss(t, [[0, .45], [.05, .12], [.3, 0]], 'lowpass', 1, [[0, 1800], [.3, 200]]);
        fadeTo(crickets, 0, t, .1);
      },
      figure(t, where, size) {
        const v = .5 + Math.min(size, 2.4) * .3;
        tone(t, 'sine', [[0, 48], [2.6, 44]], [[0, 0], [.5, .22 * v], [2.2, .16 * v], [2.6, 0]]);
        tone(t, 'triangle', [[0, 97], [2.6, 91]], [[0, 0], [.6, .14 * v], [2.2, .1 * v], [2.6, 0]], where);
        tone(t, 'sine', [[0, 1244], [2.2, 1228]], [[0, 0], [.08, .035 * v], [2.2, 0]], where);
        tone(t, 'sine', [[0, 1318], [2.2, 1330]], [[0, 0], [.08, .03 * v], [2.2, 0]], where);
        if (size > 2) hiss(t + .3, [[0, 0], [.5, .5], [.9, .08], [1.3, .55], [2, 0]], 'bandpass', 2.5, [[0, 500], [.6, 1100], [1, 400], [2, 280]], where); // right in front of you
      },
      breath(t, where) {
        hiss(t, [[0, 0], [.8, .32], [1.3, .05], [1.8, .36], [3, 0]], 'bandpass', 2.5, [[0, 450], [.9, 1000], [1.4, 380], [3, 260]], where);
      },
      lightsBack(t) { // the crickets wait until they're sure
        crickets.gain.cancelScheduledValues(t);
        crickets.gain.setTargetAtTime(1, t + rnd(2.5, 4.5), 1.6);
      },
      chime(t) { k.chime(t); },
      step(t, near, where) { // near: 0 = far down the road, 1 = right in front of you
        const v = .1 + near * near * .75;
        tone(t, 'sine', [[0, 105], [.09, 52]], [[0, v], [.13, 0]], where);
        for (const [at, len] of [[0, .07], [.06, .1]])
          hiss(t + at, [[0, 0], [.008, v * .8], [len, 0]], 'bandpass', .9, [[0, 500 + near * 1500], [len, 350 + near * 900]], where);
      },
    };
  }

  /* ---------- Just Chatting: almost nothing ---------- */
  function chatting(ctx, out) {
    const { hiss, tone } = kit(ctx, out);
    return {
      whisper(t, where, length) { // breathy syllables, never real words
        const syllables = Math.max(3, Math.min(9, Math.round(length / 4)));
        for (let i = 0, at = 0; i < syllables; i++) {
          const len = rnd(.09, .2), v = rnd(.28, .5), a = rnd(500, 1100), b = rnd(1500, 2700);
          hiss(t + at, [[0, 0], [len * .3, v], [len, 0]], 'bandpass', 5, [[0, a], [len, a * rnd(.7, 1.4)]], where);
          hiss(t + at, [[0, 0], [len * .3, v], [len, 0]], 'bandpass', 6, [[0, b], [len, b * rnd(.8, 1.2)]], where);
          if (Math.random() < .4) hiss(t + at, [[0, 0], [.02, .09], [.08, 0]], 'highpass', 1, [[0, 4800]], where); // s
          at += len * rnd(.8, 1.3);
        }
      },
      blink(t, where) {
        for (const at of [0, .05]) { const f = rnd(500, 900); hiss(t + at, [[0, 0], [.008, .7], [.04, 0]], 'bandpass', 10, [[0, f], [.04, f * 2.2]], where); }
      },
    };
  }

  /* ---------- Clark: the same muttering, plus the shop door and the bell on his counter ---------- */
  function clark(ctx, out) {
    const { chime, ring, chain, gain, pan, filter, osc, hiss } = kit(ctx, out);
    return {
      ...chatting(ctx, out),
      chime(t, times = 1) { for (let i = 0; i < times; i++) chime(t + i * .95, .4, 2.2); },
      bell(t, times = 1) { ring(t, Array.from({ length: times }, (_, i) => [i * .22, 2090]), [[1, .2, 1.6], [2.76, .07, .8], [5.4, .03, .3]], .5); },
      horn(t) { // a train, far away
        const far = filter('lowpass', 1100, .7), body = gain(.9); chain(far, body, pan(-.3), out);
        for (const [at, len] of [[0, .9], [1.15, 1.7]]) for (const f of [277, 330, 415, 466]) for (const off of [-1.2, 1.5]) {
          const o = osc('sawtooth', f + off), g = gain(0);
          for (const [when, v] of [[.12, .06], [len - .25, .055]]) g.gain.linearRampToValueAtTime(v, t + at + when);
          g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(0, t + at + len);
          o.frequency.setValueAtTime(f + off, t + at + len - .3); o.frequency.linearRampToValueAtTime((f + off) * .96, t + at + len);
          chain(o, g, far); o.start(t + at); o.stop(t + at + len);
        }
        hiss(t, [[0, 0], [.4, .05], [2.6, .06], [3.4, 0]], 'lowpass', 1, [[0, 300], [3.4, 220]], -.3);
      },
      trainPasses(t) { // the same train, right outside, and it doesn't stop
        const PASS = 1.9, END = 4.6; // when it's level with the store, and when it's gone
        const where = pan(-.9), level = gain(0), tone = filter('lowpass', 900, .7);
        chain(tone, level, where, out);
        const ramp = (param, points) => points.forEach(([at, v], i) => i ? param.linearRampToValueAtTime(v, t + at) : param.setValueAtTime(v, t + at));
        ramp(level.gain, [[0, 0], [.5, .25], [PASS - .2, 1], [PASS + .5, .8], [END, 0]]);
        ramp(where.pan, [[0, -.9], [PASS - .4, -.6], [PASS + .4, .6], [END, .95]]);
        ramp(tone.frequency, [[0, 900], [PASS, 5200], [PASS + .8, 1800], [END, 400]]);
        for (const [at, len] of [[.15, .75], [1.1, 2.3]]) for (const f of [277, 330, 415, 466]) for (const off of [-1.2, 1.5]) {
          const o = osc('sawtooth', f), g = gain(0), pitch = f + off;
          ramp(o.frequency, [[0, pitch * 1.06], [PASS - .15, pitch * 1.06], [PASS + .35, pitch * .9], [END, pitch * .88]]); // the pitch drops as it goes by
          ramp(g.gain, [[at, 0], [at + .08, .13], [at + len - .3, .12], [at + len, 0]]);
          chain(o, g, tone); o.start(t); o.stop(t + END);
        }
        // the engine, and the wheels over the joints in the rails (there are no rails)
        hiss(t, [[0, 0], [PASS - .2, .75], [PASS + .6, .6], [END, 0]], 'lowpass', .8, [[0, 90], [PASS, 340], [END, 80]]);
        for (let at = .7; at < END - .5; at += .46) for (const second of [0, .11]) {
          const v = Math.max(0, 1 - Math.abs(at - PASS - .3) / 2.4), x = Math.max(-.9, Math.min(.9, (at - PASS) * .8));
          hiss(t + at + second, [[0, v * .7], [.07, 0]], 'bandpass', 1.6, [[0, 420], [.07, 190]], x);
          hiss(t + at + second, [[0, v * .22], [.03, 0]], 'bandpass', 4, [[0, 2300]], x);
        }
      },
    };
  }

  const MAKERS = { station, chatting, clark, hostClark: clark }, VOLUMES = { hostClark: HOST_CLARK_VOLUME, station: STATION_VOLUME, chatting: CHATTING_VOLUME, clark: CLARK_VOLUME };
  /** Connects a scene to a sound output. */
  function make(kind, ctx, to = ctx.destination) {
    const out = ctx.createGain(), limit = ctx.createDynamicsCompressor();
    out.gain.value = VOLUMES[kind];
    out.connect(limit).connect(to);
    return MAKERS[kind](ctx, out);
  }
  /** OBS lets go of a page's audio after 2 quiet seconds, and the start of the next sound then slips out of the speakers (and into Desktop Audio).
      A hum too low and quiet to hear keeps it from letting go. Below about -72 dB it would count as silence. */
  function holdOn(ctx) {
    const hum = ctx.createOscillator(), level = ctx.createGain();
    hum.frequency.value = 20; level.gain.value = .001;
    hum.connect(level).connect(ctx.destination); hum.start();
  }
  /** Starts a scene's sounds and returns play(name, ...details). Sound trouble never stops the scene itself. */
  function start(kind) {
    if (!VOLUMES[kind]) return () => {};
    try {
      const ctx = new AudioContext(), door = ctx.createGain();
      door.connect(ctx.destination);
      holdOn(ctx);
      if (kind !== 'hostClark') { // silent for the first second, while OBS takes hold (hostClark starts on a page that's already held)
        door.gain.setValueAtTime(0, 0); door.gain.setValueAtTime(0, 1); door.gain.linearRampToValueAtTime(1, 1.3);
      }
      const sounds = make(kind, ctx, door);
      addEventListener('pointerdown', () => ctx.resume()); // a normal browser stays silent until you click the page
      return (name, ...details) => {
        try { if (ctx.state === 'running' || name === 'lights') sounds[name](ctx.currentTime + .01, ...details); }
        catch (e) { console.error('Sound failed:', e); }
      };
    } catch (e) { console.error('Sound is off:', e); return () => {}; }
  }
  return { make, start };
})();
