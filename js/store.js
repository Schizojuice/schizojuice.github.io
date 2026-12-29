/* Gas-N-Go. Handy for previewing, added to the address before any #:
     ?time=03:15      start at another time        ?speed=1440     a whole day in a minute
     ?scare=test      something every few seconds  ?scare=off      no figure */
{
/* ===== SETTINGS ===== */
const LINKS = {
  twitch: 'https://www.twitch.tv/schizojuice',
  youtube: 'https://youtube.com/@schizojuice',
  discord: 'https://discord.gg/K54Z3qNWv6',
  bluesky: 'https://bsky.app/profile/schizojuice.bsky.social',
  instagram: 'https://instagram.com/schizojuice',
  playlist: 'https://open.spotify.com/playlist/701OAgj3xuqZ2NhhbC0drb', // the button on the jukebox
};
const TWITCH_CHANNEL = 'schizojuice';
const WALL = 8; // how many magazines fit on the rack in the room
const VOLUME = .45;
const SCARE = [240, 720], SCARE_3AM = [22, 55]; // seconds between scary events
const LUNCH = ['11:30', '12:30']; // the only hour Clark is gone
const TIMES = {
  break: { slogan: 'OUT TO LUNCH  ·  BACK AT 12:30', sign: 'CLOSED' },
  open:  { slogan: 'OPEN 23 HOURS*  ·  *CLOSED FOR LUNCH 11:30-12:30', sign: 'OPEN' },
};
// ~~crossed out~~ is the part Clark didn't mean to say
const CLARK = {
  hello: ["Welcome to Gas-N-Go! ~~Don't drink the juice.~~"],
  again: ["Welcome to- Oh, it's you again. You don't remember last time, do you?"], // instead of hello, if he has greeted you on an earlier visit
  chat: [
    "Find everything okay?",
    "Restrooms are around back! Stall 1 is taken. Stall 1 is always taken.",
    "Pump 3 will be fixed any day now! ~~It isn't broken.~~",
    "Can I interest you in a capsule? One of them blinked.",
    "Lovely weather we're having!",
    "Take your time, no rush!",
    "If you need anything, just ring the bell! I always hear it.",
    "We're hiring! You already signed.",
    "Lost something? Check the box! We have so many M's.",
    "There's something new on the rack!",
    "I'm the mechanic, too! ~~I fixed something I shouldn't have.~~",
    "Car trouble? I'm a mechanic! ~~That's not an engine you're hearing.~~",
    "I love working here! ~~I don't remember starting.~~",
    "Best first day ever! ~~It's always the first day.~~",
    "They found my application! ~~It's my handwriting. I don't remember writing it.~~",
    "Paid in full, right on time! ~~The envelope is always warm. Nobody brings it.~~",
    "I get paid for 23 hours a day! The lunch break is required. They were very clear about the lunch break.",
    "I'm employee of the month! ~~It's been a very long month.~~",
    "I have great dental! They keep the teeth in the back room.",
  ],
  familiar: ["You look familiar!"], // only if you've been here before: the first thing he says when you talk to him, then mixed in with chat
  night: ["You're up late! ~~So is he.~~", "It's 3 AM and we're open!"],
  bells: ["I'm right here! I've always been right here.", "Yes, hello!"],
  trash: ["Sorry, I was just taking out the trash! ~~I don't remember throwing anything away.~~"], // for the bell
  turned: ["You turned around! It's on the sign. Rule 4."],
  chair: ["Have a seat!", "Comfy, right? It gets attached to people."],
  booth: ["Sit anywhere you like!", "Your server will be right with you! ~~She stepped out for a minute. Her coffee's still hot.~~"],
  reserved: ["Sorry, that booth is reserved! ~~He's early.~~"],
  rush: ["Coming, coming!", "Welcome to the diner! Please pretend I wasn't just over there.", "Table for one? Or are you both eating?", "Hi! Sorry! I ran! ~~Something ran with me.~~"],
  change: ["Sorry, had to change!", "New side, new outfit! Same Clark. I checked.", "Do I look okay? I changed in the hallway! ~~We don't have a hallway.~~", "Ta-da! Four seconds flat! Please don't ask where the hat goes."],
  full: ["The rack is full! ~~I keep the old ones in the back. Something is reading them.~~", "We're out of room on the rack!", "Another magazine? Where do I put it? I'm running out of back room."],
  coffee: ["Refills are free!", "Fresh pot! Same coffee."],
  order: ["Order up! Nobody ordered.", "Compliments to the chef! We don't have a chef."],
  games: ["Oh, you found the game room! ~~The high score is just his name. Over and over.~~"],
  cushion: ["There's something between the cushions! It wants to be read."],
  floor: ["Careful, wet floor! It's juice. It's warm."],
  locked: ["That's just storage! ~~It opens at 3.~~", "Employees only, sorry!"],
  sip: ["Oh! You drank it! I'll get the form.", "How is it? ~~Don't answer. It can hear.~~", "Refreshing, right?"],
  clock: ["That clock is always right! ~~It's the days that are wrong.~~", "Is it that late already?", "What, can't read the time? Don't worry, it whispers the time."],
  caught: ["Were you just under my counter?"], // you stayed in his room until the end of lunch
  lunchsoon: ["Almost time for my lunch break!"], // the clock, in the last hour before lunch
  pump1: ["Pump 1 is ready when you are! Where's your car?"],
  pump2: ["Pump 2 is ready when you are! Where's your car?"],
  pump3: ["Pump 3 is out of order. Sorry! Do not hang up the nozzle."],
  cigarettes: ["Sold out! ~~They were sold out when I got here. I don't remember getting here.~~", "The delivery man comes Tuesday! It hasn't been Tuesday."],
  ice: ["Coldest ice in the forest! ~~Something in there is keeping it cold.~~", "Fifty cents a bag! Don't take the one that's shaped like somebody."],
  sign: ["Today's juice price is a surprise! It depends who's asking."],
};
// name, price, drawing (bag, can, box, jug, tree or torch), color, what Clark says
const GOODS = {
  snacks: [
    ['Static Chips', '15¢', 'bag', '#8be03a', "Party size!"],
    ['Vague Jerky', '25¢', 'bag', '#b8612a', "Made with 100% real! That's all it says."],
    ['Sour Eyes', '10¢', 'bag', '#a56be0', "A classic gummy!"],
    ['Donut Holes', '0¢', 'box', '#ff9ec7', "Just the holes! The box is very light and very deep."],
    ['Beans, Allegedly', '20¢', 'can', '#5cc9e2', "Good source of beans! Allegedly."],
    ['Cream of What', '13¢', 'can', '#e8556f', "Just add water! Then step back."],
    ['Egg Salad Sandwich', '25¢', 'box', '#6abf2a', "Made fresh today! It didn't say which today."],
    ['Peanut Butter Crackers', '10¢', 'box', '#f2d43a', "Six to a pack! You'll only ever count five."],
  ],
  supplies: [
    ['Air Freshener', '39¢', 'tree', '#6abf2a', "New Fog scent!"],
    ['Flashlight', '1.99', 'torch', '#d8182e', "Batteries included!"],
    ['Road Map', '25¢', 'box', '#ffc996', "Shows every road in the state! ~~They all end here.~~"],
    ['Wiper Fluid', '59¢', 'jug', '#5cc9e2', "Streak free!"],
    ['Motor Oil', '66¢', 'can', '#4a4357', "Keeps things running! Even the things you turned off."],
    ['Lost Key', '25¢', 'box', '#c9c6bc', "Might be yours! ~~It fits your front door.~~"],
    ['Spare Shadow', '99¢', 'box', '#7a3cc9', "In case you lose yours! You did."],
    ['Canned Quiet', '40¢', 'can', '#eafcff', "For long drives! Do not open near Clark. He'll hear it."],
  ],
};
const RESTROOM = {
  stalls: ["You knock on stall 1. Someone says \"occupied.\"", "You knock on stall 2. It knocks back.", "Stall 3 is free! It was free."],
  mirror: ["You look tired.", "Just you."],
  seen: "Looking good! ~~Both of you.~~", // every third look
  sinkOn: "Nice and cold! Just water.", sink3: "That's not water. That's Original Static.", // from 3 to 4 AM
  sinkOff: "Clean hands!",
  towel: ["A clean piece, every pull! It's one long towel. It comes back around.", "You pull it down. Something pulls it back up."],
  locked: "Locked. Clark keeps the key behind the counter. The water is already running.",
  opened: "The key fits. The water stops.",
  showerOn: "Nice and hot! Don't read the mirror.", showerOff: "All clean!",
};
const UNDER = { // Clark's room, under the counter. He doesn't know you're down there, so he never says these.
  uniform: "His spare uniform, clean and pressed. The name tag is blank.",
  photo: "A man in a mechanic's uniform. A boy is handing him a wrench.",
  wrench: "An old wrench. There isn't a speck of rust on it.",
  bed: "The bed is made perfectly. It doesn't look like anyone has ever slept in it.",
  lava: "It's warm. It's been on for a long time.",
  lampOff: "Click. Now it's just the lava lamp.", lampOn: "Click. That's better.",
  mirror: "Just you.",
  bell: "It's wired to the counter. So that's why he always hears it.",
  plant: "A spider plant. It's doing great, and there isn't a window down here.",
  calendar: "December 1964. Nobody ever turned the page.",
  poster: "It's a little crooked. He'd want to know.",
  chair: "It's still swinging a little.",
  beanbag: "You sink in. Getting back up takes a while.",
  stereoOff: "The record stops.", quiet: "The sound is off, so it's just spinning.",
  almost: "Footsteps, right above you. It's only 12:25.", // five minutes before he's back
};
const KEY = { // the shower key behind the counter
  take: ["Shower's around back! Bring the key when you're done. The last one came back by itself."],
  back: ["Oh, thanks for bringing it back!"],
  lunch: "You take the shower key. Nobody said you couldn't.", lunchBack: "You hang the key back up.", // when Clark is out
};
const FOG = ['HELLO', 'NICE HAIR', 'STAY A WHILE', 'USE SOAP', 'WRONG SHOWER', 'I CAN SEE U'];
const WASH = [
  "One clean sock! You came in with none.", "Fresh and warm!", "A Gas-N-Go uniform in your size! ~~Your shift starts at 3.~~",
  "Your clothes came out great! These aren't your clothes.", "Four quarters!", "It's empty. It wasn't before.",
];
// name, price, -, -, what the diner says
const MENU = [
  ['Bottomless Coffee', '15¢', 0, 0, "It really is bottomless! We dropped a spoon in. We're still waiting."],
  ['Pancakes (Stack of 7)', '77¢', 0, 0, "Seven pancakes! Please count them again."],
  ['Eggs, Looking at You', '44¢', 0, 0, "Two eggs, sunny side up! They blink when you do."],
  ['Grilled Cheese', '50¢', 0, 0, "Grilled cheese! It's smiling. We didn't do that."],
  ['Soup of Yesterday', '22¢', 0, 0, "One soup! You liked it yesterday."],
  ['Pie of the Day', '31¢', 0, 0, "Cherry, probably!"],
  ['Hot Juice', '??¢', 0, 0, "Juice, but hot!"],
  ['The Usual', '0¢', 0, 0, "The usual, coming up!"],
];
// the lost and found: name, what the box says, drawing (80 x 100)
// At the picnic table, on his lunch break, Clark is himself: nothing gets crossed out. He says these in order, one per click, picks up where he left off on the next visit, and starts over after the last one.
const TABLE = {
  hello: ["Oh, hey. Sit down, if you want. I've got till 12:30.", "You came all the way back here? Huh. Most people just want gas."],
  chat: [
    "My dad was a mechanic. I used to hand him wrenches before I knew what they were called. That's why I do this.",
    "He used to say if you're going to do it sloppy, leave it for somebody who won't. So I don't do it sloppy.",
    "I like engines. Something's wrong, you find it, you fix it. Wish everything worked like that.",
    "I'm 29. I know that one. It's the rest that gets foggy.",
    "I remember 1964 pretty well. After that it's... give me a second. No. It was right there.",
    "I've worked at other stations. I could tell you what the pumps looked like. I couldn't tell you how I got from there to here.",
    "I don't remember applying. I've tried. I get so mad at myself, and then lunch is over.",
    "Some of what goes on here scares me. I don't say that inside.",
    "I don't know what's in the juice. I quit asking.",
    "Somebody pulls in, they need help, I help them. That part still makes sense to me.",
    "It's quiet out here. I can hear myself think. Sometimes that's good.",
  ],
  almost: "Almost time. If I act different in there, don't take it personal.", // the first thing he says after 12:25
  bye: "Thanks for sitting with me. No one ever does.", // at 12:30, then he gets up and leaves
};
const DOOR = ["It's locked.", "Still locked.", "It's open. ~~You didn't do that.~~"]; // at lunch, one for each try
const LOST = [
  ['One Glove', "Left hand only! The hand is in the other box.", '<path d="M20 96V60L10 44Q8 34 18 38L26 48V16Q31 8 36 16V42V10Q42 2 47 10V42V14Q53 7 58 15V44V24Q64 18 68 26V62Q68 78 60 96Z" fill="#5865c9"/><path d="M18 82H62"/>'],
  ['Umbrella', "Still wet! It hasn't rained since we opened.", '<path d="M40 14V82Q40 94 52 92" fill="none"/><path d="M4 50Q10 14 40 12T76 50Q64 40 58 50Q48 40 40 50Q30 40 22 50Q14 40 4 50Z" fill="#d8182e"/>'],
  ['Telephone', "It's for you! It isn't plugged into anything.", '<path d="M18 46H62L74 88H6Z" fill="#c8382e"/><path d="M6 34Q6 18 40 18T74 34V44H56V34H24V44H6Z" fill="#c8382e"/><circle cx="40" cy="66" r="15" fill="#fffdf0"/><circle cx="40" cy="66" r="5"/>'],
  ['Teeth', "Somebody must be missing these! They were smiling when we found them.", '<path d="M8 34Q40 6 72 34V50H8Z" fill="#ff9ec7"/><path d="M8 62H72V74Q40 100 8 74Z" fill="#ff9ec7"/><path d="M14 40H66V52H14ZM14 60H66V71H14ZM27 40V52M40 40V52M53 40V52M27 60V71M40 60V71M53 60V71" fill="#fff"/>'],
  ['Photo of You', "Nice picture! ~~Taken today. From behind.~~", '<rect x="8" y="10" width="64" height="80" fill="#fffdf0"/><rect x="14" y="16" width="52" height="54" fill="#7d93a8"/><path d="M24 70Q24 48 40 48T56 70Z" fill="#1d0f2e"/><circle cx="40" cy="38" r="10" fill="#1d0f2e"/>'],
  ['Left Shoe', "Size 9! It walked in by itself.", '<path d="M10 30H38L44 52Q72 58 74 76V84H10Z" fill="#7a3cc9"/><path d="M8 84H76V92H8Z" fill="#fff"/><path d="M36 42L46 38M40 52L50 47"/>'],
  ['Name Tag', "It has your name on it! It didn't this morning.", '<rect x="4" y="26" width="72" height="50" rx="6" fill="#fff"/><path d="M4 42V32Q4 26 10 26H70Q76 26 76 32V42Z" fill="#d8182e"/><path d="M16 60H64"/>'],
  ['Bottom of the Box', "There's nothing down there! It says hi.", '<path d="M4 18H76L68 94H12Z" fill="#140a08"/><g class="low-eyes" stroke="none"><circle cx="31" cy="58" r="6" fill="#fff"/><circle cx="50" cy="58" r="6" fill="#fff"/></g>'],
];
const DIET = '125mg, half ';
const NOTES = {
  static: "The one that started it all. ~~We never found out what.~~",
  lemon: "Bright and sunny!",
  apple: "An apple a day keeps the doctor away! And everyone else.",
  cranberry: "A holiday favorite! The bog wants the bottle back.",
  melon: "Aged in our very own basement!",
  peach: "Sweet, soft, and thinking about you! It knows your schedule.",
  elderberry: "Rich in antioxidants! And in eyes.",
  punch: "Tastes like summer vacation!",
};
/* ==================== */
const $ = id => document.getElementById(id), $$ = s => [...document.querySelectorAll(s)];
const q = new URLSearchParams(location.search);
const rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body, scene = $('scene'), room = $('room');
const load = (k, or) => { try { return JSON.parse(localStorage.getItem('gng-' + k)) ?? or; } catch { return or; } };
const save = (k, v) => { try { localStorage.setItem('gng-' + k, JSON.stringify(v)); } catch {} };
const escape = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const crossed = t => escape(t).replace(/~~(.+?)~~/g, '<s>$1</s>');

/* ---------- sound: starts with the first click, because browsers insist ---------- */
let stereo = false; // the music is coming from Clark's room, not from the diner
let juke, ctx, master, muffle, station, clarkSounds, muted = load('muted', false);
function wake() {
  if (muted) return;
  try {
    if (!ctx) {
      ctx = new AudioContext(); master = ctx.createGain(); master.gain.value = VOLUME; master.connect(ctx.destination);
      muffle = ctx.createBiquadFilter(); muffle.type = 'lowpass'; muffle.connect(master);
      station = SceneSounds.make('station', ctx, muffle); clarkSounds = SceneSounds.make('clark', ctx, master); juke = Jukebox.make(ctx, master, nowPlaying);
      hearFrom(place);
    }
    ctx.resume();
  } catch (e) { console.error('Sound is off:', e); }
}
function play(name, ...details) {
  if (!ctx || muted) return;
  try { (clarkSounds[name] || station[name])(ctx.currentTime + .02, ...details); } catch (e) { console.error('Sound failed:', e); }
}
const hearFrom = where => { juke?.hear(...(where === (stereo ? 'basement' : 'diner') ? [6000, 1] : where === 'outside' ? [320, .4] : [900, .55])); if (muffle) muffle.frequency.setTargetAtTime(where !== 'outside' ? 260 : 18000, ctx.currentTime, .15); };
const showMute = () => { $('mute').textContent = 'Sound: ' + (muted ? 'off' : 'on'); $('mute').setAttribute('aria-pressed', muted); };
$('mute').onclick = () => { muted = !muted; save('muted', muted); showMute(); if (muted) ctx?.suspend(); else wake(); };
showMute();
for (const type of ['pointerup', 'keydown']) addEventListener(type, e => { if (e.target.id !== 'mute') wake(); }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) ctx?.suspend(); else if (ctx) wake(); });

