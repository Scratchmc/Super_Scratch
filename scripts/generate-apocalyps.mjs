import { Pixels } from './pixel-art.mjs';
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const id = 'apocalyps';
const dir = 'assets/' + id;
mkdirSync('public/' + dir, { recursive: true });
mkdirSync('public/levels/' + id, { recursive: true });
const assets = {};
const black = '#11171d',
  steel = '#4b545b',
  lime = '#a8e97b',
  amber = '#efd27f',
  red = '#ef5760';
function art(name, w, h, draw, frames = 1) {
  const sheet = new Pixels(w * frames, h);
  for (let f = 0; f < frames; f++) {
    const p = new Pixels(w, h);
    draw(p, f);
    sheet.blit(p, w * f, 0);
  }
  sheet.save('public/' + dir + '/' + name + '.png');
  assets[name] = {
    type: frames > 1 ? 'sheet' : 'image',
    src: dir + '/' + name + '.png',
    ...(frames > 1 ? { frameWidth: w, frameHeight: h, frameCount: frames } : {}),
  };
}
function alex(p, f) {
  const leg = [0, -3, 3, -4, 4, 0, -2, 2][f];
  p.poly(
    [
      [25, 19],
      [58, 7],
      [58, 34],
    ],
    '#ffd27829',
  );
  p.poly(
    [
      [25, 20],
      [49, 13],
      [49, 27],
    ],
    '#ffeea03b',
  );
  p.rect(5, 14, 9, 16, '#342c26');
  p.rect(7, 15, 5, 12, '#756244');
  p.rect(8, 21, 6, 2, '#ac8c55');
  p.rect(13, 13, 13, 17, f === 5 ? '#865255' : '#424f46');
  p.rect(15, 16, 3, 13, '#6a6653');
  p.rect(15, 4, 13, 12, '#c38b65');
  p.rect(12, 2, 17, 6, '#293943');
  p.rect(21, 6, 12, 2, '#40505a');
  p.rect(21, 8, 2, 3, '#201e26');
  p.rect(24, 13, 4, 2, '#875640');
  p.line(21, 17, 28, f >= 6 ? 10 : 21, '#b68561', 3);
  p.rect(27, f >= 6 ? 8 : 20, 6, 4, '#e1cc82');
  p.rect(14 + leg, 28, 5, f === 3 ? 8 : 11, '#303a43');
  p.rect(22 - leg, 29, 5, 10, '#242f39');
  p.rect(13 + leg, f === 3 ? 35 : 38, 9, 4, '#181e24');
  p.rect(21 - leg, 38, 9, 4, '#181e24');
}
function humanoid(p, f, variant = 0) {
  if (f === 5) return;
  const skin = ['#b2ac93', '#a49491', '#a5ab71', '#ba968e'][variant];
  const shade = ['#5f665b', '#856c73', '#657351', '#73565b'][variant];
  const stride = f % 2 ? 3 : -2;
  p.poly(
    [
      [15, 16],
      [22, 13],
      [30, 15],
      [36, 21],
      [33, 37],
      [17, 38],
      [10, 23],
    ],
    shade,
  );
  p.ellipse(24, 9, 9, 8, black);
  p.ellipse(24, 10, 7, 6, skin);
  p.rect(17, 4, 12, 3, '#393339');
  p.rect(22, 9, 3, 2, variant === 0 ? '#ead9b9' : red);
  p.rect(27, 9, 3, 2, variant === 2 ? lime : red);
  p.rect(23, 13, 7, 2, black);
  p.rect(24, 14, 2, 1, '#eee0bc');
  p.poly(
    [
      [10, 19],
      [19, 19],
      [16, 26],
      [4, 32],
      [1, 29],
      [8, 24],
    ],
    skin,
  );
  p.poly(
    [
      [31, 18],
      [39, 21],
      [44, 30],
      [48, 32],
      [45, 36],
      [40, 34],
      [34, 27],
    ],
    skin,
  );
  p.rect(18 + stride, 35, 7, 10, '#2d2932');
  p.rect(28 - stride, 35, 7, 10, '#332d37');
  p.rect(15 + stride, 44, 11, 5, '#26262d');
  p.rect(26 - stride, 44, 11, 5, '#26262d');
  p.line(21, 18, 28, 18, skin, 2);
  p.line(20, 25, 31, 23, '#cba6a2', 2);
  if (variant > 0) {
    p.ellipse(11, 21, 7, 9, shade);
    p.ellipse(35, 21, 7, 10, shade);
    p.line(6, 23, 11, 17, skin, 2);
    p.line(32, 23, 37, 17, skin, 2);
  }
  if (variant === 2) {
    p.poly(
      [
        [17, 16],
        [12, 8],
        [21, 13],
        [26, 16],
      ],
      '#657949',
    );
    p.rect(9, 32, 8, 3, lime);
  }
  if (variant === 3) {
    p.ellipse(9, 29, 8, 11, shade);
    p.ellipse(40, 29, 7, 10, shade);
    p.line(19, 31, 29, 35, skin, 2);
    p.ellipse(26, 3, 7, 3, '#674d52');
    p.rect(22, 14, 9, 3, black);
    for (let i = 0; i < 4; i++) p.dot(23 + i * 2, 15, '#ead2ba');
    if (f === 3) p.ellipse(10, 27, 5, 4, red);
    if (f === 4) for (let i = 0; i < 12; i++) p.rect((i * 13) % 48, (i * 17) % 48, 3, 2, '#ba9b83');
  }
}
function metal(p, w, h) {
  p.rect(0, 0, w, h, '#333b43');
  p.rect(0, 0, w, 5, '#a4a39a');
  for (let x = 0; x < w; x += 12) {
    p.rect(x, 5, 10, 4, '#a08a57');
    p.line(x, 9, x + 5, 4, '#252b33', 2);
  }
  for (let i = 0; i < 21; i++) {
    const x = (i * 31) % w,
      y = 12 + ((i * 11) % Math.max(1, h - 12));
    p.rect(x, y, 5 + (i % 6), 2, i % 3 ? '#51585e' : '#252a31');
  }
  p.rect(0, h - 4, w, 4, '#242a32');
}
function tank(p, f) {
  p.rect(6, 1, 51, 94, '#263838');
  p.rect(9, 7, 45, 75, '#416759');
  p.rect(13, 12, 37, 64, '#23623e');
  p.rect(17, 15, 29, 60, '#4b9852');
  p.ellipse(31, 35, 7, 9, '#285844');
  p.rect(26, 43, 12, 19, '#2a5844');
  p.line(27, 55, 22, 69, '#2a5844', 3);
  p.line(35, 55, 40, 68, '#2a5844', 3);
  for (let i = 0; i < 10; i++) {
    let x = 15 + ((i * 19) % 34),
      y = 15 + ((i * 11 + 60 - f * 4) % 59);
    p.ellipse(x, y, 2, 2, '#a4e66a');
  }
  p.rect(15, 14, 2, 61, '#b1e987');
  p.rect(4, 4, 56, 8, steel);
  p.rect(6, 79, 51, 9, steel);
  p.rect(5, 87, 53, 4, '#8e977e');
}
art('alex', 60, 43, alex, 8);
art('zombie', 49, 50, (p, f) => humanoid(p, f), 2);
art('mutant', 49, 50, (p, f) => humanoid(p, f, 1), 2);
art('mutant-green', 49, 50, (p, f) => humanoid(p, f, 2), 2);
art('ambush', 49, 50, (p, f) => humanoid(p, f, 2), 6);
art('boss', 49, 50, (p, f) => humanoid(p, f, 3), 6);
art(
  'robot',
  60,
  34,
  (p, f) => {
    p.ellipse(31, 14, 23, 13, '#242b35');
    p.ellipse(31, 12, 19, 10, steel);
    p.rect(14, 7, 27, 3, '#778b8f');
    p.rect(34, 8, 22, 13, '#131d29');
    p.ellipse(47, 14, 7, 6, '#862a3f');
    p.ellipse(48, 14, 4, 4, f ? red : '#f8a68d');
    for (let i = 0; i < 3; i++) {
      p.line(15 + i * 12, 18, 12 + i * 15, 29, '#53636b', 4);
      p.rect(7 + i * 15 + (f % 2), 29, 12, 3, '#252932');
    }
  },
  3,
);
art('floor', 80, 35, (p) => metal(p, 80, 35));
art('concrete', 80, 45, (p) => {
  p.rect(0, 0, 80, 45, '#34393e');
  for (let i = 0; i < 30; i++) {
    const x = (i * 23) % 80,
      y = (i * 31) % 45;
    p.rect(x, y, 4 + (i % 9), 2, i % 2 ? '#4c5153' : '#242a30');
  }
  p.line(17, 8, 29, 21, '#1b2028');
  p.line(29, 21, 22, 36, '#1b2028');
});
art('spike', 64, 28, (p) => {
  for (let x = 0; x < 64; x += 16) {
    p.poly(
      [
        [x, 26],
        [x + 8, 1],
        [x + 15, 26],
      ],
      '#6c7174',
    );
    p.poly(
      [
        [x + 2, 24],
        [x + 8, 3],
        [x + 8, 24],
      ],
      '#bfc6b9',
    );
  }
  p.rect(0, 25, 64, 3, '#444a4d');
});
art('crate', 58, 59, (p) => {
  p.rect(0, 0, 58, 59, '#302b2a');
  p.rect(4, 4, 50, 51, '#66513b');
  for (let i = 0; i < 6; i++) p.rect(5 + i * 8, 6, 2, 46, '#96724d');
  p.line(7, 8, 48, 50, '#ac875b', 5);
  p.line(48, 8, 7, 50, '#876a49', 5);
  for (const x of [6, 49]) for (const y of [6, 50]) p.rect(x, y, 3, 3, '#c0ab83');
});
art('tank', 64, 96, tank, 6);
art(
  'panel',
  70,
  55,
  (p, f) => {
    p.rect(1, 1, 68, 54, '#262b32');
    p.rect(5, 4, 60, 31, '#151c25');
    p.rect(8, 6, 54, 24, f === 2 ? '#753540' : '#234d41');
    for (let i = 0; i < 6; i++)
      p.rect(11, 8 + i * 3, 10 + ((i * 13) % 36), 1, f === 2 ? red : lime);
    for (let i = 0; i < 8; i++) p.rect(8 + i * 7, 42, 3, 4, i === f % 8 ? amber : '#5c6264');
  },
  4,
);
art(
  'fan',
  71,
  71,
  (p, f) => {
    p.rect(1, 1, 68, 68, '#353f46');
    p.ellipse(35, 35, 30, 30, '#171e26');
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + f * 0.23;
      const pt = (r, k) => [35 + r * Math.cos(a + k), 35 + r * Math.sin(a + k)];
      p.poly([pt(6, 0), pt(25, 0.3), pt(27, 0.88), pt(10, 0.65)], '#64747a');
    }
    p.ellipse(35, 35, 7, 7, '#3b4950');
    p.dot(36, 33, '#acb8af');
  },
  8,
);
art(
  'lamp',
  76,
  59,
  (p, f) => {
    const c = f >= 3 ? red : lime;
    p.poly(
      [
        [19, 13],
        [57, 13],
        [73, 58],
        [3, 58],
      ],
      c + '27',
    );
    p.rect(15, 5, 44, 8, '#282e33');
    p.rect(21, 12, 34, 4, c);
    p.rect(25, 13, 25, 1, '#ffecba');
    if (f === 4) p.rect(21, 13, 34, 2, '#79393d');
  },
  6,
);
art(
  'rubble',
  51,
  35,
  (p, f) => {
    if (f === 4) return;
    p.poly(
      [
        [1, 17],
        [9, 4],
        [25, 7],
        [32, 2],
        [49, 13],
        [45, 30],
        [23, 33],
        [7, 28],
      ],
      '#414650',
    );
    p.line(9, 14, 25, 10, '#8e9085', 2);
    p.line(20, 9, 23, 22, '#202530', 3);
    p.line(34, 12, 41, 20, '#a09b83', 2);
    if (f) for (let i = 0; i < 7; i++) p.dot((i * 17) % 48, (i * 13) % 33, amber);
  },
  5,
);
art('ladder', 30, 74, (p) => {
  p.rect(2, 0, 5, 74, '#9b7954');
  p.rect(23, 0, 5, 74, '#9b7954');
  for (let y = 4; y < 74; y += 12) {
    p.rect(3, y, 24, 4, '#796347');
    p.rect(8, y, 15, 1, '#bd946a');
  }
});
art('hatch', 72, 29, (p) => {
  p.rect(0, 4, 72, 23, '#3e4a4b');
  p.rect(3, 5, 66, 2, '#8e9080');
  p.rect(4, 10, 63, 12, '#556153');
  p.rect(29, 13, 15, 5, '#1d292b');
  p.rect(5, 24, 62, 3, '#b9a761');
});
art(
  'chest',
  65,
  51,
  (p, f) => {
    p.ellipse(32, 18, 29, 13, '#a37b41');
    p.rect(4, 17, 57, 30, '#78502f');
    p.rect(4, 19, 57, 4, '#e4b265');
    p.rect(12, 9, 5, 33, '#d7a348');
    p.rect(49, 9, 5, 33, '#d7a348');
    p.rect(29, 19, 9, 12, '#ffd77c');
    p.rect(32, 22, 3, 5, '#2b2a2a');
    if (f) {
      p.rect(6, 7, 53, 16, '#39302d');
      p.ellipse(32, 17, 20, 5, amber);
      p.rect(7, 5, 50, 3, goldLike(f));
    }
  },
  2,
);
function goldLike(f) {
  return f ? '#f7d775' : amber;
}
art(
  'door',
  58,
  110,
  (p, f) => {
    p.rect(0, 0, 58, 110, '#2b3938');
    p.rect(3, 4, 52, 102, '#6b806b');
    if (f) {
      p.rect(8, 9, 42, 93, '#273b31');
      p.rect(11, 11, 35, 83, '#407c4c');
      p.rect(17, 19, 24, 76, '#7fc26c');
    } else {
      p.rect(7, 9, 44, 94, '#394746');
      p.rect(27, 12, 4, 87, '#1c292a');
      p.rect(13, 42, 7, 3, red);
    }
    p.rect(3, 1, 52, 4, f ? lime : '#929081');
  },
  2,
);
art(
  'lever',
  36,
  44,
  (p, f) => {
    p.rect(2, 9, 30, 33, '#455057');
    p.rect(4, 12, 25, 29, '#292f34');
    p.line(17, 27, f ? 26 : 9, f ? 34 : 14, '#939f9e', 3);
    p.ellipse(f ? 26 : 9, f ? 34 : 14, 4, 4, f ? lime : red);
    p.rect(5, 37, 24, 3, amber);
  },
  2,
);
art(
  'press',
  120,
  44,
  (p, f) => {
    if (f) return;
    metal(p, 120, 44);
    for (let x = 8; x < 119; x += 15) p.rect(x, 33, 8, 4, amber);
    p.rect(2, 2, 116, 7, '#3e494e');
    p.rect(4, 38, 112, 4, '#8e9390');
  },
  2,
);
art('press-guide', 60, 220, (p) => {
  p.rect(6, 0, 9, 220, '#545d60');
  p.rect(45, 0, 9, 220, '#545d60');
  for (let y = 0; y < 218; y += 19) {
    p.rect(7, y, 7, 3, '#9b9b89');
    p.rect(46, y, 7, 3, '#9b9b89');
  }
});
art('shot', 22, 18, (p) => {
  p.poly(
    [
      [1, 7],
      [11, 4],
      [16, 1],
      [22, 8],
      [18, 15],
      [11, 15],
    ],
    '#cd4c55',
  );
  p.ellipse(16, 8, 4, 4, '#f1bc8a');
});
art('avatar', 48, 48, (p) => {
  p.rect(0, 0, 48, 48, black);
  p.ellipse(24, 24, 22, 22, '#536e66');
  p.ellipse(24, 24, 18, 18, '#2a3d3d');
  p.rect(16, 15, 18, 20, '#ba8761');
  p.rect(12, 10, 23, 12, '#35424e');
  p.rect(26, 19, 13, 3, '#526169');
  p.rect(28, 24, 3, 3, black);
  p.rect(14, 34, 23, 6, '#393f3e');
  p.rect(12, 35, 6, 6, '#7a6348');
});
art('distance', 480, 270, (p) => {
  p.rect(0, 0, 480, 270, '#19232c');
  for (let i = 0; i < 24; i++) {
    let x = (i * 31) % 480,
      y = 22 + ((i * 37) % 190);
    p.rect(x, y, 33, 96, '#212e38');
    p.rect(x + 2, y, 17, 2, '#35404c');
  }
  for (let i = 0; i < 6; i++) {
    p.line(0, 39 + i * 32, 479, 39 + i * 32, '#25323a', 3);
    for (let x = 15; x < 480; x += 57) p.rect(x, 37 + i * 32, 7, 7, '#354144');
  }
});
function wall(p, mode) {
  const colors = {
    storage: ['#242d31', '#3f494a', '#363f43'],
    lab: ['#24382f', '#45634d', '#344941'],
    arena: ['#38262e', '#654048', '#493037'],
    vault: ['#293329', '#526042', '#3b4839'],
  };
  const [base, trim, middle] = colors[mode];
  p.rect(0, 0, 480, 270, base);
  for (let i = 0; i < 8; i++) {
    const x = i * 63;
    p.rect(x, 0, 5, 270, trim);
    p.rect(x + 6, 37, 51, 155, middle);
    p.rect(x + 11, 49, 40, 35, '#253238');
    p.rect(x + 13, 52, 36, 29, base);
    for (let j = 0; j < 5; j++) p.rect(x + 15, 55 + j * 4, 32, 2, trim);
    p.line(x, 193, x + 61, 193, trim, 3);
    for (let j = 0; j < 9; j++) p.rect(x + ((j * 53) % 59), 205 + ((j * 17) % 60), 5, 2, '#191f24');
  }
  for (let y = 14; y < 38; y += 9) {
    p.line(0, y, 479, y, trim, 3);
    for (let x = 25; x < 480; x += 76) p.rect(x, y - 2, 5, 7, middle);
  }
}
for (const mode of ['storage', 'lab', 'arena', 'vault']) art(mode, 480, 270, (p) => wall(p, mode));
art('foreground', 480, 270, (p) => {
  for (let i = 0; i < 6; i++) {
    const x = i * 83;
    for (let j = 0; j < 56; j++)
      p.rect(x + j, 2 + Math.sin((j / 55) * Math.PI) * (11 + i * 2), 3, 3, '#141d24e0');
  }
  for (let i = 0; i < 16; i++) {
    const x = i * 31;
    p.poly(
      [
        [x, 270],
        [x + 6, 260 - (i % 3) * 3],
        [x + 16, 265],
        [x + 24, 270],
      ],
      '#151d25c0',
    );
  }
});
art('ending', 426, 240, (p) => {
  p.rect(0, 0, 426, 240, '#202b39');
  p.ellipse(279, 102, 70, 69, '#c4c08a');
  p.poly(
    [
      [0, 117],
      [58, 93],
      [105, 110],
      [172, 144],
      [257, 151],
      [342, 136],
      [426, 143],
      [426, 240],
      [0, 240],
    ],
    '#475946',
  );
  p.poly(
    [
      [0, 192],
      [83, 168],
      [171, 188],
      [265, 163],
      [426, 181],
      [426, 240],
      [0, 240],
    ],
    '#2b423c',
  );
  p.rect(26, 108, 90, 90, '#252c33');
  p.rect(40, 121, 59, 76, '#4d6a54');
  p.rect(52, 127, 41, 68, '#8bb077');
  const hero = new Pixels(60, 43);
  alex(hero, 6);
  p.blit(hero, 116, 126, 2);
  for (let i = 0; i < 12; i++)
    p.line(227 + i * 17, 74 + ((i * 13) % 34), 231 + i * 17, 72 + ((i * 13) % 34), '#d9d4b4');
});

