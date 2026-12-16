import { Pixels } from './pixel-art.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const id = 'the-last-portal';
const folder = 'assets/' + id;
mkdirSync('public/' + folder, { recursive: true });
mkdirSync('public/levels/' + id, { recursive: true });
const assets = {};
const black = '#090b20',
  steel = '#424360',
  violet = '#8064ba',
  cyan = '#79fbea';
function art(name, w, h, draw, frames = 1) {
  const sheet = new Pixels(w * frames, h);
  for (let frame = 0; frame < frames; frame++) {
    const p = new Pixels(w, h);
    draw(p, frame);
    sheet.blit(p, frame * w, 0);
  }
  sheet.save('public/' + folder + '/' + name + '.png');
  assets[name] = {
    src: folder + '/' + name + '.png',
    ...(frames === 1
      ? { type: 'image' }
      : { type: 'sheet', frameWidth: w, frameHeight: h, frameCount: frames }),
  };
}
function survivor(p, f, x = 0, y = 0) {
  const shift = f === 1 || f === 3 ? -3 : f === 2 || f === 4 ? 3 : 0;
  p.poly(
    [
      [x + 25, y + 21],
      [x + 54, y + 9],
      [x + 54, y + 34],
    ],
    '#ffd99230',
  );
  p.rect(x + 5, y + 15, 8, 15, '#654830');
  p.rect(x + 6, y + 17, 3, 7, '#ad7849');
  p.rect(x + 11, y + 14, 11, 16, f === 5 ? '#955770' : '#424057');
  p.rect(x + 14, y + 3, 10, 11, '#cc9161');
  p.poly(
    [
      [x + 11, y + 7],
      [x + 12, y + 2],
      [x + 18, y],
      [x + 24, y + 3],
      [x + 25, y + 7],
      [x + 17, y + 5],
    ],
    '#4d3025',
  );
  p.dot(x + 22, y + 8, '#26233a');
  p.rect(x + 18, y + 13, 5, 3, '#875338');
  p.rect(x + 13 + shift, y + 30, 4, 8, '#414057');
  p.rect(x + 20 - shift, y + 29, 4, 9, '#29283c');
  p.rect(x + 12 + shift, y + 37, 8, 4, '#291e24');
  p.rect(x + 19 - shift, y + 37, 8, 4, '#291e24');
  p.line(x + 17, y + 17, x + 25, y + (f >= 6 ? 8 : 21), '#cc9161', 3);
  p.rect(x + 25, y + (f >= 6 ? 7 : 20), 6, 4, f >= 6 ? cyan : '#ffe4a0');
}
function alien(p, f, small = false) {
  const y = small ? 4 : 8;
  p.ellipse(29, y + 11, 21, 11, '#211b31');
  p.ellipse(28, y + 9, 16, 8, '#4e4b66');
  p.ellipse(27, y + 9, 11, 6, '#766787');
  p.line(20, y + 6, 30, y + 2, '#ac91ae', 2);
  p.line(36, y + 7, 40, y + 14, '#5d9c75', 2);
  for (let i = 0; i < 4; i++) {
    const x = 12 + i * 11;
    p.line(x, y + 15, x - 4 + i, y + 24, '#7c7188', 3);
    p.line(x - 4 + i, y + 24, x - 6 + i + (f % 2) * 4, y + 29, '#30304a', 3);
  }
  p.ellipse(43, y + 13, 10, 8, '#30243e');
  p.ellipse(47, y + 12, 4, 4, small ? '#aaf961' : '#f65065');
  p.dot(48, y + 11, '#fff4d5');
  p.line(44, y + 19, 50, y + 22, '#cd9eae');
}
function serum(p, x, y) {
  p.rect(x + 5, y, 8, 4, '#cb9d65');
  p.rect(x + 6, y + 4, 6, 6, '#b2ffef');
  p.ellipse(x + 9, y + 19, 9, 10, '#25aea8');
  p.rect(x + 3, y + 14, 12, 12, cyan);
  p.rect(x + 5, y + 15, 3, 8, '#ecfff7');
  p.rect(x + 10, y + 19, 4, 5, '#16899d');
}
function portal(p, f, x = 56, y = 56, r = 49) {
  for (let i = 0; i < 420; i++) {
    const a = i * 0.058 + (f * Math.PI) / 6,
      d = r - ((i % 103) * r) / 183;
    const px = x + Math.cos(a) * d,
      py = y + Math.sin(a) * d * 0.91;
    p.rect(
      px,
      py,
      i % 7 === 0 ? 3 : 2,
      2,
      ['#25215480', '#5733b8', '#8853f3', '#b084ff', '#e7d4ff', '#687bff'][i % 6],
    );
  }
  p.ellipse(x, y, Math.round(r * 0.42), Math.round(r * 0.44), '#080617');
}
function wardrobe(p, f) {
  p.rect(5, 2, 63, 93, '#31172a');
  p.rect(9, 7, 56, 84, '#80432d');
  p.rect(6, 4, 63, 5, '#d08150');
  for (const x of [12, 38]) {
    p.rect(x, 12, 23, 74, '#9b5038');
    p.rect(x + 3, 15, 17, 64, '#643328');
    p.line(x + 5, 17, x + 5, 76, '#b26748');
  }
  if (f) {
    p.rect(28, 12, 30, 72, '#161c30');
    serum(p, 34, 41);
    p.rect(27, 71, 32, 4, '#895737');
  }
  p.rect(30, 46, 3, 7, '#edbb6a');
  p.rect(40, 46, 3, 7, '#edbb6a');
}
art('survivor', 55, 43, (p, f) => survivor(p, f), 8);
art('heavy', 56, 39, (p, f) => alien(p, f), 4);
art('scout', 56, 35, (p, f) => alien(p, f, true), 4);
art('wardrobe', 73, 96, wardrobe, 2);
art('vortex', 112, 112, portal, 12);
art('serum', 18, 30, (p) => serum(p, 0, 0));
art('flag', 44, 63, (p) => {
  p.rect(10, 4, 4, 56, '#ecb96c');
  p.rect(6, 56, 17, 5, '#a87345');
  p.poly(
    [
      [14, 8],
      [41, 11],
      [32, 20],
      [41, 27],
      [14, 26],
    ],
    '#f55c60',
  );
  p.ellipse(22, 18, 5, 5, '#ffe8c7');
  p.ellipse(22, 18, 3, 3, '#f55c60');
});
art('finish', 44, 63, (p) => {
  p.rect(10, 4, 4, 55, '#ffcb73');
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 5; x++)
      p.rect(14 + x * 5, 9 + y * 5, 5, 5, (x + y) % 2 ? '#222438' : '#fff4d6');
});
art('tile', 80, 40, (p) => {
  p.rect(0, 0, 80, 40, '#262239');
  p.rect(0, 0, 80, 6, '#9c7bc8');
  for (let i = 0; i < 9; i++) {
    const x = (i * 27) % 80,
      y = 8 + ((i * 13) % 25);
    p.rect(x, y, 17, 7, i % 2 ? steel : '#39324e');
    p.dot(x + 2, y + 2, '#827095');
  }
  p.line(6, 30, 26, 38, '#17182f', 2);
});
art('wood', 80, 33, (p) => {
  p.rect(0, 0, 80, 33, '#803d2f');
  p.rect(0, 0, 80, 5, '#e19758');
  for (let y = 8; y < 32; y += 8) {
    p.rect(0, y, 80, 2, '#512735');
    p.rect((y * 37) % 57, y + 4, 23, 1, '#b4603d');
  }
});
art(
  'acid',
  80,
  25,
  (p, f) => {
    p.rect(0, 6, 80, 19, '#174430');
    for (let i = 0; i < 16; i++) {
      const x = (i * 11) % 80;
      p.ellipse(x, 8 + Math.round(Math.sin(i + f) * 3), 5, 2, '#8de84b');
      p.dot(x, 15 + (i % 6), '#59aa3e');
    }
  },
  4,
);
art(
  'tank',
  52,
  91,
  (p, f) => {
    p.rect(7, 3, 39, 85, '#272a46');
    p.rect(11, 10, 31, 67, '#256183');
    p.rect(14, 18, 25, 55, f % 2 ? '#267955' : '#2691a6');
    p.rect(16, 18, 3, 51, '#7fdfcc');
    p.rect(5, 4, 43, 9, steel);
    p.rect(5, 76, 43, 10, steel);
    for (let i = 0; i < 7; i++)
      p.ellipse(23 + ((i * 13) % 14), 22 + ((i * 17 - f * 3 + 100) % 43), 2, 2, '#9ce5a4');
  },
  4,
);
art(
  'terminal',
  67,
  65,
  (p, f) => {
    p.rect(1, 38, 64, 7, '#494159');
    p.rect(7, 45, 5, 20, steel);
    p.rect(55, 45, 5, 20, steel);
    p.rect(17, 5, 40, 31, '#151834');
    p.rect(21, 8, 32, 24, f === 2 ? '#6a253d' : '#164855');
    for (let i = 0; i < 4; i++)
      p.rect(24, 12 + i * 4, 5 + ((i * 7 + f) % 17), 1, f === 2 ? '#ff6977' : cyan);
    p.line(0, 54, 30, 61, '#39243e', 2);
  },
  4,
);
art(
  'debris',
  24,
  24,
  (p, f) => {
    p.poly(
      [
        [3, 8],
        [11, 2],
        [20, 5],
        [22, 14],
        [14, 22],
        [2, 17],
      ],
      '#272039',
    );
    p.line(6, 10, 13, 6, '#806a9c', 2);
    p.dot(17, 13, '#c098db');
    p.dot((f * 3) % 23, 2, cyan);
  },
  4,
);
art(
  'alarm',
  44,
  22,
  (p, f) => {
    p.ellipse(22, 11, 20, 10, f % 2 ? '#802d4a90' : '#3e213c60');
    p.ellipse(22, 10, 8, 6, f % 2 ? '#ff6965' : '#742842');
    p.rect(15, 4, 14, 2, '#d7a094');
  },
  4,
);
art('sofa', 132, 65, (p) => {
  p.rect(15, 7, 106, 43, '#712733');
  p.rect(20, 10, 94, 30, '#ae4243');
  p.rect(21, 16, 42, 19, '#bb5050');
  p.rect(66, 16, 42, 19, '#bc4e48');
  p.rect(1, 29, 20, 27, '#91383c');
  p.rect(112, 29, 19, 27, '#91383c');
  p.rect(14, 39, 105, 19, '#cf5a4f');
  p.rect(25, 57, 7, 7, '#492637');
  p.rect(104, 57, 7, 7, '#492637');
});
art(
  'tv',
  90,
  72,
  (p, f) => {
    p.rect(4, 4, 79, 49, '#352438');
    p.rect(9, 8, 68, 39, f === 3 ? '#713eda' : '#222c50');
    for (let i = 0; i < 8; i++)
      p.rect(12, 10 + i * 4, 19 + ((i * 13) % 45), 1, f === 3 ? '#cca6fc' : '#39486d');
    p.rect(0, 54, 90, 18, '#7e3828');
    p.rect(11, 60, 27, 8, '#9a583b');
    p.rect(46, 60, 28, 8, '#9a583b');
  },
  4,
);
art(
  'plant',
  56,
  67,
  (p, f) => {
    if (f >= 4) {
      const x = 7 + (f - 4) * 9;
      p.ellipse(x + 6, 57, 8, 5, '#9b887d');
      p.ellipse(x + 1, 54, 3, 3, '#d2a69b');
      p.dot(x - 1, 57, '#452e40');
      p.line(x + 12, 57, x + 21, 60, '#a77873');
      return;
    }
    p.poly(
      [
        [15, 45],
        [43, 45],
        [36, 65],
        [21, 65],
      ],
      '#b86a43',
    );
    for (let i = 0; i < 7; i++) {
      const x = 8 + i * 6,
        y = 17 + ((i * 7) % 21);
      p.line(28, 51, x, y, '#485a38');
      p.ellipse(x, y, 7, 4, i % 2 ? '#789956' : '#426541');
    }
  },
  8,
);
art('bookcase', 86, 105, (p) => {
  p.rect(2, 2, 81, 101, '#57302a');
  p.rect(6, 4, 73, 4, '#d18a52');
  for (let y = 30; y < 103; y += 31) {
    for (let i = 0; i < 10; i++)
      p.rect(
        9 + i * 6,
        y - 9 - (i % 4) * 3,
        4,
        9 + (i % 4) * 3,
        ['#bf6551', '#dfad67', '#667d68', '#a57aa2'][i % 4],
      );
    p.rect(7, y, 74, 5, '#a5643e');
  }
});
art('table', 92, 38, (p) => {
  p.rect(3, 10, 87, 9, '#a56340');
  p.rect(8, 19, 5, 18, '#5c3229');
  p.rect(78, 19, 5, 18, '#5c3229');
  p.rect(27, 7, 29, 4, '#bb7856');
  p.rect(58, 3, 6, 8, '#e8c39c');
});
art('skyline', 480, 270, (p) => {
  p.rect(0, 0, 480, 270, '#15152f');
  for (let i = 0; i < 17; i++) {
    const x = i * 30,
      y = 86 + ((i * 47) % 100);
    p.rect(x, y, 22 + (i % 4), 180, '#20213f');
    p.poly(
      [
        [x, y],
        [x + 6, y - 12],
        [x + 12, y - 4],
        [x + 21, y - 18],
        [x + 22, y + 2],
      ],
      '#20213f',
    );
    for (let j = 0; j < 7; j++)
      p.rect(x + 3 + (j % 3) * 6, y + 8 + j * 11, 2, 2, j % 4 ? '#383557' : '#b76971');
  }
  for (let i = 0; i < 7; i++) p.ellipse(25 + i * 70, 112 + ((i * 17) % 53), 45, 9, '#8172ad24');
});
art('labwall', 480, 270, (p) => {
  for (let x = 0; x < 480; x += 110) {
    p.rect(x, 96, 92, 112, '#34334b70');
    p.rect(x + 7, 102, 77, 64, '#151a37a0');
    p.rect(x + 8, 163, 75, 3, '#50718b70');
    p.line(x + 18, 100, x + 39, 151, '#7186a260', 2);
    p.rect(x + 95, 0, 7, 245, '#49405f80');
  }
  p.line(0, 195, 479, 195, '#58456a98', 7);
  p.line(0, 211, 479, 211, '#242543', 4);
});
art('roomwall', 480, 270, (p) => {
  for (let y = 0; y < 270; y++) p.rect(0, y, 480, 1, y < 190 ? '#a8553e' : '#654034');
  for (let x = 0; x < 480; x += 31) p.rect(x, 0, 2, 207, '#b9684b');
  for (let i = 0; i < 3; i++) {
    const x = 67 + i * 165;
    p.ellipse(x, 108, 52, 61, '#ce7c4c');
    p.ellipse(x, 108, 29, 39, '#e39658');
    p.line(x, 0, x, 49, '#633b34', 2);
    p.poly(
      [
        [x - 12, 54],
        [x + 12, 54],
        [x + 19, 63],
        [x - 19, 63],
      ],
      '#543033',
    );
    p.rect(x - 11, 64, 22, 3, '#ffd191');
  }
  p.rect(0, 200, 480, 7, '#713c30');
});
art('riftwall', 480, 270, (p) => {
  p.rect(0, 0, 480, 270, '#100d28');
  for (let i = 0; i < 120; i++) {
    const x = (i * 79) % 480,
      y = (i * 31) % 270;
    p.line(
      x,
      y,
      x + 14 + (i % 27),
      y - 5 - (i % 22),
      i % 7 === 0 ? '#b98bdf' : '#251849',
      (i % 3) + 1,
    );
  }
});
art('cables', 480, 270, (p) => {
  for (let i = 0; i < 6; i++) {
    let x = i * 77;
    for (let j = 0; j < 53; j++)
      p.rect(x + j, 10 + Math.sin((j / 53) * Math.PI) * 18 + (i % 3) * 4, 3, 2, '#12132ed8');
    p.rect(x, 2, 8, 17, '#17162f');
  }
  for (let i = 0; i < 11; i++) p.rect(i * 43, 259 + ((i * 13) % 10), 18, 7, '#17172ed0');
});
for (const [name, color, letter] of [
  ['teun', '#7357C8', 'T'],
  ['daan', '#39B9B0', 'D'],
])
  art(name, 48, 48, (p) => {
    p.rect(0, 0, 48, 48, black);
    p.ellipse(24, 24, 21, 21, color);
    p.ellipse(24, 24, 17, 17, steel);
    p.rect(12, 11, 24, 26, black);
    if (letter === 'T') {
      p.rect(16, 14, 16, 5, cyan);
      p.rect(22, 18, 5, 15, cyan);
    } else {
      p.rect(16, 14, 5, 19, cyan);
      p.rect(20, 14, 9, 4, cyan);
      p.rect(28, 17, 4, 13, cyan);
      p.rect(20, 29, 9, 4, cyan);
    }
  });