/* ---------- fit: fills the height, and scrolls sideways where the screen is too narrow ---------- */
function fit() {
  const h = innerHeight / 720, s = Math.max(h, Math.min(innerWidth / 1280, h * 1.18));
  for (const box of Object.values(VIEWS).map($)) {
    const el = box.querySelector('.scene');
    el.parentNode.style.width = 1280 * s + 'px';
    el.style.transform = `translateY(${(innerHeight - 720 * s) / 2}px) scale(${s})`;
    box.dataset.scale = s;
  }
  body.classList.toggle('canswipe', 1280 * s > innerWidth * 1.15);
}
function lookAt(box, x) { box.scrollLeft = x * box.dataset.scale - innerWidth / 2; }
for (const box of $$('.view')) box.addEventListener('wheel', e => { if (!e.deltaX) box.scrollLeft += e.deltaY; }, { passive: true });

/* ---------- the clock, which runs everything ---------- */
const VIEWS = { outside: 'view-out', picnic: 'view-picnic', inside: 'view-in', diner: 'view-diner', corner: 'view-corner', garage: 'view-garage', games: 'view-games', men: 'view-men', women: 'view-women', basement: 'view-basement' };
const SPEED = parseFloat(q.get('speed')) || 1, began = Date.now(), start = new Date();
const asked = (q.get('time') || '').match(/^(\d{1,2}):(\d\d)$/);
if (asked) start.setHours(+asked[1], +asked[2], 0, 0);
const theTime = () => new Date(+start + (Date.now() - began) * SPEED);
const pad = n => String(n).padStart(2, '0');
const clockText = d => `${pad(d.getHours() % 12 || 12)}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${d.getHours() < 12 ? 'AM' : 'PM'}`;
const dateText = d => `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/73`; // it's always 1973 here
const daytime = () => { const h = theTime().getHours(); return h >= 6 && h < 18; };
const isThree = () => theTime().getHours() === 3;
const CLARKS = [$('clark'), $('clark2')];
const [LUNCH_FROM, LUNCH_TO] = LUNCH.map(t => t.slice(0, 2) * 60 + +t.slice(3));
let shown = '', painted = -1, place = 'outside';
let slips = []; // how many seconds the wall clock's second hand is behind; now and then it ticks backward, then catches up
function turnHands(now) {
  const turn = (id, angle) => $(id).setAttribute('transform', `rotate(${angle} 60 60)`), m = now.getMinutes();
  if (!slips.length && !calm && Math.random() < 1 / 45) slips = [3, 5, 2];
  turn('hourhand', now.getHours() % 12 * 30 + m / 2); turn('minutehand', m * 6); turn('secondhand', (now.getSeconds() - (slips.shift() || 0)) * 6);
}
function tick() {
  const now = theTime(), h = now.getHours(), minute = h * 60 + now.getMinutes();
  turnHands(now);
  if (minute !== painted) {
    $('wallclock').setAttribute('aria-label', `Wall clock: ${now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`);
    painted = minute; const day = paintSky(minute / 60);
    document.documentElement.style.setProperty('--gloom', (.2 * (1 - day)).toFixed(3));
    body.classList.toggle('at3', h === 3); $('flipclock').textContent = `${h % 12 || 12}:${pad(now.getMinutes())}`;
    if (place === 'basement' && minute === LUNCH_TO - 5) overhead();
  }
  const name = minute >= LUNCH_FROM && minute < LUNCH_TO ? 'break' : 'open';
  if (name !== shown) {
    if (shown === 'break' && place === 'picnic') goodbye();
    if (shown === 'break' && place === 'basement') location.hash = '#/inside'; // lunch is over, so back up you go
    shown = name; body.classList.toggle('lunchtime', name === 'break'); tries = 0; body.classList.remove('unlocked');
    if (name === 'break') { $('clark2').classList.remove('here'); $('speech').hidden = true; } else if (place === 'diner') rush('diner');
    scene.classList.remove(...Object.keys(TIMES).map(t => 't-' + t)); scene.classList.add('t-' + name);
    $('slogan').textContent = TIMES[name].slogan; $('flip1').textContent = TIMES[name].sign;
    room.classList.toggle('onbreak', name === 'break');
    if (!talking) $('clark').classList.toggle('up', name !== 'break');
  }
  setTimeout(tick, SPEED === 1 ? 1005 - now.getMilliseconds() : 50);
}

