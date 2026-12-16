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

import { mechanics, MechanicSession } from '../src/mechanics/registry';

function pink() {
  const state = setup('pink-paradise/level');
  const { s } = state;
  s.mechanic = new MechanicSession(
    mechanics['lollipop-gun'],
    {
      player: () => s.p,
      say: () => {},
      shoot: (target) => s.fireLevelShot(target),
    },
    (error) => {
      throw error;
    },
  );
  return state;
}

it.each([false, true])(
  'finishes using normal simulated input, forced checkpoint loss: %s',
  (lose) => {
    const { s, step, hooks } = pink();
    let jumpUntil = 0,
      cooldown = 0,
      lost = false;
    const gaps = [990, 1800, 3020, 4550, 5220, 6430];
    const trace: number[][] = [];
    for (let i = 0; i < 120 * 65 && !s.run.finished && !s.paused; i++) {
      const p = s.p;
      const bossAlive = !s.run.claimed.has('teckelbaas');
      s.keys.right.isDown = p.x < 7450 || !bossAlive;
      s.keys.up.isDown = p.x > 7420 && bossAlive && i % 85 < 8;
      const gap = gaps.some((x) => x - p.x > 35 && x - p.x < 76);
      const dog = s.objects.some(
        (o) => o.id.startsWith('teckel-') && o.alive && o.x - p.x > 35 && o.x - p.x < 91,
      );
      const stepUp = [2770, 3840, 5690].some(
        (x) => (p.y > 388 && p.x > x - 96 && p.x < x - 60) || false,
      );
      if (p.grounded && i > cooldown && (gap || dog || stepUp)) {
        jumpUntil = i + 92;
        cooldown = i + 94;
      }
      s.keys.jump.isDown = i < jumpUntil;
      step(1);
      if (lose && !lost && s.checkpointId === 'rainbow-checkpoint') {
        expect(s.run.claimed.has('lolly-1')).toBe(true);
        s.loseLife();
        lost = true;
        jumpUntil = 0;
        cooldown = 0;
        expect(s.p.x).toBe(4165);
      }
      if (i % 120 === 0) trace.push([Math.round(s.p.x), Math.round(s.p.y), s.run.lives]);
    }
    expect(
      s.run.finished,
      JSON.stringify({ trace: trace.slice(-12), claimed: [...s.run.claimed], message: s.message }),
    ).toBe(true);
    expect(hooks.finish).toHaveBeenCalledOnce();
    expect(lost).toBe(lose);
    expect(s.run.seconds).toBeGreaterThanOrEqual(30);
    expect(s.run.seconds).toBeLessThan(60);
    console.log('Pink Paradise completion', s.run.seconds);
  },
);

it('needs all three pickups and three distinct hits, even after a miss and respawn', () => {
  const { s, step, hooks } = pink();
  const boss = s.objects.find((o) => o.id === 'teckelbaas')!;
  expect(s.challenge.hud()).toContain('○ Lollies 0/3');
  const fire = () => {
    s.keys.up.isDown = true;
    step(1);
    s.keys.up.isDown = false;
    step(150);
  };
  const aim = () => {
    s.p.x = 7450;
    s.p.y = 414;
    s.p.facing = 1;
  };
  aim();
  fire();
  expect(s.challenge.state(boss).hp).toBe(3);
  for (const id of ['lolly-1', 'lolly-2', 'lolly-3']) {
    const o = s.objects.find((o) => o.id === id)!;
    s.p.x = o.x;
    s.p.y = 344;
    step(1);
  }
  expect(s.challenge.hud()).toContain('✓ Lollies 3/3');
  aim();
  s.p.facing = -1;
  fire();
  expect(s.challenge.state(boss).hp).toBe(3);
  aim();
  fire();
  expect(
    s.challenge.state(boss).hp,
    JSON.stringify({
      claimed: [...s.run.claimed],
      calls: vi.mocked(s.audio.play).mock.calls,
      boss: [boss.x, boss.y],
      p: [s.p.x, s.p.y, s.p.facing],
    }),
  ).toBe(2);
  s.loseLife();
  aim();
  fire();
  expect(s.challenge.state(boss).hp).toBe(1);
  aim();
  fire();
  expect(boss.alive).toBe(false);
  expect(s.run.claimed.has(boss.id)).toBe(true);
  expect(s.audio.play).toHaveBeenCalledWith('horn');
  s.loseLife();
  s.loseLife();
  expect(hooks.over).toHaveBeenCalledOnce();
});

it('awards the optional star once and restores health after a fall', () => {
  const { s, step } = pink();
  const star = s.objects.find((o) => o.id === 'bonus-star')!;
  s.p.x = star.x;
  s.p.y = 337;
  step(1);
  expect(s.run.secrets).toBe(1);
  const score = s.run.score;
  s.p.x = 1040;
  s.p.y = 630;
  step(1);
  expect(s.run.lives).toBe(2);
  expect(s.run.hearts).toBe(3);
  s.p.x = star.x;
  s.p.y = 337;
  step(1);
  expect(s.run.score).toBe(score);
});
