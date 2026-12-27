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
  playlist: 'https://open.spotify.com/playlist/24F3w2DXnbxGPdC1uh0NXX', // the button on the jukebox
};
const TWITCH_CHANNEL = 'schizojuice';
const WALL = 8; // how many magazines fit on the rack in the room
const VOLUME = .45;
const SCARE = [240, 720], SCARE_3AM = [22, 55]; // seconds between scary events
const TIMES = { // from this hour on
  break:   { from: 6,  cam: 'CAM 02 · FRONT DOOR',  slogan: 'CLERK ON BREAK  ·  PLEASE WAIT', sign: 'OPEN' },
  closing: { from: 17, cam: 'CAM 04 · EXIT',        slogan: 'NOW CLOSING  ·  COME BACK NEVER', sign: 'CLOSED' },
  open:    { from: 21, cam: 'CAM 03 · PUMP ISLAND', slogan: 'OPEN 24 HRS*  ·  *3AM ONLY', sign: 'OPEN' },
};
// ~~crossed out~~ is the part Clark didn't mean to say
const CLARK = {
  hello: ["Welcome to Gas-N-Go! ~~Don't drink the juice.~~"],
  again: ["Welcome to- Oh, it's you again. You don't remember last time, do you?"], // instead of hello, if he has greeted you on an earlier visit
  chat: [
    "Find everything okay? ~~It found you.~~",
    "Restrooms are around back! ~~Stall 1 is taken. Stall 1 is always taken.~~",
    "Pump 3 will be fixed any day now! ~~It isn't broken.~~",
    "Can I interest you in a capsule? ~~One of them blinked.~~",
    "Lovely weather we're having! ~~I haven't been outside.~~",
    "Take your time, no rush! ~~The door only looks unlocked.~~",
    "If you need anything, just ring the bell! ~~I can hear it at home.~~",
    "We're hiring! ~~You already signed.~~",
    "Lost something? Check the box! ~~We have so many M's.~~",
    "There's something new on the rack! ~~You're in it.~~",
    "I used to be a mechanic! ~~I fixed something I shouldn't have.~~",
    "Car trouble? I used to be a mechanic! ~~That's not an engine you're hearing.~~",
    "I love working here! ~~I don't remember starting.~~",
    "Best first day ever! ~~It's always the first day.~~",
    "They found my application! ~~It's my handwriting. I never wrote it.~~",
    "The pay is great! Every hour, every day! ~~I don't know who's paying me.~~",
    "Paid in full, right on time! ~~The envelope is always warm. Nobody brings it.~~",
    "I get paid for 23 hours a day! ~~The lunch break is required. They were very clear about the lunch break.~~",
    "I make $8.50 an hour! ~~I'm a millionaire.~~",
    "Employee of the month every month for the last 23 years! ~~Except the first one, I stopped trying to run.~~",
    "I have great dental! ~~They keep the teeth in the back room.~~",
    "No employee discount! ~~I've paid for the same juice every day. It's always the same one.~~",
  ],
  familiar: ["You look familiar! ~~You're on the camera a lot.~~"], // only if you've been here before: the first thing he says when you talk to him, then mixed in with chat
  break: ["I'm on my break, but sure! ~~It's been a very long five minutes.~~", "Be right with you! ~~I live under here.~~", "Ding ding! That's me! ~~Please stop.~~"],
  night: ["You're up late! ~~So is he.~~", "It's 3 AM, so we're officially open! ~~The back room is too.~~"],
  bells: ["I'm right here! ~~I've always been right here.~~", "Yes, hello! ~~It echoes in the back room.~~"],
  trash: ["Sorry, I was just taking out the trash! ~~I don't remember throwing anything away.~~"], // for the bell, on break or not
  turned: ["You turned around! ~~It's on the sign. Rule 4.~~"],
  chair: ["Have a seat! ~~It's still warm.~~", "Comfy, right? ~~It gets attached to people.~~"],
  booth: ["Sit anywhere you like! ~~Not that one.~~", "Your server will be right with you! ~~She left in 1987.~~"],
  reserved: ["Sorry, that booth is reserved! ~~He's early.~~", "That one's taken! ~~You just can't see it yet.~~"],
  rush: ["Coming, coming! ~~I work this side too.~~", "Welcome to the diner! ~~Please pretend I wasn't just over there.~~", "Table for one? ~~Or are you both eating?~~", "Hi! Sorry! I ran! ~~Something ran with me.~~"],
  change: ["Sorry, had to change! ~~The uniform didn't want to let go.~~", "New side, new outfit! ~~Same Clark. I checked.~~", "Do I look okay? I changed in the hallway! ~~We don't have a hallway.~~", "Ta-da! Four seconds flat! ~~Please don't ask where the hat goes.~~"],
  rushbreak: ["I was on my break! ~~I'm always on my break. I'm always here.~~", "Hi! Welcome! ~~Those were my five minutes.~~"],
  full: ["The rack is full! ~~I keep the old ones in the back. Something is reading them.~~", "We're out of room on the rack! ~~He's asking when the next one is out.~~", "Another magazine? Where do I put it? ~~I'm running out of back room.~~"],
  coffee: ["Refills are free! ~~The first cup isn't.~~", "Fresh pot! ~~Same coffee.~~"],
  order: ["Order up! ~~Nobody ordered.~~", "Compliments to the chef! ~~We don't have a chef.~~"],
  games: ["Oh, you found the game room! ~~The high score is just his name. Over and over.~~"],
  cushion: ["There's something between the cushions! ~~It wants to be read.~~"],
  floor: ["Careful, wet floor! ~~It's juice. It's warm.~~"],
  locked: ["That's just storage! ~~It opens at 3.~~", "Employees only, sorry! ~~Come back when you can't sleep.~~"],
  sip: ["Oh! You drank it! ~~I'll get the form.~~", "How is it? ~~Don't answer. It can hear.~~", "Refreshing, right? ~~Nobody knows what it is.~~"],
  clock: ["That clock is always right! ~~It's the days that are wrong.~~", "Is it that late already? ~~It's been that late for a while.~~", "Almost time for my lunch break! ~~It watches me too.~~", "What, can't read the time? ~~Don't worry, it whispers the time.~~"],
  pump2: ["Pump 2 is ready when you are! ~~Where's your car?~~"],
  pump3: ["Pump 3 is out of order. Sorry! ~~Do not hang up the nozzle.~~"],
  sign: ["Today's juice price is a surprise! ~~It depends who's asking.~~"],
};
// name, price, drawing (bag, can, box, jug, tree or torch), color, what Clark says
const GOODS = {
  snacks: [
    ['Static Chips', '1.56', 'bag', '#8be03a', "Party size! ~~They crunch back.~~"],
    ['Vague Jerky', '4.99', 'bag', '#b8612a', "Made with 100% real! ~~That's all it says.~~"],
    ['Sour Eyes', '2.22', 'bag', '#a56be0', "A classic gummy! ~~Don't open the bag in the dark.~~"],
    ['Donut Holes', '0.00', 'box', '#ff9ec7', "Just the holes! ~~The box is very light and very deep.~~"],
    ['Beans, Allegedly', '0.89', 'can', '#5cc9e2', "Good source of beans! ~~Allegedly.~~"],
    ['Cream of What', '1.13', 'can', '#e8556f', "Just add water! ~~Then step back.~~"],
    ['Gas Station Sushi', '3.00', 'box', '#6abf2a', "Made fresh today! ~~It didn't say which today.~~"],
    ['Frozen Burrito', '3.33', 'box', '#f2d43a', "Still cold in the middle! ~~We've never found the middle.~~"],
  ],
  supplies: [
    ['Air Freshener', '2.49', 'tree', '#6abf2a', "New Fog scent! ~~It was already in your car.~~"],
    ['Flashlight', '7.99', 'torch', '#d8182e', "Batteries included! ~~Aim it at the ground, please.~~"],
    ['Road Map', '5.00', 'box', '#ffc996', "Shows every road in the state! ~~They all end here.~~"],
    ['Wiper Fluid', '3.75', 'jug', '#5cc9e2', "Streak free! ~~The handprints are on the inside.~~"],
    ['Motor Oil', '6.66', 'jug', '#4a4357', "Keeps things running! ~~Even the things you turned off.~~"],
    ['Lost Key', '0.25', 'box', '#c9c6bc', "Might be yours! ~~It fits your front door.~~"],
    ['Spare Shadow', '9.99', 'box', '#7a3cc9', "In case you lose yours! ~~You did.~~"],
    ['Canned Quiet', '4.00', 'can', '#eafcff', "For long drives! ~~Do not open near Clark. He'll hear it.~~"],
  ],
};
const STALLS = ["You knock on stall 1. Someone says \"occupied.\" ~~It's been occupied since we opened.~~", "You knock on stall 2. ~~It knocks back.~~", "Stall 3 is free! ~~It was free.~~"];
const FOG = ['HELLO', 'NICE HAIR', 'STAY A WHILE', 'USE SOAP', 'WRONG SHOWER', 'I CAN SEE U'];
const WASH = [
  "One clean sock! ~~You came in with none.~~", "Fresh and warm! ~~It's still breathing.~~", "A Gas-N-Go uniform in your size! ~~Your shift starts at 3.~~",
  "Your clothes came out great! ~~These aren't your clothes.~~", "Four quarters! ~~You're being paid to leave.~~", "It's empty. ~~It wasn't before.~~",
];
// name, price, -, -, what the diner says
const MENU = [
  ['Bottomless Coffee', '1.00', 0, 0, "It really is bottomless! ~~We dropped a spoon in. We're still waiting.~~"],
  ['Pancakes (Stack of 7)', '7.77', 0, 0, "Seven pancakes! ~~Please count them again.~~"],
  ['Eggs, Looking at You', '4.04', 0, 0, "Two eggs, sunny side up! ~~They blink when you do.~~"],
  ['Grilled Cheese', '3.50', 0, 0, "Grilled cheese! ~~It's smiling. We didn't do that.~~"],
  ['Soup of Yesterday', '2.22', 0, 0, "One soup! ~~You liked it yesterday.~~"],
  ['Pie of the Day', '3.14', 0, 0, "Cherry, probably! ~~Don't ask which day.~~"],
  ['Hot Juice', '?.??', 0, 0, "Juice, but hot! ~~It was already warm.~~"],
  ['The Usual', '0.00', 0, 0, "The usual, coming up! ~~You've never been here. He remembers your order.~~"],
];
// the lost and found: name, what the box says, drawing (80 x 100)
const LOST = [
  ['One Glove', "Left hand only! ~~The hand is in the other box.~~", '<path d="M20 96V60L10 44Q8 34 18 38L26 48V16Q31 8 36 16V42V10Q42 2 47 10V42V14Q53 7 58 15V44V24Q64 18 68 26V62Q68 78 60 96Z" fill="#5865c9"/><path d="M18 82H62"/>'],
  ['Umbrella', "Still wet! ~~It hasn't rained since we opened.~~", '<path d="M40 14V82Q40 94 52 92" fill="none"/><path d="M4 50Q10 14 40 12T76 50Q64 40 58 50Q48 40 40 50Q30 40 22 50Q14 40 4 50Z" fill="#d8182e"/>'],
  ['Phone', "37 missed calls! ~~All from you. All from tomorrow.~~", '<rect x="20" y="8" width="40" height="84" rx="7" fill="#1d1d28"/><rect x="25" y="18" width="30" height="58" fill="#5cc9e2"/><circle cx="40" cy="84" r="3" fill="#fff"/>'],
  ['Teeth', "Somebody must be missing these! ~~They were smiling when we found them.~~", '<path d="M8 34Q40 6 72 34V50H8Z" fill="#ff9ec7"/><path d="M8 62H72V74Q40 100 8 74Z" fill="#ff9ec7"/><path d="M14 40H66V52H14ZM14 60H66V71H14ZM27 40V52M40 40V52M53 40V52M27 60V71M40 60V71M53 60V71" fill="#fff"/>'],
  ['Photo of You', "Nice picture! ~~Taken today. From behind.~~", '<rect x="8" y="10" width="64" height="80" fill="#fffdf0"/><rect x="14" y="16" width="52" height="54" fill="#7d93a8"/><path d="M24 70Q24 48 40 48T56 70Z" fill="#1d0f2e"/><circle cx="40" cy="38" r="10" fill="#1d0f2e"/>'],
  ['Left Shoe', "Size 9! ~~It walked in by itself.~~", '<path d="M10 30H38L44 52Q72 58 74 76V84H10Z" fill="#7a3cc9"/><path d="M8 84H76V92H8Z" fill="#fff"/><path d="M36 42L46 38M40 52L50 47"/>'],
  ['Name Tag', "It has your name on it! ~~It didn't this morning.~~", '<rect x="4" y="26" width="72" height="50" rx="6" fill="#fff"/><path d="M4 42V32Q4 26 10 26H70Q76 26 76 32V42Z" fill="#d8182e"/><path d="M16 60H64"/>'],
  ['Bottom of the Box', "There's nothing down there! ~~It says hi.~~", '<path d="M4 18H76L68 94H12Z" fill="#140a08"/><g class="low-eyes" stroke="none"><circle cx="31" cy="58" r="6" fill="#fff"/><circle cx="50" cy="58" r="6" fill="#fff"/></g>'],
];
const DIET = '125mg, half ';
const NOTES = {
  static: "The one that started it all. ~~We never found out what.~~",
  lemon: "Bright and sunny! ~~The hallway keeps going.~~",
  apple: "An apple a day keeps the doctor away! ~~And everyone else.~~",
  cranberry: "A holiday favorite! ~~The bog wants the bottle back.~~",
  melon: "Aged in our very own basement! ~~We don't have a basement.~~",
  peach: "Sweet, soft, and thinking about you! ~~It knows your schedule.~~",
  elderberry: "Rich in antioxidants! ~~And in eyes.~~",
  punch: "Tastes like summer vacation! ~~There's no way out of the pool.~~",
};
/* ==================== */
const $ = id => document.getElementById(id), $$ = s => [...document.querySelectorAll(s)];
const q = new URLSearchParams(location.search);
const rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const wait = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body, scene = $('scene'), room = $('room'), aisles = $('aisles');
const load = (k, or) => { try { return JSON.parse(localStorage.getItem('gng-' + k)) ?? or; } catch { return or; } };
const save = (k, v) => { try { localStorage.setItem('gng-' + k, JSON.stringify(v)); } catch {} };
const escape = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const crossed = t => escape(t).replace(/~~(.+?)~~/g, '<s>$1</s>');

