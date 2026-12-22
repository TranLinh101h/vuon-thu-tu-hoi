import assert from 'node:assert/strict';
import test from 'node:test';
import { createFun, funEvent, funView, heldBy, quitFun, updateFun } from '../fun.mjs';
import { createGarden } from '../garden.mjs';
import { archeryPrize, arrowsPerRound, boarding, bolts, coasterAt, coasterRails, coasterRun, coasterTime, drift, grid, lanes, laps, mud, racePace, racePrize, racePrizeWait, ringPoints, tickets } from '../public/park.mjs';
import { attractions, canMove, onTrack, trackPoint } from '../public/world.mjs';

const guest = (id, spot, coins = 20) => ({ id, account: id, name: id, animal: 'cat', x: spot.x, y: spot.y, facing: 1, socket: {}, online: true, ride: null, input: { x: 0, y: 0, sequence: 0, at: 0 }, wallet: { coins, bikes: [], bike: null } });
const space = (...players) => ({ players: new Map(players.map(player => [player.id, player])), garden: createGarden(), tables: {}, fun: createFun() });
const tools = () => { const paid = [], told = []; return { paid, told, run: { paid: player => paid.push(player.id), tell: (player, event) => told.push([player.id, event]) } }; };

test('the train runs one smooth lap above the ground, faster downhill than on the first climb', () => {
  const { length } = coasterRails(), whole = coasterTime();
  assert.ok(whole > 20000 && whole < 40000);
  assert.equal(coasterRun(-5), 0); assert.equal(coasterRun(whole + 9), length);
  let before = 0, upside = false;
  for (let ms = 100; ms <= whole; ms += 100) {
    const s = coasterRun(ms), { p, u } = coasterAt(s);
    assert.ok(s >= before && s - before < 1.4, 'jumps at ' + ms); before = s;
    assert.ok(p[1] > .5); assert.ok(Math.abs(Math.hypot(...u) - 1) < .02);
    upside ||= u[1] < -.8;
  }
  assert.ok(upside, 'no loop');
});

test('the coaster waits for friends, takes the ticket at departure and sets everybody down again', () => {
  const a = guest('a', attractions.coaster), b = guest('b', attractions.coaster, 3), c = guest('c', attractions.coaster, 1), room = space(a, b, c), log = tools();
  assert.match(funEvent(room, c, { kind: 'coaster', mode: 'join' }, 0).problem, /xu/);
  funEvent(room, a, { kind: 'coaster', mode: 'join' }, 0);
  funEvent(room, b, { kind: 'coaster', mode: 'join' }, 10);
  assert.ok(heldBy(a) && a.wallet.coins === 20);
  assert.ok(funEvent(room, a, { kind: 'archery', mode: 'join' }, 20).problem);
  funEvent(room, b, { kind: 'coaster', mode: 'leave' }, 30);
  assert.deepEqual([b.fun, b.wallet.coins], [null, 3]);
  funEvent(room, b, { kind: 'coaster', mode: 'join' }, 40);
  updateFun(room, boarding - 1, log.run); assert.equal(room.fun.coaster.phase, 'wait');
  updateFun(room, boarding, log.run);
  assert.deepEqual([room.fun.coaster.phase, a.wallet.coins, b.wallet.coins, log.paid], ['run', 20 - tickets.coaster, 3 - tickets.coaster, ['a', 'b']]);
  assert.ok(funEvent(room, a, { kind: 'coaster', mode: 'leave' }, boarding + 5).problem);
  quitFun(room, b, false); assert.ok(b.fun, 'a short loss of connection keeps the seat');
  quitFun(room, b, true); assert.equal(b.fun, null);
  updateFun(room, boarding + coasterTime() + 700, log.run);
  assert.deepEqual([room.fun.coaster.phase, a.fun, canMove(a.x, a.y)], ['idle', null, true]);
});