const visual = (asset, extra = {}) => ({ asset, ...extra });
const clip = (frames, fps = 6, repeat = -1) => ({ frames, fps, repeat });
const animated = (asset, frames = [0, 1], fps = 6) =>
  visual(asset, { animations: { idle: clip(frames, fps), walk: clip(frames, fps) } });
const action = (target, action) => ({ type: 'object', target, action });
const message = (text) => ({ type: 'message', text });
const visited = (object) => ({
  condition: { type: 'visit', ids: [object] },
  label: 'Bereik de zone',
});
const victory = {
  condition: { type: 'enemies', ids: ['great-mutant'] },
  label: 'Versla de Grote Mutant met de noodpers',
};
const objects = [];
function add(id, kind, x, y, w, h, extra = {}) {
  objects.push({ id, kind, x, y, w, h, ...extra });
}
const coin = (id, x, y) => add(id, 'coin', x, y, 19, 20);
const floor = (id, x, w, y = 452) =>
  add(id, 'ground', x, y, w, Math.min(74, 540 - y), { visual: visual('floor', { mode: 'tile' }) });
const platform = (id, x, y, w) => add(id, 'platform', x, y, w, 21, { visual: visual('floor') });
const gaps = [750, 1530, 2140, 3150, 3860, 4580, 5410, 6200, 7080, 9610, 10110, 10630];
let start = 0;
for (const [i, x] of gaps.entries()) {
  floor('floor-' + i, start, x - start);
  add('pit-' + i, 'spikes', x + 2, 515, 120, 24, { visual: visual('spike', { mode: 'tile' }) });
  add('lift-' + i, i % 2 ? 'movingX' : 'movingY', x + 39, 411, 61, 19, {
    range: 16,
    speed: 30,
    visual: visual('floor'),
  });
  coin('guide-' + i, x + 55, 369);
  start = x + 126;
}
floor('exit-floor', start, 11270 - start);
add('vault-floor', 'platform', 11530, 452, 500, 74, { visual: visual('floor', { mode: 'tile' }) });
for (const [i, x] of [
  310, 940, 1750, 2440, 3550, 4310, 5170, 5980, 6500, 7480, 7790, 8530, 9270, 9815, 10365,
].entries()) {
  platform('upper-' + i, x, 387 - (i % 3) * 7, i >= 10 && i <= 11 ? 180 : 114);
  coin('ledge-coin-' + i, x + 55, 352 - (i % 3) * 7);
}
for (const [i, [asset, x, w, h, speed]] of [
  ['zombie', 545, 34, 43, 32],
  ['zombie', 1260, 34, 43, 34],
  ['robot', 1970, 47, 30, 47],
  ['zombie', 2790, 34, 43, 36],
  ['mutant', 4160, 48, 54, 65],
  ['robot', 4960, 47, 30, 49],
  ['mutant-green', 5680, 44, 49, 61],
].entries()) {
  add('patrol-' + i, 'enemy', x, 452 - h, w, h, {
    visual: animated(asset),
    enemy: {
      name: asset === 'robot' ? 'Bewakingsrobot' : asset.startsWith('mutant') ? 'Mutant' : 'Zombie',
      behavior: {
        move: 'patrol',
        range: 35,
        speed,
        ...(asset === 'robot'
          ? { shoot: { speed: 152, direction: 'horizontal' }, detect: 200, interval: 3.2 }
          : {}),
      },
    },
  });
}
for (let i = 0; i < 34; i++) {
  const x = 160 + i * 316;
  const bank =
    x < 3400
      ? ['crate', 'fan', 'panel']
      : x < 7750
        ? ['tank', 'panel', 'fan']
        : ['fan', 'panel', 'crate'];
  const asset = bank[i % 3];
  const [w, h] = { crate: [69, 70], panel: [95, 75], fan: [73, 73], tank: [81, 121] }[asset];
  const art =
    asset === 'crate'
      ? visual(asset)
      : animated(
          asset,
          asset === 'fan'
            ? [0, 1, 2, 3, 4, 5, 6, 7]
            : asset === 'tank'
              ? [0, 1, 2, 3, 4, 5]
              : [0, 1, 2, 3],
          asset === 'fan' ? 13 : 5,
        );
  add('prop-' + i, 'decoration', x, 445 - h, w, h, { visual: { ...art, depth: -8 } });
  add('lamp-' + i, 'decoration', x + 44, 103 - (i % 3) * 16, 80, 61, {
    visual: animated('lamp', x < 7750 ? [0, 1, 2] : [3, 3, 4, 5, 3], 4),
  });
  if (i % 2 === 0) coin('corridor-' + i, x + 95, 423);
  if (i % 4 === 0)
    add('dust-' + i, 'decoration', x + 100, 284, 12, 9, {
      visual: visual('rubble', { alpha: 0.5 }),
      motion: { axis: 'x', distance: 19, period: 3 + (i % 3) },
    });
}
add('intro', 'decoration', 99, 309, 62, 48, {
  visual: animated('lamp', [0, 1, 2]),
  text: 'Ontsnap uit de bunker voordat alles instort!',
});
for (const [i, x] of [2320, 3710, 5530].entries()) {
  add('warning-sensor-' + i, 'objective', x - 300, 326, 76, 126);
  add('warning-light-' + i, 'decoration', x - 120, 190, 69, 55, {
    visual: animated('lamp', [3, 4, 5], 7),
  });
  add('ceiling-rubble-' + i, 'falling', x, 187, 45, 32, {
    enabled: false,
    visual: visual('rubble'),
  });
}
for (const [i, x] of [1670, 4750, 6370].entries()) {
  platform('ladder-balcony-' + i, x + 19, 337, 112);
  add('ladder-' + i, 'ladder', x, 326, 26, 126, {
    ladder: { speed: 146 },
    visual: visual('ladder', { mode: 'tile' }),
  });
  coin('balcony-coin-' + i, x + 76, 307);
}
add('ambush-sensor', 'objective', 5900, 339, 110, 113);
add('ambush-warning', 'decoration', 6100, 220, 70, 55, { visual: animated('lamp', [3, 4, 5], 9) });
add('ambush-wall', 'decoration', 6343, 313, 78, 139, {
  visual: visual('concrete', { mode: 'tile', depth: 5 }),
});
add('wall-sensor', 'objective', 6035, 324, 82, 128);
add('hidden-mutant', 'enemy', 6355, 401, 42, 51, {
  enabled: false,
  visual: visual('ambush', { animations: { inactive: clip([5]), walk: clip([0, 1], 8) } }),
  enemy: {
    name: 'Verborgen mutant',
    behavior: { move: 'patrol', range: 30, speed: 57 },
    damage: 1,
  },
});
add('secret-latch', 'teleporter', 6810, 419, 76, 33, {
  visual: visual('hatch'),
  portal: { destination: { x: 11625, y: 422 } },
});
add('vault-secret', 'secret', 11618, 398, 70, 54, {
  visual: visual('hatch', { alpha: 0 }),
  text: 'Verborgen voorraadruimte!',
});
add('vault-return', 'teleporter', 11550, 387, 46, 65, {
  visual: visual('ladder'),
  portal: { destination: { x: 6920, y: 422 } },
});
add('vault-chest', 'chest', 11893, 405, 69, 47, {
  visual: visual('chest', { animations: { open: clip([1]) } }),
  chest: { rewards: [{ kind: 'coin', amount: 12 }, { kind: 'bonus' }] },
});
for (let i = 0; i < 8; i++) coin('vault-coin-' + i, 11695 + i * 25, 422);
add('arena-hint', 'decoration', 7800, 291, 70, 54, {
  visual: animated('lamp', [3, 4, 5]),
  text: 'Ontwijk de mutant. Bedien de noodpers aan de overkant met ↑.',
});
add('arena-entry', 'objective', 7860, 325, 81, 127);
for (let i = 0; i < 6; i++)
  add('press-guide-' + i, 'decoration', 8140 + i * 51, 27, 51, 234, {
    visual: visual('press-guide', { depth: -6 }),
  });