art('cover', 426, 240, (p) => {
  p.rect(0, 0, 426, 240, black);
  for (let i = 0; i < 28; i++) p.rect((i * 53) % 426, 90 + ((i * 37) % 150), 20, 150, '#1b1b38');
  portal(p, 5, 277, 113, 100);
  for (let x = 0; x < 180; x += 17) p.rect(x, 184 + (x % 4), 18, 25, steel);
  survivor(p, 0, 88, 144);
});
art('ending', 426, 240, (p) => {
  for (let y = 0; y < 240; y++) p.rect(0, y, 426, 1, y < 140 ? '#6b4c6a' : '#d99b73');
  p.ellipse(300, 131, 41, 38, '#ffc28a');
  for (let i = 0; i < 25; i++) p.rect(i * 18, 150 + ((i * 17) % 66), 15, 90, '#27263c');
  const h = new Pixels(55, 43);
  survivor(h, 6);
  p.blit(h, 128, 104, 3);
  serum(p, 210, 100);
});
const vis = (asset, extra = {}) => ({ asset, ...extra });
const loop = (asset, n = 4, fps = 5) =>
  vis(asset, { animations: { idle: { frames: Array.from({ length: n }, (_, i) => i), fps } } });
const objects = [];
function add(id, kind, x, y, w, h, extra = {}) {
  objects.push({ id, kind, x, y, w, h, ...extra });
}
const ground = (id, x, w, asset = 'tile') =>
  add(id, 'ground', x, 452, w, 74, { visual: vis(asset, { mode: 'tile' }) });
