import { Pixels } from './pixel-art.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const id = 'pink-paradise';
const path = 'assets/' + id + '/';
mkdirSync('public/' + path, { recursive: true });
mkdirSync('public/levels/' + id, { recursive: true });
const assets = {};
const pink = '#ff70ac',
  pale = '#ffd8ea',
  ink = '#67375f',
  cream = '#fff8ec';
const rainbow = ['#fa678a', '#ffc270', '#fff19a', '#93dac0', '#96c0ff', '#c6a9ec'];
function art(name, w, h, draw, n = 1) {
  const sheet = new Pixels(w * n, h);
  for (let f = 0; f < n; f++) {
    const frame = new Pixels(w, h);
    draw(frame, f);
    sheet.blit(frame, w * f, 0);
  }
  sheet.save('public/' + path + name + '.png');
  assets[name] = {
    type: n > 1 ? 'sheet' : 'image',
    src: path + name + '.png',
    ...(n > 1 ? { frameWidth: w, frameHeight: h, frameCount: n } : {}),
  };
  return sheet;
}
function arch(p, x, y, r, w = 3) {
  rainbow.forEach((c, i) => {
    const a = r - i * w;
    for (let j = 0; j <= 180; j += 2) {
      const theta = (j * Math.PI) / 180;
      p.rect(x + Math.cos(theta) * a - w / 2, y - Math.sin(theta) * a, w + 1, w + 1, c);
    }
  });
}
function cloud(p, x, y, w, c = cream) {
  p.ellipse(x, y, w, Math.round(w * 0.28), c);
  p.ellipse(x - w * 0.35, y - 4, Math.round(w * 0.48), Math.round(w * 0.3), c);
  p.ellipse(x + w * 0.22, y - 8, Math.round(w * 0.45), Math.round(w * 0.33), c);
}
function star(p, x, y, c = '#ffe68d') {
  p.poly(
    [
      [x, y - 8],
      [x + 2, y - 2],
      [x + 8, y],
      [x + 2, y + 2],
      [x, y + 8],
      [x - 2, y + 2],
      [x - 8, y],
      [x - 2, y - 2],
    ],
    c,
  );
}
function candy(p, x, y, r, c = pink) {
  p.rect(x - 1, y, 3, r * 2, cream);
  p.ellipse(x, y, r, r, ink);
  p.ellipse(x, y, r - 2, r - 2, c);
  for (let a = 0; a < 13; a += 0.1) {
    const radius = ((r - 3) * a) / 13;
    p.rect(x + Math.cos(a) * radius, y + Math.sin(a) * radius, 2, 2, pale);
  }
  p.rect(x - r / 2, y - r / 2, 3, 2, cream);
}
function rider(p, x, y, suit, hair, eye) {
  p.rect(x - 3, y + 1, 9, 13, hair);
  p.rect(x, y + 3, 7, 8, '#e7ab87');
  p.rect(x - 1, y, 9, 4, hair);
  p.dot(x + 5, y + 5, eye);
  p.rect(x - 1, y + 11, 8, 7, suit);
  p.rect(x + 2, y + 17, 4, 5, suit);
  p.rect(x + 2, y + 22, 5, 2, ink);
}
function cupcake(p, f) {
  p.ellipse(31, 35, 20, 10, ink);
  p.ellipse(31, 34, 19, 9, cream);
  p.rect(43, 22, 10, 14, cream);
  p.ellipse(51, 25, 11, 8, cream);
  p.poly(
    [
      [44, 21],
      [46, 12],
      [51, 21],
    ],
    cream,
  );
  rainbow.forEach((c, i) => {
    p.line(14, 32 + i, 2 + i, 35 + i, c, 2);
    p.line(43, 18 + i * 2, 40 - i, 30 + i, c, 2);
  });
  const a = f % 2 ? 2 : 0;
  p.rect(16 + a, 40, 4, 10, cream);
  p.rect(40 - a, 40, 4, 10, cream);
  p.rect(16 + a, 48, 5, 3, ink);
  p.rect(40 - a, 48, 5, 3, ink);
  p.rect(54, 22, 2, 3, ink);
  p.rect(57, 27, 3, 2, pink);
  rider(p, 22, 11, '#ffe49b', '#885035', '#398bc4');
  rider(p, 34, 9, '#6c8456', '#51312f', '#663926');
  p.dot(35, 21, '#344739');
  p.dot(38, 23, '#acac6b');
  if (f >= 4)
    p.poly(
      [
        [51, 18],
        [57, 8],
        [56, 20],
      ],
      '#ffcf58',
    );
}
function dog(p, f, boss = false) {
  const y = boss ? 12 : 2;
  p.ellipse(25, y + 15, 21, 8, ink);
  p.ellipse(25, y + 14, 20, 7, '#493038');
  p.ellipse(24, y + 18, 14, 3, '#ad673f');
  p.line(6, y + 14, 0, y + 7, '#7c4835', 3);
  p.rect(f % 2 ? 12 : 10, y + 18, 5, 6, '#744135');
  p.rect(f % 2 ? 32 : 34, y + 18, 5, 6, '#744135');
  p.ellipse(44, y + 10, 10, 8, '#c08352');
  p.ellipse(51, y + 13, 7, 5, '#e2a264');
  p.ellipse(40, y + 11, 4, 9, '#493038');
  p.rect(46, y + 6, 3, 4, ink);
  p.rect(55, y + 10, 3, 3, ink);
  p.rect(48, y + 15, 8, 2, ink);
  p.dot(49, y + 16, cream);
  p.dot(53, y + 16, cream);
  p.poly(
    [
      [34, y + 13],
      [42, y + 13],
      [39, y + 22],
    ],
    '#abd8f3',
  );
  if (boss) {
    p.poly(
      [
        [35, y + 4],
        [32, y - 9],
        [40, y - 5],
        [46, y - 12],
        [52, y - 5],
        [57, y - 9],
        [54, y + 4],
      ],
      '#ffc84e',
    );
    star(p, 46, y - 4, '#a8e7ff');
    p.poly(
      [
        [52, y + 7],
        [58, y - 2],
        [57, y + 8],
      ],
      '#ffe8ff',
    );
    p.line(38, y + 17, 45, y + 21, '#e488c6', 2);
  }
}
art('cupcake', 64, 52, cupcake, 6);
art('teckel', 60, 28, dog, 2);
art('boss', 60, 38, (p, f) => dog(p, f, true), 2);
art('lolly', 30, 36, (p) => candy(p, 15, 12, 12));
art('star', 24, 24, (p, f) => star(p, 12, 12, f ? '#fff5b0' : '#ffce64'), 2);
art('heart', 24, 20, (p) => {
  p.ellipse(7, 7, 6, 6, pink);
  p.ellipse(16, 7, 6, 6, pink);
  p.poly(
    [
      [1, 8],
      [22, 8],
      [12, 20],
    ],
    pink,
  );
});
art(
  'checkpoint',
  112,
  80,
  (p, f) => {
    arch(p, 56, 66, 50, 5);
    cloud(p, 18, 68, 17);
    cloud(p, 94, 68, 17);
    star(p, 56, 43, f ? '#fff6b0' : '#f6b8d7');
  },
  2,
);
art('cloud', 76, 26, (p) => {
  p.rect(0, 0, 76, 5, cream);
  cloud(p, 38, 10, 38);
  p.rect(5, 15, 65, 3, '#e8c5e0');
  cloud(p, 37, 17, 28, '#f8e6f4');
});
art('mallow', 76, 26, (p) => {
  p.rect(0, 0, 76, 24, '#cb5798');
  p.rect(2, 0, 72, 20, '#ffb2d3');
  p.rect(5, 2, 66, 4, cream);
  for (let x = 5; x < 75; x += 11) {
    p.ellipse(x, 10, 5, 5, '#ff82bb');
    p.rect(x - 2, 18, 7, 3, '#b5498a');
  }
});
art('bridge', 76, 24, (p) => rainbow.forEach((c, i) => p.rect(0, i * 4, 76, 4, c)));
art(
  'tree',
  64,
  100,
  (p, f) => {
    candy(p, 32, 31, 26, f ? '#a78be2' : pink);
    p.rect(30, 65, 4, 30, cream);
  },
  2,
);
art('sky', 480, 270, (p) => {
  for (let y = 0; y < 270; y++)
    p.rect(0, y, 480, 1, y < 90 ? '#ffaacc' : y < 175 ? '#ffc2db' : '#ffdbeb');
  arch(p, 268, 203, 113, 8);
  for (let i = 0; i < 8; i++) {
    const x = i * 68;
    cloud(p, x, 46 + ((i * 27) % 115), 24 + (i % 2) * 14, '#ffe3ef');
  }
  for (let i = 0; i < 30; i++) star(p, (i * 113) % 480, (i * 43) % 174, '#fff0c0');
});
art('mountains', 480, 270, (p) => {
  for (const [x, y, w] of [
    [315, 99, 29],
    [350, 65, 41],
    [395, 111, 24],
  ]) {
    p.rect(x, y, w, 123, '#ef97c5');
    p.rect(x + 4, y, w - 8, 123, '#ffc4df');
    p.poly(
      [
        [x - 5, y + 4],
        [x + w / 2, y - 33],
        [x + w + 5, y + 4],
      ],
      '#d965ad',
    );
    p.line(x + w / 2, y - 38, x + w / 2 + 12, y - 36, '#dc64a8', 2);
    for (let row = 0; row < 3; row++) {
      p.ellipse(x + w / 2, y + 20 + row * 18, 4, 6, '#ad619d');
    }
  }
  for (let i = 0; i < 9; i++) {
    const x = i * 61,
      y = 208 + ((i * 31) % 49);
    p.ellipse(x, y, 58, 50, '#db88ba');
    p.ellipse(x, y - 11, 49, 43, '#eea1ce');
    p.ellipse(x - 9, y - 27, 31, 19, '#ffcade');
    cloud(p, x, 252, 31);
  }
});
function panel(p, victory) {
  for (let y = 0; y < 240; y++) p.rect(0, y, 426, 1, y < 115 ? '#ffb9d8' : pale);
  arch(p, 214, 177, 142, 10);
  for (let i = 0; i < 7; i++) {
    cloud(p, i * 74, 188, 42);
    candy(p, i * 72 + 8, 137 + (i % 2) * 22, 16);
  }
  const frame = new Pixels(64, 52);
  cupcake(frame, victory ? 4 : 0);
  p.blit(frame, 99, 59, 3);
  for (let i = 0; i < 8; i++) star(p, 47 + i * 48, 35 + (i % 3) * 28);
}
art('cover', 426, 240, (p) => panel(p, false));
art('victory', 426, 240, (p) => panel(p, true));

