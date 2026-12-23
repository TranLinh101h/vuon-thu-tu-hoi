import assert from 'node:assert/strict';
import test from 'node:test';
import { hikeEvent, createPeak, updatePeak } from '../mountain.mjs';
import { updateSea } from '../sea.mjs';
import { createGarden } from '../garden.mjs';
import { accounts } from '../economy.mjs';
import { walkRoute, straighten } from '../public/route.mjs';
import { arrival, canHike, crags, exit, flag, fold, gate, gripLeft, gripRate, highlanderAt, highlanders, holds, landing, launch, onWall, pool, rideAt, rides, ropeSlope, scope, sledge, slopes, stall, surfaceAt, terraces, unfold } from '../public/peak.mjs';
import { canMove, move, regionAt, zoneOf } from '../public/world.mjs';

const guest = (id, spot, wallet = {}) => ({ id, name: id, socket: {}, spawn: 0, facing: 1, input: { x: 0, y: 0, sequence: 0, at: 0 }, ...spot, wallet: Object.assign(accounts().get().wallet, wallet) });
const space = (...players) => ({ players: new Map(players.map(player => [player.id, player])), garden: createGarden(), peak: createPeak(), dirty: false });
const quiet = { tell() {}, slip() {} };
/** Walks for real, 20 steps a second, until `done`. Returns the seconds it took. */
function walk(room, player, input, done, limit = 200, slip = () => {}) {
  let now = 1000;
  for (let i = 0; i < limit * 20; i++) {
    const { x, y } = input(player, now);
    Object.assign(player, move(player, x, y, .05, null, player.pace));
    player.clock = now += 50;
    updatePeak(room, now, { tell() {}, slip }); updateSea(room, now, () => {});
    if (done(player)) return (now - 1000) / 1000;
  }
  return assert.fail('stuck at ' + Math.round(player.x) + ',' + Math.round(player.y));
}

test('everything on the mountain can be reached on foot from the camp, and nobody is sent over a wall', () => {
  const spots = { exit, stall, flag, scope, launch, sledge, pool, goat: highlanderAt('goat', 0), leopard: highlanderAt('leopard', 9000) };
  assert.ok(canMove(arrival.x, arrival.y) && zoneOf(arrival) === 'peak' && regionAt(arrival) === 'camp');
  for (const [name, spot] of Object.entries(spots)) {
    const steps = walkRoute(arrival, spot, 60);
    assert.ok(steps, name);
    assert.ok(straighten(arrival, steps).every(point => !onWall(point)), name);
  }
  assert.ok(walkRoute({ x: 410, y: 363 }, gate, 60), 'the gate');
});

test('pushing the stick up is enough to walk every trail to its end, pushing it down to come back', () => {
  for (const [i, { from, to, trail }] of slopes.entries()) {
    const player = guest('a', { x: trail[0][0], y: trail[0][1] }), room = space(player);
    const up = walk(room, player, () => ({ x: 0, y: -1 }), ({ y }) => y < to - 6);
    const down = walk(room, player, () => ({ x: 0, y: 1 }), ({ y }) => y > from + 6);
    assert.ok(up > 7 && up < 16 && down < 16, 'slope ' + i + ': ' + up + ' and ' + down + ' seconds');
  }
});

/** Climbs like a careful player: from hold to hold, resting on the ledges on the way. */
function climber({ ledges }, grips) {
  let target;
  return player => {
    const far = ({ x, y }) => Math.hypot(x - player.x, y - player.y);
    if (surfaceAt(player) === 'ledge' && player.grip?.rate < 0 && gripLeft(player.grip, player.clock) < .95) return { x: 0, y: 0 };
    if (!target || far(target) < 10) target = [...grips, ...ledges.map(([x, y]) => ({ x, y }))].filter(({ y }) => y < player.y - 14).sort((a, b) => far(a) - far(b))[0] ?? { x: player.x, y: player.y - 60 };
    return { x: (target.x - player.x) / far(target), y: (target.y - player.y) / far(target) };
  };
}
test('walls can be climbed from hold to hold, shoes and a rope make it easier', () => {
  for (const [i, { from, to, wall, ledges }] of slopes.entries()) {
    const player = guest('a', { x: ledges[0][0], y: from + 10 }), room = space(player), slips = [];
    const seconds = walk(room, player, climber(slopes[i], holds[i]), ({ y }) => y < to - 6, 60, () => slips.push(i));
    assert.ok(seconds < 20 && slips.length < 2, 'wall ' + i + ': ' + seconds + ' seconds');
    // Straight up without looking for holds is a gamble on bare paws and safe with shoes on the first wall.
    const made = shoes => { let good = 0; for (let x = wall[0] + 20; x < wall[1] - 20; x += 40) { let spot = { x, y: from - 1 }, left = 1; while (spot.y > to && left > 0) { spot = move(spot, 0, -1, .05); left = Math.min(1, left - gripRate(spot, { shoes }) * .05); } good += left > 0; } return good; };
    assert.ok(made(true) > made(false) && made(false) < (wall[1] - wall[0]) / 40 - 3, 'wall ' + i);
    assert.equal(gripRate({ x: wall[0] + 4, y: (from + to) / 2 }, { rope: true }), 0);
  }
});