/* ---------- sound: starts with the first click, because browsers insist ---------- */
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
const hearFrom = where => { juke?.hear(...(where === 'diner' ? [4200, 1] : where === 'outside' ? [320, .4] : [900, .55])); if (muffle) muffle.frequency.setTargetAtTime(where !== 'outside' ? 260 : 18000, ctx.currentTime, .15); };
const showMute = () => { $('mute').textContent = 'Sound: ' + (muted ? 'off' : 'on'); $('mute').setAttribute('aria-pressed', muted); };
$('mute').onclick = () => { muted = !muted; save('muted', muted); showMute(); if (muted) ctx?.suspend(); else wake(); };
showMute();
for (const type of ['pointerup', 'keydown']) addEventListener(type, e => { if (e.target.id !== 'mute') wake(); }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) ctx?.suspend(); else if (ctx) wake(); });

/* ---------- fit: fills the height, and scrolls sideways where the screen is too narrow ---------- */
function fit() {
  const h = innerHeight / 720, s = Math.max(h, Math.min(innerWidth / 1280, h * 1.18));
  for (const [el, box] of [[scene, $('view-out')], [room, $('view-in')], [aisles, $('view-aisles')], [$('corner'), $('view-corner')], [$('diner'), $('view-diner')], [$('games'), $('view-games')]]) {
    el.parentNode.style.width = 1280 * s + 'px';
    el.style.transform = `translateY(${(innerHeight - 720 * s) / 2}px) scale(${s})`;
    box.dataset.scale = s;
  }
  body.classList.toggle('canswipe', 1280 * s > innerWidth * 1.15);
}
function lookAt(box, x) { box.scrollLeft = x * box.dataset.scale - innerWidth / 2; }
for (const box of $$('.view')) box.addEventListener('wheel', e => { if (!e.deltaX) box.scrollLeft += e.deltaY; }, { passive: true });