add('crusher', 'decoration', 8140, 132, 318, 64, { visual: visual('press') });
add('crusher-fall', 'decoration', 8140, 342, 318, 64, {
  enabled: false,
  visual: visual('press', { animations: { inactive: clip([1]) }, depth: 3 }),
});
add('great-mutant', 'enemy', 8240, 378, 144, 74, {
  visual: visual('boss', {
    animations: { walk: clip([0, 1], 5), attack: clip([3]), defeat: clip([4, 5], 5, 0) },
  }),
  enemy: {
    name: 'De Grote Mutant',
    boss: true,
    bar: true,
    hp: 1,
    accepts: ['event'],
    intro: 'De Grote Mutant! De noodpers is je uitweg.',
    behavior: {
      move: 'patrol',
      range: 78,
      speed: 48,
      detect: 520,
      interval: 2.1,
      shoot: { speed: 174, direction: 'horizontal' },
    },
    defeated: [
      action('blast-door', 'open'),
      action('crusher', 'hide'),
      action('crusher-fall', 'enable'),
      ...[0, 1, 2, 3].map((i) => action('escape-rubble-' + i, 'enable')),
      message('De noodpers heeft de mutant verslagen. De bunker stort in. Ren!'),
    ],
  },
});
add('crusher-lever', 'switch', 8855, 397, 41, 55, {
  visual: visual('lever', { animations: { active: clip([1]) } }),
  trigger: { mode: 'once', on: [action('great-mutant', 'damage')] },
});
add('blast-door', 'door', 9030, 0, 39, 452, {
  visual: visual('door', { animations: { open: clip([1]) } }),
});
for (const [i, x] of [9210, 9770, 10265, 10820].entries()) {
  add('escape-warning-' + i, 'decoration', x - 148, 187, 70, 55, {
    visual: animated('lamp', [3, 4, 5], 8),
  });
  add('escape-rubble-' + i, 'falling', x, 172, 49, 39, {
    enabled: false,
    visual: visual('rubble', { animations: { inactive: clip([4]) } }),
  });
}
add('finish', 'finish', 11112, 342, 66, 110, { visual: visual('door', { frame: 1 }) });