/* ---------- Clark ---------- */
let talking = 0, hush, last = '';
async function say(lines) {
  const table = place === 'picnic';
  if (table ? shown !== 'break' && !leaving : shown === 'break') return; // at lunch he's at the picnic table, and nowhere else
  let text; do text = pick(lines); while (lines.length > 1 && text === last); last = text;
  const who = table ? [$('pclark')] : [...CLARKS, $('wclark')];
  const id = tell(place === 'outside' ? 'Clark, over the speaker' : 'Clark', text, () => $('clark').classList.toggle('up', shown !== 'break'));
  if (!table) for (const c of CLARKS) c.classList.add('up');
  for (const c of who) c.classList.add('talking');
  if (!table) play('whisper', .3, Math.min(34, text.length / 2));
  await wait(1500); if (id === talking || table) for (const c of who) c.classList.remove('talking');
}
function tell(who, text, after) { // the speech bubble
  const id = ++talking; clearTimeout(hush);
  $('who').textContent = who; $('words').innerHTML = crossed(text); $('speech').hidden = false;
  hush = setTimeout(() => { talking = 0; $('speech').hidden = true; after?.(); }, 3700 + text.length * 45);
  return id;
}

/* ---------- lunch ---------- */
let tries = 0, leaving = false, warned = false;
function unheard(lines) {
  let heard = load('table', []), left = lines.filter(l => !heard.includes(l));
  if (!left.length) { heard = heard.filter(l => !lines.includes(l)); left = lines.filter(l => l !== last); }
  const line = left[0]; save('table', [...heard, line]); return line;
}
async function arriveOutBack() { warned = false; await wait(900); if (place === 'picnic' && shown === 'break' && !busy()) say([unheard(TABLE.hello)]); }
$('pclark').onclick = () => {
  if (leaving) return;
  const now = theTime(); if (!warned && now.getHours() * 60 + now.getMinutes() >= LUNCH_TO - 5) { warned = true; return say([TABLE.almost]); }
  say([unheard(TABLE.chat)]);
};
async function goodbye() {
  const me = $('pwalk'); leaving = true; body.classList.add('goodbye');
  say([TABLE.bye]); await wait(3200); me.classList.add('standing');
  await wait(1900); me.classList.add('leaving'); me.classList.remove('standing');
  for (let i = 0; i < 12; i++) setTimeout(() => place === 'picnic' && play('step', .8 - i * .05, -i / 14), i * 420);
  await wait(5300); body.classList.remove('goodbye'); me.classList.remove('leaving'); leaving = false;
}
async function knock() { // the front door is locked at lunch, but not very
  const line = DOOR[Math.min(tries++, DOOR.length - 1)], door = document.querySelector('.door');
  door.classList.remove('rattle'); door.offsetWidth; door.classList.add('rattle');
  play('step', 1, .3); setTimeout(() => play('step', .8, .3), 120); tell('The front door', line);
  if (tries === DOOR.length) { body.classList.add('unlocked'); await wait(1700); if (place === 'outside' && !moving && !busy()) location.hash = '#/inside'; }
}
let recognized = false;
for (const c of CLARKS) c.onclick = () => {
  if (isThree()) return say(CLARK.night);
  if (visits.count < 2) return say(CLARK.chat);
  if (!recognized) { recognized = true; return say(CLARK.familiar); }
  say([...CLARK.chat, ...CLARK.familiar]);
};
$('bell').onclick = () => { play('bell'); say([...CLARK.bells, ...CLARK.trash]); };
$('wallclock').onclick = () => {
  const now = theTime(), left = LUNCH_FROM - now.getHours() * 60 - now.getMinutes();
  say(left > 0 && left <= 60 ? [...CLARK.clock, ...CLARK.lunchsoon] : CLARK.clock);
};
$('wetfloor').onclick = () => say(CLARK.floor);
for (const id of ['pump1', 'pump2']) $(id).onclick = async () => {
  say(CLARK[id]); const sale = $(id).querySelector('.sale'), digits = n => String(n).padStart(3, '0').split('').join(' ');
  for (let i = 0; i < 26; i++) { sale.textContent = digits(Math.round(i * 13.32)); await wait(60); }
  sale.textContent = '3 3 3'; await wait(2500); sale.textContent = '0 0 0';
};
$('pump3').onclick = () => say(CLARK.pump3);
$('cigarettes').onclick = () => { play('step', .5, -.4); say(CLARK.cigarettes); };
$('icebox').onclick = () => say(CLARK.ice);
$('pricesign').onclick = () => say(CLARK.sign);
addEventListener('pointermove', e => {
  for (const c of [...CLARKS, $('wclark'), $('pclark')]) {
    const r = c.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.hypot(x, y) || 1;
    c.querySelector('.pupils').style.transform = `translate(${x / d * 8}px,${y / d * 8}px)`;
  }
  body.style.setProperty('--lx', (e.clientX / innerWidth * 2 - 1).toFixed(2));
});

