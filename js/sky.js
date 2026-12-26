/* The sky by the hour, and the flavors. Both come from the stream pages. */
const paintSky = (() => {
const $ = id => document.getElementById(id), pad = n => String(n).padStart(2, '0');
/* what the sky looks like through the day: hour, sky colors from top to bottom, daylight, stars */
const NIGHT = ['#030208', '#0d0820', '#20143a', '#3a2347'], DAY = ['#3f7fc0', '#6ea8d8', '#a6cde6', '#d8e8ea'];
const SKY = [
  [0,     NIGHT, 0, 1],
  [4.75,  NIGHT, 0, 1],
  [5.75,  ['#121536', '#3a2c5c', '#a35a6c', '#f0a070'], .2, .35],  // dawn
  [6.75,  ['#3c62a0', '#7c97c4', '#e0b8a8', '#ffdca0'], .65, 0],
  [8.5,   DAY, 1, 0],
  [16,    DAY, 1, 0],
  [17,    ['#3b6aa8', '#7f9fc0', '#e6c08c', '#ffc870'], .8, 0],    // golden
  [18.25, ['#1f2656', '#5c3c70', '#c8585a', '#ff9a4a'], .4, .1],   // sunset
  [19.25, ['#090818', '#1d1236', '#5e3450', '#b8654a'], .12, .6],  // what's left of it
  [20.5,  NIGHT, 0, 1],
  [24,    NIGHT, 0, 1],
];
const SUN = [5.6, 18.9], MOON = [18.9, 29.6]; // when they rise and set
const DAYLIGHT = { // night and day colors
  ground1: ['#0e0b14', '#a08e6c'], ground2: ['#09080c', '#75674f'], lot1: ['#1b1a1f', '#7d7b78'], lot2: ['#121117', '#77736c'],
  road: ['#141317', '#57565a'], hill1: ['#0b0812', '#7f8a94'], hill2: ['#08060d', '#6c6f62'],
  store1: ['#2c2733', '#9c8f94'], store2: ['#1c1922', '#7e7278'], store3: ['#3d3646', '#b9adb0'],
};
const mix = (a, b, k) => '#' + [1, 3, 5].map(i => pad(Math.round(parseInt(a.slice(i, i+2), 16) * (1-k) + parseInt(b.slice(i, i+2), 16) * k).toString(16))).join('');
function paintSky(hour) {
  const i = SKY.findIndex(([h]) => h > hour), [h0, c0, d0, s0] = SKY[i-1], [h1, c1, d1, s1] = SKY[i], k = (hour - h0) / (h1 - h0);
  const day = d0 + (d1 - d0) * k, set = (name, v) => document.documentElement.style.setProperty('--' + name, v);
  c0.forEach((c, n) => set('sky' + (n+1), mix(c, c1[n], k)));
  set('day', day.toFixed(3)); set('stars', (s0 + (s1 - s0) * k).toFixed(3));
  for (const [name, [night, light]] of Object.entries(DAYLIGHT)) set(name, mix(night, light, day));
  set('sun', mix('#ff7a3c', '#fff6d8', Math.min(1, day * 1.2))); set('sunglow', day > .7 ? 'rgba(255,250,220,.35)' : 'rgba(255,150,80,.35)');
  const across = (el, [rise, fall], h, top) => { // up from behind the hills on one side, down on the other
    const t = (h - rise) / (fall - rise); el.style.visibility = t > 0 && t < 1 ? '' : 'hidden';
    el.style.transform = `translate(${60 + 1100 * t}px,${435 - (435 - top) * Math.sin(Math.PI * t)}px)`;
  };
  across($('sun'), SUN, hour, 50); across($('moon'), MOON, hour < 12 ? hour + 24 : hour, 70);
  return day;
}

return paintSky;
})();

