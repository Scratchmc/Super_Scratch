import { describe, it, expect, vi } from 'vitest';
vi.mock('phaser', () => ({
  default: {
    Scene: class {},
    Math: { Clamp: (n: number, min: number, max: number) => Math.max(min, Math.min(max, n)) },
  },
}));
import { GameScene } from '../src/scenes/GameScene';
import { WorldSystem } from '../src/mechanics/world-system';
import { objectBody } from '../src/assets/layout';
import { levelSchema } from '../src/levels/schema';
import { readFileSync } from 'node:fs';
function setup(id = 'tutorial') {
  const l = levelSchema.parse(JSON.parse(readFileSync(`public/levels/${id}.json`, 'utf8')));
  const audio = {
    play: vi.fn(),
    stop: vi.fn(),
    start: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
  } as any;
  const hooks = { hud: vi.fn(), pause: vi.fn(), finish: vi.fn(), over: vi.fn() };
  const s = new GameScene(l, audio, hooks);
  s.level = l;
  s.objects = l.objects.map((b) => ({
    ...b,
    ...objectBody(b),
    ox: objectBody(b).x,
    oy: objectBody(b).y,
    alive: true,
    vy: 0,
    phase: 0,
    opened: false,
  }));
  s.p = s.createPlayer(l.spawn.x, l.spawn.y, true);
  s.checkpoint = { x: s.p.x, y: s.p.y };
  s.systems = new WorldSystem(s, () => {});
  s.keys = Object.fromEntries(
    ['left', 'right', 'up', 'down', 'jump', 'pause'].map((k) => [k, { isDown: false }]),
  ) as any;
  const step = (n: number) => {
    for (let i = 0; i < n && !s.paused && !s.run.finished; i++) s.tick(1 / 120);
  };
  return { s, step, hooks };
}

const levelId = 'the-last-portal/level';
const gaps = [
  690, 1590, 2470, 3280, 4150, 5050, 5840, 6600, 7280, 8870, 9560, 11540, 12640, 13640, 14400,
];

it.each(['none', 'before', 'after'])(
  'finishes using simulated keyboard controls; life loss %s',
  (loss) => {
    const { s, step, hooks } = setup(levelId);
    let release = 0,
      nextJump = 0,
      lost = false;
    const trace: number[][] = [];
    for (let i = 0; i < 120 * 95 && !s.run.finished && !s.paused; i++) {
      const p = s.p;
      s.keys.right.isDown = true;
      s.keys.up.isDown =
        ((p.x > 7890 && p.x < 8040) || (p.x > 15075 && p.x < 15220)) && i % 20 < 10;
      const edge = gaps.some((x) => x - p.x > 23 && x - p.x < 53);
      const enemy = s.objects.some(
        (o) =>
          o.kind === 'enemy' &&
          o.alive &&
          o.x - p.x > 24 &&
          o.x - p.x < 85 &&
          Math.abs(o.y - p.y) < 75,
      );
      if (p.grounded && i > nextJump && (edge || enemy)) {
        release = i + 90;
        nextJump = i + 93;
      }
      s.keys.jump.isDown = i < release;
      step(1);
      if (
        !lost &&
        ((loss === 'before' && s.checkpointId === 'lab-checkpoint') ||
          (loss === 'after' && s.checkpointId === 'room-checkpoint'))
      ) {
        s.loseLife();
        lost = true;
        release = 0;
        nextJump = 0;
        expect(s.run.hearts).toBe(3);
        expect(s.p.x).toBe(loss === 'before' ? 5652 : 10692);
      }
      if (i % 120 === 0) trace.push([Math.round(s.p.x), Math.round(s.p.y), s.run.lives]);
    }
    expect(
      s.run.finished,
      JSON.stringify({
        trace: trace.slice(-16),
        message: s.message,
        checkpoint: s.checkpointId,
        claimed: [...s.run.claimed],
      }),
    ).toBe(true);
    expect(hooks.finish).toHaveBeenCalledOnce();
    expect(s.run.keys.has('serum')).toBe(true);
    expect(s.run.claimed.has('interaction:serum-cabinet')).toBe(true);
    expect(s.run.secrets).toBe(1);
    expect(s.run.coins).toBeGreaterThan(0);
    expect(lost).toBe(loss !== 'none');
    expect(s.run.seconds).toBeGreaterThan(54);
    expect(s.run.seconds).toBeLessThan(69);
    console.log('The Last Portal completion', loss, s.run.seconds);
  },
  25_000,
);

it('blocks the finish until the cabinet is opened, and keeps the serum after a life is lost', () => {
  const { s, step, hooks } = setup(levelId);
  s.p.x = 15400;
  s.p.y = 422;
  step(1);
  expect(hooks.finish).not.toHaveBeenCalled();
  s.p.x = 15115;
  s.p.y = 422;
  s.keys.up.isDown = true;
  step(1);
  expect(s.run.keys.has('serum')).toBe(true);
  expect(s.message).toContain('De wereld is nog niet verloren');
  const score = s.run.score;
  s.loseLife();
  s.keys.up.isDown = false;
  step(1);
  s.p.x = 15115;
  s.p.y = 422;
  s.keys.up.isDown = true;
  step(1);
  expect(s.run.score).toBe(score);
  expect(s.run.keys.has('serum')).toBe(true);
});

it('awards the secret only once when entering the cabinet twice', () => {
  const { s, step } = setup(levelId);
  const interact = (x: number, y: number) => {
    s.p.x = x;
    s.p.y = y;
    s.keys.up.isDown = false;
    step(1);
    s.keys.up.isDown = true;
    step(1);
    s.keys.up.isDown = false;
    step(115);
  };
  interact(7925, 422);
  expect(s.p.x).toBe(8410);
  expect(s.run.secrets).toBe(1);
  expect(s.run.score).toBe(500);
  interact(8365, 422);
  expect(s.p.x).toBe(7830);
  interact(7925, 422);
  expect(s.run.secrets).toBe(1);
  expect(s.run.score).toBe(500);
});
