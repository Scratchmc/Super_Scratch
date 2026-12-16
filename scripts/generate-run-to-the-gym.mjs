import { Pixels } from './pixel-art.mjs';
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const id = 'run-to-the-gym',
  dir = 'assets/' + id;
mkdirSync('public/' + dir, { recursive: true });
mkdirSync('public/levels/' + id, { recursive: true });
const assets = {};
const ink = '#36243f',
  cream = '#fff0ce',
  gold = '#ffd36d',
  cyan = '#65e8ff',
  pink = '#ff71e3';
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
  return sheet;
}
const glyphs = {
  A: ['010', '101', '111', '101', '101'],
  B: ['110', '101', '110', '101', '110'],
  C: ['011', '100', '100', '100', '011'],
  E: ['111', '100', '110', '100', '111'],
  F: ['111', '100', '110', '100', '100'],
  G: ['011', '100', '101', '101', '011'],
  I: ['111', '010', '010', '010', '111'],
  K: ['101', '101', '110', '101', '101'],
  M: ['101', '111', '111', '101', '101'],
  N: ['101', '111', '111', '111', '101'],
  O: ['111', '101', '101', '101', '111'],
  P: ['110', '101', '110', '100', '100'],
  R: ['110', '101', '110', '101', '101'],
  S: ['011', '100', '010', '001', '110'],
  T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'],
  Y: ['101', '101', '010', '010', '010'],
  W: ['101', '101', '111', '111', '101'],
  "'": ['010', '010', '000', '000', '000'],
};
function text(p, value, x, y, scale, color) {
  for (const [i, char] of [...value].entries())
    for (const [row, bits] of (glyphs[char] ?? []).entries())
      for (const [j, bit] of [...bits].entries())
        if (bit === '1') p.rect(x + (i * 4 + j) * scale, y + row * scale, scale, scale, color);
}
function face(p, x, y, hair, skin, cap = false) {
  p.ellipse(x, y, 10, 9, ink);
  p.ellipse(x, y + 1, 8, 7, skin);
  p.poly(
    [
      [x - 10, y],
      [x - 8, y - 7],
      [x - 4, y - 8],
      [x - 1, y - 11],
      [x + 5, y - 8],
      [x + 10, y - 5],
      [x + 9, y - 2],
      [x - 5, y - 3],
    ],
    hair,
  );
  if (cap) {
    p.rect(x - 9, y - 8, 20, 5, hair);
    p.rect(x - 9, y - 4, 24, 2, '#83ba9b');
  }
  p.rect(x + 2, y, 2, 3, ink);
  p.dot(x + 3, y, cream);
  p.rect(x + 4, y + 5, 4, 1, '#975247');
  p.rect(x - 5, y + 2, 3, 2, '#e08a74');
}
function mike(p, f) {
  const shift = [0, 5, -4, 4, -3, 0, 2, -2][f];
  const up = f === 3 ? -4 : 0;
  face(p, 22, 10, '#4e302c', '#e9a973');
  p.rect(13, 5, 20, 2, '#fff1dd');
  p.ellipse(20, 25, 12, 10, '#2c3049');
  p.rect(13, 18, 16, 13, '#3b3d56');
  p.line(20, 19, 21, 24, '#ccc4d7');
  p.line(24, 19, 24, 23, '#ccc4d7');
  p.line(20, 24, 31, f >= 6 ? 12 : 26, '#55536d', 5);
  p.rect(31, f >= 6 ? 12 : 26, 6, 5, '#e9a973');
  p.line(16, 26, 10, 30 - shift / 2, '#46445b', 4);
  p.rect(7, 29 - shift / 2, 4, 5, '#d8956e');
  p.line(16, 31, 15 + shift, 41 + up, '#9b83b9', 6);
  p.line(23, 31, 26 - shift, 41, '#77699c', 6);
  p.line(20, 32, 28 - shift, 40, '#b3a5cc', 1);
  p.rect(13 + shift, 43 + up, 10, 4, cream);
  p.rect(25 - shift, 43, 11, 4, '#e1d8dd');
  if (f >= 6) {
    p.poly(
      [
        [17, 18],
        [21, 25],
        [26, 18],
      ],
      '#ee7d9e',
    );
    p.ellipse(22, 28, 5, 4, gold);
    p.dot(22, 27, cream);
  }
  if (f === 5) p.rect(22, 13, 6, 2, '#a54562');
}
function snack(p, pizza) {
  if (pizza) {
    p.poly(
      [
        [2, 2],
        [22, 4],
        [12, 21],
      ],
      '#ab552c',
    );
    p.poly(
      [
        [4, 5],
        [19, 6],
        [12, 18],
      ],
      '#ffd477',
    );
    for (const [x, y] of [
      [7, 6],
      [12, 8],
      [9, 11],
      [13, 13],
    ])
      p.ellipse(x, y, 2, 2, '#d55244');
  } else {
    p.ellipse(12, 10, 11, 7, '#83472f');
    p.ellipse(12, 7, 10, 5, '#e8a053');
    p.rect(2, 10, 21, 3, '#5da757');
    p.rect(3, 13, 18, 3, '#88513a');
    p.rect(4, 16, 16, 2, '#e6a054');
    for (const [x, y] of [
      [6, 6],
      [11, 4],
      [15, 6],
      [18, 7],
    ])
      p.dot(x, y, cream);
  }
}
function friend(p, f, style) {
  const colors = [
    ['#577453', '#3c2928', '#e6ac78'],
    ['#ce6d50', '#b3384f', '#e8a980'],
    ['#765395', '#dabb66', '#d5996c'],
  ];
  const [top, hair, skin] = colors[style];
  face(p, 22, 12, hair, skin, style === 1);
  p.ellipse(21, 27, 14, 10, top);
  p.rect(10, 23, 20, 10, top);
  p.rect(20, 14, 8, 3, ink);
  p.rect(21, 14, 5, 1, cream);
  p.line(10, 25, 5, 29, skin, 4);
  p.line(30, 25, 38, f === 1 ? 10 : 21, skin, 4);
  p.rect(11, 33, 8, 9, '#514258');
  p.rect(24, 33, 8, 9, '#514258');
  p.rect(7, 41, 13, 4, cream);
  p.rect(24, 41, 13, 4, cream);
  if (style === 2) {
    p.poly(
      [
        [12, 7],
        [15, 0],
        [18, 6],
        [22, 0],
        [24, 7],
        [29, 2],
        [31, 8],
      ],
      hair,
    );
    p.rect(20, 25, 5, 2, gold);
  }
}
function brick(p, w, h) {
  p.rect(0, 0, w, h, '#954b58');
  for (let y = 0; y < h; y += 10)
    for (let x = -(y % 3) * 7; x < w; x += 21) {
      p.rect(x, y, 19, 8, (x + y) % 3 ? '#ac5d60' : '#ba6962');
      p.rect(x + 2, y, 15, 1, '#ce866e');
    }
}
function gable(p, x, y, w, h, body, roof) {
  p.rect(x, y, w, h, body);
  p.poly(
    [
      [x - 4, y + 4],
      [x + w / 2, y - 31],
      [x + w + 5, y + 4],
    ],
    roof,
  );
  p.rect(x + w - 16, y - 27, 7, 16, body);
  p.rect(x + w - 17, y - 28, 9, 2, roof);
  for (let yy = y + 11; yy < y + h - 7; yy += 19)
    for (let xx = x + 8; xx < x + w - 6; xx += 15) {
      p.rect(xx, yy, 8, 12, ink);
      p.rect(xx + 1, yy + 1, 6, 10, yy % 3 ? '#e7a25e' : '#8c718a');
      p.rect(xx + 4, yy + 1, 1, 10, '#784a57');
      p.rect(xx + 1, yy + 5, 6, 1, '#784a57');
    }
  p.rect(x, y + 3, w, 2, '#be7a7b');
}
art('mike', 44, 48, mike, 8);
for (let i = 0; i < 3; i++) art('friend-' + i, 43, 46, (p, f) => friend(p, f, i), 2);
art('burger', 24, 22, (p) => snack(p, false));
art('pizza', 24, 22, (p) => snack(p, true));
art('sneaker', 33, 26, (p) => {
  p.poly(
    [
      [2, 15],
      [7, 4],
      [19, 8],
      [23, 14],
      [32, 16],
      [32, 23],
      [2, 23],
    ],
    '#e4e6f4',
  );
  p.rect(3, 20, 29, 4, '#706c9c');
  p.line(9, 8, 19, 14, '#5d85c8', 3);
  p.rect(13, 10, 7, 2, cream);
});
art('carrot', 26, 31, (p) => {
  p.poly(
    [
      [3, 27],
      [6, 11],
      [17, 8],
      [21, 16],
      [14, 23],
    ],
    '#ed8550',
  );
  p.line(8, 15, 15, 17, '#ac593c');
  p.line(9, 21, 13, 22, '#ac593c');
  p.line(16, 11, 24, 1, '#65aa63', 3);
  p.line(15, 10, 16, 1, '#7ec176', 3);
});
art('bottle', 24, 32, (p) => {
  p.rect(7, 1, 10, 5, '#3673ac');
  p.poly(
    [
      [7, 6],
      [17, 6],
      [21, 12],
      [20, 30],
      [4, 30],
      [3, 12],
    ],
    '#559fe6',
  );
  p.rect(4, 11, 16, 9, cyan);
  p.rect(6, 9, 2, 17, '#e2f6ff');
  p.rect(13, 13, 5, 4, '#3378bc');
});
art('medal', 27, 31, (p) => {
  p.poly(
    [
      [1, 1],
      [9, 1],
      [16, 18],
      [10, 18],
    ],
    '#f689a4',
  );
  p.poly(
    [
      [16, 1],
      [26, 1],
      [17, 19],
      [11, 19],
    ],
    '#86c2e8',
  );
  p.ellipse(13, 22, 9, 8, '#af7346');
  p.ellipse(13, 21, 7, 7, gold);
  p.rect(12, 17, 3, 8, cream);
});
art('brick', 80, 35, (p) => {
  brick(p, 80, 35);
  p.rect(0, 0, 80, 5, '#e0beb4');
  p.rect(0, 5, 80, 3, '#ab8397');
});
art('lift', 78, 19, (p) => {
  p.rect(0, 0, 78, 18, '#454a70');
  p.rect(0, 0, 78, 4, '#a4a8cc');
  for (let x = 0; x < 78; x += 15)
    p.poly(
      [
        [x, 5],
        [x + 8, 5],
        [x + 4, 15],
        [x - 3, 15],
      ],
      gold,
    );
  p.rect(0, 15, 78, 3, '#252846');
});
art('spring', 32, 31, (p) => {
  p.rect(2, 1, 28, 5, '#e7606b');
  p.rect(3, 26, 26, 5, '#a64a64');
  p.line(6, 7, 25, 11, cream, 2);
  p.line(24, 11, 7, 16, cream, 2);
  p.line(7, 16, 24, 20, cream, 2);
  p.line(24, 20, 7, 25, cream, 2);
});
art(
  'flag',
  44,
  65,
  (p, f) => {
    p.rect(7, 5, 4, 60, gold);
    p.ellipse(9, 5, 4, 4, cream);
    p.poly(
      [
        [11, 11],
        [42, 8 + f * 2],
        [37, 32],
        [11, 33],
      ],
      f ? '#69b888' : '#ad5daf',
    );
    p.line(19, 22, 24, 26, cream, 2);
    p.line(24, 26, 32, 17, cream, 2);
  },
  2,
);
art(
  'car',
  112,
  50,
  (p, f) => {
    p.poly(
      [
        [4, 29],
        [17, 21],
        [33, 7],
        [76, 7],
        [93, 24],
        [109, 27],
        [110, 42],
        [3, 42],
      ],
      f ? '#557bad' : '#ad5260',
    );
    p.poly(
      [
        [28, 20],
        [37, 10],
        [72, 10],
        [84, 21],
      ],
      '#45627e',
    );
    p.rect(48, 9, 3, 15, '#2f434f');
    p.rect(8, 30, 10, 4, gold);
    p.rect(95, 29, 11, 3, '#e6a37a');
    for (const x of [25, 85]) {
      p.ellipse(x, 41, 10, 9, ink);
      p.ellipse(x, 41, 5, 5, '#a294a0');
    }
  },
  2,
);
art('bike', 84, 46, (p) => {
  for (const x of [19, 62]) {
    p.ellipse(x, 29, 17, 16, ink);
    p.ellipse(x, 29, 14, 13, '#c7aaad');
    p.ellipse(x, 29, 12, 11, '#3a3b58');
    p.line(x - 10, 23, x + 10, 34, '#79788a');
    p.line(x, 18, x, 39, '#79788a');
  }
  p.line(19, 29, 37, 11, pink, 2);
  p.line(37, 11, 46, 30, pink, 2);
  p.line(46, 30, 19, 29, pink, 2);
  p.line(46, 30, 62, 29, pink, 2);
  p.line(62, 29, 57, 6, cyan, 2);
  p.rect(53, 5, 12, 2, ink);
  p.rect(31, 9, 11, 2, ink);
});
art(
  'terrace',
  98,
  95,
  (p, f) => {
    p.rect(46, 31, 3, 63, '#7e5265');
    p.ellipse(47, 73, 28, 4, '#8e5662');
    p.rect(31, 75, 3, 17, '#643c52');
    p.rect(63, 75, 3, 17, '#643c52');
    p.poly(
      [
        [3, 37],
        [17, 18],
        [46 + f * 2, 8],
        [74, 17],
        [95, 37],
      ],
      '#df6577',
    );
    for (let x = 11; x < 90; x += 17)
      p.poly(
        [
          [x, 34],
          [46, 10],
          [x + 10, 34],
        ],
        '#ffd3bd',
      );
    p.rect(4, 36, 90, 4, '#f8b6a8');
  },
  2,
);
art(
  'bird',
  34,
  16,
  (p, f) => {
    p.line(2, 8 + f * 2, 15, 10, cream, 2);
    p.line(15, 10, 29, 5 + f * 3, cream, 2);
    p.rect(14, 10, 5, 2, '#b5a9c5');
  },
  3,
);
art(
  'steam',
  48,
  58,
  (p, f) => {
    for (let i = 0; i < 4; i++) {
      const y = 9 + ((i * 14 + 56 - f * 4) % 54);
      const x = 17 + ((i * 7 + f) % 17);
      p.ellipse(x, y, 9 + i * 2, 5, '#ffd9ca50');
    }
  },
  6,
);
art('planter', 53, 43, (p) => {
  for (let i = 0; i < 8; i++) {
    const x = 5 + i * 7,
      y = 10 + ((i * 13) % 14);
    p.ellipse(x, y, 7, 8, i % 2 ? '#659757' : '#3e6e5c');
    p.dot(x, y - 4, i % 2 ? '#ed9caa' : '#a0b96e');
  }
  p.poly(
    [
      [3, 24],
      [51, 24],
      [44, 42],
      [11, 42],
    ],
    '#9f5960',
  );
  p.rect(7, 26, 39, 3, '#d0877b');
});
art(
  'shop',
  160,
  126,
  (p, f) => {
    brick(p, 160, 126);
    p.rect(6, 27, 148, 18, '#5d3b53');
    p.rect(8, 28, 144, 15, f ? '#f3bb76' : '#d99b69');
    text(p, 'SNACKBAR', 19, 31, 2, ink);
    p.rect(12, 56, 136, 68, '#42324a');
    p.rect(16, 61, 128, 56, '#ecab66');
    for (let x = 24; x < 145; x += 27) {
      p.rect(x, 60, 4, 58, '#865863');
      p.rect(x + 7, 83, 12, 8, '#c17958');
      p.rect(x + 8, 83 - f * 2, 6, 14, '#a25d5f');
    }
    for (let x = 0; x < 160; x += 16)
      p.poly(
        [
          [x, 49],
          [x + 16, 49],
          [x + 12, 68],
          [x - 4, 68],
        ],
        (x / 16) % 2 ? '#fff0cc' : '#d65f72',
      );
    p.rect(5, 118, 151, 7, '#c48f85');
  },
  2,
);
art(
  'back-door',
  61,
  100,
  (p, f) => {
    p.rect(4, 1, 54, 99, '#4f3a55');
    p.rect(10, 6, 42, 94, f ? '#57537e' : '#754e62');
    p.rect(13, 12, 35, 18, '#d6a177');
    p.rect(15, 15, 30, 11, '#533f58');
    p.rect(42, 56, 4, 4, gold);
    for (let i = 0; i < 5; i++) p.rect(12, 68 + i * 4, 38, 1, '#9a6970');
  },
  2,
);
art(
  'gym',
  150,
  142,
  (p, f) => {
    p.rect(0, 0, 150, 142, '#443451');
    p.rect(4, 6, 142, 58, '#663b76');
    p.rect(8, 9, 134, 51, '#493150');
    text(p, "MIKE'S", 19, 14, 4, f ? pink : '#dd8fdc');
    text(p, 'GYM', 47, 40, 4, f ? cyan : '#8ed8eb');
    p.rect(10, 79, 130, 63, '#7d536e');
    p.rect(16, 83, 117, 59, '#f5bb76');
    p.rect(60, 84, 29, 58, '#7e5670');
    p.rect(69, 89, 13, 46, '#ffe0ab');
    p.rect(26, 96, 23, 9, '#a56d63');
    p.rect(100, 96, 23, 9, '#a56d63');
  },
  2,
);
art(
  'gym-door',
  62,
  114,
  (p, f) => {
    p.rect(0, 0, 62, 114, '#553852');
    p.rect(5, 4, 52, 110, f ? '#f7cf8e' : '#946277');
    p.rect(11, 9, 40, 100, f ? '#9d675f' : '#e6b07f');
    p.rect(14, 12, 34, 98, f ? '#ffd997' : '#c1857e');
    if (!f) {
      p.rect(29, 8, 4, 105, '#563c59');
      p.rect(24, 61, 3, 8, '#653d59');
      p.rect(35, 61, 3, 8, '#653d59');
    }
  },
  2,
);
art('city', 480, 270, (p) => {
  for (let y = 0; y < 270; y++)
    p.rect(0, y, 480, 1, y < 55 ? '#614885' : y < 95 ? '#92508a' : y < 138 ? '#e88481' : '#f6bb85');
  for (let i = 0; i < 15; i++)
    p.ellipse((i * 57) % 480, 42 + ((i * 27) % 115), 24 + (i % 4) * 11, 3 + (i % 3), '#fbc3918e');
  for (let i = 0; i < 14; i++) {
    const x = i * 37,
      y = 122 + ((i * 17) % 50);
    gable(p, x, y, 29, 151, '#765582', '#574971');
  }
  p.poly(
    [
      [216, 170],
      [217, 122],
      [229, 88],
      [238, 120],
      [238, 170],
    ],
    '#685286',
  );
  p.rect(225, 126, 4, 16, gold);
});
art('shops', 480, 270, (p) => {
  for (let i = 0; i < 8; i++) {
    const x = i * 62,
      y = 110 + ((i * 17) % 41);
    gable(p, x, y, 59, 146, ['#97617b', '#a16576', '#9b6c84', '#a77486'][i % 4], '#5b4b73');
    p.rect(x + 6, 216, 47, 38, '#5e4466');
    p.rect(x + 10, 221, 39, 25, i % 2 ? '#d59076' : '#dcab7b');
    p.rect(x + 27, 222, 2, 22, '#8b606d');
    p.rect(x + 4, 207, 51, 7, i % 2 ? '#8f5e89' : '#af6d80');
  }
  p.rect(0, 254, 480, 9, '#785c7a');
  p.rect(0, 264, 480, 6, '#a38793');
});
art('vault-wall', 480, 270, (p) => {
  p.rect(0, 0, 480, 270, '#4e3955');
  for (let y = 10; y < 270; y += 18)
    for (let x = 0; x < 480; x += 29) {
      p.rect(x, y, 28, 16, '#60485b');
      p.rect(x + 4, y + 1, 18, 1, '#866570');
    }
  for (let i = 0; i < 5; i++) {
    const x = 28 + i * 98;
    p.ellipse(x, 129, 32, 52, '#b1696945');
    p.ellipse(x, 123, 15, 30, '#d98d6a50');
  }
});
art('foreground', 480, 270, (p) => {
  for (let i = 0; i < 12; i++) {
    const x = i * 43;
    p.rect(x, 267 - (i % 3), 39, 3, '#594661');
    p.rect(x + 5, 268, 16, 1, '#927787');
  }
  for (let i = 0; i < 6; i++) p.rect(13 + i * 83, 261, 8, 9, '#48405c');
});
for (const [name, index] of [
  ['nina', 0],
  ['hugo', 1],
])
  art(name, 48, 48, (p) => {
    p.rect(0, 0, 48, 48, ink);
    p.ellipse(24, 24, 21, 21, index ? '#7bb1a5' : '#e498b3');
    face(p, 24, 21, index ? '#306b78' : '#7b483f', '#ebad81', !!index);
    p.ellipse(24, 38, 12, 7, index ? '#427f83' : '#915c9c');
    if (!index) p.ellipse(18, 9, 5, 4, '#7b483f');
  });