const platform = (id, x, y, w, asset = 'tile') =>
  add(id, 'platform', x, y, w, 20, { visual: vis(asset) });
const coin = (id, x, y) => add(id, 'coin', x, y, 19, 20);
function route(prefix, start, end, gaps, material = 'tile') {
  let x = start;
  for (const [i, gap] of gaps.entries()) {
    ground(prefix + '-floor-' + i, x, gap - x, material);
    if (prefix !== 'room')
      add(prefix + '-acid-' + i, 'lava', gap, 516, 132, 22, { visual: loop('acid') });
    if (i % 2 === 0)
      add(prefix + '-lift-' + i, 'movingY', gap + 40, 414, 62, 18, {
        range: 17,
        speed: 30,
        visual: vis(material),
      });
    else
      add(prefix + '-lift-' + i, 'movingX', gap + 43, 416, 58, 18, {
        range: 19,
        speed: 40,
        visual: vis(material),
      });
    x = gap + 132;
  }
  ground(prefix + '-floor-end', x, end - x, material);
}
route('lab', 0, 8150, [690, 1590, 2470, 3280, 4150, 5050, 5840, 6600, 7280]);
route('rift', 8350, 10400, [8870, 9560]);
route('room', 10600, 15520, [11540, 12640, 13640, 14400], 'wood');
for (const [i, x] of [
  1210, 2130, 2860, 3660, 4620, 5520, 6240, 7030, 7690, 8560, 9270, 9860, 11180, 12280, 13330,
  14210, 14890,
].entries()) {
  platform('step-' + i, x, 387 - (i % 3) * 7, 118, i > 11 ? 'wood' : 'tile');
  coin('high-coin-' + i, x + 60, 350 - (i % 3) * 7);
}
for (const [i, x] of [1740, 2700, 3120, 3560, 3950, 4450, 4780, 5360].entries()) {
  const small = i % 2 === 1;
  add('alien-' + i, 'enemy', x, small ? 423 : 404, small ? 47 : 76, small ? 29 : 48, {
    visual: loop(small ? 'scout' : 'heavy'),
    enemy: {
      name: small ? 'Verkenner' : 'Biomechanische wachter',
      behavior: { move: 'patrol', range: 40, speed: small ? 84 : 36 },
    },
  });
}
for (const [name, x] of [
  ['lab-checkpoint', 5600],
  ['room-checkpoint', 10640],
])
  add(name, 'checkpoint', x, 380, 95, 72, {
    visual: vis('flag', { fit: 'native', offsetY: 9 }),
    respawn: { x: x + 52, y: 422 },
  });