/* ---------- the clock, which runs everything ---------- */
const SPEED = parseFloat(q.get('speed')) || 1, began = Date.now(), start = new Date();
const asked = (q.get('time') || '').match(/^(\d{1,2}):(\d\d)$/);
if (asked) start.setHours(+asked[1], +asked[2], 0, 0);
const theTime = () => new Date(+start + (Date.now() - began) * SPEED);
const pad = n => String(n).padStart(2, '0');
const clockText = d => `${pad(d.getHours() % 12 || 12)}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${d.getHours() < 12 ? 'AM' : 'PM'}`;
const dateText = d => `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${String(d.getFullYear()).slice(2)}`;
const isThree = () => theTime().getHours() === 3;
const CLARKS = [$('clark'), $('clark2')];
let shown = '', painted = -1;
function setCam() { $('cam').textContent = TIMES[shown].cam; }
let slips = []; // how many seconds the wall clock's second hand is behind; now and then it ticks backward, then catches up
function turnHands(now) {
  const turn = (id, angle) => $(id).setAttribute('transform', `rotate(${angle} 60 60)`), m = now.getMinutes();
  if (!slips.length && !calm && Math.random() < 1 / 45) slips = [3, 5, 2];
  turn('hourhand', now.getHours() % 12 * 30 + m / 2); turn('minutehand', m * 6); turn('secondhand', (now.getSeconds() - (slips.shift() || 0)) * 6);
}
function tick() {
  const now = theTime(), h = now.getHours(), minute = h * 60 + now.getMinutes();
  $('clock').textContent = `${dateText(now)} ${clockText(now)}`;
  turnHands(now);
  if (minute !== painted) {
    $('wallclock').setAttribute('aria-label', `Wall clock: ${now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`);
    painted = minute; const day = paintSky(minute / 60);
    document.documentElement.style.setProperty('--gloom', (.2 * (1 - day)).toFixed(3));
    body.classList.toggle('at3', h === 3);
  }
  const name = h >= 21 || h < 6 ? 'open' : h < 17 ? 'break' : 'closing';
  if (name !== shown) {
    shown = name;
    scene.classList.remove(...Object.keys(TIMES).map(t => 't-' + t)); scene.classList.add('t-' + name); // not just "open": that's the neon sign's class
    $('slogan').textContent = TIMES[name].slogan; $('open').textContent = $('flip1').textContent = TIMES[name].sign;
    room.classList.toggle('onbreak', name === 'break');
    if (!talking) $('clark').classList.toggle('up', name !== 'break');
    setCam();
  }
  setTimeout(tick, SPEED === 1 ? 1005 - now.getMilliseconds() : 50);
}

