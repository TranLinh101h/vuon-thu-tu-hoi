import assert from 'node:assert/strict';
import test from 'node:test';
import { beachView, buildCastle, createBeach, updateBeach } from '../beachside.mjs';
import { pickCatch, pickSeaCatch, seaWeight } from '../fishing.mjs';
import { createGarden } from '../garden.mjs';
import { ballAt, canBuild, castleStages, castleStays, court, dockAt, landingAt } from '../public/beach.mjs';
import { finds, goods } from '../public/farm.mjs';
import { fishPrices, wardrobe } from '../public/market.mjs';
import { findSpots } from '../public/wild.mjs';
import { canFish, canMove, canSail, castSpot, inSea, island, move, pier, pond, shoreline } from '../public/world.mjs';
import { carry, rideEvent } from '../riding.mjs';

const guest = (id, x, y) => ({ id, name: id, x, y, facing: 1, socket: {}, input: { x: 0, y: 0, sequence: 0, at: 0 }, wallet: { coins: 20, bikes: ['bike'], bike: 'bike', owned: [], outfit: {} } });
const space = (...players) => ({ players: new Map(players.map(player => [player.id, player])), garden: createGarden(), tables: {}, beach: createBeach() });

test('shells and starfish lie on dry sand within reach', () => {
  const beach = findSpots.filter(({ region }) => region === 'beach');
  assert.ok(beach.length === 10 && ['shell', 'starfish'].every(kind => beach.some(spot => spot.kind === kind)));
  for (const { x, y } of beach) assert.ok(canMove(x, y) && !inSea({ x, y }) && y < shoreline(x));
  assert.deepEqual([goods.shell.sell, goods.starfish.sell, finds.shell.region], [2, 3, 'beach']);
});

test('fishing works from the sand, the pier, the island and a boat, but not while swimming', () => {
  const shore = { x: 300, y: shoreline(300) - 40 }, end = { x: pier.x, y: pier.bottom - 20 }, side = { x: pier.x + 15, y: 1830 }, rock = { x: island.x, y: island.y + island.r - 20 };
  for (const spot of [shore, end, side, rock, { x: 500, y: 2000, ride: 'boat', facing: -1 }]) { assert.ok(canFish(spot)); const cast = castSpot(spot); assert.ok(cast.sea && inSea(cast)); }
  assert.ok(!canFish({ x: 500, y: 2000 }) && !canFish({ x: 300, y: 1550 }) && !canFish({ x: island.x, y: island.y }));
  const bank = { x: pond.x + pond.rx + 25, y: pond.y };
  assert.ok(canFish(bank) && !castSpot(bank).sea);
  const all = Array.from({ length: seaWeight }, (_, roll) => pickSeaCatch(roll)), worth = all.reduce((sum, { price }) => sum + price, 0) / all.length, lake = Array.from({ length: 100 }, (_, roll) => pickCatch(roll).price).reduce((a, b) => a + b) / 100;
  assert.ok(['cá thu', 'mực', 'cá ngựa'].every(name => fishPrices[name] && all.some(({ label }) => label === name)));
  assert.ok(worth <= lake, worth + ' > ' + lake);
});

test('a boat carries two, stays on the water and sets both down on land', () => {
  const a = guest('a', pier.x, pier.bottom - 30), b = guest('b', pier.x + 10, pier.bottom - 50), room = space(a, b);
  assert.ok(rideEvent(room, Object.assign(guest('c', 300, 1500)), { mode: 'sail' }, 0).problem);
  assert.deepEqual(rideEvent(room, a, { mode: 'sail' }, 0), {});
  assert.ok(a.ride === 'boat' && canSail(a.x, a.y));
  rideEvent(room, a, { mode: 'invite', target: 'b' }, 0);
  assert.deepEqual(rideEvent(room, b, { mode: 'accept', from: 'a' }, 100), {});
  for (let i = 0; i < 300; i++) { Object.assign(a, move(a, island.x - a.x, island.y - a.y, .05, 'boat')); carry(room); }
  assert.ok(canSail(a.x, a.y) && b.behind === 'a' && b.x === a.x);
  assert.ok(landingAt(a) && dockAt(landingAt(a)));
  rideEvent(room, a, { mode: 'off' }, 0);
  assert.ok([a, b].every(player => !player.ride && !player.behind && !inSea(player) && Math.hypot(player.x - island.x, player.y - island.y) < island.r));
  // In open water they simply swim.
  Object.assign(a, { x: 300, y: 2150, ride: 'boat' }); Object.assign(b, { behind: 'a' });
  rideEvent(room, a, { mode: 'off' }, 0);
  assert.ok(inSea(a) && !b.behind);
  Object.assign(a, { ride: 'boat' }); rideEvent(room, a, { mode: 'pick', item: 'bike' }, 0);
  assert.equal(a.ride, 'boat');
});

test('the ball flies from half to half while somebody stands under it', () => {
  const { ball } = createBeach(), a = guest('a', ball.to.x, ball.to.y), b = guest('b', court.net + 60, 1580), room = space(a, b);
  let now = 1000;
  assert.ok(updateBeach(room, now));
  for (let i = 1; i <= 12; i++) {
    const { ball: shown } = beachView(room.beach), right = shown.to.x > court.net;
    assert.equal(shown.rally, i);
    assert.equal(right, i % 2 === 1);
    assert.ok(shown.to.x >= court.left && shown.to.x <= court.right && shown.to.y >= court.top && shown.to.y <= court.bottom);
    assert.ok(ballAt(shown, (shown.start + shown.end) / 2).high > 2 && ballAt(shown, shown.end).resting);
    assert.ok(!updateBeach(room, shown.end - 5));
    Object.assign(right ? b : a, shown.to);
    assert.ok(updateBeach(room, now = shown.end));
  }
  Object.assign(a, { x: 0, y: 0 }); Object.assign(b, { x: 0, y: 0 });
  assert.ok(updateBeach(room, room.beach.ball.end + 300) && room.beach.ball.rally === 0);
  assert.ok(!updateBeach(room, room.beach.ball.end + 900));
});

test('castles grow in steps, are shared and wash away', () => {
  const a = guest('a', 1000, 1600), b = guest('b', 1010, 1600), room = space(a, b);
  assert.ok(canBuild(a) && !canBuild({ x: court.net, y: 1580 }) && !canBuild({ x: 1000, y: 1950 }) && !canBuild({ x: 300, y: 300 }));
  for (let i = 0; i < castleStages; i++) assert.ok(buildCastle(room, i % 2 ? b : a, 1000 * (i + 1)).work);
  assert.deepEqual(buildCastle(room, a, 5100), {}, 'too fast');
  assert.deepEqual([room.beach.castles.length, room.beach.castles[0].stage], [1, castleStages]);
  assert.ok(buildCastle(room, a, 9000).problem);
  for (let i = 0; i < 10; i++) { a.x = 1100 + i * 70; if (canBuild(a)) buildCastle(room, a, 20000 + i * 1000); }
  assert.ok(room.beach.castles.length <= 8);
  assert.ok(updateBeach(room, 40000 + castleStays) && !room.beach.castles.length);
});

test('the beach clothes are for sale', () => {
  for (const id of ['straw', 'sunny', 'trunks', 'duckring', 'surf', 'diver']) assert.ok(wardrobe[id].price > 0, id);
});
