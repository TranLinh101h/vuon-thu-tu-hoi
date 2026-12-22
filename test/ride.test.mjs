import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { WebSocket } from 'ws';
import { accounts } from '../economy.mjs';
import { createGarden } from '../garden.mjs';
import { createPrediction, createTrack } from '../public/motion.mjs';
import { bikes } from '../public/bikes.mjs';
import { market } from '../public/market.mjs';
import { straighten, walkRoute } from '../public/route.mjs';
import { attractions, canMove, canSail, inSea, island, move, paces, pier, regionAt, regions, shoreline, speed, track, trackPoint, trailDistance, trails, woods } from '../public/world.mjs';
import { carry, dropPassenger, rideEvent } from '../riding.mjs';
import { createGameServer } from '../server.mjs';

const guest = (id, x, y, coins = 100) => ({ id, name: id, x, y, facing: 1, socket: {}, input: { x: 0, y: 0, sequence: 0, at: 0 },
  wallet: { coins, bikes: [], bike: null, owned: [], outfit: {} } });
const space = (...players) => ({ players: new Map(players.map(player => [player.id, player])), garden: createGarden(), tables: {} });

test('the park, its attractions and the beach can be reached on foot and nothing grows on the trails', () => {
  const start = { x: 410, y: 363 };
  for (const place of [regions.park, regions.beach, ...Object.values(attractions), { x: pier.x, y: pier.bottom - 20 }]) {
    const route = walkRoute(start, place, 40);
    assert.ok(route, place.label);
    straighten(start, route);
    assert.ok(route.every(point => !inSea(point)), 'swims to ' + place.label);
  }
  assert.ok(woods.every(({ x, y }) => trailDistance(x, y) >= 52));
  for (let i = 0; i < 60; i++) { const point = trackPoint(i / 60 * Math.PI * 2); assert.ok(canMove(point.x, point.y), 'track blocked at ' + i); }
  assert.equal(regionAt(track), 'park');
  assert.ok(trails.flat().every(([x, y]) => y < shoreline(x)));
});

test('water slows swimmers, stops boats at the sand and puts bicycles away', () => {
  const land = { x: 300, y: 1600 }, wet = { x: 300, y: 1900 };
  const pace = (from, ride) => Math.round((move(from, 1, 0, .1, ride).x - from.x) / speed * 10 * 100) / 100;
  assert.deepEqual([pace(land), pace(land, 'bike'), pace(wet), pace(wet, 'bike'), pace(wet, 'boat')], [1, paces.bike, paces.swim, paces.swim, paces.boat]);
  assert.ok(!canSail(300, 1700) && !canSail(island.x, island.y) && canSail(300, 1900));
  assert.ok(canMove(island.x, island.y) && !inSea(island) && !inSea({ x: pier.x, y: pier.bottom - 10 }));
});

test('a bicycle is bought once at the market and never without enough coins', () => {
  const a = guest('a', market.x + 40, market.y, 50), room = space(a);
  assert.ok(rideEvent(room, a, { mode: 'buy', item: '__proto__' }, 0).problem);
  assert.ok(rideEvent(room, a, { mode: 'buy', item: 'tandem' }, 0).problem);
  assert.ok(rideEvent(room, a, { mode: 'on' }, 0).problem);
  assert.ok(rideEvent(room, a, { mode: 'buy', item: 'bike' }, 0).save);
  assert.ok(rideEvent(room, a, { mode: 'buy', item: 'bike' }, 0).problem);
  assert.deepEqual([a.wallet.coins, a.wallet.bikes, a.wallet.bike], [50 - bikes.bike.price, ['bike'], 'bike']);
  a.wallet.coins = 100; a.x = 900;
  assert.match(rideEvent(room, a, { mode: 'buy', item: 'basket' }, 0).problem, /quầy/);
  rideEvent(room, a, { mode: 'on' }, 0);
  assert.equal(a.ride, 'bike');
});

test('a friend rides along only after saying yes and is set down when the driver stops, swims or drops out', () => {
  const a = guest('a', 500, 320), b = guest('b', 540, 320), c = guest('c', 530, 330), room = space(a, b, c);
  Object.assign(a, { ride: 'bike' });
  assert.ok(rideEvent(room, b, { mode: 'accept', from: 'a' }, 0).problem);
  assert.equal(rideEvent(room, a, { mode: 'invite', target: 'b' }, 0).invite, b);
  assert.ok(rideEvent(room, b, { mode: 'accept', from: 'a' }, 20000).problem);
  assert.ok(!rideEvent(room, b, { mode: 'accept', from: 'a' }, 1000).problem);
  assert.equal(b.behind, 'a');
  assert.ok(rideEvent(room, a, { mode: 'invite', target: 'c' }, 0).problem);
  Object.assign(a, { x: 560, y: 300 });
  carry(room);
  assert.deepEqual([b.x, b.y], [560, 300]);
  rideEvent(room, b, { mode: 'off' }, 0);
  assert.ok(!b.behind && a.ride && canMove(b.x, b.y) && Math.hypot(a.x - b.x, a.y - b.y) >= 26);
  b.behind = 'a'; a.socket = null;
  carry(room);
  assert.equal(b.behind, null);
  a.socket = {}; b.behind = 'a'; Object.assign(a, { x: 300, y: 1900 }); Object.assign(b, { x: 300, y: 1700 });
  carry(room);
  assert.deepEqual([b.behind, b.x, b.y], [null, 300, 1700]);
  b.behind = 'a';
  assert.equal(dropPassenger(room, a), b);
});

