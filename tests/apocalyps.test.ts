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

const levelId = 'apocalyps/level';
const gaps = [750, 1530, 2140, 3150, 3860, 4580, 5410, 6200, 7080, 9610, 10110, 10630];

it.each([false, true])(
  'escapes using normal simulated input, forced arena loss %s',
  (lose) => {
    const { s, step, hooks } = setup(levelId);
    const boss = s.objects.find((o) => o.id === 'great-mutant')!;
    const exit = s.objects.find((o) => o.id === 'blast-door')!;
    const trace: number[][] = [],
      damage: number[][] = [];
    let jumpUntil = 0,
      nextJump = 0,
      lost = false,
      observedShot = false;
    for (let i = 0; i < 120 * 140 && !s.run.finished && !s.paused; i++) {
      const p = s.p;
      s.keys.right.isDown = true;
      s.keys.up.isDown = p.x > 8820 && p.x < 8920 && i % 20 < 10;
      const edge = gaps.some((x) => x - p.x > 13 && x - p.x < 43);
      const foe = s.objects.some(
        (o) =>
          o.kind === 'enemy' &&
          s.active(o) &&
          o.x - p.x > 20 &&
          o.x - p.x < (o.enemy?.boss ? 112 : 87) &&
          Math.abs(o.y - p.y) < 75,
      );
      const incoming =
        p.x > 7900 &&
        p.x < 8155 &&
        s.shots.some(
          (shot) =>
            shot.vx < 0 && shot.x - p.x > 18 && shot.x - p.x < 121 && Math.abs(shot.y - p.y) < 72,
        );
      if (p.grounded && i > nextJump && (edge || foe || incoming)) {
        jumpUntil = i + 92;
        nextJump = i + 94;
      }
      s.keys.jump.isDown = i < jumpUntil;
      const before = [Math.round(p.x), Math.round(p.y), s.run.lives, s.run.hearts];
      step(1);
      if (s.run.lives < before[2] || s.run.hearts < before[3]) damage.push(before);
      observedShot ||= s.shots.some((shot) => shot.x > 7800);
      if (lose && !lost && p.x > 7890 && boss.alive) {
        expect(s.run.coins).toBeGreaterThan(0);
        const coins = s.run.coins;
        s.loseLife();
        lost = true;
        jumpUntil = 0;
        nextJump = 0;
        expect(s.p.x).toBe(68);
        expect(s.run.hearts).toBe(3);
        expect(s.run.coins).toBe(coins);
      }
      if (i % 120 === 0) trace.push([Math.round(s.p.x), Math.round(s.p.y), s.run.lives]);
    }
    expect(
      s.run.finished,
      JSON.stringify({ damage, trace: trace.slice(-12), message: s.message }),
    ).toBe(true);
    expect(hooks.finish).toHaveBeenCalledOnce();
    expect(lost).toBe(lose);
    expect(observedShot).toBe(true);
    expect(exit.opened).toBe(true);
    expect(boss.alive).toBe(false);
    expect(s.run.secrets).toBe(0);
    expect(s.run.coins).toBeGreaterThan(0);
    expect(s.level.makers.map(({ name }) => name)).toEqual(['Max']);
    expect(s.level.objects.some((o) => o.kind === 'checkpoint')).toBe(false);
    expect(Object.keys(s.powers)).toEqual([]);
    if (!lose) {
      expect(s.run.seconds).toBeGreaterThan(30);
      expect(s.run.seconds).toBeLessThan(60);
    }
    console.log('APOCALYPS completion', lose, s.run.seconds);
  },
  25_000,
);

it('warns before falling rubble and the mutant appears at a safe distance', () => {
  const { s, step } = setup(levelId);
  const rubble = s.objects.find((o) => o.id === 'ceiling-rubble-0')!;
  const mutant = s.objects.find((o) => o.id === 'hidden-mutant')!;
  const position = (x: number) => {
    s.p.x = x;
    s.p.y = 422;
    step(1);
  };
  expect(s.active(rubble)).toBe(false);
  position(2025);
  expect(s.active(rubble)).toBe(true);
  expect(s.message).toContain('vallend puin');
  expect(rubble.y).toBe(rubble.oy);
  position(2225);
  step(20);
  expect(rubble.y).toBeGreaterThan(rubble.oy);
  position(5915);
  expect(s.message).toContain('bonst');
  expect(s.active(mutant)).toBe(false);
  position(6055);
  expect(s.active(mutant)).toBe(true);
  expect(mutant.x - s.p.x).toBeGreaterThan(240);
  expect(s.run.hearts).toBe(3);
});

it('requires the press, preserves the open escape after respawn, and starts the collapse', () => {
  const { s, step, hooks } = setup(levelId);
  const boss = s.objects.find((o) => o.id === 'great-mutant')!;
  const exit = s.objects.find((o) => o.id === 'blast-door')!;
  const collapse = s.objects.find((o) => o.id === 'escape-rubble-0')!;
  s.p.x = 11120;
  s.p.y = 422;
  step(1);
  expect(hooks.finish).not.toHaveBeenCalled();
  expect(s.challenge.hit(boss, 'stomp')).toBe(false);
  expect(exit.opened).toBe(false);
  expect(s.active(collapse)).toBe(false);
  s.p.x = 8845;
  s.p.y = 422;
  s.keys.up.isDown = true;
  step(1);
  expect(boss.alive).toBe(false);
  expect(exit.opened).toBe(true);
  expect(s.active(collapse)).toBe(true);
  s.p.x = 9130;
  s.p.y = 422;
  s.keys.up.isDown = false;
  step(20);
  expect(collapse.y).toBeGreaterThan(collapse.oy);
  s.loseLife();
  expect(s.p.x).toBe(68);
  expect(exit.opened).toBe(true);
  expect(boss.alive).toBe(false);
});

it('allows the optional vault to be revisited without repeating the chest reward', () => {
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
  interact(6820);
  expect(s.p.x).toBe(11625);
  expect(s.run.secrets).toBe(1);
  interact(11906);
  expect(s.run.claimed.has('interaction:vault-chest')).toBe(true);
  expect(s.run.coins).toBe(12);
  interact(11906);
  expect(s.run.coins).toBe(12);
  interact(11558);
  expect(s.p.x).toBe(6920);
  interact(6820);
  expect(s.run.secrets).toBe(1);
});