/* ---------- Clark ---------- */
let talking = 0, hush, last = '';
async function say(lines) {
  const id = ++talking; clearTimeout(hush);
  let text; do text = pick(lines); while (lines.length > 1 && text === last); last = text;
  $('who').textContent = place === 'inside' || place === 'diner' ? 'Clark' : 'Clark, over the speaker';
  for (const c of CLARKS) c.classList.add('up', 'talking');
  $('words').innerHTML = crossed(text); $('speech').hidden = false;
  play('whisper', .3, Math.min(34, text.length / 2));
  await wait(1500); if (id !== talking) return;
  for (const c of CLARKS) c.classList.remove('talking');
  hush = setTimeout(() => { talking = 0; $('speech').hidden = true; $('clark').classList.toggle('up', shown !== 'break'); }, 2200 + text.length * 45);
}
let recognized = false;
for (const c of CLARKS) c.onclick = () => {
  if (isThree()) return say(CLARK.night);
  if (visits.count < 2) return say(CLARK.chat);
  if (!recognized) { recognized = true; return say(CLARK.familiar); }
  say([...CLARK.chat, ...CLARK.familiar]);
};
$('bell').onclick = () => { play('bell'); say([...(shown === 'break' ? CLARK.break : CLARK.bells), ...CLARK.trash]); };
$('wallclock').onclick = () => say(CLARK.clock);
$('wetfloor').onclick = () => say(CLARK.floor);
$('pump2').onclick = async () => {
  say(CLARK.pump2); const screen = $('pump2').firstElementChild;
  for (let i = 0; i < 26; i++) { screen.textContent = (i * .2664).toFixed(2); await wait(60); }
  screen.textContent = '6.66'; await wait(2500); screen.textContent = '0.00';
};
$('pump3').onclick = () => say(CLARK.pump3);
$('pricesign').onclick = () => say(CLARK.sign);
addEventListener('pointermove', e => {
  for (const c of CLARKS) {
    const r = c.getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - r.height / 2, d = Math.hypot(x, y) || 1;
    c.querySelector('.pupils').style.transform = `translate(${x / d * 8}px,${y / d * 8}px)`;
  }
  body.style.setProperty('--lx', (e.clientX / innerWidth * 2 - 1).toFixed(2));
});

