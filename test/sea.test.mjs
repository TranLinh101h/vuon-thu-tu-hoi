import assert from 'node:assert/strict';
import test from 'node:test';
import { accounts, wearSet } from '../economy.mjs';
import { createGarden } from '../garden.mjs';
import { diveEvent, updateSea } from '../sea.mjs';
import { above, airLeft, airRate, below, boulders, canDive, chest, chestCoins, chestWait, chestWindow, deepRegion, depth, isDeep, jellies, jellyAt, lungs, ship, swimmerAt, swimmers, vents } from '../public/deep.mjs';
import { goods } from '../public/farm.mjs';
import { discoveries } from '../public/notebook.mjs';
import { canMove, canSail, inSea, move, regionAt, regions, slide } from '../public/world.mjs';
import { findAt, findSpots } from '../public/wild.mjs';
import { walkRoute } from '../public/route.mjs';

const guest = (id, spot, more) => ({ id, name: id, ...spot, facing: 1, socket: {}, ride: null, input: { x: 0, y: 0, sequence: 0, at: 0 }, wallet: { ...accounts().get().wallet, coins: 300 }, ...more });
const space = (...players) => ({ players: new Map(players.map(player => [player.id, player])), garden: createGarden(), tables: {} });
const swimmer = { x: 640, y: 2120 };

test('the sea floor lies right below the water and is large enough to explore', () => {
  const spot = below({ x: 300, y: 2100 });
  assert.ok(isDeep(spot) && !isDeep({ x: 300, y: 2340 }) && !inSea(spot));
  assert.deepEqual(above(spot), { x: 300, y: 2100 });
  for (const [id, region] of Object.entries(regions)) if (region.zone === 'deep') { assert.ok(canMove(region.x, region.y), id); assert.equal(regionAt(region), id); }
  assert.equal(deepRegion(swimmer.x), 'reef');
  assert.ok(!canDive(300, depth + 1700) && !canDive(300, depth + 2900) && !canDive(ship.x, ship.y));
  for (const rock of boulders) assert.ok(!canDive(rock.x, rock.y));
  for (const vent of vents) assert.ok(canDive(vent.x, vent.y), JSON.stringify(vent));
  assert.ok(boulders.length >= 50 && canDive(chest.x, chest.y));
});

test('a diver can swim from the pier to the chest', () => {
  const route = walkRoute(below({ x: 640, y: 2120 }), chest, 60);
  assert.ok(route?.length, 'no way');
  const step = move(below(swimmer), 1, 0, 1), fast = move(below(swimmer), 1, 0, 1, null, 1.35);
  assert.ok(step.x > swimmer.x + 90 && fast.x > step.x);
  assert.deepEqual(slide(chest, 0, 0), { x: chest.x, y: chest.y });
});

test('one dives only from the water, and comes back up at the same spot', () => {
  const player = guest('a', { x: 450, y: 280 }), room = space(player);
  assert.ok(diveEvent(room, player, { mode: 'down' }, 0).problem);
  Object.assign(player, swimmer);
  room.dirty = false;
  assert.deepEqual(diveEvent(room, player, { mode: 'down' }, 0), {});
  assert.ok(isDeep(player) && player.air.most === lungs.bare && room.dirty, 'everybody is told');
  diveEvent(room, player, { mode: 'up' }, 1000);
  assert.ok(Math.hypot(player.x - swimmer.x, player.y - swimmer.y) < 60 && inSea(player) && !player.air);
});

test('a boat waits above its owner', () => {
  const player = guest('a', { x: 900, y: 2150 }, { ride: 'boat' }), friend = guest('b', { x: 900, y: 2150 }, { behind: 'a' }), room = space(player, friend);
  diveEvent(room, player, { mode: 'down' }, 0);
  assert.deepEqual([player.ride, friend.behind, inSea(friend)], [null, null, true]);
  diveEvent(room, player, { mode: 'up' }, 1000);
  assert.equal(player.ride, 'boat');
  assert.ok(canSail(player.x, player.y));
});

test('breath runs out faster in the deep, bubbles bring it back, and losing it costs nothing', () => {
  const player = guest('a', swimmer), room = space(player), told = [];
  diveEvent(room, player, { mode: 'down' }, 0);
  Object.assign(player, below({ x: 560, y: 2240 }));
  updateSea(room, 0, (_, text) => told.push(text));
  assert.equal(Math.round(airLeft(player.air, 10000)), 20);
  Object.assign(player, vents[4]);
  updateSea(room, 10000, () => {});
  updateSea(room, 16000, () => {});
  assert.equal(airLeft(player.air, 16000), lungs.bare);
  const before = [player.wallet.coins - 0, JSON.stringify(player.wallet.goods)];
  Object.assign(player, below({ x: 560, y: 2240 }));
  for (let at = 16000; at < 60000; at += 1000) updateSea(room, at, (_, text) => told.push(text));
  assert.ok(!isDeep(player) && told.some(text => text.includes('Hết hơi')));
  assert.ok(player.wallet.coins >= before[0] && JSON.stringify(player.wallet.goods) === before[1]);
  assert.ok(airRate({ x: 2900, y: depth + 2500 }, {}) > airRate({ x: 0, y: depth + 2300 }, {}));
});