const FLAVORS = {
  lemon:     { name:"LIMINAL<br>LEMON",      tag:"May Cause No-Clipping!",
               c1:"#fff59a", c2:"#f2d43a", c3:"#c9a91f", c4:"#9c8114", ctop:"#fff8c4", lid:"#f6dc4a",
               accent:"#fff27a", logo:"#fff27a", iris:"#c9a91f", iris2:"#8a7210", ink:"#3a2e05", sideink:"#fff7c9", straw:"#ff9ec7" },
  apple:     { name:"APPARITION<br>APPLE",   tag:"See things that might be real!",
               c1:"#ff8a8a", c2:"#d6283a", c3:"#9e1a29", c4:"#6e0f1b", ctop:"#ffc2c2", lid:"#e33b4b",
               accent:"#d9fff0", logo:"#d9fff0", iris:"#2fbf8a", iris2:"#167556", ink:"#2a0509", sideink:"#ffe3e3", straw:"#c8ff7a" },
  cranberry: { name:"CREEPY<br>CRANBERRY",   tag:"Simple, But Spooky!",
               c1:"#e8556f", c2:"#8e0f2e", c3:"#6a0a22", c4:"#420515", ctop:"#f59aab", lid:"#b51f40",
               accent:"#ffd1dc", logo:"#ffd1dc", iris:"#5a0a1e", iris2:"#2e0410", ink:"#fff0f3", sideink:"#ffd1dc", straw:"#ffd84a" },
  melon:     { name:"MUSKY<br>MELON",        tag:"Made with real Basement Mold!",
               c1:"#ffc996", c2:"#f0893c", c3:"#b8612a", c4:"#80401a", ctop:"#ffe0c2", lid:"#f6a35c",
               accent:"#cdeb9a", logo:"#cdeb9a", iris:"#6f9a3a", iris2:"#3f5f1c", ink:"#3a1a05", sideink:"#ffe6d0", straw:"#9be06a",
               pattern:"repeating-linear-gradient(35deg,transparent 0 13px,rgba(255,240,220,.35) 13px 14.5px),repeating-linear-gradient(-35deg,transparent 0 13px,rgba(255,240,220,.35) 13px 14.5px)" },
  peach:     { name:"PARASOCIAL<br>PEACH",   tag:"Taste the Social Anxiety!",
               c1:"#ffd6bd", c2:"#ff9a7a", c3:"#d96b55", c4:"#a2453a", ctop:"#ffe8da", lid:"#ffae8e",
               accent:"#ffd6e6", logo:"#ffd6e6", iris:"#ff5f8f", iris2:"#a3234d", ink:"#4a1a12", sideink:"#fff0e8", straw:"#ff5f8f" },
  elderberry:{ name:"ELDRITCH<br>ELDERBERRY", tag:"Do not look directly at the flavor!",
               c1:"#a56be0", c2:"#5a2a99", c3:"#3e1a70", c4:"#26104a", ctop:"#cfa8ff", lid:"#7a44c4",
               accent:"#c8ff7a", logo:"#c8ff7a", iris:"#7dff5a", iris2:"#2f8a1a", ink:"#f3e8ff", sideink:"#e9dbff", straw:"#7dff5a",
               pattern:"radial-gradient(circle,rgba(200,255,122,.2) 0 1.6px,transparent 2.6px) 0 0/18px 18px,radial-gradient(circle,rgba(255,255,255,.12) 0 1px,transparent 2px) 9px 9px/18px 18px" },
  punch:     { name:"POOL-ROOM<br>PUNCH",    tag:"Almost Refreshing!",
               c1:"#d6f8ff", c2:"#5cc9e2", c3:"#2d93ad", c4:"#1c6479", ctop:"#eafcff", lid:"#86d9ec",
               accent:"#eafcff", logo:"#bff4ff", iris:"#1f9fb8", iris2:"#0d5d6e", ink:"#06323d", sideink:"#eafcff", straw:"#ff6b6b",
               pattern:"linear-gradient(rgba(255,255,255,.55) 1px,transparent 1px) 0 0/16px 16px,linear-gradient(90deg,rgba(255,255,255,.55) 1px,transparent 1px) 0 0/16px 16px",
               facts:"SALT &amp; CHLORINE · ELECTROLYTES!", side:"100% POOL WATER<small>CAFFEINE FREE</small>",
               sticker:"<b>0mg</b>caffeine<br>free!" },
  static:    { name:"ORIGINAL<br>STATIC",    tag:"Hear the Flavor!",
               c1:"#b8ff5c", c2:"#8be03a", c3:"#5a9a1f", c4:"#3f7314", ctop:"#e4ffbf", lid:"#8be03a",
               accent:"#c8ff7a", logo:"#c8ff7a", iris:"#7a3cc9", iris2:"#4b2a6e", ink:"#1d0f2e", sideink:"#e4ffbf", straw:"#ff3fa4" },
};
const DIET_TEXT = {"lemon": {"facts": "0 CAL · 0 EXITS · 0 WINDOWS", "stick": "the hum™"}, "apple": {"facts": "0 CAL · 0 PULSE · 0 REFLECTION", "stick": "the haunting™"}, "cranberry": {"facts": "0 CAL · 0 SUGAR · 1 SPOOK", "stick": "the bog™"}, "melon": {"facts": "0 CAL · 0 WINDOWS · ALL MUSK", "stick": "the musk™"}, "peach": {"facts": "0 CAL · 0 EYE CONTACT · 0 CHILL", "stick": "the anxiety™"}, "static": {"facts": "0 CAL · 0 THOUGHTS · 0 PEACE", "stick": "the dread™"}, "elderberry": {"facts": "0 CAL · 0 SANITY · ∞ EYES", "stick": "the madness™"}};
const LABEL_TEXT = {"lemon": {"warn": "may cause no-clipping, buzzing lights &amp; the feeling you've been in this hallway before. You have.", "blend": ["Damp Carpet™", "Almond Water"], "nutri": [["Serving", "1 hallway"], ["Calories", "0"], ["Caffeine", "999%"], ["Exits", "0"], ["Hum", "110%"], ["Thoughts", "0g"], ["Yellow", "100%"]], "foot": "2,000 room diet", "poster": "Last seen walking through a wall. Answers to \"is anyone there?\""}, "apple": {"warn": "may cause cold spots, flickering reflections &amp; someone behind you in the mirror. Don't turn around.", "blend": ["Ectoplasm™", "Orchard Mist"], "nutri": [["Serving", "1 haunting"], ["Calories", "0"], ["Caffeine", "999%"], ["Ectoplasm™", "trace"], ["Reflections", "2"], ["Thoughts", "0g"], ["Real", "?%"]], "foot": "2,000 séance diet", "poster": "Only shows up in photos. Answers to \"did you see that?\""}, "cranberry": {"warn": "may cause goosebumps, creaky floorboards &amp; a vague sense of autumn. That's just the cranberry.", "blend": ["Bog Water™", "Mild Unease"], "nutri": [["Serving", "1 shiver"], ["Calories", "0"], ["Caffeine", "999%"], ["Bog", "30%"], ["Spooks", "1 (simple)"], ["Thoughts", "0g"], ["Tartness", "200%"]], "foot": "2,000 boo diet", "poster": "Last seen in a bog at dusk. Answers to \"boo.\""}, "melon": {"warn": "may cause basement smells, creaking stairs &amp; the urge to check behind the water heater. Don't.", "blend": ["Old Carpet™", "Mildew"], "nutri": [["Serving", "1 basement"], ["Calories", "0"], ["Caffeine", "999%"], ["Musk", "100%"], ["Mildew", "some"], ["Thoughts", "0g"], ["Damp", "yes"]], "foot": "2,000 sniff diet", "poster": "Went downstairs to check the fuse box. Answers to \"hello?\""}, "peach": {"warn": "may cause overthinking texts, rehearsed conversations &amp; thinking you know a streamer personally. You don't.", "blend": ["Unsent Texts™", "Small Talk"], "nutri": [["Serving", "1 wave"], ["Calories", "0"], ["Caffeine", "999%"], ["Eye Contact", "0%"], ["Overthinking", "300%"], ["Thoughts", "too many"], ["Friends", "(online)"]], "foot": "2,000 follower diet", "poster": "Left the party without saying bye. Answers to \"you good?\""}, "punch": {"warn": "may cause chlorine eyes, echoing footsteps &amp; endless tiled halls. Do not drink the pool. (You are.)", "blend": null, "nutri": [["Serving", "1 lap"], ["Calories", "0"], ["Caffeine", "0%"], ["Salt", "yes"], ["Chlorine", "yes"], ["Electrolytes", "!"], ["Thoughts", "0g"]], "foot": "2,000 gallon diet", "poster": "Last seen in the deep end. Answers to \"Marco.\""}, "elderberry": {"warn": "may cause whispers from below, too many eyes &amp; knowledge no carton should have. Do not read this twice.", "blend": ["Forbidden Knowledge™", "Starlight"], "nutri": [["Serving", "1 glimpse"], ["Calories", "0"], ["Caffeine", "999%"], ["Eyes", "7+"], ["Tentacles", "yes"], ["Sanity", "0%"], ["Thoughts", "∞"]], "foot": "2,000 eye diet", "poster": "Last seen staring into the stars. Answers to all of its names."}};
const JUICE_BOX = `
  <div class="shadow"></div>
  <div class="box"><div class="box-inner">
    <div class="full top"></div>
    <div class="full seam"></div>
    <div class="hole"></div>
    <svg class="straw" viewBox="0 0 300 460">
      <polyline points="205,104 211,30 248,4" fill="none" stroke="var(--straw)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="205,104 211,30 248,4" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="5 9" opacity=".55" stroke-linejoin="round"/>
      <line x1="209" y1="52" x2="210" y2="40" stroke="rgba(0,0,0,.25)" stroke-width="9" stroke-dasharray="1.5 2.5"/>
    </svg>
    <div class="side"><div class="side-text">100% NOT JUICE</div></div>
    <div class="front"><div class="pattern"></div>
      <div class="band"><div class="diet">DIET</div><div class="brand">Schizojuice<sup>™</sup></div></div>
      <div class="eye"><div class="veins"></div><div class="iris-wrap"><div class="iris"></div></div><div class="lid"></div></div>
      <div class="flavor">LIMINAL<br>LEMON</div>
      <div class="tagline">tastes like an empty hallway</div>
      <div class="facts">0 CAL · 0 THOUGHTS · 0 PEACE</div>
    </div>
    <div class="sticker"><b>125mg</b>caffeine<br>half the dread™</div>
    <div class="bars"></div>
  </div></div>
`;
const CARTON = `<div class="carton-inner">
    <div class="roof roof-side"></div>
    <div class="roof roof-front"></div>
    <div class="roof fin"></div>
    <div class="roof fin-dash"></div>
    <div class="side"><div class="side-panel">
      <div class="missing">
        <h4>HAVE YOU<br>SEEN ME?</h4>
        <div class="photo"><i></i></div>
        <p><b>NAME: ???</b>Last seen at a gas station that isn't there. Answers to "who said that?"</p>
      </div>
      <div class="nutri">
        <h5>Nutrition<br>Facts</h5>
        <div class="row big"><span>Serving</span><span>1 crisis</span></div>
        <div class="row"><span>Calories</span><span>0</span></div>
        <div class="row"><span>Caffeine</span><span>999%</span></div>
        <div class="row"><span>Vague Dread™</span><span>yes</span></div>
        <div class="row"><span>Taurine</span><span>(allegedly)</span></div>
        <div class="row"><span>Thoughts</span><span>0g</span></div>
        <div class="row"><span>Static</span><span>100%</span></div>
        <div class="fine2">*% Daily Values are based on a 2,000 whisper diet.</div>
      </div>
    </div></div>
    <div class="front">
      <div class="pattern"></div>
      <div class="band"><div class="diet">DIET</div><div class="brand">Schizojuice<sup>™</sup></div><div class="tag">HEAR THE FLAVOR</div></div>
      <div class="eye"><div class="veins"></div><div class="iris-wrap"><div class="iris"></div></div><div class="lid"></div></div>
      <div class="flavor">ORIGINAL STATIC<small>NO THOUGHTS · HEAD EMPTY</small></div>
      <div class="fine">WARNING: may cause palpitations, peripheral shadows &amp; the feeling the carton is watching you. It is not. Probably.</div>
    </div>
    <div class="sticker"><b>250mg</b>caffeine, plus a proprietary blend of <i>Vague Dread™</i> and Taurine <em>(Allegedly)</em></div>
    <div class="bars"></div>
  </div>`;