test('archery counts five arrows on the server and pays by the rings', () => {
  assert.deepEqual([ringPoints(0, 0), ringPoints(.15, 0), ringPoints(0, .95), ringPoints(1, 1)], [10, 9, 1, 0]);
  assert.ok(archeryPrize(50) === 8 && archeryPrize(0) === 0);
  const a = guest('a', attractions.archery), room = space(a);
  assert.ok(funEvent(room, a, { kind: 'archery', mode: 'shoot', x: 0, y: 0 }, 0).problem);
  funEvent(room, a, { kind: 'archery', mode: 'join' }, 0);
  assert.equal(a.wallet.coins, 18); assert.equal(a.x, lanes[0].x);
  assert.ok(funEvent(room, a, { kind: 'archery', mode: 'shoot', x: 'NaN', y: 0 }, 0).problem);
  const round = room.fun.archery.get('a');
  for (let i = 0; i < arrowsPerRound; i++) {
    round.wind = .5;
    const at = 1000 * (i + 1), { shot } = funEvent(room, a, { kind: 'archery', mode: 'shoot', x: -drift(.5, i), y: 0 }, at);
    assert.ok(shot.points >= 8, 'aimed against the wind');
    assert.equal(funEvent(room, a, { kind: 'archery', mode: 'shoot', x: 0, y: 0 }, at + 50).shot, undefined, 'two arrows at once');
  }
  assert.equal(round.score, round.hits.reduce((sum, { points }) => sum + points, 0));
  assert.equal(a.wallet.coins, 18 + archeryPrize(round.score));
  assert.equal(funView(room.fun).scores[0].best, round.score);
  assert.ok(!('readyAt' in funView(room.fun).archery.a));
  quitFun(room, a, false); assert.deepEqual([a.fun, room.fun.archery.size], [null, 0]);
});

const ride = (room, player, from, to, now, log) => { for (let turn = from; turn < to; turn += .05) { Object.assign(player, trackPoint(turn)); updateFun(room, now.at += 60, log.run); if (!player.fun) return; } };
test('the race needs whole laps in order and pays the first prize only against others, once in a while', () => {
  assert.ok(grid.every(spot => canMove(spot.x, spot.y) && onTrack(spot).off < 46));
  assert.ok([...bolts, ...mud].every(spot => onTrack(spot).off < 46));
  assert.ok(racePace(mud[0], 1) < racePace(trackPoint(0), 0) && racePace(trackPoint(0), 1) > 1);
  const a = guest('a', attractions.race), b = guest('b', attractions.race), room = space(a, b), log = tools(), now = { at: 0 };
  const start = () => { for (const player of [a, b]) { Object.assign(player, { x: attractions.race.x, y: attractions.race.y }); funEvent(room, player, { kind: 'race', mode: 'join' }, now.at); } updateFun(room, now.at += 10000, log.run); };
  start();
  assert.ok(!heldBy(a) && a.ride === 'bike');
  // Turning back over the line, or crossing the middle, is no lap.
  ride(room, a, -.1, .2, now, log); ride(room, a, Math.PI, Math.PI + .3, now, log);
  assert.equal(room.fun.race.racers.get('a').lap, 0);
  ride(room, a, .2, Math.PI * 2 * laps + .1, now, log);
  assert.deepEqual([a.fun, a.ride, a.wallet.coins], [null, null, 20 + racePrize]);
  ride(room, b, 0, Math.PI * 2 * laps + .1, now, log);
  assert.equal(b.wallet.coins, 20); assert.equal(room.fun.race.phase, 'idle');
  start(); ride(room, a, 0, Math.PI * 2 * laps + .1, now, log);
  assert.equal(a.wallet.coins, 20 + racePrize, 'paid twice within five minutes');
  funEvent(room, b, { kind: 'race', mode: 'leave' }, now.at);
  now.at += racePrizeWait;
  funEvent(room, a, { kind: 'race', mode: 'join' }, now.at); updateFun(room, now.at += 10000, log.run);
  ride(room, a, 0, Math.PI * 2 * laps + .1, now, log);
  assert.equal(a.wallet.coins, 20 + racePrize, 'paid for racing alone');
});