test('who hangs on bare rock for too long slips to the next ledge or down to the ground', () => {
  const { from, to, ledges } = slopes[0], spot = { x: 900, y: to + 40 }, player = guest('a', spot), room = space(player), falls = [];
  for (let now = 0; now < 40000 && !falls.length; now += 50) updatePeak(room, now, { tell() {}, slip: who => falls.push(who.id) });
  assert.deepEqual(falls, ['a']);
  assert.ok(player.y > from && canHike(player.x, player.y));
  assert.deepEqual(landing({ x: ledges[0][0] + 20, y: to + 30 }), { x: ledges[0][0] + 20, y: ledges[0][1] });
});

test('a friend at the top lets down a rope that holds and is faster', () => {
  const { from, to } = slopes[1], owner = guest('a', { x: 200, y: to - 40 }), friend = guest('b', { x: 200, y: from - 60 }), room = space(owner, friend);
  assert.equal(ropeSlope(owner), 1);
  assert.ok(hikeEvent(room, owner, { mode: 'drop' }, 0).problem);
  Object.assign(owner.wallet, { rope: true });
  assert.ok(hikeEvent(room, owner, { mode: 'drop' }, 0).changed && room.peak.ropes.length === 1);
  updatePeak(room, 50, quiet); updateSea(room, 50, () => {});
  assert.ok(friend.pace > 1 && friend.grip.rate === 0);
  assert.ok(updatePeak(room, 200000, quiet) && !room.peak.ropes.length, 'the rope is pulled up again');
});

test('the clock runs from the camp to the flag, the first flag of a profile earns coins and a hat', () => {
  const player = guest('a', arrival), room = space(player);
  updatePeak(room, 1000, quiet);
  Object.assign(player, { x: slopes[0].trail[0][0] - 60, y: terraces.camp.to - 30 });
  updatePeak(room, 2000, quiet);
  assert.equal(player.climbAt, 2000);
  Object.assign(player, { x: flag.x, y: flag.y + 30 });
  const { coins } = player.wallet, first = hikeEvent(room, player, { mode: 'flag' }, 62000);
  assert.deepEqual([room.peak.scores[0].best, room.peak.flag.name, player.wallet.coins - coins, player.wallet.owned.includes('summitcap')], [60000, 'a', 20, true]);
  assert.match(first.notice, /1:00/);
  assert.ok(hikeEvent(room, player, { mode: 'flag' }, 63000).problem, 'one flag for one climb');
});

test('gear is sold in the camp once, and animals become friends for a treat', () => {
  const player = guest('a', { x: stall.x, y: stall.y }), room = space(player);
  player.wallet.coins = 60;
  assert.ok(hikeEvent(room, player, { mode: 'shoes' }, 0).save && hikeEvent(room, player, { mode: 'rope' }, 0).save);
  assert.deepEqual([player.wallet.coins, player.wallet.outfit.shoes, player.wallet.rope], [10, 'grip', true]);
  assert.ok(hikeEvent(room, player, { mode: 'rope' }, 0).problem);
  Object.assign(player, highlanderAt('goat', 0));
  assert.match(hikeEvent(room, player, { mode: 'feed', animal: 'goat' }, 0).problem, /cà rốt/);
  player.wallet.goods.carrot = 1;
  assert.ok(hikeEvent(room, player, { mode: 'feed', animal: 'goat' }, 0).save);
  assert.deepEqual([player.wallet.goods.carrot, player.wallet.found.includes('goat')], [0, true]);
  for (const id of Object.keys(highlanders)) for (let time = 0; time < 120000; time += 700) { const { x, y } = highlanderAt(id, time); assert.equal(surfaceAt({ x, y }), 'flat'); }
});

test('sled and glider follow the clock and set everybody down on free ground', () => {
  for (const [kind, start] of [['sled', sledge], ['glide', launch]]) {
    const player = guest('a', { x: start.x, y: start.y }), room = space(player);
    hikeEvent(room, player, { mode: kind }, 0);
    let last = null, far = 0;
    for (let now = 0; now <= rides[kind].lasts + 100; now += 50) {
      updatePeak(room, now, quiet);
      const spot = player.trip && rideAt(player.trip, now);
      if (spot && last && Math.abs(spot.y - last.y) < 3000) far = Math.max(far, Math.hypot(spot.x - last.x, spot.y - last.y));
      if (spot?.free) assert.ok(spot.high > fold(spot.x, spot.y).h + (now < 1200 ? -.01 : .8), 'above the snow');
      last = spot;
    }
    assert.ok(!player.trip && canMove(player.x, player.y) && far < 40, kind + ' moves at most ' + far);
    assert.equal(zoneOf(player), kind === 'sled' ? 'peak' : 'land');
  }
});

test('heights: walls and trails join the terraces, and a look at the ground finds the same place again', () => {
  for (const { from, to, trail } of slopes) for (const x of [trail[0][0], trail[3][0], 500]) for (const edge of [from, to]) {
    assert.ok(Math.abs(fold(x, edge + 1).h - fold(x, edge - 1).h) < .7);
  }
  for (const y of [-5400, -6000, -6300, -6800, -7200, -7600, -8000]) {
    const { h, z } = fold(1100, y), way = { y: -9.5, z: -11.5 };
    assert.ok(Math.abs(unfold({ y: h + 9.5, z: z + 11.5 }, way).y - y) < 2);
  }
  assert.ok(crags.every(({ x, y }) => surfaceAt({ x, y }) === 'flat'));
  assert.equal(gripLeft({ left: 1, at: 0, rate: .2 }, 2500), .5);
});
