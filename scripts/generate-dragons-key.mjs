import { Pixels } from './pixel-art.mjs';
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const id = 'the-dragons-key';
const folder = 'assets/' + id;
mkdirSync('public/' + folder, { recursive: true });
mkdirSync('public/levels/' + id, { recursive: true });
const assets = {};
const ink = '#1c1832',
  gold = '#e9b64d',
  light = '#fff1aa',
  blue = '#3479de';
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
function knight(p, f) {
  const s = f === 1 || f === 3 ? 3 : f === 2 || f === 4 ? -3 : 0;
  p.poly(
    [
      [17, 19],
      [8, 21],
      [0, 30 + s],
      [4, 37 + s],
      [15, 33],
      [20, 27],
    ],
    '#164d9f',
  );
  p.line(14, 22, 3, 32 + s, blue, 3);
  p.ellipse(22, 12, 10, 9, ink);
  p.ellipse(22, 11, 8, 7, gold);
  p.poly(
    [
      [15, 7],
      [11, 4],
      [16, 2],
      [20, 0],
      [24, 3],
      [22, 5],
    ],
    blue,
  );
  p.rect(23, 9, 8, 6, '#735131');
  p.rect(25, 10, 4, 2, ink);
  p.rect(17, 7, 3, 5, light);
  p.rect(16, 19, 14, 13, '#a97136');
  p.rect(19, 19, 10, 10, gold);
  p.line(22, 21, 26, 21, light);
  p.rect(17 + s, 30, 5, 9, gold);
  p.rect(25 - s, 30, 5, 9, '#a77739');
  p.rect(16 + s, 38, 8, 3, ink);
  p.rect(25 - s, 38, 8, 3, ink);
  p.poly(
    [
      [9, 20],
      [20, 20],
      [19, 31],
      [15, 35],
      [10, 30],
    ],
    gold,
  );
  p.poly(
    [
      [11, 22],
      [18, 22],
      [17, 30],
      [14, 32],
      [11, 28],
    ],
    '#245fb7',
  );
  p.line(12, 25, 17, 25, light);
  p.line(14, 23, 14, 29, light);
  p.line(28, 24, 39, f >= 6 ? 7 : f === 3 ? 15 : 18, '#d7e8f4', 2);
  p.line(29, 20, 33, 26, gold, 2);
}
function dragon(p, f, boss = false) {
  if (f === 5) return;
  const red = boss ? '#b32c37' : '#c03e3c',
    orange = '#ed7c44';
  p.poly(
    [
      [31, 24],
      [24, 11],
      [24, 2],
      [39, 9],
      [51, 3],
      [58, 8],
      [66, 4],
      [71, 16],
      [57, 17],
      [53, 25],
    ],
    '#642346',
  );
  p.poly(
    [
      [30, 20],
      [26, 5],
      [42, 13],
      [51, 7],
      [54, 18],
      [62, 9],
      [66, 12],
      [56, 20],
      [49, 23],
    ],
    red,
  );
  p.line(6, 31, 20, 39, red, 4);
  p.line(20, 39, 34, 32, red, 5);
  p.line(6, 31, 1, 24, orange, 3);
  p.ellipse(46, 27, 22, 12, ink);
  p.ellipse(46, 27, 20, 11, red);
  p.ellipse(51, 32, 15, 7, orange);
  for (let i = 0; i < 5; i++) {
    p.line(35 + i * 6, 28 + (i % 2), 37 + i * 6, 30 + (i % 2), '#74283d', 2);
  }
  p.ellipse(64, 20, 11, 9, red);
  p.rect(67, 21, 11, 6, orange);
  p.poly(
    [
      [58, 16],
      [58, 7],
      [63, 13],
      [67, 10],
      [68, 16],
    ],
    gold,
  );
  p.rect(67, 17, 4, 3, light);
  p.dot(70, 18, ink);
  p.rect(72, 24, 7, f === 3 ? 4 : 2, ink);
  p.dot(72, 26, light);
  p.dot(76, 26, light);
  const a = f % 2 ? 3 : 0;
  p.line(40, 34, 36 + a, 42, red, 5);
  p.line(55, 34, 59 - a, 42, red, 5);
  p.rect(35 + a, 43, 9, 2, orange);
  p.rect(58 - a, 43, 9, 2, orange);
  if (f === 4)
    for (let i = 0; i < 7; i++) p.rect((i * 13) % 80, 12 + ((i * 7) % 30), 3, 2, '#ffb84c');
}
function princess(p, x = 0, y = 0) {
  p.ellipse(x + 15, y + 13, 11, 12, '#603343');
  p.rect(x + 6, y + 13, 18, 20, '#673748');
  p.rect(x + 10, y + 8, 11, 13, '#eeb18c');
  p.dot(x + 17, y + 14, ink);
  p.poly(
    [
      [x + 7, y + 10],
      [x + 7, y + 3],
      [x + 12, y + 6],
      [x + 15, y],
      [x + 19, y + 6],
      [x + 24, y + 3],
      [x + 23, y + 10],
    ],
    gold,
  );
  p.poly(
    [
      [x + 10, y + 21],
      [x + 21, y + 21],
      [x + 29, y + 45],
      [x + 1, y + 45],
    ],
    '#984cb7',
  );
  p.line(x + 14, y + 23, x + 10, y + 42, '#e699e7', 3);
  p.rect(x + 10, y + 26, 12, 2, gold);
}
function tree(p, x, y, h, c) {
  p.poly(
    [
      [x - 12, y],
      [x - 8, y - h],
      [x + 5, y - h],
      [x + 9, y],
      [x + 22, y + 8],
      [x - 25, y + 9],
    ],
    c,
  );
  p.line(x - 2, y - h / 2, x - 34, y - h * 0.78, c, 8);
  p.line(x + 1, y - h * 0.69, x + 30, y - h * 0.91, c, 7);
  for (let i = 0; i < 7; i++)
    p.ellipse(x + ((i * 21) % 68) - 34, y - h + ((i * 9) % 36), 28, 12, c);
}
function masonry(p, w, h) {
  p.rect(0, 0, w, h, '#332846');
  for (let y = 1; y < h; y += 10)
    for (let x = -(y % 3) * 7; x < w; x += 23) {
      p.rect(x, y, 21, 8, ['#59435c', '#70536b', '#47354e'][Math.abs(x + y) % 3]);
      p.rect(x + 2, y, 16, 1, '#886a7f');
      p.dot(x + 4, y + 4, '#352b45');
    }
}
function tower(p, x, y, h, c) {
  p.rect(x, y, 32, h, c);
  p.poly(
    [
      [x - 7, y + 3],
      [x + 16, y - 34],
      [x + 40, y + 3],
    ],
    c,
  );
  p.rect(x + 14, y - 43, 2, 12, c);
  p.poly(
    [
      [x + 16, y - 43],
      [x + 34, y - 39],
      [x + 16, y - 36],
    ],
    '#9a385c',
  );
  for (let i = 0; i < 4; i++) {
    p.rect(x + 13, y + 12 + i * 20, 6, 9, '#251d44');
    p.rect(x + 15, y + 15 + i * 20, 2, 4, '#d58156');
  }
}
art('knight', 43, 42, knight, 8);
art('princess', 31, 46, (p) => princess(p));
art('dragon', 80, 47, (p, f) => dragon(p, f, true), 6);
art('wyrm', 80, 47, (p, f) => dragon(p, f), 2);
art(
  'goblin',
  41,
  35,
  (p, f) => {
    p.ellipse(19, 12, 10, 8, '#426e4c');
    p.poly(
      [
        [10, 13],
        [0, 4],
        [12, 7],
        [24, 7],
        [37, 3],
        [30, 14],
      ],
      '#72a856',
    );
    p.ellipse(19, 11, 9, 7, '#89b75c');
    p.rect(19, 8, 5, 3, '#eaaf61');
    p.dot(22, 9, ink);
    p.rect(18, 15, 8, 2, ink);
    p.dot(21, 16, light);
    p.rect(12, 19, 16, 10, '#593e3c');
    p.rect(12 + f * 3, 27, 5, 7, '#3f6648');
    p.rect(23 - f * 3, 27, 5, 7, '#3f6648');
    p.line(27, 23, 35, 13, '#a3744c', 3);
    p.line(34, 14, 38, 7, '#b3a5b6', 2);
  },
  2,
);
art('stone', 92, 38, (p) => masonry(p, 92, 38));
art('moss', 92, 38, (p) => {
  masonry(p, 92, 38);
  p.rect(0, 0, 92, 5, '#b3b868');
  p.rect(0, 5, 92, 4, '#566844');
  for (let i = 0; i < 15; i++) p.rect((i * 7) % 92, 5, 2 + (i % 4), 3 + ((i * 11) % 9), '#72944d');
});
art('beam', 76, 26, (p) => {
  p.rect(0, 2, 76, 22, '#542e35');
  p.rect(0, 2, 76, 4, '#da9a54');
  for (let x = 2; x < 76; x += 15) {
    p.rect(x, 7, 12, 13, '#9b5b39');
    p.dot(x + 2, 15, gold);
    p.rect(x + 7, 9, 6, 1, '#ba814b');
  }
});
art('spikes', 64, 29, (p) => {
  for (let x = 0; x < 64; x += 16) {
    p.poly(
      [
        [x, 27],
        [x + 7, 0],
        [x + 15, 27],
      ],
      '#69445a',
    );
    p.poly(
      [
        [x + 3, 24],
        [x + 7, 5],
        [x + 9, 24],
      ],
      '#ccb6bc',
    );
  }
  p.rect(0, 25, 64, 4, '#673343');
});
art(
  'flag',
  65,
  72,
  (p, f) => {
    p.rect(12, 8, 4, 63, gold);
    p.ellipse(14, 7, 4, 4, light);
    p.poly(
      [
        [16, 14],
        [60, 13 + f * 2],
        [54, 48],
        [18, 49],
      ],
      f ? '#3479de' : '#2454a0',
    );
    p.poly(
      [
        [25, 29],
        [30, 34],
        [34, 23],
        [40, 34],
        [46, 27],
        [44, 40],
        [26, 40],
      ],
      gold,
    );
  },
  2,
);
art('banner', 46, 80, (p) => {
  p.rect(1, 2, 44, 4, gold);
  p.poly(
    [
      [5, 6],
      [41, 6],
      [41, 64],
      [22, 78],
      [5, 64],
    ],
    '#ba374b',
  );
  p.poly(
    [
      [18, 21],
      [28, 22],
      [32, 29],
      [24, 36],
      [28, 47],
      [18, 53],
      [22, 44],
      [14, 38],
      [10, 26],
    ],
    '#50243c',
  );
});
art(
  'torch',
  47,
  57,
  (p, f) => {
    p.ellipse(24, 22, 21, 19, '#ffb05b35');
    p.poly(
      [
        [14, 36],
        [10, 27],
        [19, 12],
        [23, 18],
        [29, 5 + f * 3],
        [36, 25],
        [31, 36],
      ],
      '#e56b40',
    );
    p.poly(
      [
        [18, 35],
        [18, 26],
        [25, 15 + f * 3],
        [31, 29],
        [28, 35],
      ],
      '#ffe48c',
    );
    p.rect(14, 36, 21, 5, gold);
    p.rect(20, 41, 9, 14, '#885237');
  },
  3,
);
art(
  'crystal',
  42,
  45,
  (p, f) => {
    p.ellipse(20, 37, 18, 7, '#c778ff38');
    for (let i = 0; i < 3; i++) {
      let x = i * 12 + 4,
        y = [16, 4, 20][i];
      p.poly(
        [
          [x - 4, 38],
          [x - 1, y + 6],
          [x + 4, y],
          [x + 10, y + 8],
          [x + 9, 38],
        ],
        '#9656ce',
      );
      p.line(x + 4, y + 4, x + 2, 35, f ? '#f8cbff' : '#c482e2', 2);
    }
  },
  2,
);
art('branch', 95, 158, (p) => {
  tree(p, 53, 154, 111, '#183240');
  p.ellipse(52, 36, 31, 17, '#244657');
  p.line(39, 77, 46, 124, '#32605c', 2);
});
art(
  'water',
  80,
  130,
  (p, f) => {
    p.rect(6, 2, 69, 126, '#507ccdba');
    for (let i = 0; i < 20; i++) {
      const x = ((i * 17) % 69) + 6,
        y = (i * 23 + f * 11) % 129;
      p.rect(x, y, 2, 12, '#cbf3ffb0');
      p.rect(x - 2, y + 5, 3, 4, '#89baf3b0');
    }
    p.ellipse(39, 121, 37, 6, '#bbdaffab');
  },
  8,
);
art(
  'chest',
  65,
  48,
  (p, f) => {
    p.rect(5, 18, 55, 26, '#6b392a');
    p.ellipse(32, 21, 27, 14, '#ab6132');
    p.rect(6, 24, 53, 16, '#a26032');
    for (const x of [10, 48]) p.rect(x, 12, 6, 29, gold);
    p.rect(2, 23, 61, 4, '#d79549');
    p.rect(28, 24, 10, 11, light);
    p.rect(31, 27, 3, 5, ink);
    if (f) {
      p.rect(6, 9, 52, 16, '#5d352b');
      p.rect(7, 7, 50, 3, gold);
      p.ellipse(34, 24, 19, 7, '#ffdf67');
    }
  },
  2,
);
art(
  'key',
  30,
  21,
  (p, f) => {
    if (f) return;
    p.ellipse(8, 9, 8, 7, gold);
    p.ellipse(8, 9, 4, 3, ink);
    p.rect(13, 7, 16, 5, gold);
    p.rect(23, 10, 3, 7, light);
    p.rect(27, 10, 3, 5, gold);
    p.line(3, 5, 10, 4, light, 2);
  },
  2,
);
art(
  'bars',
  56,
  111,
  (p, f) => {
    if (f) return;
    for (let x = 3; x < 56; x += 12) {
      p.rect(x, 1, 5, 108, '#79677b');
      p.rect(x, 1, 1, 108, '#c5aeb0');
    }
    p.rect(0, 15, 56, 4, '#bb864f');
    p.rect(0, 84, 56, 5, '#bb864f');
  },
  2,
);
art('fireball', 22, 18, (p) => {
  p.poly(
    [
      [0, 9],
      [9, 4],
      [13, 1],
      [21, 7],
      [19, 14],
      [11, 17],
    ],
    '#e85d3e',
  );
  p.ellipse(14, 9, 5, 4, '#ffe19b');
  p.dot(15, 9, '#fff6ce');
});
art('shield', 30, 34, (p) => {
  p.poly(
    [
      [2, 2],
      [27, 2],
      [25, 21],
      [15, 33],
      [5, 23],
    ],
    gold,
  );
  p.poly(
    [
      [6, 6],
      [23, 6],
      [21, 20],
      [15, 28],
      [9, 20],
    ],
    blue,
  );
  p.line(15, 9, 15, 22, light, 2);
  p.line(10, 14, 20, 14, light, 2);
});
art('avatar', 48, 48, (p) => {
  p.rect(0, 0, 48, 48, ink);
  p.ellipse(24, 24, 21, 21, gold);
  p.ellipse(24, 24, 18, 18, '#e88ab8');
  p.rect(15, 12, 5, 25, light);
  p.line(20, 25, 32, 13, gold, 4);
  p.line(20, 24, 32, 36, gold, 4);
});
art('sky', 480, 270, (p) => {
  for (let y = 0; y < 270; y++)
    p.rect(0, y, 480, 1, y < 75 ? '#312453' : y < 148 ? '#514174' : '#464375');
  p.ellipse(141, 61, 34, 34, '#f4cbdb');
  p.ellipse(137, 58, 8, 6, '#d9a8d2');
  p.ellipse(157, 71, 11, 5, '#e7b5d6');
  for (let i = 0; i < 70; i++) p.dot((i * 53) % 480, (i * 31) % 151, i % 7 ? '#906d9f' : '#eec7c5');
  for (let i = 0; i < 8; i++) {
    const x = i * 75;
    p.poly(
      [
        [x - 58, 250],
        [x + 16, 117 + ((i * 21) % 70)],
        [x + 93, 254],
      ],
      '#3b3b63',
    );
  }
  for (let i = 0; i < 4; i++) tower(p, 335 + i * 34, 155 - (i % 2) * 34, 120, '#302947');
});
art('forest', 480, 270, (p) => {
  for (let i = 0; i < 9; i++)
    tree(p, 15 + i * 59, 265, 90 + ((i * 31) % 110), i % 2 ? '#242e50' : '#263958');
  for (let i = 0; i < 9; i++) p.ellipse(i * 57, 193 + ((i * 17) % 58), 46, 6, '#a292be28');
  for (let i = 0; i < 6; i++) {
    p.rect(i * 83 + 11, 227 - (i % 2) * 28, 2, 2, '#d3a075');
    p.rect(i * 83 + 16, 227 - (i % 2) * 28, 2, 2, '#d3a075');
  }
});
art('hall', 480, 270, (p) => {
  masonry(p, 480, 270);
  for (let i = 0; i < 4; i++) {
    const x = 18 + i * 116;
    p.ellipse(x + 36, 104, 34, 44, '#1f203e');
    p.rect(x + 3, 105, 67, 108, '#21213b');
    p.rect(x + 34, 99, 3, 112, '#55445f');
    p.rect(x + 4, 141, 64, 3, '#55445f');
    p.ellipse(x + 34, 102, 18, 19, '#62487b40');
  }
  p.rect(0, 221, 480, 5, '#88697b');
});
art('shrubs', 480, 270, (p) => {
  for (let i = 0; i < 17; i++) {
    const x = i * 31,
      y = 269 - ((i * 13) % 13);
    p.ellipse(x, y, 22, 11, '#172639dc');
    p.ellipse(x - 2, y - 2, 14, 6, '#26384cc0');
  }
  p.line(0, 0, 61, 8, '#191a32ed', 7);
  p.line(478, 0, 417, 13, '#191a32ed', 6);
});
art('web', 68, 58, (p) => {
  for (let i = 0; i < 5; i++) p.line(0, 0, 15 + i * 12, 56 - i * 12, '#b6a4b672');
  for (let i = 0; i < 5; i++) {
    p.line(i * 11, 0, 0, i * 9, '#b6a4b672');
    p.line(i * 11 + 8, 5, 5, i * 9 + 8, '#b6a4b672');
  }
});
art(
  'debris',
  68,
  66,
  (p, f) => {
    if (f === 3) return;
    for (let i = 0; i < 14; i++) {
      const x = (i * 23) % 67,
        y = (i * 17 + f * 6) % 66;
      p.rect(x, y, 2 + (i % 4), 3 + (i % 3), '#9b778a');
    }
  },
  4,
);
art('victory', 426, 240, (p) => {
  p.rect(0, 0, 426, 240, '#5f456d');
  p.ellipse(209, 126, 133, 103, '#b47981');
  for (let i = 0; i < 9; i++) tower(p, i * 53, 146 - (i % 2) * 31, 109, '#513955');
  for (let i = 0; i < 80; i++)
    p.rect((i * 79) % 426, (i * 37) % 210, 3, 2, [gold, '#f782a1', '#b897e5'][i % 3]);
  const k = new Pixels(43, 42);
  knight(k, 6);
  p.blit(k, 117, 95, 3);
  const q = new Pixels(31, 46);
  princess(q);
  p.blit(q, 222, 86, 3);
  p.rect(0, 221, 426, 19, '#9b655e');
});