/* ---------- places and pages ---------- */
let moving = false, greeted = false;
const pages = Object.fromEntries($$('.page').map(p => [p.dataset.page, p]));
const home = () => pages.read.open ? '#/rack' : place === 'outside' ? '#/' : '#/' + place;
const SIDES = ['inside', 'diner', 'corner', 'garage']; // the four sides of the store, turning right
const SIDE_NAMES = { inside: "Clark's counter", diner: 'Diner', corner: 'Front door', garage: 'Garage' };
const OUTDOORS = ['outside', 'picnic'], RESTROOMS = ['men', 'women'], INDOORS = [...SIDES, 'games', 'basement']; // the restrooms have their own doors, out back
const RENAMED = { aisles: 'garage', restroom: 'men', shower: 'men' }; // old addresses that people may have saved
const SIDE_OF = { juice: 'outside', snacks: 'outside', supplies: 'garage', laundry: 'garage', rack: 'corner', read: 'corner', jukebox: 'diner', menu: 'diner', damage: 'games', health: 'games', warframe: 'games', killer: 'games' }; // the other pages are at the counter
const sideAt = steps => place === 'basement' ? '#/inside' : place === 'games' ? '#/diner' : RESTROOMS.includes(place) ? '#/picnic' : '#/' + SIDES[(Math.max(0, SIDES.indexOf(place)) + steps) % 4];
for (const p of Object.values(pages)) {
  const x = document.createElement('button'); x.className = 'x'; x.textContent = '×'; x.setAttribute('aria-label', 'Close');
  x.onclick = () => { location.hash = home(); }; p.prepend(x);
  p.addEventListener('cancel', e => { e.preventDefault(); location.hash = home(); });
  p.addEventListener('click', e => { // a click next to the page closes it
    const r = p.getBoundingClientRect();
    if (e.target === p && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) location.hash = home();
  });
}
const busy = () => Object.values(pages).some(p => p.open);
let trip = 0, complained = false, played = false;
async function rush(where, from) { // Clark works the counter and the diner, so he has to run between them
  const id = ++trip, me = $('clark2'), here = () => id === trip && place === where; me.classList.remove('here', 'rushing');
  const steps = (n, a, b) => { for (let i = 0; i < n; i++) setTimeout(() => here() && play('step', a + (b - a) * i / n, 0), i * 130); };
  if (where === 'diner') {
    if (shown === 'break') return;
    await wait(calm ? 0 : 450); if (!here()) return;
    me.classList.add('here'); if (!calm) { me.classList.add('rushing'); steps(7, 1, .5); await wait(1150); if (!here()) return; me.classList.remove('rushing'); }
    if (!busy()) say([...CLARK.rush, ...CLARK.change]);
  } else if (where === 'inside' && from === 'diner' && shown !== 'break' && !calm) {
    $('clark').classList.remove('up'); steps(5, -1, .3); await wait(750); if (here()) $('clark').classList.add('up');
  } else if (where === 'games' && !played) {
    played = true; await wait(800); if (here() && !busy()) say(CLARK.games);
  } else if (where === 'corner' && turned && !complained) { // the first time, he has something else to say
    const posts = onRack(await rack); await wait(700); if (here() && posts.length >= WALL && !busy()) { complained = true; say(CLARK.full); }
  }
}
function show(where) {
  rush(where, place); place = where;
  for (const [name, id] of Object.entries(VIEWS)) $(id).hidden = name !== where;
  body.classList.toggle('inside', !OUTDOORS.includes(where)); body.classList.toggle('outback', where === 'picnic'); $('turnright').href = sideAt(1); $('turn').href = sideAt(2); $('turnleft').href = sideAt(3);
  const oneWay = where === 'basement' ? '‹ Back up the ladder' : where === 'games' ? '‹ Back to the diner' : RESTROOMS.includes(where) ? '‹ Back outside' : ''; // rooms with one door
  body.classList.toggle('oneway', !!oneWay); $('turn').innerHTML = oneWay || '↻<span> Turn around</span>'; $('turn').setAttribute('aria-label', oneWay ? oneWay.slice(2) : 'Turn around');
  if (!oneWay) { $('turnleft').textContent = '‹ ' + (SIDE_NAMES[SIDES[(SIDES.indexOf(where) + 3) % 4]] || ''); $('turnright').textContent = (SIDE_NAMES[SIDES[(SIDES.indexOf(where) + 1) % 4]] || '') + ' ›'; }
  $('speech').hidden = true; fit(); hearFrom(where === 'picnic' ? 'outside' : where);
  lookAt($(VIEWS[where]), { outside: 860, picnic: 801, inside: 780, garage: 640, corner: innerWidth < 900 ? 440 : 640, diner: innerWidth < 900 ? 1020 : 640, games: innerWidth < 900 ? 560 : 640, men: innerWidth < 900 ? 320 : 640, women: innerWidth < 900 ? 320 : 640, basement: 640 }[where]);
}
async function walk(where) {
  if (moving) return; moving = true;
  if (where !== 'outside' && place !== 'outside') return turn(where);
  if (INDOORS.includes(where) && !calm) { scene.classList.add('entering'); await wait(520); }
  if (!INDOORS.includes(where) && !INDOORS.includes(place)) { play('step', .8, .2); setTimeout(() => play('step', .6, .4), 330); } else play('chime');
  $('wipe').classList.add('on'); await wait(380);
  scene.classList.remove('entering'); show(where); $('wipe').classList.remove('on'); moving = false;
  route(); // in case the address changed on the way
  if (where === 'picnic') arriveOutBack();
  if (where === 'inside' && !greeted && shown !== 'break') { greeted = true; await wait(500); if (place === 'inside' && !Object.values(pages).some(p => p.open)) { say(load('met', false) ? CLARK.again : CLARK.hello); save('met', true); } }
}
let turned = false;
async function turn(where) {
  const from = $(VIEWS[place]), to = $(VIEWS[where]), climbing = [place, where].includes('basement'), caught = place === 'basement' && shown !== 'break';
  for (const at of climbing ? [0, .16, .32, .48] : [0, .16]) if (ctx) setTimeout(() => play('step', .5, 0), at * 1000);
  body.style.setProperty('--way', (SIDES.indexOf(where) - SIDES.indexOf(place) + 4) % 4 === 3 ? -1 : 1);
  body.classList.toggle('climb', climbing); if (climbing) body.style.setProperty('--way', where === 'basement' ? 1 : -1);
  from.classList.add('away'); await wait(210);
  to.classList.add('coming'); show(where); from.classList.remove('away'); to.offsetWidth; to.classList.remove('coming');
  moving = false; route(); if (where === 'picnic') arriveOutBack();
  if (caught) { await wait(700); if (place === 'inside' && !busy()) say(CLARK.caught); }
  if (where === 'corner' && !turned) { turned = true; await wait(600); if (place === 'corner' && !Object.values(pages).some(p => p.open)) say(CLARK.turned); }
}
let first = true;
function route() {
  const [asked, issue] = location.hash.replace(/^#\/?/, '').split('/'), name = Object.hasOwn(RENAMED, asked) ? RENAMED[asked] : asked, page = Object.hasOwn(pages, name) ? pages[name] : null, arriving = first; first = false;
  if (moving) return;
  if (name === 'backroom' && !isThree()) {
    for (const p of Object.values(pages)) if (p.open) p.close();
    if (arriving) show('inside');
    history.replaceState(null, '', home()); say(CLARK.locked); return;
  }
  for (const p of Object.values(pages)) if (p.open && p !== page) { p.close(); if (p === pages.tv) tvOff(); }
  if (page) {
    if (arriving) show(SIDE_OF[name] || 'inside');
    if (!page.open || name === 'read') { opening[name]?.(issue); if (!page.open) page.showModal(); page.scrollTop = 0; }
    return;
  }
  let where = Object.hasOwn(VIEWS, name) ? name : 'outside';
  if (where === 'basement' && shown !== 'break') { where = 'inside'; history.replaceState(null, '', '#/inside'); } // the little door is only open during his lunch
  if (!arriving && INDOORS.includes(where) && !INDOORS.includes(place) && shown === 'break' && tries < DOOR.length) { history.replaceState(null, '', home()); return knock(); }
  if (arriving) { show(where); if (where === 'picnic') arriveOutBack(); } else if (where !== place) walk(where);
}
addEventListener('hashchange', route);
addEventListener('keydown', e => {
  const steps = { ArrowRight: 1, ArrowLeft: 3 }[e.key];
  if (steps && !e.altKey && !e.ctrlKey && !e.metaKey && SIDES.includes(place) && !moving && !Object.values(pages).some(p => p.open)) { e.preventDefault(); location.hash = sideAt(steps); }
});
for (const a of $$('[data-link]')) { a.href = LINKS[a.dataset.link]; a.target = '_blank'; a.rel = 'noopener'; }

/* ---------- the juice ---------- */
const VARS = ['c1','c2','c3','c4','ctop','lid','accent','logo','iris','iris2','ink','sideink','straw'];
const plain = name => name.replace('<br>', ' ');
function box(key) {
  const f = FLAVORS[key], t = DIET_TEXT[key], el = document.createElement('div'); el.className = 'jb'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = JUICE_BOX; for (const v of VARS) el.style.setProperty('--' + v, f[v]);
  const put = (c, html) => { if (html) el.querySelector('.' + c).innerHTML = html; };
  put('flavor', f.name); put('tagline', f.tag); put('facts', f.facts || t?.facts); put('side-text', f.side); put('sticker', f.sticker || `<b>125mg</b>caffeine<br>half ${t.stick}`);
  if (f.name.length > 22) el.querySelector('.flavor').style.fontSize = '15px';
  if (f.tag.length > 26) el.querySelector('.tagline').style.fontSize = '8px';
  if (f.pattern) el.querySelector('.pattern').style.background = f.pattern;
  return el;
}
function gable(key = 'static') { // the full carton, with everything printed on it
  const el = document.createElement('div'); el.className = 'gable'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = CARTON;
  if (key === 'static') return el;
  const f = FLAVORS[key], t = LABEL_TEXT[key], at = c => el.querySelector('.' + c), tag = at('flavor small');
  for (const [k, v] of Object.entries({ c1: f.c1, c2: f.c2, c3: f.c3, c4: f.c4, rf1: f.c1, rf2: f.ctop, rs: f.c2, fin: f.ctop, lid: f.lid, logo: f.logo, accent: f.accent, iris: f.iris, iris2: f.iris2, ink: f.ink })) el.style.setProperty('--' + k, v);
  at('flavor').firstChild.textContent = plain(f.name); tag.textContent = f.tag;
  if (f.tag.length > 24) { tag.style.letterSpacing = '.5px'; tag.style.fontSize = '9px'; }
  if (plain(f.name).length > 14) at('flavor').style.fontSize = '14px';
  if (f.pattern) at('pattern').style.background = f.pattern;
  at('sticker').innerHTML = t.blend ? `<b>250mg</b>caffeine, plus a proprietary blend of <i>${t.blend[0]}</i> and ${t.blend[1]} <em>(Allegedly)</em>` : f.sticker;
  at('fine').innerHTML = 'WARNING: ' + t.warn; at('missing p').innerHTML = '<b>NAME: ???</b>' + t.poster;
  at('nutri').innerHTML = '<h5>Nutrition<br>Facts</h5>' + t.nutri.map((r, i) => `<div class="row${i ? '' : ' big'}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('') + `<div class="fine2">*% Daily Values are based on a ${t.foot}.</div>`;
  return el;
}
const ORDER = ['static', 'lemon', 'apple', 'cranberry', 'melon', 'peach', 'elderberry', 'punch'];
let size = load('size', 'full') === 'diet' ? 'diet' : 'full', flavor = 'static';
const carton = key => size === 'diet' ? box(key) : gable(key);
function choose(key = flavor) {
  flavor = key; const f = FLAVORS[key], el = carton(key), diet = size === 'diet';
  $('pedestal').replaceChildren(el);
  $('f-name').textContent = (diet ? 'Diet ' : '') + plain(f.name).toLowerCase().replace(/(^|[ -])\w/g, c => c.toUpperCase());
  $('f-tag').textContent = f.tag; $('f-note').innerHTML = crossed(NOTES[key]);
  // the rest is read off the carton itself, so it always says the same
  const row = (a, b) => { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; return [x, y]; };
  if (diet) {
    $('f-rows').replaceChildren(...el.querySelector('.facts').textContent.split(' · ').flatMap(t => { const [, n, what] = t.match(/^(\d+|∞|ALL) (.+)$/) || [0, 'yes', t.replace('!', '')]; return row(what.toLowerCase().replace(/^cal$/, 'calories').replace(/^./, c => c.toUpperCase()), n.toLowerCase()); }),
      ...row('Caffeine', key === 'punch' ? '0mg' : DIET + DIET_TEXT[key].stick), ...row('Contents', key === 'punch' ? '100% pool water' : '100% not juice'), ...row('Price', '?.??'));
  } else $('f-rows').replaceChildren(...[...el.querySelectorAll('.nutri .row')].flatMap(r => row(r.children[0].textContent, r.children[1].textContent)), ...row('Price', '?.??'));
  $('f-warn').textContent = diet ? '' : el.querySelector('.fine').textContent;
  $('f-foot').textContent = diet ? '' : el.querySelector('.fine2').textContent;
  $('f-poster').textContent = diet ? '' : 'Have you seen me? ' + el.querySelector('.missing p').lastChild.textContent;
  for (const id of ['f-warn', 'f-foot', 'f-poster']) $(id).hidden = diet;
  for (const b of $('flavors').children) b.setAttribute('aria-pressed', b.dataset.key === key);
}
function stock() {
  $('flavors').replaceChildren(...ORDER.map(key => {
    const b = document.createElement('button'); b.dataset.key = key; b.setAttribute('aria-label', plain(FLAVORS[key].name)); b.append(carton(key)); b.onclick = () => choose(key); return b;
  }));
  for (const b of $$('[data-size]')) b.setAttribute('aria-pressed', b.dataset.size === size);
  choose();
}
for (const b of $$('[data-size]')) b.onclick = () => { size = b.dataset.size; save('size', size); play('blink', 0); stock(); };
stock(); $('photo').append(gable());
$('sip').onclick = async () => {
  play('whisper', 0, 30); const p = $('pedestal'); p.classList.add('sipping'); $('f-note').innerHTML = crossed(pick(CLARK.sip)); await wait(750); p.classList.remove('sipping');
};

/* ---------- TV ---------- */
function snow(canvas) {
  const c = canvas.getContext('2d'), img = c.createImageData(canvas.width, canvas.height), d = img.data;
  for (let i = 0; i < d.length; i += 4) { d[i] = d[i+1] = d[i+2] = Math.random() * 255; d[i+3] = 255; } c.putImageData(img, 0, 0);
}
function paintSnow() { if (place === 'inside') snow($('minitv')); if (pages.tv.open) snow($('bigtv')); }
paintSnow(); if (!calm) setInterval(() => { if (!document.hidden) paintSnow(); }, 110);
function tvOff() { $('tube').querySelector('iframe')?.remove(); $('power').hidden = false; }
$('power').onclick = () => {
  const f = document.createElement('iframe'); f.allowFullscreen = true; f.allow = 'autoplay; fullscreen'; f.title = 'Schizojuice on Twitch';
  f.src = `https://player.twitch.tv/?channel=${TWITCH_CHANNEL}&parent=${encodeURIComponent(location.hostname || 'localhost')}&muted=true`;
  $('tube').append(f); $('power').hidden = true;
};

/* ---------- capsules ---------- */
const EMOTES = ['sjLove.png','sjPeek.png','sjPinata.png','sjSip.png','sjStare.png','sjWho.png','sjEmpty.png','sjFlicker.gif','sjGlitch.png','sjLooking.gif','sjMissing.png','sjNoclip.png','sjPanic.png'];
let got = load('emotes', []).filter(e => EMOTES.includes(e));
const picture = e => { const i = new Image(112, 112); i.src = 'assets/emotes/' + e; i.alt = e.split('.')[0]; return i; };
function collection() {
  $('collection').replaceChildren(...EMOTES.map(e => { const d = document.createElement('div'); if (got.includes(e)) { d.className = 'got'; d.append(picture(e)); } else d.textContent = '?'; return d; }));
  $('found').innerHTML = got.length === EMOTES.length ? crossed("You found all 13! ~~There are 14.~~") : `Found ${got.length} of ${EMOTES.length}`;
}
$('knob').onclick = () => {
  const left = EMOTES.filter(e => !got.includes(e)), e = left.length && Math.random() < .75 ? pick(left) : pick(EMOTES), isNew = !got.includes(e);
  play('blink', 0); play('bell');
  const p = document.createElement('p'); p.textContent = e.split('.')[0] + (isNew ? ' (new!)' : ' (again)'); $('prize').replaceChildren(picture(e), p);
  if (isNew) { got.push(e); save('emotes', got); } collection();
};

/* ---------- snacks and parts: what you pick up goes on the receipt ---------- */
function drawing([name, , kind, c]) { // 80 x 100
  const words = name.replace(',', '').split(' '), light = ['#eafcff', '#f2d43a', '#c9c6bc', '#ffc996', '#8be03a', '#ff9ec7', '#5cc9e2', '#6abf2a'].includes(c), ink = light ? '#1d0f2e' : '#fff';
  const small = Math.min(15, 86 / Math.max(...words.map(w => w.length)));
  const label = (y, fill = ink) => words.map((w, i) => `<text x="40" y="${y + (i - (words.length - 1) / 2) * 15}" text-anchor="middle" font-size="${small}" fill="${fill}" stroke="none">${w}</text>`).join('');
  const shape = {
    bag: `<path d="M10 8L16 4L22 8L28 4L34 8L40 4L46 8L52 4L58 8L64 4L70 8Q64 50 72 96L64 92L56 96L48 92L40 96L32 92L24 96L16 92L8 96Q16 50 10 8Z" fill="${c}"/>${label(56)}`,
    can: `<path d="M10 22V88Q40 104 70 88V22Z" fill="#c9c6bc"/><path d="M10 32V80Q40 96 70 80V32Q40 46 10 32Z" fill="${c}"/><ellipse cx="40" cy="22" rx="30" ry="9" fill="#e9e7df"/>${label(68)}`,
    box: `<path d="M6 20L16 8H76L66 20Z" fill="#fff"/><path d="M66 20L76 8V86L66 98Z" fill="#1d0f2e"/><rect x="6" y="20" width="60" height="78" fill="${c}"/><g transform="translate(-4)">${label(64)}</g>`,
    jug: `<path d="M28 4H48V16H28Z" fill="#d8182e"/><path d="M28 16H48Q72 22 72 40V96H8V40Q8 22 28 16Z" fill="${c}"/><rect x="10" y="46" width="60" height="38" fill="#fffdf0" stroke-width="2"/>${label(70, '#1d0f2e')}`,
    tree: `<path d="M40 14V0" fill="none"/><path d="M40 12L58 38H50L66 62H56L74 86H46V98H34V86H6L24 62H14L30 38H22Z" fill="${c}"/><circle cx="33" cy="66" r="3" fill="#1d0f2e"/><circle cx="47" cy="66" r="3" fill="#1d0f2e"/>`,
    torch: `<path d="M20 6H60L54 34H26Z" fill="#fff2a8"/><path d="M26 34H54V96H26Z" fill="${c}"/><rect x="35" y="48" width="10" height="16" rx="4" fill="#1d0f2e"/>`,
  }[kind];
  return `<g stroke="#1d0f2e" stroke-width="3.5" stroke-linejoin="round">${shape}</g>`;
}
const ALL = [...Object.values(GOODS).flat(), ...MENU];
let basket = load('basket', []).filter(n => ALL.some(g => g[0] === n));
function pressed() { for (const b of $$('[data-name]')) b.setAttribute('aria-pressed', basket.includes(b.dataset.name)); }
for (const [aisle, goods] of Object.entries(GOODS)) {
  const note = document.querySelector(`[data-note="${aisle}"]`);
  document.querySelector(`[data-goods="${aisle}"]`).append(...goods.map(g => {
    const b = document.createElement('button'); b.dataset.name = g[0];
    b.innerHTML = `<svg viewBox="0 0 80 100" aria-hidden="true">${drawing(g)}</svg><span>${g[0]}<small>${g[1]}</small></span>`;
    b.onclick = () => {
      const has = basket.includes(g[0]); basket = has ? basket.filter(n => n !== g[0]) : [...basket, g[0]]; save('basket', basket); pressed(); play('blink', 0);
      note.innerHTML = has ? crossed(`You put the ${g[0]} back.`) : crossed(g[4]);
    };
    return b;
  }));
  if (aisle === 'supplies') $('shelf-supplies').innerHTML = `<rect x="24" y="4" width="200" height="62" fill="#3f7314" stroke="#1d0f2e" stroke-width="5"/><text x="124" y="32" text-anchor="middle" font-size="24" fill="#f4ffe6">PARTS</text><text x="124" y="54" text-anchor="middle" font-size="16" fill="#ffe9a8">ROAD SUPPLIES</text>
    <rect x="6" y="96" width="236" height="374" fill="#4a4357" stroke="#1d0f2e" stroke-width="6"/><rect x="18" y="108" width="212" height="326" fill="#2b1742"/>`
    + [0, 1, 2].map(r => [0, 1, 2, 3].map(i => `<g transform="translate(${21 + i * 52} ${122 + r * 108}) scale(.63 .84)">${drawing(goods[(r * 3 + i) % 8])}</g>`).join('') + `<rect x="12" y="${206 + r * 108}" width="224" height="13" fill="#f2d43a" stroke="#1d0f2e" stroke-width="4"/>`).join('')
    + '<rect x="9" y="442" width="230" height="25" fill="#6abf2a"/>';
}
pressed();
function rung() {
  const list = pages.receipt.querySelector('ul'); for (const old of list.querySelectorAll('.bought')) old.remove();
  for (const n of basket) {
    const li = document.createElement('li'), price = document.createElement('span'); li.className = 'bought'; price.textContent = ALL.find(g => g[0] === n)[1];
    li.append(n, document.createElement('i'), price); list.querySelector('.unknown').before(li);
  }
}

/* ---------- the restrooms, the shower and its key ---------- */
let glances = 0, hasKey = load('key', false), opened = false;
const showKey = () => { body.classList.toggle('haskey', hasKey); body.classList.toggle('showeropen', opened); };
function water(on) {
  if (on) for (const t of $$('.fogged text')) t.textContent = pick(FOG);
  body.classList.toggle('running', on);
}
showKey();
$('keyrack').onclick = () => {
  hasKey = !hasKey; save('key', hasKey); play('blink', .5); if (!hasKey) { opened = false; water(false); } showKey();
  if (shown === 'break') tell('The key rack', hasKey ? KEY.lunch : KEY.lunchBack); else say(hasKey ? KEY.take : KEY.back);
};
for (const rest of RESTROOMS.map($)) {
  const on = (what, act) => { const el = rest.querySelector(what); el.onclick = () => act(el); };
  on('.mirror', async el => {
    const seen = ++glances % 3 === 0; el.classList.toggle('seen', seen); tell('The mirror', seen ? RESTROOM.seen : pick(RESTROOM.mirror));
    if (seen) { play('breath', -.4); await wait(1400); el.classList.remove('seen'); }
  });
  on('.sink', el => { const wet = el.classList.toggle('wet'), juicy = wet && isThree(); el.classList.toggle('juicy', juicy); play('blink', -.4); tell('The sink', juicy ? RESTROOM.sink3 : wet ? RESTROOM.sinkOn : RESTROOM.sinkOff); });
  on('.towel', async el => { el.classList.add('pulled'); play('step', .4, -.3); tell('The towel', pick(RESTROOM.towel)); await wait(700); el.classList.remove('pulled'); });
  rest.querySelectorAll('.stall').forEach((el, n) => { el.onclick = async () => {
    tell('Stall ' + (n + 1), RESTROOM.stalls[n]);
    if (n === 2) { rest.classList.add('lurking'); play('whisper', .3, 20); await wait(1900); rest.classList.remove('lurking'); return; }
    play('step', .8, 0); await wait(200); play('step', .8, 0);
    if (n === 1) { await wait(900); play('step', 1, .4); await wait(200); play('step', 1, .4); }
  }; });
  on('.showerstall', el => {
    if (!hasKey) { play('step', .8, .5); el.classList.remove('stuck'); el.getBoundingClientRect(); el.classList.add('stuck'); return tell('The shower', RESTROOM.locked); }
    if (!opened) { opened = true; showKey(); play('step', 1, .5); return tell('The shower', RESTROOM.opened); }
    const wet = !body.classList.contains('running'); water(wet); play(wet ? 'breath' : 'blink', .5); tell('The shower', wet ? RESTROOM.showerOn : RESTROOM.showerOff);
  });
}

/* ---------- laundry ---------- */
for (const b of $$('.machines .washer')) b.onclick = async () => {
  if (b.classList.contains('spinning')) return;
  b.classList.add('spinning'); $('washnote').textContent = 'Washing…'; for (let i = 0; i < 5; i++) { play('step', .45, 0); await wait(460); }
  b.classList.remove('spinning'); play('bell'); $('washnote').innerHTML = crossed(Math.random() < .3 ? "It's in use!" : pick(WASH));
};

/* ---------- the magazine rack: the posts folder, see the "post" file next to index.html ---------- */
const HOME_PC = ['localhost', '127.0.0.1'].includes(location.hostname); // drafts only show up there
const COVERS = [['#8be03a', '#1d0f2e'], ['#7a3cc9', '#fff'], ['#f2d43a', '#1d0f2e'], ['#c4001a', '#fff'], ['#5cc9e2', '#1d0f2e'], ['#ff9ec7', '#1d0f2e'], ['#2b1742', '#c8ff7a']];
const coverOf = p => COVERS[[...p.slug].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % COVERS.length];
const safe = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const dated = p => new Date(p.date + 'T12:00').toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
function styled(text, folder) { // bold, italic, crossed out, links and pictures
  const kept = [], keep = html => `\u0001${kept.push(html) - 1}\u0001`;
  const url = u => /^(https?:\/\/|mailto:|#)/i.test(u) ? u : /^[\w][\w.\/ -]*$/.test(u) ? folder + '/' + u : '#/rack';
  return safe(text.replace(/\u0001/g, ''))
    .replace(/`([^`]+)`/g, (m, c) => keep(`<code>${c}</code>`))
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, u) => keep(`<img src="${url(u)}" alt="${alt}">`))
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => keep(`<a href="${url(u)}"${/^http/i.test(u) ? ' target="_blank" rel="noopener"' : ''}>`) + t + keep('</a>'))
    .replace(/\*\*(?=\S)([^]+?\S)\*\*/g, '<strong>$1</strong>').replace(/\*(?=\S)([^*]*[^*\s])\*/g, '<em>$1</em>').replace(/(^|[^\w])_(?=\S)([^_]*[^_\s])_(?!\w)/g, '$1<em>$2</em>')
    .replace(/~~(?=\S)([^]+?)~~/g, '<s>$1</s>').replace(/\n/g, '<br>').replace(/\u0001(\d+)\u0001/g, (m, i) => kept[i]);
}
function typeset(text, folder) {
  const out = [], put = t => styled(t, folder);
  for (const block of text.split(/\n[ \t]*\n/).map(b => b.replace(/^\n+|\s+$/g, '')).filter(Boolean)) {
    const lines = block.split('\n'), all = re => lines.every(l => re.test(l)), strip = re => lines.map(l => l.replace(re, ''));
    if (/^(-{3,}|\*{3,}|\* \* \*)$/.test(block)) out.push('<hr>');
    else if (/^#{1,6} /.test(lines[0])) { out.push(`<h3>${put(lines[0].replace(/^#+ /, ''))}</h3>`); if (lines[1]) out.push(typeset(lines.slice(1).join('\n'), folder)); }
    else if (all(/^>/)) out.push(`<blockquote>${typeset(strip(/^> ?/).join('\n'), folder)}</blockquote>`);
    else if (all(/^[-*] /)) out.push(`<ul>${strip(/^[-*] /).map(l => `<li>${put(l)}</li>`).join('')}</ul>`);
    else if (all(/^\d+[.)] /)) out.push(`<ol start="${parseInt(block)}">${strip(/^\d+[.)] /).map(l => `<li>${put(l)}</li>`).join('')}</ol>`);
    else out.push(`<p>${put(block)}</p>`);
  }
  return out.join('');
}
const fetched = async (path, as) => { const r = await fetch(path, { cache: 'no-cache' }); if (!r.ok) throw new Error(path + ' ' + r.status); return r[as](); };
const listOf = folder => fetched(folder + '/list.json', 'json').then(l => l.map(p => ({ ...p, folder })));
let kind = '', rackBroken = false;
const rack = Promise.all([listOf('posts').catch(() => { rackBroken = true; return []; }), HOME_PC ? listOf('drafts').catch(() => []) : []]).then(([posts, drafts]) => [...drafts, ...posts]);
const EYE = '<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M4 30Q60 -18 116 30Q60 78 4 30Z" fill="#fff" stroke="#1d0f2e" stroke-width="6"/><circle cx="60" cy="30" r="17" fill="#1d0f2e"/><circle cx="66" cy="24" r="5" fill="#fff"/></svg>';
const onRack = posts => posts.filter(p => !p.hidden);
async function fillRack() {
  const posts = onRack(await rack), kinds = [...new Set(posts.map(p => p.kind).filter(Boolean))].sort();
  $('kinds').replaceChildren(...(kinds.length > 1 ? ['', ...kinds] : []).map(k => {
    const b = document.createElement('button'); b.textContent = k || 'Everything'; b.setAttribute('aria-pressed', k === kind);
    b.onclick = () => { kind = k; play('blink', 0); for (const o of $('kinds').children) o.setAttribute('aria-pressed', o === b); fillIssues(posts); }; return b;
  }));
  fillIssues(posts);
}
function fillIssues(posts) {
  $('issues').innerHTML = posts.filter(p => !kind || p.kind === kind).map(p => {
    const [c, on] = coverOf(p), pic = p.cover && /^[\w][\w. -]*$/.test(p.cover);
    return `<li><a href="#/read/${safe(p.slug)}"><div class="mag${pic ? ' pic' : ''}${p.adults ? ' wrapped' : ''}" style="--c:${c};--on:${on}${pic ? `;background-image:url('${p.folder}/${p.cover}')` : ''}"><b>${safe(p.title)}</b>${p.adults ? '<i>18+</i>' : pic ? '' : EYE}<span>${safe(p.kind || 'Gas-N-Go')}${p.part ? ', part ' + +p.part : ''}</span>${p.folder === 'drafts' ? '<span class="stamp">DRAFT</span>' : ''}</div><small>${safe(dated(p))}</small>${styled(p.blurb || '', p.folder)}</a></li>`;
  }).join('');
  $('racknote').innerHTML = posts.length ? '' : crossed(rackBroken ? "The rack is stuck. Try again in a minute!" : "Sold out! New issues are on the way.");
}
let reading = 0, grown = false;
const easy = on => { body.classList.toggle('easyread', on); $('easy').setAttribute('aria-pressed', on); };
easy(load('easy', false)); $('easy').onclick = () => { const on = !body.classList.contains('easyread'); easy(on); save('easy', on); };
async function openIssue(slug) {
  const id = ++reading; $('t-read').textContent = 'One moment…'; for (const x of ['readmeta', 'readtext', 'readnav']) $(x).replaceChildren(); $('readwarn').hidden = true;
  const posts = await rack, at = posts.findIndex(p => p.slug === slug), p = posts[at]; if (id !== reading) return;
  if (p?.adults && !grown) { // nothing of it is loaded until they say yes
    $('t-read').textContent = p.title; $('readmeta').textContent = 'Kept behind the counter'; $('readwarn').hidden = !p.warning; $('readwarn').textContent = 'Content warning: ' + p.warning;
    $('readtext').innerHTML = `<p>${crossed("This one is for adults only, so it comes wrapped. ~~Clark hasn't read it. Clark can't stop thinking about it.~~")}</p>`;
    $('readnav').innerHTML = '<button class="btn" id="grownup">I\'m 18 or older, unwrap it</button><a class="btn alt" href="#/rack">Put it back</a>';
    $('grownup').onclick = () => { grown = true; openIssue(slug); }; return;
  }
  let text; try { if (p) text = await fetched(`${p.folder}/${p.slug}.md`, 'text'); } catch { } if (id !== reading) return;
  const back = '<a class="btn" href="#/rack">Back to the rack</a>';
  if (text === undefined) { $('t-read').textContent = 'This page was torn out'; $('readtext').innerHTML = `<p>${crossed("We don't have that issue. We used to.")}</p>`; $('readnav').innerHTML = back; return; }
  $('t-read').textContent = p.title;
  $('readmeta').textContent = [p.folder === 'drafts' && 'DRAFT', p.kind && p.kind + (p.part ? `, part ${p.part}` : ''), dated(p), `${Math.max(1, Math.round(p.words / 220))} min read`].filter(Boolean).join(' · ');
  $('readwarn').hidden = !p.warning; $('readwarn').textContent = 'Content warning: ' + p.warning;
  $('readtext').innerHTML = typeset(text.replace(/^\ufeff/, '').replace(/\r\n/g, '\n').split('\n\n').slice(1).join('\n\n'), p.folder);
  const to = (o, label) => o ? `<a class="btn alt" href="#/read/${safe(o.slug)}">${label}: ${safe(o.title)}</a>` : '';
  const list = onRack(posts).filter(o => !o.adults), here = list.indexOf(p), chapter = n => p.part && list.find(o => o.kind === p.kind && o.part === n);
  $('readnav').innerHTML = p.part ? to(chapter(p.part + 1), 'Next part').replace(' alt', '') + to(chapter(p.part - 1), 'Previous part') + back.replace('btn', 'btn alt') : back + (here < 0 ? '' : to(list[here + 1], 'Older') + to(list[here - 1], 'Newer'));
  if (pages.read.open) { pages.read.scrollTop = 0; $('t-read').focus({ preventScroll: true }); }
}
rack.then(all => { // the rack on the wall shows the newest eight
  const posts = onRack(all).filter(p => !p.adults);
  const lines = t => { const l = ['']; for (const w of t.split(/\s+/)) { if ((l.at(-1) + ' ' + w).trim().length > 10 && l.at(-1)) l.push(w); else l[l.length - 1] = (l.at(-1) + ' ' + w).trim(); } return l.slice(0, 4).map(x => x.length > 11 ? x.slice(0, 10) + '…' : x); };
  const front = (p, i) => { const [c, on] = coverOf(p); return `<g transform="translate(${30 + i % 4 * 108} ${76 + (i / 4 | 0) * 162})"><rect width="96" height="128" fill="${c}" stroke="#1d0f2e" stroke-width="4"/>${lines(p.title).map((l, n) => `<text x="9" y="${23 + n * 17}" font-size="13" fill="${on}">${safe(l)}</text>`).join('')}</g>`; };
  const wire = y => `<rect x="10" y="${y}" width="460" height="34" fill="#c9c6bc" stroke="#1d0f2e" stroke-width="5"/><path d="M14 ${y + 17}H466" stroke="#77727f" stroke-width="4"/>`;
  $('bigrack').innerHTML = `<path d="M34 380V410M446 380V410" stroke="#1d0f2e" stroke-width="13"/><rect x="5" y="30" width="470" height="362" fill="#8a5630" stroke="#1d0f2e" stroke-width="7"/>${posts.length ? '' : '<text x="240" y="150" text-anchor="middle" font-size="30" fill="#fff">SOLD OUT</text>'}${posts.slice(0, 4).map(front).join('')}${wire(186)}${posts.slice(4, WALL).map((p, i) => front(p, i + 4)).join('')}${wire(348)}<rect x="5" y="5" width="470" height="52" fill="#f2d43a" stroke="#1d0f2e" stroke-width="6"/><text x="240" y="42" text-anchor="middle" font-size="31" letter-spacing="3" fill="#1d0f2e">MAGAZINES</text>`;
  const newest = posts.find(p => p.folder === 'posts') || posts[0];
  if (newest) { $('latest').href = '#/read/' + newest.slug; $('latesthint').textContent = 'Newest: ' + newest.title; }
});
let sits = 0;
$('chair').onclick = async () => { // every third time, a hidden post
  const lost = (await rack).filter(p => p.hidden); if (++sits % 3 || !lost.length) return say(CLARK.chair);
  say(CLARK.cushion); await wait(2600); if (place === 'corner' && !busy()) location.hash = '#/read/' + lost[(sits / 3 - 1) % lost.length].slug;
};
$('lamp').onclick = () => { const on = $('lamp').getAttribute('aria-pressed') !== 'true'; $('lamp').setAttribute('aria-pressed', on); play('blink', .7); };

/* ---------- the diner ---------- */
let sittings = 0;
$('booth1').onclick = () => say(CLARK.booth);
$('booth2').onclick = () => { play('breath', 0); say(CLARK.reserved); };
$('coffee').onclick = () => { play('blink', .3); say(CLARK.coffee); };
$('hatch').onclick = async () => {
  play('bell'); $('hatch').classList.add('cooking'); const id = ++sittings; say(CLARK.order); await wait(2200); if (id === sittings) $('hatch').classList.remove('cooking');
};
$('orders').append(...MENU.map(g => {
  const b = document.createElement('button'), price = document.createElement('span'); b.dataset.name = g[0]; price.textContent = g[1]; b.append(g[0], document.createElement('i'), price);
  b.onclick = () => {
    const has = basket.includes(g[0]); basket = has ? basket.filter(n => n !== g[0]) : [...basket, g[0]]; save('basket', basket); pressed(); play(has ? 'blink' : 'bell', 0);
    $('ordernote').innerHTML = crossed(has ? `No ${g[0]}, got it!` : g[4]);
  };
  return b;
}));
pressed();
$('spin').addEventListener('click', () => juke?.stop()); // so two songs don't play at once
$('songs').append(...Jukebox.SONGS.map((s, i) => {
  const b = document.createElement('button'), code = document.createElement('b'), text = document.createElement('span'), by = document.createElement('small');
  code.textContent = s.code; text.textContent = s.name || '(no label)'; by.textContent = s.by || '???'; text.append(by); b.append(code, text);
  b.onclick = () => {
    if (!juke || muted) { $('jukenote').innerHTML = crossed("The sound is off, so it's just spinning."); return; }
    if (juke.song === i) juke.stop(); else { stereo = false; juke.slowly(isThree()); play('blink', 0); juke.play(i); }
  };
  return b;
}));
function nowPlaying(n) {
  body.classList.toggle('stereo', n >= 0 && stereo); body.classList.toggle('jukeon', n >= 0 && !stereo); $('jukestop').hidden = n < 0;
  [...$('songs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  const s = Jukebox.SONGS[n];
  $('jukenote').innerHTML = crossed(!s ? `Songs are free ${daytime() ? 'today' : 'tonight'}!` : s.secret ? "Now playing: ~~don't look at the booth.~~" : `Now playing: ${s.name}. It keeps playing while you walk around.`);
}
$('jukestop').onclick = () => juke?.stop();
pages.jukebox.addEventListener('close', () => { if (ctx) hearFrom(place); });
nowPlaying(-1);

/* ---------- lost and found: four of the eleven M's are yours, and the sign needs them back ---------- */
const SIGN = ['So', 'e things people left behind. ', 'ost of it is har', 'less. Only take what is yours, ', 'aybe.'], CAPS = ['m', 'M', 'm', 'm'];
let ms = 0;
$('lostsign').innerHTML = SIGN.map((t, i) => t + (CAPS[i] ? '<span class="gap" role="img" aria-label="missing letter"></span>' : '')).join('');
const mine = new Set(); while (mine.size < 4) mine.add(Math.random() * 11 | 0);
const NOT_YOURS = ["Not yours!", "That's somebody else's!", "Not that one! It's a W. It's hiding.", "Nope! It typed something while you held it."];
const FOUND = ["That's one of yours!", "Two! Clark is pretending not to look.", "Three!", "All four! Your M's are back. ~~Clark is very sorry. Clark kept a spare.~~"];
$('keys').append(...Array.from({ length: 11 }, (_, i) => {
  const b = document.createElement('button'); b.textContent = 'M'; b.setAttribute('aria-label', `M key ${i + 1}`); b.style.setProperty('--r', rand(-14, 14) + 'deg');
  b.onclick = () => {
    if (!mine.has(i)) { b.classList.add('no'); play('blink', 0); $('lostnote').innerHTML = crossed(pick(NOT_YOURS)); return; }
    const gap = $('lostsign').querySelectorAll('.gap')[ms]; gap.textContent = CAPS[ms]; gap.classList.add('back'); gap.removeAttribute('role'); gap.removeAttribute('aria-label');
    b.classList.add('yours'); b.disabled = true; $('lostnote').innerHTML = crossed(FOUND[ms++]); play('bell');
  };
  return b;
}));
$('lostnote').innerHTML = crossed("Eleven M's, and only four are yours. The rest were here before the keyboard.");
$('lostthings').append(...LOST.map(([name, line, art], i) => {
  const b = document.createElement('button'); b.innerHTML = `<svg viewBox="0 0 80 100" aria-hidden="true"><g stroke="#1d0f2e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${art}</g></svg><span>${name}</span>`;
  b.onclick = async () => { $('lostnote').innerHTML = crossed(line); if (i < LOST.length - 1) return play('blink', 0); play('whisper', 0, 20); b.classList.add('peeking'); await wait(1500); b.classList.remove('peeking'); };
  return b;
}));

const { warframe, killer } = GameRoom({ $, crossed, play, wait, calm });

/* ---------- Clark's room, under the counter ---------- */
{
  const on = (name, who, act) => { const el = $('base-' + name); el.onclick = () => { const line = act?.(el) ?? UNDER[name]; if (line) tell(who, line); }; };
  const again = (el, c) => { el.classList.remove(c); el.getBoundingClientRect(); el.classList.add(c); };
  on('uniform', 'The uniform'); on('photo', 'The photo'); on('bed', 'The bed'); on('lava', 'The lava lamp'); on('mirror', 'The mirror');
  on('plant', 'The plant'); on('calendar', 'The calendar'); on('poster', 'The poster'); on('wrench', 'The wrench', () => { play('step', .4, -.5); });
  on('clock', 'The clock', () => { const now = theTime(), left = LUNCH_TO - now.getHours() * 60 - now.getMinutes(); return `He's back in ${left} minute${left === 1 ? '' : 's'}.`; });
  on('lamp', 'The lamp', () => { play('blink', .3); return $('basement').classList.toggle('lampoff') ? UNDER.lampOff : UNDER.lampOn; });
  on('bell', 'The bell', el => { play('bell'); again(el, 'rung'); });
  on('chair', 'The chair', el => { play('step', .3, .8); again(el, 'swing'); });
  on('beanbag', 'The beanbag', el => { play('step', .3, .6); el.classList.add('sat'); setTimeout(() => el.classList.remove('sat'), 1800); });
  let record = -1;
  on('stereo', 'The stereo', () => {
    if (!juke || muted) return UNDER.quiet;
    if (stereo && juke.song >= 0) { juke.stop(); return UNDER.stereoOff; }
    const songs = Jukebox.SONGS.filter(s => !s.secret), s = songs[record = (record + 1) % songs.length]; // a different record every time
    stereo = true; juke.slowly(false); juke.play(Jukebox.SONGS.indexOf(s)); hearFrom(place); return `Now playing: ${s.name}.`;
  });
}
function overhead() { // somebody walks across the shop, right above you
  tell('Upstairs', UNDER.almost); for (let i = 0; i < 9; i++) setTimeout(() => place === 'basement' && play('step', .8, -.9 + i * .2), i * 430);
}

/* ---------- things that happen when a page opens ---------- */
const visits = load('visits', { first: Date.now(), count: 0 }); visits.count++; save('visits', visits);
let looks = 0;
const CLOSER = ["If you see this person, don't wave.", 'Was the photo always this close?', "If you're reading this, step back from the poster.", 'Step back.', 'Never mind. Found.'];
const opening = {
  receipt() { rung(); const d = theTime(); $('r-bye').textContent = `No refunds. Have a nice ${daytime() ? 'day' : 'night'}.`; $('r-date').textContent = `${dateText(d)} ${clockText(d)}`; },
  jukebox() { nowPlaying(juke ? juke.song : -1); juke?.hear(6000, 1); }, // you're right in front of it, even from the map
  capsules: collection, rack: fillRack, read: openIssue, warframe, killer,
  missing() {
    const stage = Math.min(looks++, 4), g = $('mug').firstElementChild; // closer every time you look
    g.style.transform = `scale(${[.75, 1, 1.5, 3, 1][stage]})`; g.style.opacity = stage === 4 ? 0 : 1;
    body.classList.toggle('nobody', stage === 4); // he's off the carton too
    $('mug').setAttribute('aria-label', stage === 4 ? 'An empty photo' : 'A dark figure with two white eyes');
    $('mugnote').textContent = CLOSER[stage]; room.querySelector('.posterfig').style.opacity = stage === 4 ? 0 : 1;
    $('lastseen').textContent = stage === 4 ? 'Behind you' : `${clockText(theTime())}, outside`;
    if (stage === 4) looks = 0;
  },
  backroom() {
    $('hired').textContent = dateText(new Date(visits.first)); $('shifts').textContent = visits.count;
    $('eyes').innerHTML = Array.from({ length: 16 }, () => `<i style="left:${rand(0, 92)}%;top:${rand(4, 94)}%;scale:${rand(.5, 1.3)};animation-delay:-${rand(0, 4)}s"></i>`).join('');
    play('whisper', -.5, 34);
  },
};

/* ---------- the scary part ---------- */
const fig = $('fig'), winfig = $('winfig');
const SPOTS = [{ x: 426, y: 548, s: 1, w: 4 }, { x: 1158, y: 452, s: .24, w: 3 }, { x: 1052, y: 528, s: .82, w: 3 }, { x: 190, y: 566, s: 1.05, w: 3 }, { x: 690, y: 560, s: 1.1, w: 2 }, { x: 1210, y: 640, s: 2.4, w: 1 }]
  .flatMap(s => Array(s.w).fill(s));
const lights = off => { scene.classList.toggle('off', off); for (const r of $$('.room')) r.classList.toggle('dark', off); if (place === 'outside') play('lights', !off); };
async function flicker(times) { if (calm) return; for (const [i, t] of times.entries()) { lights(i % 2 === 0); await wait(t); } lights(false); }
async function blackout() {
  await flicker([90, 90, 130, 200]); lights(true); play('blackout'); await wait(rand(350, 600));
  const s = pick(SPOTS); fig.style.cssText = `left:${s.x - 22 * s.s}px;top:${s.y - 110 * s.s}px;transform:scale(${s.s})`;
  fig.classList.add('show'); $('aislefig').classList.add('show'); $$('.roomfig').forEach(f => f.classList.add('show'));
  $(Math.random() < .5 ? 'doorfig' : 'chairfig').classList.add('show'); // by the front door he's in one place at a time
  play('figure', place === 'inside' ? -.7 : place === 'garage' ? .5 : s.x / 640 - 1, s.s);
  await wait(rand(1500, 2500));
  fig.classList.remove('show'); $('doorfig').classList.remove('show'); $('chairfig').classList.remove('show'); $('aislefig').classList.remove('show'); $$('.roomfig').forEach(f => f.classList.remove('show')); play('lightsBack'); lights(false);
}
async function visitor() { winfig.style.left = rand(64, 104) + 'px'; winfig.classList.add('show'); await wait(rand(1800, 3000)); winfig.classList.remove('show'); }
async function scares() {
  while (true) {
    for (let left = 1, before; left > 0; left--) {
      const three = isThree();
      if (three !== before) left = q.get('scare') === 'test' ? 5 : rand(...(three ? SCARE_3AM : SCARE)); // so 3 AM starts on time
      before = three; await wait(1000);
    }
    if (document.hidden || moving || ['picnic', 'basement'].includes(place) || // nothing happens at the picnic table or in Clark's room
       Object.values(pages).some(p => p.open)) continue;
    if (place !== 'outside' || Math.random() < .7) await blackout(); else await visitor();
  }
}
setInterval(() => { if (Math.random() < .5) { const t = `${Math.random()*9|0}.${Math.random()*9|0}${Math.random()*9|0}`; $('juice').textContent = t.slice(-2); const flags = $$('.flag'), show = f => flags.forEach((el, i) => { el.textContent = f(i); }); show(() => Math.random() * 10 | 0); setTimeout(() => { $('juice').textContent = '??'; show(() => '?'); }, 250); } }, 3000);
for (let i = 0; i < 150; i++) {
  const s = document.createElement('div'), z = Math.random() < .9 ? rand(1, 2) : rand(2, 3); s.className = 'star';
  s.style.cssText = `left:${rand(0,1280)}px;top:${rand(0,380)}px;width:${z}px;height:${z}px;opacity:var(--o);--o:${rand(.3,.95)};--d:${rand(2,6)}s;--dl:-${rand(0,6)}s`; $('stars').append(s); $('stars2').append(s.cloneNode());
}
[290, 450, 610].forEach((x, k) => { for (let i = 0; i < 3; i++) {
  const m = document.createElement('div'); m.className = 'moth light L' + (k + 1); m.style.cssText = `left:${x}px;top:${rand(296,306)}px;--r:${rand(10,26)}px;--t:${rand(1.2,2.6)}s;--dl:-${rand(0,3)}s`; $('moths').append(m);
} });

addEventListener('resize', fit);
fit(); tick(); route();
if (q.get('scare') !== 'off') scares();
}