for (let i = 0; i < 29; i++) {
  const x = 165 + i * 265;
  add('lab-prop-' + i, 'decoration', x, 315 - (i % 3) * 18, i % 2 ? 105 : 67, i % 2 ? 125 : 105, {
    visual: { ...loop(i % 2 ? 'tank' : 'terminal'), depth: -8 },
  });
  if (i % 3 === 0)
    add('alarm-' + i, 'decoration', x + 67, 137, 55, 26, { visual: loop('alarm', 4, 3) });
  coin('lab-coin-' + i, x + 105, 420);
}
add('cabinet-hint', 'decoration', 7680, 293, 40, 25, {
  visual: loop('alarm'),
  text: 'De kast staat scheef. Druk ↑ bij de kier.',
});
add('secret-cabinet', 'teleporter', 7920, 339, 110, 113, {
  visual: vis('wardrobe'),
  portal: { destination: { x: 8410, y: 422 } },
});
add('secret-marker', 'secret', 8400, 409, 55, 43, { visual: vis('debris', { alpha: 0 }) });
add('return-lab', 'teleporter', 8360, 375, 37, 77, {
  visual: vis('wardrobe'),
  portal: { destination: { x: 7830, y: 422 } },
});
for (let i = 0; i < 18; i++)
  add(
    'drifting-' + i,
    'decoration',
    8450 + i * 99,
    130 + ((i * 41) % 220),
    27 + (i % 4) * 7,
    25 + (i % 4) * 8,
    {
      visual: loop('debris'),
      motion: { axis: i % 2 ? 'y' : 'x', distance: 12 + (i % 4) * 9, period: 2 + (i % 4) * 0.5 },
    },
  );