const visual = (asset, extra = {}) => ({ asset, ...extra });
const clip = (frames, fps = 6, repeat = -1) => ({ frames, fps, repeat });
const animated = (asset, frames = [0, 1], fps = 6) =>
  visual(asset, { animations: { idle: clip(frames, fps), walk: clip(frames, fps) } });
const objects = [];
function add(id, kind, x, y, w, h, extra = {}) {
  objects.push({ id, kind, x, y, w, h, ...extra });
}
const coin = (id, x, y) => add(id, 'coin', x, y, 19, 19);
const floor = (id, x, w, asset) =>
  add(id, 'ground', x, 452, w, 74, { visual: visual(asset, { mode: 'tile' }) });
const platforms = (prefix, start, end, gaps, material) => {
  let x = start;
  for (const [i, gap] of gaps.entries()) {
    floor(prefix + '-floor-' + i, x, gap - x, material);
    add(prefix + '-spikes-' + i, 'spikes', gap + 3, 512, 126, 27, {
      visual: visual('spikes', { mode: 'tile' }),
    });
    const moving = i % 2 ? 'movingX' : 'movingY';
    add(prefix + '-bridge-' + i, moving, gap + 40, 410, 62, 20, {
      speed: 34,
      range: 18,
      visual: visual('beam'),
    });
    coin(prefix + '-guide-' + i, gap + 53, 370);
    x = gap + 132;
  }
  floor(prefix + '-floor-end', x, end - x, material);
};
platforms('forest', 0, 7030, [810, 1670, 2530, 3430, 4330, 5220, 6160], 'moss');
platforms('castle', 7030, 12780, [7460, 8250, 9130, 10110, 10920], 'stone');
floor('rescue-floor', 12780, 1050, 'stone');
floor('treasury-floor', 14000, 380, 'stone');
for (const [i, x] of [
  390, 1060, 1950, 2790, 3150, 3720, 4640, 5540, 6530, 7170, 7760, 8660, 9430, 10510, 11350, 12650,
  13070,
].entries()) {
  add('ledge-' + i, 'platform', x, 383 - (i % 3) * 8, 130, 22, {
    visual: visual(i < 9 ? 'moss' : 'stone'),
  });
  coin('upper-' + i, x + 56, 352 - (i % 3) * 8);
}
for (const [i, x] of [
  630, 1350, 2170, 3070, 3990, 4930, 5880, 6770, 7730, 8945, 9860, 11170,
].entries()) {
  const wyrm = i % 2 === 1;
  add('watch-' + i, 'enemy', x, wyrm ? 415 : 417, wyrm ? 64 : 45, wyrm ? 37 : 35, {
    visual: animated(wyrm ? 'wyrm' : 'goblin'),
    enemy: {
      name: wyrm ? 'Jonge draak' : 'Goblin',
      behavior: { move: 'patrol', range: 39, speed: wyrm ? 50 : 66 },
    },
  });
}
for (let i = 0; i < 20; i++) {
  const x = 180 + i * 335;
  add('forest-tree-' + i, 'decoration', x, 237 - (i % 3) * 25, 130, 195, {
    visual: visual('branch', { depth: -10 }),
    motion: { axis: 'x', distance: 3, period: 3 + (i % 3) },
  });
  add('crystal-' + i, 'decoration', x + 71, 408, 42, 44, {
    visual: animated('crystal', [0, 1], 3),
  });
  coin('forest-path-' + i, x + 122, 420);
}
for (let i = 0; i < 18; i++) {
  const x = 7080 + i * 365;
  add('torch-' + i, 'decoration', x, 327 - (i % 2) * 31, 52, 60, {
    visual: animated('torch', [0, 1, 2], 8),
  });
  add('hall-detail-' + i, 'decoration', x + 115, 152, 62, 94, {
    visual: visual(i % 3 ? 'banner' : 'web', { depth: -7 }),
  });
  coin('castle-path-' + i, x + 72, 420);
}
add('mission', 'decoration', 100, 314, 54, 67, {
  visual: animated('torch', [0, 1, 2]),
  text: 'Red de prinses! Volg het pad naar het kasteel.',
});
add('sluice', 'teleporter', 9450, 365, 86, 87, {
  visual: visual('water', { animations: { idle: clip([0, 1, 2, 3, 4, 5, 6, 7], 12) }, depth: 20 }),
  portal: { destination: { x: 14088, y: 422 } },
});
add('secret-marker', 'secret', 14082, 407, 49, 45, { visual: visual('crystal', { alpha: 0 }) });
add('treasury-return', 'teleporter', 14020, 385, 40, 67, {
  visual: visual('bars'),
  portal: { destination: { x: 9550, y: 422 } },
});
add('treasure', 'chest', 14235, 398, 70, 54, {
  visual: visual('chest', { animations: { open: clip([1]) } }),
  chest: { rewards: [{ kind: 'bonus' }, { kind: 'coin', amount: 3 }] },
});
add('last-checkpoint', 'checkpoint', 11365, 322, 165, 130, {
  respawn: { x: 11420, y: 422 },
  visual: visual('flag', { fit: 'native', offsetY: 58, animations: { active: clip([1]) } }),
});
add('castle-heart', 'heart', 7060, 421, 23, 25);
add('arena-heart', 'heart', 11520, 421, 23, 25);
add('borrowed-shield', 'shield', 11560, 411, 31, 35, { duration: 7, visual: visual('shield') });
add('arena-trigger', 'objective', 11635, 353, 42, 99);
add('arena-wall', 'decoration', 11880, 235, 142, 219, {
  visual: visual('stone', { mode: 'tile', depth: 6 }),
});
add('shattered-wall', 'decoration', 11874, 252, 159, 165, {
  enabled: false,
  visual: visual('debris', { animations: { inactive: clip([3]), idle: clip([0, 1, 2, 3], 6, 0) } }),
});
add('red-dragon', 'enemy', 12025, 374, 143, 78, {
  enabled: false,
  visual: visual('dragon', {
    animations: {
      inactive: clip([5]),
      walk: clip([0, 1], 6),
      attack: clip([3]),
      defeat: clip([4, 5], 4, 0),
    },
  }),
  enemy: {
    name: 'De rode draak',
    boss: true,
    bar: true,
    hp: 3,
    hitDelay: 0.38,
    accepts: ['stomp'],
    intro: 'Ontwijk de vuurballen. Spring op zijn rug!',
    behavior: {
      move: 'patrol',
      range: 100,
      speed: 49,
      detect: 500,
      interval: 2.6,
      shoot: { speed: 180, direction: 'horizontal' },
    },
    defeated: [
      { type: 'object', target: 'dragon-key', action: 'enable' },
      { type: 'message', text: 'De draak is verslagen! Grijp de gouden sleutel.' },
    ],
  },
});
add('dragon-key', 'key', 12325, 413, 37, 29, {
  enabled: false,
  key: 'tower-key',
  visual: visual('key', { animations: { inactive: clip([1]) } }),
});
add('tower-arch', 'wall', 12715, 0, 46, 342, { visual: visual('stone', { mode: 'tile' }) });
add('tower-door', 'door', 12715, 342, 46, 110, {
  key: 'tower-key',
  visual: visual('bars', { animations: { open: clip([1]) } }),
});
add('rescue-princess', 'npc', 13280, 388, 44, 64, {
  visual: visual('princess'),
  npc: {
    requiresKey: 'tower-key',
    lines: ['Je hebt me bevrijd! Kom, het koninkrijk wacht.'],
    repeatDialogue: false,
  },
});
add('finish', 'finish', 13660, 378, 70, 74, { visual: visual('flag', { frame: 1 }) });