const visual = (asset, extra = {}) => ({ asset, ...extra });
const object = (id, kind, x, y, w, h, extra = {}) => ({ id, kind, x, y, w, h, ...extra });
const objects = [];
const add = (...args) => objects.push(object(...args));
const ground = (name, x, w, asset = 'mallow') =>
  add(name, 'ground', x, 452, w, 66, { visual: visual(asset, { mode: 'tile' }) });
const platform = (name, x, y, w, asset = 'cloud') =>
  add(name, 'platform', x, y, w, 22, { visual: visual(asset) });
const animate = (asset, frames = [0, 1]) =>
  visual(asset, { animations: { idle: { frames, fps: 4 }, walk: { frames, fps: 8 } } });
const world = { width: 8320, height: 540 };
const gaps = [990, 1800, 3020, 4550, 5220, 6430];
let from = 0;
gaps.forEach((x, i) => {
  ground('shelf-' + i, from, x - from);
  add('crumble-' + i, 'collapsePlatform', x + 20, 414, 64, 22, {
    collapse: { delay: 0.42, returnAfter: 2 },
    visual: visual('cloud'),
  });
  from = x + 135;
});
ground('approach', from, 7330 - from);
ground('rainbow-bridge', 7330, 990, 'bridge');
for (const [i, x] of [610, 775, 2040, 2230, 2440].entries()) {
  add('teckel-' + (i + 1), 'enemy', x, 418, 67, 34, {
    visual: animate('teckel'),
    enemy: { name: 'Teckel', behavior: { move: 'patrol', speed: 43, range: 42 } },
  });
}
for (const [i, x] of [2770, 3840, 5690].entries()) {
  platform('lolly-stand-' + i, x, 382, 135, 'mallow');
  add('lolly-' + (i + 1), 'bonus', x + 33, 350, 28, 32, { visual: visual('lolly') });
}
for (let i = 0; i < 17; i++) {
  const x = 150 + i * 470;
  add('lolly-tree-' + i, 'decoration', x, 297, 86, 149, {
    visual: visual('tree', { frame: i % 2, depth: -10 }),
  });
  add('floating-heart-' + i, 'decoration', x + 104, 220 + (i % 3) * 30, 22, 19, {
    visual: visual('heart'),
    motion: { axis: 'y', distance: 12, period: 3 + (i % 3) },
  });
  add('sparkle-' + i, 'decoration', x + 152, 154 + (i % 3) * 33, 18, 18, {
    visual: animate('star'),
  });
  add('coin-' + i, 'coin', x + 42, 424, 20, 20, { visual: visual('star') });
}
add('rainbow-checkpoint', 'checkpoint', 4120, 341, 155, 111, {
  visual: visual('checkpoint', { animations: { active: { frames: [1] } } }),
  respawn: { x: 4165, y: 414 },
});
platform('bonus-platform', 4890, 375, 110);
add('bonus-star', 'secret', 4948, 344, 24, 24, {
  visual: visual('star'),
  text: 'Verborgen gouden ster! +500',
});
platform('approach-cloud', 6860, 380, 110);
add('gun-guide', 'decoration', 7355, 327, 32, 37, {
  visual: visual('lolly'),
  text: 'Richt naar de teckelbaas en druk ↑ om een lolly af te vuren.',
});
add('teckelbaas', 'enemy', 7740, 353, 158, 99, {
  visual: animate('boss'),
  enemy: {
    name: 'Koning Teckel',
    boss: true,
    hp: 3,
    hitDelay: 0.25,
    accepts: ['throw'],
    intro: 'Koning Teckel bewaakt Cupcakes hoorn. Richt en schiet met ↑!',
    behavior: {
      move: 'stand',
      speed: 0,
      detect: 340,
      interval: 2.4,
      shoot: { speed: 145, direction: 'horizontal' },
    },
    defeated: [
      {
        type: 'message',
        text: 'Cupcake heeft haar hoorn terug! Ga over de regenboog naar de finish.',
      },
    ],
  },
});
add('escaped', 'finish', 8160, 373, 60, 79, { visual: visual('checkpoint') });
const level = {
  id,
  version: 1,
  name: 'Pink Paradise',
  difficulty: 'Medium',
  tutorial: false,
  makers: [
    { name: 'Hayden', avatar: '#ffe49b' },
    { name: 'Jenthe', avatar: '#6c8456' },
  ],
  story:
    'Koning Teckel heeft Cupcakes hoorn gestolen! Hayden en Jenthe rijden samen op Cupcake door Pink Paradise. Verzamel drie magische lollies en win de hoorn terug.',
  goal: 'Verzamel drie lollies en raak Koning Teckel drie keer.',
  instructions:
    '← → lopen · Spatie springen · ↑ schiet in het eindgebied. Verzamel eerst alle drie de lollies. Een misser kost geen lolly.',
  palette: {
    sky: '#ffaacc',
    far: '#ffdbeb',
    near: '#c47eb2',
    ground: '#cb5798',
    accent: '#fff19a',
  },
  character: {
    name: 'Cupcake met Hayden en Jenthe',
    color: '#fff8ec',
    hitbox: { width: 36, height: 38 },
    visual: visual('cupcake', {
      fit: 'native',
      offsetX: -13,
      offsetY: -13,
      animations: {
        walk: { frames: [0, 1, 2, 3], fps: 10 },
        jump: { frames: [1] },
        fall: { frames: [0] },
        victory: { frames: [4, 5], fps: 5 },
      },
    }),
  },
  world,
  spawn: { x: 82, y: 414 },
  targetTime: 43,
  mechanic: 'lollipop-gun',
  music: { tempo: 144, notes: [72, 76, 79, 84, 81, 79, 76, 74, 72, 76, 81, 84, 79, 77, 74, 79] },
  goals: [
    { condition: { type: 'items', ids: ['lolly-1', 'lolly-2', 'lolly-3'] }, label: 'Lollies' },
    { condition: { type: 'enemies', ids: ['teckelbaas'] }, label: 'Koning Teckel' },
  ],
  styles: { playerProjectile: visual('lolly'), projectile: visual('heart') },
  background: {
    layers: [
      { id: 'rose-sky', visual: visual('sky'), width: 960, height: 540, parallax: 0.12 },
      {
        id: 'cotton-mountains',
        visual: visual('mountains'),
        width: 960,
        height: 540,
        parallax: 0.37,
      },
    ],
  },
  presentation: { card: 'cover', story: 'cover', completion: 'victory' },
  assets,
  objects,
};