add('pull', 'zone', 9880, 245, 440, 207, {
  visual: vis('debris', { alpha: 0 }),
  zone: { forceX: 95 },
});
add('spring-final', 'spring', 10039, 423, 47, 29);
add('black-hole', 'teleporter', 10205, 305, 155, 147, {
  visual: loop('vortex', 12, 12),
  portal: { activation: 'auto', destination: { x: 10680, y: 422 } },
});
add('living-room', 'objective', 10720, 358, 125, 94);
for (let i = 0; i < 20; i++) {
  const x = 10710 + i * 232;
  const [asset, w, h] = [
    ['sofa', 158, 77],
    ['tv', 105, 91],
    ['table', 108, 39],
    ['plant', 69, 91],
    ['bookcase', 110, 145],
  ][i % 5];
  add('furniture-' + i, 'decoration', x, 448 - h, w, h, {
    visual: {
      ...(asset === 'tv' ? loop(asset, 4, 2) : asset === 'plant' ? loop(asset, 8, 2) : vis(asset)),
      depth: -8,
    },
  });
  coin('room-coin-' + i, x + 83, 420);
}
add('serum-cabinet', 'chest', 15110, 342, 104, 110, {
  visual: vis('wardrobe', { animations: { open: { frames: [1] } } }),
  chest: { rewards: [{ kind: 'key', key: 'serum' }, { kind: 'bonus' }] },
});
add('rescue', 'finish', 15390, 388, 44, 64, { visual: vis('finish') });
const melody = [45, 48, 52, 48, 43, 47, 50, 47, 40, 45, 48, 45, 43, 47, 52, 47];
const visit = (ids, label) => ({ condition: { type: 'visit', ids }, label });
const serumGoal = { condition: { type: 'keys', ids: ['serum'] }, label: 'Serum gevonden' };
function region(asset, start, end, foreground = false) {
  const layers = [];
  for (let x = start; x < end; x += 1920) {
    layers.push({
      id: asset + '-' + x,
      x,
      width: Math.min(1920, end - x),
      height: 540,
      visual: vis(asset, { mode: 'tile', scale: 2 }),
      parallax: 1,
      repeatX: false,
      foreground,
    });
  }
  return layers;
}
const level = {
  id,
  version: 1,
  name: 'THE LAST PORTAL',
  difficulty: 'Hard',
  tutorial: false,
  targetTime: 60,
  story:
    'De invasie heeft de aarde verwoest. In een verlaten laboratorium vindt een overlever de sporen van een laatste experiment. Achter een scheve kast vervormt de lucht. Waarheen leidt het zwarte gat?',
  goal: 'Ontdek de doorgang achter de kast. Vind het serum aan de andere kant.',
  instructions: '← → bewegen · Spatie springen · ↑ kast openen of doorgang gebruiken.',
  makers: [
    { name: 'Teun', avatar: '#7357C8', avatarAsset: 'teun' },
    { name: 'Daan', avatar: '#39B9B0', avatarAsset: 'daan' },
  ],
  palette: {
    sky: '#15152f',
    far: '#22223e',
    near: '#464166',
    ground: '#262239',
    accent: '#79fbea',
  },
  character: {
    name: 'De overlever',
    color: '#bc936f',
    visual: vis('survivor', {
      fit: 'native',
      offsetX: -6,
      offsetY: -11,
      animations: {
        idle: { frames: [0] },
        walk: { frames: [0, 1, 0, 2], fps: 10 },
        jump: { frames: [3] },
        fall: { frames: [4] },
        hurt: { frames: [5] },
        victory: { frames: [6, 7], fps: 3 },
      },
    }),
  },
  world: { width: 15520, height: 540 },
  spawn: { x: 70, y: 422 },
  music: { tempo: 98, notes: melody },
  goals: [serumGoal],
  events: [
    {
      id: 'warm-room',
      when: [visit(['living-room'], 'Woonkamer bereikt')],
      actions: [
        { type: 'music', tempo: 86, notes: [60, 64, 67, 72, 67, 64, 62, 65, 69, 67, 64, 60] },
        { type: 'message', text: 'Een woonkamer? Zoek het serum in de laatste kast.' },
      ],
    },
    {
      id: 'serum-discovered',
      when: [serumGoal],
      actions: [
        {
          type: 'message',
          text: 'De wereld is nog niet verloren... Breng het serum naar de vlag.',
        },
      ],
    },
  ],
  assets,
  background: {
    layers: [
      { id: 'ruined-city', visual: vis('skyline'), width: 960, height: 540, parallax: 0.36 },
      ...region('labwall', 0, 8310),
      ...region('riftwall', 8310, 10480),
      ...region('roomwall', 10480, 15520),
      ...region('cables', 0, 8270, true),
    ],
  },
  presentation: { card: 'cover', story: 'cover', completion: 'ending' },
  objects,
};
function sound(name, seconds, frequency) {
  const rate = 22050,
    n = Math.round(rate * seconds),
    b = Buffer.alloc(44 + n * 2);
  b.write('RIFF');
  b.writeUInt32LE(b.length - 8, 4);
  b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate * 2, 28);
  b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34);
  b.write('data', 36);
  b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    b.writeInt16LE(
      Math.round(
        6000 *
          Math.sin((Math.PI * i) / n) ** 2 *
          (Math.sin(t * frequency * Math.PI * 2 + t * t * 260) + 0.26 * Math.sin(t * 2719)),
      ),
      44 + i * 2,
    );
  }
  writeFileSync('public/' + folder + '/' + name + '.wav', b);
  assets[name] = { type: 'audio', src: folder + '/' + name + '.wav' };
}
sound('transfer', 0.64, 55);
sound('alien-hit', 0.27, 98);
sound('hope', 0.95, 220);
level.audio = { effects: { door: 'transfer', enemy: 'alien-hit', finish: 'hope' } };
assets['illustrated-cover'] = { type: 'image', src: folder + '/illustrated-cover.png' };
level.presentation.card = 'illustrated-cover';
level.presentation.story = 'illustrated-cover';
writeFileSync('public/levels/' + id + '/level.json', JSON.stringify(level, null, 2) + '\n');
const registry = 'public/levels/index.json';
const current = JSON.parse(readFileSync(registry, 'utf8'));
if (!current.includes(id + '/level.json')) current.push(id + '/level.json');
writeFileSync(registry, JSON.stringify(current, null, 2) + '\n');