test('the diver set pays off: longer breath, no pressure, faster', () => {
  const player = guest('a', swimmer), room = space(player);
  assert.equal(wearSet(player.wallet, 'diver'), undefined);
  diveEvent(room, player, { mode: 'down' }, 0);
  updateSea(room, 50, () => {});
  assert.equal(player.air.most, lungs.tank);
  assert.equal(airRate({ x: 2900, y: depth + 2500 }, player.wallet.outfit), 1);
  assert.ok(player.pace > 1.3);
  diveEvent(room, player, { mode: 'up' }, 100);
  Object.assign(player, { x: 450, y: 280 });
  updateSea(room, 150, () => {});
  assert.equal(player.pace, 1);
});

test('jellyfish slow down for a moment only', () => {
  const player = guest('a', swimmer), room = space(player), told = [];
  diveEvent(room, player, { mode: 'down' }, 0);
  const index = jellies.findIndex((_, i) => { const { x, y } = jellyAt(i, 5000); return canDive(x, y); });
  Object.assign(player, jellyAt(index, 5000));
  updateSea(room, 5000, (_, text) => told.push(text));
  assert.ok(player.pace < 1 && told.some(text => text.includes('sứa')));
  Object.assign(player, below(swimmer));
  const coins = player.wallet.coins;
  updateSea(room, 8100, () => {});
  assert.deepEqual([player.pace, player.wallet.coins >= coins], [1, true]);
});

test('the chest needs two friends and rests for ten minutes', () => {
  const a = guest('a', { x: chest.x - 30, y: chest.y }), b = guest('b', { x: chest.x + 40, y: chest.y }), room = space(a, b), now = 1e9;
  assert.equal(diveEvent(room, a, { mode: 'chest' }, now).sea.act, 'pull');
  assert.equal(diveEvent(room, a, { mode: 'chest' }, now + 100).sea.act, 'pull', 'one alone cannot open it');
  assert.equal(diveEvent(room, b, { mode: 'chest' }, now + 200 + chestWindow).sea.act, 'pull', 'too late');
  const result = diveEvent(room, a, { mode: 'chest' }, now + 5400 + 200);
  assert.equal(result.winners.length, 2);
  for (const { wallet } of [a, b]) assert.deepEqual([wallet.coins, wallet.goods.oldcoin, wallet.owned.includes('captain')], [300 + chestCoins, 2, true]);
  assert.ok(diveEvent(room, a, { mode: 'chest' }, now + 6000).problem);
  assert.ok(!diveEvent(room, a, { mode: 'chest' }, now + 7000 + chestWait).problem);
  Object.assign(b, { x: chest.x + 400 });
  assert.ok(diveEvent(room, b, { mode: 'chest' }, now + 7000 + chestWait).problem);
});

test('animals of the sea follow the clock and enter the notebook when met', () => {
  for (const id of Object.keys(swimmers)) for (let time = 0; time < 4e5; time += 1700) {
    const a = swimmerAt(id, time), b = swimmerAt(id, time + 50);
    if (a && b) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 12, id + ' jumps');
    if (a && id !== 'whale') assert.ok(isDeep(a) && a.y < depth + 2720, id);
  }
  const player = guest('a', below(swimmer)), room = space(player), now = 20000, spot = swimmerAt('seaturtle', now), saved = [];
  Object.assign(player, { x: spot.x + 20, y: spot.y });
  updateSea(room, now, (_, text, save) => { if (save) saved.push(text); });
  assert.ok(player.wallet.found.includes('seaturtle') && saved.some(text => text.includes('Rùa biển')));
  assert.equal(diveEvent(room, player, { mode: 'pet', animal: 'seaturtle' }, now).sea.animal, 'seaturtle');
  assert.ok(diveEvent(room, player, { mode: 'pet', animal: 'toString' }, now).problem);
  assert.ok(discoveries.includes('whale') && discoveries.includes('wreck'));
});

test('things to collect lie on free ground and old spots stay where they were', () => {
  const deep = findSpots.map((spot, index) => ({ ...spot, index })).filter(({ region }) => regions[region].zone === 'deep');
  assert.ok(deep.length >= 20);
  for (const spot of deep) { assert.ok(canMove(spot.x, spot.y)); assert.equal(regionAt(spot), spot.region); assert.ok(goods[spot.kind].sell > 1); }
  assert.ok(findSpots.slice(0, 55).every(({ region }) => !regions[region].zone));
  const cycles = new Set(Array.from({ length: 20 }, (_, i) => findAt(deep[0].index, i * 60000).cycle));
  assert.ok(cycles.size <= 5, 'they grow back slowly');
});