function tone(name, notes) {
  const rate = 22050,
    length = 2205,
    buffer = Buffer.alloc(44 + 2 * length * notes.length);
  buffer.write('RIFF');
  buffer.writeUInt32LE(buffer.length - 8, 4);
  buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(rate, 24);
  buffer.writeUInt32LE(rate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(buffer.length - 44, 40);
  notes.forEach((n, j) => {
    for (let i = 0; i < length; i++) {
      const wave = Math.sin((i * 2 * Math.PI * 440 * 2 ** ((n - 69) / 12)) / rate);
      buffer.writeInt16LE(
        Math.round(Math.sign(wave) * 7500 * Math.sin((Math.PI * i) / length) ** 2),
        44 + 2 * (j * length + i),
      );
    }
  });
  writeFileSync('public/' + path + name + '.wav', buffer);
  assets[name] = { type: 'audio', src: path + name + '.wav' };
}
tone('pickup', [78, 83, 90]);
tone('shot', [65, 74]);
tone('horn', [79, 83, 86, 91]);
level.audio = { effects: { lolly: 'pickup', 'lolly-shot': 'shot', horn: 'horn' } };
writeFileSync('public/levels/' + id + '/level.json', JSON.stringify(level, null, 2) + '\n');
const registry = 'public/levels/index.json';
const current = JSON.parse(readFileSync(registry, 'utf8'));
if (!current.includes(id + '/level.json')) current.push(id + '/level.json');
writeFileSync(registry, JSON.stringify(current, null, 2) + '\n');
