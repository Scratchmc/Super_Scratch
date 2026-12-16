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

const levelId = 'the-dragons-key/level';
const gaps = [810, 1670, 2530, 3430, 4330, 5220, 6160, 7460, 8250, 9130, 10110, 10920];
it.each([false, true])(
  'rescue route using normal simulated input, forced boss respawn %s',
  (lose) => {
    const { s, step, hooks } = setup(levelId);
    const boss = s.objects.find((o) => o.id === 'red-dragon')!;
    let jumpUntil = 0,
      nextJump = 0,
      lost = false,
      observedShot = false;
    const trace: number[][] = [];
    const deaths: number[][] = [];
    for (let i = 0; i < 120 * 95 && !s.run.finished && !s.paused; i++) {
      const p = s.p,
        fighting = s.active(boss) && p.x > 11700 && boss.alive;
      const distance = boss.x + boss.w / 2 - (p.x + p.w / 2);
      s.keys.right.isDown = !fighting || distance > 12;
      s.keys.left.isDown = fighting && distance < -12;
      s.keys.up.isDown = p.x > 12650 && i % 20 < 10;
      const edge = gaps.some((x) => x - p.x > 11 && x - p.x < 37);
      const foe = s.objects.some(
        (o) =>
          o.kind === 'enemy' &&
          !o.enemy?.boss &&
          o.alive &&
          o.x - p.x > 28 &&
          o.x - p.x < 88 &&
          Math.abs(o.y - p.y) < 75,
      );
      if (p.grounded && i > nextJump && (edge || foe || (fighting && Math.abs(distance) < 145))) {
        jumpUntil = i + 92;
        nextJump = i + 94;
      }
      s.keys.jump.isDown = i < jumpUntil;
      const before = [Math.round(p.x), Math.round(p.y), s.run.lives, s.run.hearts];
      step(1);
      if (s.run.lives < before[2] || s.run.hearts < before[3]) deaths.push(before);
      observedShot ||= s.shots.length > 0;
      if (lose && !lost && s.active(boss) && s.challenge.state(boss).hp === 2) {
        s.loseLife();
        lost = true;
        jumpUntil = 0;
        nextJump = 0;
        expect(s.p.x).toBe(11420);
        expect(s.run.hearts).toBe(3);
        expect(s.challenge.state(boss).hp).toBe(2);
      }
      if (i % 120 === 0)
        trace.push([Math.round(s.p.x), Math.round(s.p.y), s.run.lives, s.challenge.state(boss).hp]);
    }
    expect(
      s.run.finished,
      JSON.stringify({
        deaths,
        trace: trace.slice(-14),
        message: s.message,
        claimed: [...s.run.claimed],
      }),
    ).toBe(true);
    expect(hooks.finish).toHaveBeenCalledOnce();
    expect(lost).toBe(lose);
    expect(observedShot).toBe(true);
    expect(s.run.keys.has('tower-key')).toBe(true);
    expect(s.run.claimed.has('interaction:rescue-princess')).toBe(true);
    expect(s.run.secrets).toBe(0);
    expect(s.level.makers.map(({ name }) => name)).toEqual(['Kimi']);
    expect(s.run.seconds).toBeGreaterThan(52);
    expect(s.run.seconds).toBeLessThan(72);
    console.log('The Dragon’s Key completion', lose, s.run.seconds);
  },
  25_000,
);

it('the waterfall bonus can be collected once and its exit returns to the main level', () => {
  const { s, step } = setup(levelId);
  const interact = (x: number) => {
    s.p.x = x;
    s.p.y = 422;
    s.keys.up.isDown = false;
    step(1);
    s.keys.up.isDown = true;
    step(1);
    s.keys.up.isDown = false;
    step(115);
  };
  interact(9460);
  expect(s.p.x).toBe(14088);
  expect(s.run.secrets).toBe(1);
  interact(14240);
  expect(s.run.claimed.has('interaction:treasure')).toBe(true);
  const score = s.run.score;
  interact(14240);
  expect(s.run.score).toBe(score);
  interact(14023);
  expect(s.p.x).toBe(9550);
  interact(9460);
  expect(s.run.secrets).toBe(1);
});

it('blocks premature finish and expires the timed shield', () => {
  const { s, step, hooks } = setup(levelId);
  s.p.x = 13690;
  s.p.y = 422;
  step(1);
  expect(hooks.finish).not.toHaveBeenCalled();
  s.p.x = 11565;
  s.p.y = 422;
  step(1);
  expect(s.powers.shield).toBeGreaterThan(6.9);
  s.p.x = 11460;
  s.p.y = 422;
  step(850);
  expect(s.powers.shield ?? 0).toBe(0);
});