test('cycling stays smooth on a slow connection', () => {
  const start = { x: 300, y: 1560 }, lag = 220, frame = 1 / 60, own = createPrediction(start);
  let server = start, largest = 0, before = start.x;
  const held = now => now < 1600 ? { x: 1, y: 0 } : { x: 0, y: 0 }, updates = [];
  for (let now = 0, tick = 0; now < 3200; now += 1000 / 60, tick++) {
    const pressed = held(now - lag);
    server = move(server, pressed.x, pressed.y, frame * .97, 'bike');
    if (tick % 6 === 0) updates.push({ at: now + lag + tick % 5 * 12, point: server, still: !pressed.x && now - lag > 1600 });
    while (updates[0]?.at <= now) { const { point, still } = updates.shift(); own.confirm(point, still, paces.bike); }
    own.advance(held(now), frame, now, 'bike');
    largest = Math.max(largest, Math.abs(own.x - before));
    before = own.x;
  }
  assert.ok(largest < speed * paces.bike * frame * 1.4, 'jumped ' + largest);
  assert.ok(Math.hypot(own.x - server.x, own.y - server.y) < .6);
  // Another rider whose messages stop for a moment keeps rolling at the speed of a bicycle.
  const other = createTrack({ x: 0, y: 1560 }, 0);
  for (let i = 1; i < 5; i++) other.add({ x: i * 26.1, y: 1560, push: { x: 1, y: 0 }, ride: 'bike' }, i * 100);
  assert.ok(Math.abs(other.sample(480).x - (4 * 26.1 + speed * paces.bike * .08)) < .01);
});

test('profiles from the last version keep every coin and gain the new pockets', context => {
  const directory = mkdtempSync(join(tmpdir(), 'vuon-old-'));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  const file = join(directory, 'accounts.json');
  const old = { coins: 137, owned: ['crown', 'hero'], outfit: { hat: 'crown' }, hand: null, bucket: [{ label: 'cá koi', icon: '🎏', category: 'fish', price: 15 }], escrow: 0, ticketEscrow: 0, locked: 0,
    goods: { melon: 3, crystal: 1 }, farm: [{ crop: 'melon', at: 5, growth: 9, wetUntil: 7, pest: 0, fed: true }, null, null, null, null, null], manure: 4, found: ['pine', 'deer'] };
  writeFileSync(file, JSON.stringify({ old }));
  const bank = accounts(file), { wallet } = bank.get('old');
  for (const [key, value] of Object.entries(old)) assert.deepEqual(wallet[key], value, key);
  assert.deepEqual([wallet.bikes, wallet.bike], [[], null]);
  bank.save();
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8')).old.bucket, old.bucket);
});

test('over the wire a passenger follows the bicycle and stays in the garden when the driver loses the connection', { timeout: 15000 }, async context => {
  const instance = createGameServer();
  await new Promise(done => instance.server.listen(0, '127.0.0.1', done));
  context.after(() => instance.close());
  const base = 'http://127.0.0.1:' + instance.server.address().port;
  const enter = async join => {
    const socket = new WebSocket(base.replace('http', 'ws') + '/ws', { origin: base }), seen = [];
    socket.on('message', raw => seen.push(JSON.parse(raw)));
    await new Promise(done => socket.once('open', done));
    const send = (type, data = {}) => socket.send(JSON.stringify({ type, ...data }));
    const next = async (type, accepts = () => true) => {
      for (let i = 0; i < 300; i++) { const index = seen.findIndex(event => event.type === type && accepts(event)); if (index >= 0) return seen.splice(index, 1)[0]; await wait(10); }
      throw new Error('no ' + type + ' ' + JSON.stringify(seen.filter(event => event.type === 'error')));
    };
    send('join', join);
    return { socket, send, next, hello: await next('welcome') };
  };
  const a = await enter({ name: 'An', animal: 'corgi' }), b = await enter({ room: a.hello.room, name: 'Bình', animal: 'cat' });
  const room = [...instance.rooms.values()][0], driver = room.players.get(a.hello.id), rider = room.players.get(b.hello.id);
  driver.wallet.bikes.push('basket'); driver.wallet.bike = 'basket';
  a.send('bike', { mode: 'on' });
  a.send('bike', { mode: 'invite', target: b.hello.id });
  const { from } = await b.next('bike-invite');
  b.send('bike', { mode: 'accept', from });
  await a.next('snapshot', event => event.players.some(player => player.behind === from));
  let sequence = 0;
  const pedal = setInterval(() => { a.send('input', { x: 1, y: 0, sequence: ++sequence }); b.send('input', { x: -1, y: 0, sequence }); }, 50), begun = driver.x;
  const { players } = await a.next('snapshot', event => event.players.find(player => player.id === from).x > begun + 90);
  clearInterval(pedal);
  assert.ok(Math.abs(players[0].x - players[1].x) < 1);
  b.send('fish');
  assert.match((await b.next('error')).message, /Xuống xe/);
  a.socket.terminate();
  await b.next('snapshot', event => event.players.some(player => player.id === from && !player.online) && event.players.every(player => !player.behind));
  assert.ok(canMove(rider.x, rider.y));
  assert.ok(Math.hypot(rider.x - driver.x, rider.y - driver.y) > 20);
});