function region(asset, start, end, foreground = false) {
  const layers = [];
  for (let x = start; x < end; x += 1920)
    layers.push({
      id: asset + '-' + x,
      x,
      width: Math.min(1920, end - x),
      height: 540,
      visual: visual(asset, { mode: 'tile', scale: 2 }),
      parallax: 1,
      repeatX: false,
      foreground,
    });
  return layers;
}
const goals = [
  { condition: { type: 'enemies', ids: ['red-dragon'] }, label: 'Versla de rode draak' },
  { condition: { type: 'keys', ids: ['tower-key'] }, label: 'Pak de sleutel' },
  { condition: { type: 'people', ids: ['rescue-princess'] }, label: 'Bevrijd de prinses (↑)' },
];
const level = {
  id,
  version: 1,
  name: 'The Dragon’s Key',
  difficulty: 'Hard',
  tutorial: false,
  targetTime: 60,
  makers: [{ name: 'Kimi', avatar: '#E88AB8', avatarAsset: 'avatar' }],
  story:
    'Een rode draak heeft de prinses opgesloten. Trek als de gouden ridder door het maanverlichte bos, doorzoek het kasteel en bevrijd de prinses. Achter de waterval wacht een geheim voor nieuwsgierige ridders.',
  goal: 'Versla de draak, pak de sleutel en bevrijd de prinses.',
  instructions:
    '← → lopen · Spatie springen en vijanden van boven raken · ↑ cel openen en met de prinses praten.',
  palette: {
    sky: '#312453',
    far: '#514174',
    near: '#263958',
    ground: '#59435c',
    accent: '#e9b64d',
  },
  character: {
    name: 'De gouden ridder',
    color: '#e9b64d',
    visual: visual('knight', {
      fit: 'native',
      offsetX: -11,
      offsetY: -11,
      animations: {
        idle: clip([0]),
        walk: clip([0, 1, 0, 2], 11),
        jump: clip([3]),
        fall: clip([4]),
        hurt: clip([5]),
        victory: clip([6, 7], 4),
      },
    }),
  },
  spawn: { x: 55, y: 422 },
  world: { width: 14460, height: 540 },
  music: { tempo: 110, notes: [45, 52, 57, 55, 53, 52, 48, 52, 43, 50, 55, 52, 50, 48, 47, 52] },
  assets,
  styles: { projectile: visual('fireball') },
  goals,
  events: [
    {
      id: 'wall-break',
      when: [{ condition: { type: 'visit', ids: ['arena-trigger'] }, label: 'Bereik de arena' }],
      actions: [
        { type: 'object', target: 'arena-wall', action: 'hide' },
        { type: 'object', target: 'shattered-wall', action: 'enable' },
        { type: 'object', target: 'red-dragon', action: 'enable' },
        { type: 'message', text: 'KRAK! De rode draak breekt door de muur!' },
      ],
    },
  ],
  background: {
    layers: [
      { id: 'night-sky', visual: visual('sky'), width: 960, height: 540, parallax: 0.12 },
      { id: 'deep-trees', visual: visual('forest'), width: 960, height: 540, parallax: 0.38 },
      ...region('hall', 7000, 14460),
      ...region('shrubs', 0, 6970, true),
    ],
  },
  presentation: { card: 'victory', story: 'victory', completion: 'victory' },
  objects,
};
if (existsSync('public/' + folder + '/illustrated-cover.png')) {
  assets['illustrated-cover'] = { type: 'image', src: folder + '/illustrated-cover.png' };
  level.presentation.card = 'illustrated-cover';
  level.presentation.story = 'illustrated-cover';
}
writeFileSync('public/levels/' + id + '/level.json', JSON.stringify(level, null, 2) + '\n');
const registry = 'public/levels/index.json';
const current = JSON.parse(readFileSync(registry, 'utf8'));
if (!current.includes(id + '/level.json')) current.push(id + '/level.json');
writeFileSync(registry, JSON.stringify(current, null, 2) + '\n');
