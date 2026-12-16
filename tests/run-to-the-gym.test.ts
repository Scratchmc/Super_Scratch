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

const levelId = 'run-to-the-gym/level';
const gaps = [960, 1790, 2530, 3490, 4290, 5550, 6240, 6970, 7710, 8470];

it.each(['none', 'before', 'after'])(
  'finishes using simulated normal controls, life loss %s',
  (loss) => {
    const { s, step, hooks } = setup(levelId);
    const trace: number[][] = [],
      damage: number[][] = [];
    const seen = new Set<string>();
    let jumpUntil = 0,
      nextJump = 0,
      lost = false,
      usedSpring = false;
    for (let i = 0; i < 120 * 95 && !s.run.finished && !s.paused; i++) {
      const p = s.p;
      s.keys.right.isDown = true;
      const edge = gaps.some((x) => x - p.x > 12 && x - p.x < (s.powers.speed ? 58 : 42));
      const incoming = s.shots.some(
        (shot) =>
          shot.vx < 0 && shot.x - p.x > 23 && shot.x - p.x < 104 && Math.abs(shot.y - p.y) < 52,
      );
      if (p.grounded && i > nextJump && (edge || incoming)) {
        jumpUntil = i + 77;
        nextJump = i + 81;
      }
      s.keys.jump.isDown = i < jumpUntil;
      const old = [Math.round(p.x), Math.round(p.y), s.run.lives, s.run.hearts];
      step(1);
      if (s.run.lives < old[2] || s.run.hearts < old[3]) damage.push(old);
      usedSpring ||= s.p.vy < -680;
      for (const shot of s.shots) if (shot.shooter) seen.add(shot.shooter);
      if (
        !lost &&
        ((loss === 'before' && p.x > 1800) || (loss === 'after' && s.checkpointId === 'checkpoint'))
      ) {
        const score = s.run.score;
        s.loseLife();
        lost = true;
        jumpUntil = 0;
        nextJump = 0;
        expect(s.p.x).toBe(loss === 'before' ? 64 : 4925);
        expect(s.run.hearts).toBe(3);
        expect(s.shots).toEqual([]);
        expect(s.powers).toEqual({});
        expect(s.run.score).toBe(score);
      }
      if (i % 120 === 0) trace.push([Math.round(s.p.x), Math.round(s.p.y), s.run.lives]);
    }
    expect(
      s.run.finished,
      JSON.stringify({ damage, trace: trace.slice(-12), message: s.message }),
    ).toBe(true);
    expect(hooks.finish).toHaveBeenCalledOnce();
    expect(s.checkpointId).toBe('checkpoint');
    expect(s.run.secrets).toBe(0);
    expect(s.run.coins).toBeGreaterThan(0);
    expect(usedSpring).toBe(true);
    expect(seen.size).toBeGreaterThanOrEqual(3);
    expect(lost).toBe(loss !== 'none');
    expect(s.objects.find((o) => o.id === 'gym-doors')!.opened).toBe(true);
    if (loss === 'none') {
      expect(s.run.seconds).toBeGreaterThan(30);
      expect(s.run.seconds).toBeLessThan(60);
    }
    console.log('RUN TO THE GYM completion', loss, s.run.seconds, s.run.lives, damage);
  },
  25_000,
);

it('assigns burger and pizza artwork to existing projectile behavior', () => {
  const { s, step } = setup(levelId);
  for (const [id, asset] of [
    ['joep-first', 'burger'],
    ['sam-first', 'pizza'],
  ]) {
    const enemy = s.objects.find((o) => o.id === id)!;
    s.p.x = enemy.x - 235;
    s.p.y = 422;
    step(35);
    expect(s.shots.some((shot) => shot.shooter === id)).toBe(true);
    expect(s.level.styles?.['projectile:' + id].asset).toBe(asset);
  }
});

it('collects the three power-ups, consumes water on a hit, and resets boosts on loss', () => {
  const { s, step } = setup(levelId);
  const pickup = (id: string) => {
    const object = s.objects.find((o) => o.id === id)!;
    s.p.x = object.x;
    s.p.y = object.y;
    step(1);
  };
  pickup('sneakers');
  expect(s.powers.jump).toBeGreaterThan(6.9);
  pickup('carrot');
  expect(s.powers.speed).toBeGreaterThan(5.9);
  pickup('water');
  expect(s.powers.shield).toBeGreaterThan(8.9);
  s.hurt(s.p.x - 10);
  expect(s.run.hearts).toBe(3);
  expect(s.powers.shield).toBeUndefined();
  s.loseLife();
  expect(s.powers).toEqual({});
});

it('finds the optional snack room, returns to the street, and cannot repeat the secret', () => {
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
  interact(4140);
  expect(s.p.x).toBe(9900);
  expect(s.run.secrets).toBe(1);
  expect(s.message).toContain('frietjes');
  interact(9830);
  expect(s.p.x).toBe(4212);
  interact(4140);
  expect(s.run.secrets).toBe(1);
});
