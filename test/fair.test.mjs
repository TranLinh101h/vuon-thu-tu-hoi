import assert from 'node:assert/strict';
import test from 'node:test';
import { wear } from '../economy.mjs';
import { createFun, funEvent, funView, quitFun, updateFun } from '../fun.mjs';
import { createGarden } from '../garden.mjs';
import { arena, boarding, bottles, bumpKarts, cabinAt, driveKart, kartsPrize, kartsRun, kartsWait, kartSize, kartStarts, ringsPerGame, tickets, tossComfort, wheel, wheelTime, wheelTurn } from '../public/park.mjs';
import { wardrobe } from '../public/market.mjs';
import { attractions, canMove } from '../public/world.mjs';
import { kartsMotion, plushes } from '../stalls.mjs';

const guest = (id, spot, coins = 20) => ({ id, account: id, name: id, animal: 'cat', x: spot.x, y: spot.y, facing: 1, socket: {}, ride: null, input: { x: 0, y: 0, sequence: 0, at: 0 }, wallet: { coins, bikes: [], bike: null, owned: [], outfit: {} } });
const space = (...players) => ({ players: new Map(players.map(player => [player.id, player])), garden: createGarden(), tables: {}, fun: createFun() });
const tools = { paid() {}, tell() {} };

test('the wheel makes one gentle lap and brings its guests down again', () => {
  let before = 0;
  for (let ms = 0; ms <= wheelTime; ms += 50) { const turn = wheelTurn(ms); assert.ok(turn >= before && turn - before < .02); before = turn; }
  assert.ok(Math.abs(before - Math.PI * 2) < 1e-6 && wheelTurn(-5) === 0);
  assert.ok(cabinAt(0, 0).h > .5 && Math.abs(cabinAt(0, Math.PI).h - wheel.hub - wheel.r) < 1e-6);
  const a = guest('a', attractions.wheel), room = space(a);
  funEvent(room, a, { kind: 'wheel', mode: 'join' }, 0);
  updateFun(room, boarding, tools);
  assert.deepEqual([room.fun.wheel.phase, a.wallet.coins], ['run', 20 - tickets.wheel]);
  updateFun(room, boarding + wheelTime + 700, tools);
  assert.ok(!a.fun && canMove(a.x, a.y));
});

test('bumper cars stay in the arena and a hard bump counts for the one who rammed', () => {
  assert.ok(kartStarts.every(({ x, y }) => x > arena.left + kartSize && x < arena.right - kartSize && y > arena.top + kartSize && y < arena.bottom - kartSize));
  const car = { ...kartStarts[0], vx: 0, vy: 0 };
  for (let i = 0; i < 400; i++) { driveKart(car, { x: 9, y: 9 }, .025); assert.ok(Math.hypot(car.vx, car.vy) < 300 && car.x <= arena.right && car.y <= arena.bottom); }
  const fast = { x: 100, y: 100, vx: 200, vy: 0 }, still = { x: 130, y: 100, vx: 0, vy: 0 };
  assert.equal(bumpKarts(fast, still), fast);
  assert.ok(still.vx > 100 && fast.vx < 50 && still.x - fast.x >= kartSize * 2);
  assert.equal(bumpKarts({ x: 0, y: 0, vx: 20, vy: 0 }, { x: 30, y: 0, vx: 0, vy: 0 }), null, 'a soft touch is no hit');
});

test('a round of bumper cars fills up with machines, charges once and pays only the winner', () => {
  const a = guest('a', attractions.karts), b = guest('b', attractions.karts), c = guest('c', attractions.karts, 1), room = space(a, b, c), { karts } = room.fun;
  for (const player of [a, b]) funEvent(room, player, { kind: 'karts', mode: 'join' }, 0);
  assert.ok(funEvent(room, c, { kind: 'karts', mode: 'join' }, 0).problem);
  let now = kartsWait;
  updateFun(room, now, tools);
  assert.deepEqual([karts.phase, karts.cars.length, a.wallet.coins], ['run', 4, 20 - tickets.karts]);
  assert.ok(funEvent(room, c, { kind: 'karts', mode: 'join' }, now).problem);
  assert.ok(JSON.stringify(funView(room.fun)).length < 3000, 'cars must not point at each other in the view');
  // a hunts the nearest car, b leaves half way.
  while (now < kartsWait + kartsRun + 100 && a.fun) {
    now += 50;
    const own = karts.cars.find(({ id }) => id === 'a'), prey = karts.cars.filter(car => car !== own).sort((one, two) => Math.hypot(one.x - own.x, one.y - own.y) - Math.hypot(two.x - own.x, two.y - own.y))[0];
    a.steer = { x: Math.sign(prey.x - own.x), y: Math.sign(prey.y - own.y) };
    if (now === kartsWait + 30000) { quitFun(room, b); assert.ok(!b.fun && karts.cars.length === 4); }
    updateFun(room, now, { ...tools, seconds: .05 });
    if (karts.phase === 'run') assert.ok(kartsMotion(karts, now).cars.every(row => row.slice(1).every(Number.isFinite)));
  }
  const [best] = karts.results;
  assert.ok(best.hits > 3 && !a.fun);
  assert.equal(a.wallet.coins, 20 - tickets.karts + (best.name === 'a' ? kartsPrize : 0));
  assert.equal(b.wallet.coins, 20 - tickets.karts);
});

test('three rings on bottles win a plush animal that is not for sale', () => {
  const a = guest('a', attractions.toss, 100), room = space(a);
  assert.ok(plushes.length >= 5 && plushes.every(id => wardrobe[id].slot === 'hat'));
  assert.ok(wear(a.wallet, plushes[0]) && a.wallet.coins === 100);
  let now = 0, wins = 0, games = 0;
  while (games < 60) {
    funEvent(room, a, { kind: 'toss', mode: 'join' }, now += 1000); games++;
    a.wallet.coins += tickets.toss;
    const owned = a.wallet.owned.length, coins = a.wallet.coins;
    for (let i = 0; i < ringsPerGame; i++) assert.ok(funEvent(room, a, { kind: 'toss', mode: 'shoot', ...bottles[i * 2] }, now += 1000).shot);
    const { caught, prize } = room.fun.toss.get('a');
    assert.equal(Boolean(prize), caught >= 3);
    if (prize) wins++;
    assert.equal(a.wallet.owned.length - owned + (a.wallet.coins - coins) / tossComfort, prize ? 1 : 0);
  }
  assert.ok(wins > 30, 'a steady hand should win, got ' + wins);
  assert.equal(new Set(a.wallet.owned).size, plushes.length);
  assert.equal(wear(a.wallet, plushes[0]), undefined);
  assert.ok(funEvent(room, a, { kind: 'toss', mode: 'shoot', x: 0, y: 0 }, now + 5000).shot === undefined);
  funEvent(room, a, { kind: 'toss', mode: 'leave' }, now);
  assert.equal(a.fun, null);
});