const hero = art('ending-hero', 44, 48, (p) => mike(p, 6));
art('victory', 426, 240, (p) => {
  p.rect(0, 0, 426, 240, '#48365f');
  p.ellipse(207, 106, 108, 87, '#a66595');
  p.ellipse(207, 111, 76, 66, '#d08aa5');
  text(p, "MIKE'S GYM", 109, 29, 5, cyan);
  p.blit(hero, 151, 61, 3);
  for (let i = 0; i < 65; i++)
    p.rect((i * 73) % 426, 49 + ((i * 29) % 137), 2, 2, [gold, pink, cyan, cream][i % 4]);
  text(p, 'TOPSPORT', 137, 208, 5, gold);
});

const v = (asset, extra = {}) => ({ asset, ...extra });
const clip = (frames, fps = 6, repeat = -1) => ({ frames, fps, repeat });
const anim = (asset, frames = [0, 1], fps = 6) =>
  v(asset, { animations: { idle: clip(frames, fps), walk: clip(frames, fps) } });
const objects = [];
function add(id, kind, x, y, w, h, extra = {}) {
  objects.push({ id, kind, x, y, w, h, ...extra });
}
const coin = (id, x, y) => add(id, 'coin', x, y, 20, 20);
function floor(id, x, w) {
  add(id, 'ground', x, 452, w, 74, { visual: v('brick', { mode: 'tile' }) });
}
const gaps = [960, 1790, 2530, 3490, 4290, 5550, 6240, 6970, 7710, 8470];
let from = 0;
for (const [i, x] of gaps.entries()) {
  floor('street-' + i, from, x - from);
  add('bridge-' + i, i % 2 ? 'movingX' : 'movingY', x + 40, 411, 61, 18, {
    range: i < 4 ? 12 : 19,
    speed: i < 4 ? 27 : 34,
    visual: v('lift'),
  });
  coin('guide-' + i, x + 55, 369);
  from = x + 127;
}
floor('gym-street', from, 9500 - from);
add('bonus-floor', 'platform', 9800, 452, 530, 74, { visual: v('brick', { mode: 'tile' }) });
for (const [i, x] of [
  470, 1230, 2000, 2680, 3190, 3770, 4520, 5230, 5740, 6510, 7180, 7930, 8780,
].entries()) {
  add('ledge-' + i, 'platform', x, 386 - (i % 3) * 8, 112, 21, {
    visual: v(i % 2 ? 'lift' : 'brick'),
  });
  coin('high-coin-' + i, x + 55, 352 - (i % 3) * 8);
}
for (const [i, x] of [310, 1430, 2950, 5900, 7440].entries()) {
  add('spring-' + i, 'spring', x, 425, 36, 27, { visual: v('spring') });
  coin('spring-coin-' + i, x + 102, 307);
}
for (let i = 0; i < 29; i++) {
  const x = 130 + i * 306;
  const asset = ['planter', 'bike', 'terrace'][i % 3];
  const [w, h] = { planter: [59, 47], bike: [90, 49], terrace: [123, 118] }[asset];
  add('street-prop-' + i, 'decoration', x, 448 - h, w, h, {
    visual: {
      ...(asset === 'terrace' ? anim(asset, [0, 1], 2) : v(asset)),
      depth: asset === 'bike' ? 8 : -8,
    },
  });
  if (i % 3 === 0)
    add('car-' + i, 'decoration', x + 73, 468, 113, 49, {
      visual: v('car', { frame: i % 2 }),
      motion: { axis: 'x', distance: 65, period: 7 + (i % 4) },
    });
  if (i % 4 === 0)
    add('bird-' + i, 'decoration', x + 95, 141 + (i % 3) * 37, 35, 17, {
      visual: anim('bird', [0, 1, 2], 8),
      motion: { axis: 'x', distance: 70, period: 5 + (i % 3) },
    });
  coin('street-coin-' + i, x + 110, 421);
}
add('start-hint', 'decoration', 86, 328, 45, 65, {
  visual: v('flag'),
  text: 'Op naar Mike’s Gym! Volg de munten. Spatie = springen.',
});
for (const [i, x] of [670, 2320, 3990, 6280, 8000].entries()) {
  add('snackbar-' + i, 'decoration', x, 213, 225, 222, {
    visual: { ...anim('shop', [0, 1, 0, 0], 2), depth: -12 },
  });
  add('snack-steam-' + i, 'decoration', x + 127, 143, 54, 69, {
    visual: anim('steam', [0, 1, 2, 3, 4, 5], 7),
    motion: { axis: 'y', distance: 11, period: 3 },
  });
}
const styles = { projectile: v('burger', { fit: 'native', offsetX: -6, offsetY: -6 }) };
for (const [name, style, x, h, interval, speed, food] of [
  ['joep-first', 0, 2135, 45, 2.8, 145, 'burger'],
  ['sam-first', 1, 3135, 44, 3.4, 150, 'pizza'],
  ['joep-sprint', 0, 6050, 45, 2.1, 153, 'burger'],
  ['sam-sprint', 1, 6680, 48, 2.3, 162, 'pizza'],
  ['bo-sprint', 2, 7570, 52, 1.9, 158, 'burger'],
]) {
  const y = name.endsWith('first') ? 390 : [345, 318, 300][style];
  add(name + '-perch', 'platform', x + 2, y - 12, 112, 16, { visual: v('lift') });
  add(name, 'enemy', x, y - h - 12, 43, h, {
    visual: v('friend-' + style, {
      animations: { idle: clip([0]), walk: clip([0]), attack: clip([1], 8) },
    }),
    enemy: {
      name: ['Joep', 'Sam', 'Bo'][style],
      behavior: {
        move: 'stand',
        speed: 0,
        detect: name.endsWith('first') ? 300 : 410,
        reaction: 0.25,
        interval,
        shoot: { speed, direction: 'aim' },
      },
    },
  });
  styles['projectile:' + name] = v(food, { fit: 'native', offsetX: -7, offsetY: -6 });
}
add('sneakers', 'jump', 1582, 367, 32, 25, { duration: 7, visual: v('sneaker') });
add('carrot', 'speed', 4620, 420, 26, 29, { duration: 6, visual: v('carrot') });
add('water', 'shield', 5310, 347, 24, 31, { duration: 9, visual: v('bottle') });
add('secret-door', 'teleporter', 4130, 352, 55, 100, {
  visual: v('back-door'),
  text: 'De achterdeur klemt… probeer ↑.',
  portal: { destination: { x: 9900, y: 422 } },
});
add('secret-reward', 'secret', 9895, 399, 58, 53, {
  visual: v('medal', { alpha: 0 }),
  text: 'De geheime voorraad! Zelfs hier trainen de frietjes.',
});
add('return-door', 'teleporter', 9820, 352, 57, 100, {
  visual: v('back-door', { frame: 1 }),
  portal: { destination: { x: 4212, y: 422 } },
  text: '↑ Terug naar de winkelstraat',
});
for (let i = 0; i < 9; i++) coin('snack-bonus-' + i, 9956 + i * 30, 419);
add('snack-extra', 'bonus', 10250, 401, 28, 32, { visual: v('medal') });
add('checkpoint', 'checkpoint', 4870, 334, 155, 118, {
  visual: v('flag', { fit: 'native', offsetY: 53, animations: { active: clip([1]) } }),
  respawn: { x: 4925, y: 422 },
});
add('gym-front', 'decoration', 8990, 153, 307, 299, {
  visual: { ...anim('gym', [1, 1, 1, 0, 1], 4), depth: -9 },
});
add('gym-approach', 'objective', 9085, 0, 66, 452);
add('gym-doors', 'door', 9163, 331, 60, 121, {
  visual: v('gym-door', { animations: { open: clip([1]) } }),
});
add('gym-medal', 'decoration', 9250, 392, 29, 32, {
  visual: v('medal'),
  motion: { axis: 'y', distance: 5, period: 2 },
});
add('finish', 'finish', 9270, 373, 54, 79, { visual: v('flag', { frame: 1 }) });
function region(asset, start, end, foreground = false) {
  const layers = [];
  for (let x = start; x < end; x += 1920)
    layers.push({
      id: asset + '-' + x,
      x,
      width: Math.min(1920, end - x),
      height: 540,
      visual: v(asset, { mode: 'tile', scale: 2 }),
      parallax: 1,
      repeatX: false,
      foreground,
    });
  return layers;
}
const level = {
  id,
  version: 1,
  name: 'RUN TO THE GYM',
  difficulty: 'Medium',
  tutorial: false,
  targetTime: 42,
  makers: [
    { name: 'Nina', avatar: '#E498B3', avatarAsset: 'nina' },
    { name: 'Hugo', avatar: '#7BB1A5', avatarAsset: 'hugo' },
  ],
  story:
    'Mike wil naar de sportschool. Joep, Sam en Bo staan langs de winkelstraat met een andere warming-up in gedachten: burgers en pizza’s gooien. Ontwijk het eten, ontdek de achterdeur van de snackbar en sprint naar Mike’s Gym voor je medaille.',
  goal: 'Bereik Mike’s Gym en verdien je medaille.',
  instructions:
    '← → bewegen · Spatie springen · ↑ bij de achterdeur van de snackbar. Pak sneakers, wortel of water voor een tijdelijke boost.',
  palette: {
    sky: '#614885',
    far: '#92508a',
    near: '#a16576',
    ground: '#954b58',
    accent: '#ffd36d',
  },
  character: {
    name: 'Mike',
    color: '#9b83b9',
    visual: v('mike', {
      fit: 'native',
      offsetX: -11,
      offsetY: -17,
      animations: {
        idle: clip([0]),
        walk: clip([0, 1, 0, 2], 12),
        jump: clip([3]),
        fall: clip([4]),
        hurt: clip([5]),
        victory: clip([6, 7], 5),
      },
    }),
  },
  spawn: { x: 64, y: 422 },
  world: { width: 10360, height: 540 },
  music: { tempo: 154, notes: [60, 64, 67, 72, 69, 67, 64, 67, 62, 65, 69, 74, 72, 69, 65, 67] },
  assets,
  styles,
  events: [
    {
      id: 'open-gym',
      when: [{ condition: { type: 'visit', ids: ['gym-approach'] }, label: 'Bereik Mike’s Gym' }],
      actions: [
        { type: 'object', target: 'gym-doors', action: 'open' },
        { type: 'message', text: 'Missie voltooid! Je medaille ligt klaar.' },
      ],
    },
  ],
  presentation: { card: 'victory', story: 'victory', completion: 'victory' },
  background: {
    layers: [
      { id: 'city-sky', visual: v('city'), width: 960, height: 540, parallax: 0.16 },
      { id: 'near-shopfronts', visual: v('shops'), width: 960, height: 540, parallax: 0.62 },
      ...region('vault-wall', 9740, 10360),
      ...region('foreground', 0, 9510, true),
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