/* ---------- places and pages ---------- */
let place = 'outside', moving = false, greeted = false;
const pages = Object.fromEntries($$('.page').map(p => [p.dataset.page, p]));
const home = () => pages.read.open ? '#/rack' : place === 'outside' ? '#/' : '#/' + place;
const VIEWS = { outside: 'view-out', inside: 'view-in', aisles: 'view-aisles', corner: 'view-corner', diner: 'view-diner', games: 'view-games' };
const SIDES = ['inside', 'corner', 'aisles', 'diner']; // the four sides of the store, turning right
const SIDE_OF = { snacks: 'aisles', supplies: 'aisles', restroom: 'aisles', shower: 'aisles', laundry: 'aisles', rack: 'corner', read: 'corner', jukebox: 'diner', menu: 'diner', damage: 'games', health: 'games', warframe: 'games', killer: 'games' }; // the other pages are at the counter
const sideAt = steps => place === 'games' ? '#/corner' : '#/' + SIDES[(Math.max(0, SIDES.indexOf(place)) + steps) % 4];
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
    await wait(calm ? 0 : 450); if (!here()) return;
    me.classList.add('here'); if (!calm) { me.classList.add('rushing'); steps(7, 1, .5); await wait(1150); if (!here()) return; me.classList.remove('rushing'); }
    if (!busy()) say([...(shown === 'break' ? CLARK.rushbreak : CLARK.rush), ...CLARK.change]);
  } else if (where === 'inside' && from === 'diner' && shown !== 'break' && !calm) {
    $('clark').classList.remove('up'); steps(5, -1, .3); await wait(750); if (here()) $('clark').classList.add('up');
  } else if (where === 'games' && !played) {
    played = true; await wait(800); if (here() && !busy()) say(CLARK.games);
  } else if (where === 'corner' && !complained) {
    const posts = onRack(await rack); await wait(700); if (here() && posts.length >= WALL && !busy()) { complained = true; say(CLARK.full); }
  }
}
function show(where) {
  rush(where, place); place = where;
  for (const [name, id] of Object.entries(VIEWS)) $(id).hidden = name !== where;
  body.classList.toggle('inside', where !== 'outside'); $('turnright').href = sideAt(1); $('turn').href = sideAt(2); $('turnleft').href = sideAt(3);
  body.classList.toggle('gaming', where === 'games'); $('turn').textContent = where === 'games' ? '‹ Leave the game room' : '↻ Turn around';
  $('speech').hidden = true; fit(); hearFrom(where);
  lookAt($(VIEWS[where]), { outside: 860, inside: 780, aisles: 640, corner: innerWidth < 900 ? 512 : 640, diner: innerWidth < 900 ? 1020 : 640, games: innerWidth < 900 ? 560 : 640 }[where]);
}
async function walk(where) {
  if (moving) return; moving = true;
  if (where !== 'outside' && place !== 'outside') return turn(where);
  if (where !== 'outside' && !calm) { scene.classList.add('entering'); await wait(520); }
  play('chime'); $('wipe').classList.add('on'); await wait(380);
  scene.classList.remove('entering'); show(where); $('wipe').classList.remove('on'); moving = false;
  route(); // in case the address changed on the way
  if (where === 'inside' && !greeted && shown !== 'break') { greeted = true; await wait(500); if (place === 'inside' && !Object.values(pages).some(p => p.open)) { say(load('met', false) ? CLARK.again : CLARK.hello); save('met', true); } }
}
let turned = false;
async function turn(where) {
  const from = $(VIEWS[place]), to = $(VIEWS[where]);
  for (const at of [0, .16]) if (ctx) setTimeout(() => play('step', .5, 0), at * 1000);
  body.style.setProperty('--way', (SIDES.indexOf(where) - SIDES.indexOf(place) + 4) % 4 === 3 ? -1 : 1);
  from.classList.add('away'); await wait(210);
  to.classList.add('coming'); show(where); from.classList.remove('away'); to.offsetWidth; to.classList.remove('coming');
  moving = false; route();
  if (where === 'aisles' && !turned) { turned = true; await wait(600); if (place === 'aisles' && !Object.values(pages).some(p => p.open)) say(CLARK.turned); }
}
let first = true;
function route() {
  const [name, issue] = location.hash.replace(/^#\/?/, '').split('/'), page = Object.hasOwn(pages, name) ? pages[name] : null, arriving = first; first = false;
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
  const where = Object.hasOwn(VIEWS, name) ? name : 'outside';
  if (arriving) show(where); else if (where !== place) walk(where);
}
addEventListener('hashchange', route);
addEventListener('keydown', e => {
  const steps = { ArrowRight: 1, ArrowLeft: 3 }[e.key];
  if (steps && !e.altKey && !e.ctrlKey && !e.metaKey && place !== 'outside' && !moving && !Object.values(pages).some(p => p.open)) { e.preventDefault(); location.hash = sideAt(steps); }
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
$('coolerstock').innerHTML = [0, 1, 2, 3].map(row => `<rect x="22" y="${130 + row * 72}" width="180" height="6" fill="#1d0f2e"/>` + [0, 1, 2, 3, 4].map(i => {
  const f = FLAVORS[ORDER[(row * 5 + i) % 8]], x = 28 + i * 33, y = 80 + row * 72;
  if (f === FLAVORS.static) return `<g transform="translate(${x} ${y})" stroke="#1d0f2e" stroke-width="2.5" stroke-linejoin="round"><path d="M22 10L28 6V42L22 50Z" fill="${f.c3}"/><path d="M0 10L4 0H26L22 10Z" fill="${f.ctop}"/><path d="M22 10L26 0L28 6Z" fill="${f.c3}"/><path d="M4 0V-6H26V0Z" fill="${f.c1}"/><rect y="10" width="22" height="40" fill="${f.c2}"/><rect y="14" width="22" height="9" fill="#1d0f2e"/><ellipse cx="11" cy="34" rx="7" ry="4.5" fill="#fff" stroke-width="2"/><circle cx="11" cy="34" r="2" fill="#1d0f2e" stroke="none"/></g>`;
  return `<g transform="translate(${x} ${y})" stroke="#1d0f2e" stroke-width="2.5"><path d="M0 8L6 0H28L22 8Z" fill="${f.ctop}"/><path d="M22 8L28 0V42L22 50Z" fill="${f.c3}"/><rect y="8" width="22" height="42" fill="${f.c2}"/><rect y="13" width="22" height="9" fill="#1d0f2e"/><ellipse cx="11" cy="33" rx="7" ry="4.5" fill="#fff" stroke-width="2"/><circle cx="11" cy="33" r="2" fill="#1d0f2e" stroke="none"/></g>`;
}).join('')).join('');
stock(); $('photo').append(gable());
$('sip').onclick = async () => {
  play('whisper', 0, 30); const p = $('pedestal'); p.classList.add('sipping'); $('f-note').innerHTML = crossed(pick(CLARK.sip)); await wait(750); p.classList.remove('sipping');
};

/* ---------- TV ---------- */
function snow(canvas) {
  const c = canvas.getContext('2d'), img = c.createImageData(canvas.width, canvas.height), d = img.data;
  for (let i = 0; i < d.length; i += 4) { d[i] = d[i+1] = d[i+2] = Math.random() * 255; d[i+3] = 255; } c.putImageData(img, 0, 0);
}
function paintSnow() { if (place === 'outside') snow($('noise')); if (place === 'inside') snow($('minitv')); if (pages.tv.open) snow($('bigtv')); }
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

/* ---------- the aisles: what you pick up goes on the receipt ---------- */
function drawing([name, , kind, c]) { // 80 x 100
  const words = name.replace(',', '').split(' '), light = ['#eafcff', '#f2d43a', '#c9c6bc', '#ffc996', '#8be03a', '#ff9ec7', '#5cc9e2', '#6abf2a'].includes(c), ink = light ? '#1d0f2e' : '#fff';
  const label = (y, fill = ink) => words.map((w, i) => `<text x="40" y="${y + (i - (words.length - 1) / 2) * 17}" text-anchor="middle" font-size="${w.length > 8 ? 15 : 18}" fill="${fill}" stroke="none">${w}</text>`).join('');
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
      note.innerHTML = has ? crossed(`You put the ${g[0]} back. ~~It was closer to you a second ago.~~`) : crossed(g[4]);
    };
    return b;
  }));
  const n = Object.keys(GOODS).indexOf(aisle) + 1;
  $('shelf-' + aisle).innerHTML = `<rect x="24" y="4" width="200" height="62" fill="#3f7314" stroke="#1d0f2e" stroke-width="5"/><text x="124" y="32" text-anchor="middle" font-size="30" fill="#f4ffe6">AISLE ${n}</text><text x="124" y="56" text-anchor="middle" font-size="22" fill="#c8ff7a">${n === 1 ? 'SNACKS' : 'ROAD SUPPLIES'}</text>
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

/* ---------- restroom, showers, laundry ---------- */
let glances = 0;
$('mirror').onclick = async () => {
  const seen = ++glances % 3 === 0; $('mirror').classList.toggle('seen', seen);
  $('restnote').innerHTML = crossed(seen ? "Looking good! ~~Both of you.~~" : pick(["You look tired. ~~You looked tired last time, too.~~", "Just you. ~~Probably.~~"]));
  if (seen) { play('breath', .4); await wait(1400); $('mirror').classList.remove('seen'); }
};
$('faucet').onclick = () => {
  const on = $('faucet').getAttribute('aria-pressed') !== 'true'; $('faucet').setAttribute('aria-pressed', on);
  $('restnote').innerHTML = crossed(on ? "That's not water. ~~That's Original Static.~~" : "Clean hands! ~~Sticky hands.~~");
};
for (const b of $$('[data-stall]')) {
  b.setAttribute('aria-label', 'Stall ' + (+b.dataset.stall + 1));
  b.onclick = async () => {
    const n = +b.dataset.stall; $('restnote').innerHTML = crossed(STALLS[n]);
    if (n === 2) { b.classList.add('ajar2'); play('whisper', .3, 20); await wait(1900); b.classList.remove('ajar2'); return; }
    play('step', .8, 0); await wait(200); play('step', .8, 0);
    if (n === 1) { await wait(900); play('step', 1, .4); await wait(200); play('step', 1, .4); }
  };
}
let number = 46;
$('ticket').onclick = async () => {
  $('ticket').disabled = true; number++; $('shownote').textContent = `You're number ${number}. Please wait.`; await wait(1500);
  play('bell'); $('serving').textContent = number; $('shownote').innerHTML = crossed("Shower 3 is ready for you! ~~We have two showers.~~");
  $('ticket').hidden = true; $('ticket').disabled = false; $('water').hidden = false;
};
function water(on) { $('cubicle').classList.toggle('running', on); $('water').textContent = on ? 'Turn it off' : 'Turn on the water'; }
$('water').onclick = () => {
  const on = !$('cubicle').classList.contains('running');
  if (on) { $('fogtext').textContent = pick(FOG); play('breath', 0); $('shownote').innerHTML = crossed("Nice and hot! ~~Don't read the glass.~~"); }
  else $('shownote').innerHTML = crossed("All clean! ~~The towel was already wet.~~");
  water(on);
};
for (const b of $$('.machines .washer')) b.onclick = async () => {
  if (b.classList.contains('spinning')) return;
  b.classList.add('spinning'); $('washnote').textContent = 'Washing…'; for (let i = 0; i < 5; i++) { play('step', .45, 0); await wait(460); }
  b.classList.remove('spinning'); play('bell'); $('washnote').innerHTML = crossed(b.classList.contains('w2') && Math.random() < .5 ? "Machine 2 is in use! ~~By whoever's in it.~~" : pick(WASH));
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
    return `<li><a href="#/read/${safe(p.slug)}"><div class="front${pic ? ' pic' : ''}${p.adults ? ' wrapped' : ''}" style="--c:${c};--on:${on}${pic ? `;background-image:url('${p.folder}/${p.cover}')` : ''}"><b>${safe(p.title)}</b>${p.adults ? '<i>18+</i>' : pic ? '' : EYE}<span>${safe(p.kind || 'Gas-N-Go')}${p.part ? ', part ' + +p.part : ''}</span>${p.folder === 'drafts' ? '<span class="stamp">DRAFT</span>' : ''}</div><small>${safe(dated(p))}</small>${styled(p.blurb || '', p.folder)}</a></li>`;
  }).join('');
  $('racknote').innerHTML = posts.length ? '' : crossed(rackBroken ? "The rack is stuck. Try again in a minute! ~~Something is holding it.~~" : "Sold out! New issues are on the way. ~~Someone took every copy.~~");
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
  if (text === undefined) { $('t-read').textContent = 'This page was torn out'; $('readtext').innerHTML = `<p>${crossed("We don't have that issue. ~~We used to.~~")}</p>`; $('readnav').innerHTML = back; return; }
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
  const front = (p, i) => { const [c, on] = coverOf(p); return `<g transform="translate(${30 + i % 4 * 108} ${76 + (i / 4 | 0) * 162})"><rect width="96" height="128" fill="${c}" stroke="#1d0f2e" stroke-width="4"/>${lines(p.title).map((l, n) => `<text x="9" y="${23 + n * 17}" font-size="19" fill="${on}">${safe(l)}</text>`).join('')}</g>`; };
  const wire = y => `<rect x="10" y="${y}" width="460" height="34" fill="#c9c6bc" stroke="#1d0f2e" stroke-width="5"/><path d="M14 ${y + 17}H466" stroke="#77727f" stroke-width="4"/>`;
  $('bigrack').innerHTML = `<path d="M34 380V410M446 380V410" stroke="#1d0f2e" stroke-width="13"/><rect x="5" y="30" width="470" height="362" fill="#6b5f7d" stroke="#1d0f2e" stroke-width="7"/>${posts.length ? '' : '<text x="240" y="150" text-anchor="middle" font-size="38" fill="#fff">SOLD OUT</text>'}${posts.slice(0, 4).map(front).join('')}${wire(186)}${posts.slice(4, WALL).map((p, i) => front(p, i + 4)).join('')}${wire(348)}<rect x="5" y="5" width="470" height="52" fill="#f2d43a" stroke="#1d0f2e" stroke-width="6"/><text x="240" y="43" text-anchor="middle" font-size="40" letter-spacing="3" fill="#1d0f2e">MAGAZINES</text>`;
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
    $('ordernote').innerHTML = crossed(has ? `No ${g[0]}, got it! ~~It's already on the table.~~` : g[4]);
  };
  return b;
}));
pressed();
$('spin').addEventListener('click', () => juke?.stop()); // so two songs don't play at once
$('songs').append(...Jukebox.SONGS.map((s, i) => {
  const b = document.createElement('button'), code = document.createElement('b'), text = document.createElement('span'), by = document.createElement('small');
  code.textContent = s.code; text.textContent = s.name || '(no label)'; by.textContent = s.by || '???'; text.append(by); b.append(code, text);
  b.onclick = () => {
    if (!juke || muted) { $('jukenote').innerHTML = crossed("The sound is off, so it's just spinning. ~~He can still hear it.~~"); return; }
    if (juke.song === i) juke.stop(); else { juke.slowly(isThree()); play('blink', 0); juke.play(i); }
  };
  return b;
}));
function nowPlaying(n) {
  body.classList.toggle('jukeon', n >= 0); $('jukestop').hidden = n < 0;
  [...$('songs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  const s = Jukebox.SONGS[n];
  $('jukenote').innerHTML = crossed(!s ? "Songs are free tonight! ~~Someone put in a lot of quarters.~~" : s.secret ? "Now playing: ~~don't look at the booth.~~" : `Now playing: ${s.name}. It keeps playing while you walk around.`);
}
$('jukestop').onclick = () => juke?.stop();
nowPlaying(-1);

/* ---------- lost and found: four of the eleven M's are yours, and the sign needs them back ---------- */
const SIGN = ['So', 'e things people left behind. ', 'ost of it is har', 'less. Only take what is yours, ', 'aybe.'], CAPS = ['m', 'M', 'm', 'm'];
let ms = 0;
$('lostsign').innerHTML = SIGN.map((t, i) => t + (CAPS[i] ? '<span class="gap" role="img" aria-label="missing letter"></span>' : '')).join('');
const mine = new Set(); while (mine.size < 4) mine.add(Math.random() * 11 | 0);
const NOT_YOURS = ["Not yours! ~~This one's still warm.~~", "That's somebody else's! ~~They're coming back for it.~~", "Not that one! ~~It's a W. It's hiding.~~", "Nope! ~~It typed something while you held it.~~"];
const FOUND = ["That's one of yours! ~~It missed you.~~", "Two! ~~Clark is pretending not to look.~~", "Three! ~~One of the others just moved.~~", "All four! Your M's are back. ~~Clark is very sorry. Clark kept a spare.~~"];
$('keys').append(...Array.from({ length: 11 }, (_, i) => {
  const b = document.createElement('button'); b.textContent = 'M'; b.setAttribute('aria-label', `M key ${i + 1}`); b.style.setProperty('--r', rand(-14, 14) + 'deg');
  b.onclick = () => {
    if (!mine.has(i)) { b.classList.add('no'); play('blink', 0); $('lostnote').innerHTML = crossed(pick(NOT_YOURS)); return; }
    const gap = $('lostsign').querySelectorAll('.gap')[ms]; gap.textContent = CAPS[ms]; gap.classList.add('back'); gap.removeAttribute('role'); gap.removeAttribute('aria-label');
    b.classList.add('yours'); b.disabled = true; $('lostnote').innerHTML = crossed(FOUND[ms++]); play('bell');
  };
  return b;
}));
$('lostnote').innerHTML = crossed("Eleven M's, and only four are yours. ~~The rest were here before the keyboard.~~");
$('lostthings').append(...LOST.map(([name, line, art], i) => {
  const b = document.createElement('button'); b.innerHTML = `<svg viewBox="0 0 80 100" aria-hidden="true"><g stroke="#1d0f2e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${art}</g></svg><span>${name}</span>`;
  b.onclick = async () => { $('lostnote').innerHTML = crossed(line); if (i < LOST.length - 1) return play('blink', 0); play('whisper', 0, 20); b.classList.add('peeking'); await wait(1500); b.classList.remove('peeking'); };
  return b;
}));

const { warframe, killer } = GameRoom({ $, crossed, play, wait, calm });

/* ---------- things that happen when a page opens ---------- */
const visits = load('visits', { first: Date.now(), count: 0 }); visits.count++; save('visits', visits);
let looks = 0;
const CLOSER = ["If you see this person, don't wave.", 'Was the photo always this close?', "If you're reading this, step back from the poster.", 'Step back.', 'Never mind. Found.'];
const opening = {
  receipt() { rung(); const d = theTime(); $('r-date').textContent = `${dateText(d)} ${clockText(d)}`; },
  capsules: collection, rack: fillRack, read: openIssue, warframe, killer,
  shower() { water(false); $('ticket').hidden = false; $('water').hidden = true; $('shownote').textContent = 'Showers are free for customers. Please take a number.'; },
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
    $('hired').textContent = new Date(visits.first).toLocaleDateString(); $('shifts').textContent = visits.count;
    $('eyes').innerHTML = Array.from({ length: 16 }, () => `<i style="left:${rand(0, 92)}%;top:${rand(4, 94)}%;scale:${rand(.5, 1.3)};animation-delay:-${rand(0, 4)}s"></i>`).join('');
    play('whisper', -.5, 34);
  },
};

/* ---------- the scary part ---------- */
const fig = $('fig'), winfig = $('winfig');
const SPOTS = [{ x: 426, y: 548, s: 1, w: 4 }, { x: 1158, y: 452, s: .24, w: 3 }, { x: 1052, y: 528, s: .82, w: 3 }, { x: 190, y: 566, s: 1.05, w: 3 }, { x: 690, y: 560, s: 1.1, w: 2 }, { x: 1210, y: 640, s: 2.4, w: 1 }]
  .flatMap(s => Array(s.w).fill(s));
const lights = off => { scene.classList.toggle('off', off); for (const r of [room, aisles, $('corner'), $('diner'), $('games')]) r.classList.toggle('dark', off); if (place === 'outside') play('lights', !off); };
async function flicker(times) { if (calm) return; for (const [i, t] of times.entries()) { lights(i % 2 === 0); await wait(t); } lights(false); }
async function blackout() {
  await flicker([90, 90, 130, 200]); lights(true); play('blackout'); await wait(rand(350, 600));
  const s = pick(SPOTS); fig.style.cssText = `left:${s.x - 22 * s.s}px;top:${s.y - 110 * s.s}px;transform:scale(${s.s})`;
  fig.classList.add('show'); $('doorfig').classList.add('show'); $('aislefig').classList.add('show'); $$('.roomfig').forEach(f => f.classList.add('show')); play('figure', place === 'inside' ? -.7 : place === 'aisles' ? .5 : s.x / 640 - 1, s.s);
  await wait(rand(1500, 2500));
  fig.classList.remove('show'); $('doorfig').classList.remove('show'); $('aislefig').classList.remove('show'); $$('.roomfig').forEach(f => f.classList.remove('show')); play('lightsBack'); lights(false);
}
async function visitor() { winfig.style.left = rand(20, 100) + 'px'; winfig.classList.add('show'); await wait(rand(1800, 3000)); winfig.classList.remove('show'); }
async function scares() {
  while (true) {
    for (let left = 1, before; left > 0; left--) {
      const three = isThree();
      if (three !== before) left = q.get('scare') === 'test' ? 5 : rand(...(three ? SCARE_3AM : SCARE)); // so 3 AM starts on time
      before = three; await wait(1000);
    }
    if (document.hidden || moving || Object.values(pages).some(p => p.open)) continue;
    if (place !== 'outside' || Math.random() < .7) await blackout(); else await visitor();
  }
}
setInterval(() => { if (Math.random() < .5) { const t = `${Math.random()*9|0}.${Math.random()*9|0}${Math.random()*9|0}`; $('juice').textContent = $('till').textContent = t; setTimeout(() => $('juice').textContent = $('till').textContent = '?.??', 250); } }, 3000);
for (let i = 0; i < 150; i++) {
  const s = document.createElement('div'), z = Math.random() < .9 ? rand(1, 2) : rand(2, 3); s.className = 'star';
  s.style.cssText = `left:${rand(0,1280)}px;top:${rand(0,380)}px;width:${z}px;height:${z}px;opacity:var(--o);--o:${rand(.3,.95)};--d:${rand(2,6)}s;--dl:-${rand(0,6)}s`; $('stars').append(s);
}
[290, 450, 610].forEach((x, k) => { for (let i = 0; i < 3; i++) {
  const m = document.createElement('div'); m.className = 'moth light L' + (k + 1); m.style.cssText = `left:${x}px;top:${rand(296,306)}px;--r:${rand(10,26)}px;--t:${rand(1.2,2.6)}s;--dl:-${rand(0,3)}s`; $('moths').append(m);
} });

addEventListener('resize', fit);
fit(); tick(); route();
if (q.get('scare') !== 'off') scares();
}