function region(asset, start, end, foreground = false) {
  const result = [];
  for (let x = start; x < end; x += 1920)
    result.push({
      id: asset + '-' + x,
      x,
      width: Math.min(1920, end - x),
      height: 540,
      visual: visual(asset, { mode: 'tile', scale: 2 }),
      parallax: 1,
      repeatX: false,
      foreground,
    });
  return result;
}
const level = {
  id,
  version: 1,
  name: 'APOCALYPS',
  difficulty: 'Hard',
  tutorial: false,
  targetTime: 48,
  makers: [{ name: 'Max', avatar: '#536E66', avatarAsset: 'avatar' }],
  story:
    'Alex zit vast in een verlaten bunker. Zombies patrouilleren tussen het puin, bewakingsrobots vergrendelen de gangen en achter de groene tanks klinkt iets menselijks. Naar de uitgang leidt alleen de weg door de arena van de Grote Mutant.',
  goal: 'Ontsnap uit de bunker voordat alles instort!',
  instructions:
    '← → bewegen · Spatie springen · ↑ ladders, luik, kist en noodpers. Rode lampen waarschuwen voor vallend puin.',
  palette: {
    sky: '#19232c',
    far: '#25323a',
    near: '#344941',
    ground: '#333b43',
    accent: '#a8e97b',
  },
  character: {
    name: 'Alex',
    color: '#b2a274',
    visual: visual('alex', {
      fit: 'native',
      offsetX: -9,
      offsetY: -12,
      animations: {
        idle: clip([0]),
        walk: clip([0, 1, 0, 2], 10),
        jump: clip([3]),
        fall: clip([4]),
        hurt: clip([5]),
        victory: clip([6, 7], 4),
      },
    }),
  },
  spawn: { x: 68, y: 422 },
  world: { width: 12030, height: 540 },
  music: { tempo: 113, notes: [43, 43, 50, 46, 42, 42, 49, 46, 41, 41, 48, 44, 40, 40, 47, 42] },
  assets,
  styles: { projectile: visual('shot') },
  goals: [victory],
  events: [
    ...[0, 1, 2].map((i) => ({
      id: 'ceiling-warning-' + i,
      when: [visited('warning-sensor-' + i)],
      actions: [
        message('KRAK! Rode lamp. Pas op voor vallend puin.'),
        action('ceiling-rubble-' + i, 'enable'),
      ],
    })),
    {
      id: 'ambush-warning-event',
      when: [visited('ambush-sensor')],
      actions: [message('Er bonst iets achter het beschadigde paneel…')],
    },
    {
      id: 'ambush-reveal',
      when: [visited('wall-sensor')],
      actions: [
        action('ambush-wall', 'hide'),
        action('hidden-mutant', 'enable'),
        message('Achter de muur! Spring over de mutant of ontwijk hem.'),
      ],
    },
    {
      id: 'arena-music',
      when: [visited('arena-entry')],
      actions: [{ type: 'music', tempo: 143, notes: [40, 40, 46, 43, 40, 48, 41, 46] }],
    },
  ],
  presentation: { card: 'ending', story: 'ending', completion: 'ending' },
  background: {
    layers: [
      { id: 'distant-pipes', visual: visual('distance'), width: 960, height: 540, parallax: 0.25 },
      ...region('storage', 0, 3400),
      ...region('lab', 3400, 7750),
      ...region('arena', 7750, 11360),
      ...region('vault', 11360, 12030),
      ...region('foreground', 0, 11270, true),
    ],
  },
  objects,
};
if (existsSync('public/' + dir + '/illustrated-cover.png')) {
  assets['illustrated-cover'] = { type: 'image', src: dir + '/illustrated-cover.png' };
  level.presentation.card = 'illustrated-cover';
  level.presentation.story = 'illustrated-cover';
}
writeFileSync('public/levels/' + id + '/level.json', JSON.stringify(level, null, 2) + '\n');
const registry = 'public/levels/index.json';
const current = JSON.parse(readFileSync(registry, 'utf8'));
if (!current.includes(id + '/level.json')) current.push(id + '/level.json');
writeFileSync(registry, JSON.stringify(current, null, 2) + '\n');
