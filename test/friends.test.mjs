import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createTracks, doorTo } from '../public/friends.mjs';
import { exit, gate } from '../public/peak.mjs';
import { pier, regions, zoneOf } from '../public/world.mjs';

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' is not ' + b);

test('the map knows which way a friend walks and when the friend stands still', () => {
  const tracks = createTracks(), at = (x, y, now) => tracks.watch([{ id: 'mai', x, y }], now);
  at(500, 500, 0);
  assert.equal(tracks.headingOf('mai', 0), null, 'nobody has walked yet');
  // North is up on the map: 0 points up, a quarter turn to the right points east.
  at(500, 480, 100); near(tracks.headingOf('mai', 100), 0);
  at(520, 480, 200); near(tracks.headingOf('mai', 200), Math.PI / 2);
  at(520, 500, 300); near(Math.abs(tracks.headingOf('mai', 300)), Math.PI);
  at(500, 500, 400); near(tracks.headingOf('mai', 400), -Math.PI / 2);
  // Small wobbles do not turn the beak, slow steps add up.
  at(503, 497, 500); near(tracks.headingOf('mai', 500), -Math.PI / 2);
  at(500, 488, 600); near(tracks.headingOf('mai', 600), 0);
  assert.equal(tracks.headingOf('mai', 1400), null, 'the friend stopped');
});

test('a jump to another part of the world is not a walk, and friends who left are forgotten', () => {
  const tracks = createTracks();
  tracks.watch([{ id: 'mai', x: 700, y: 1900 }], 0);
  tracks.watch([{ id: 'mai', x: 700, y: 8200 }], 100);
  assert.equal(tracks.headingOf('mai', 100), null);
  tracks.watch([], 200);
  tracks.watch([{ id: 'mai', x: 700, y: 8180 }], 300);
  assert.equal(tracks.headingOf('mai', 300), null);
});

test('a friend in another part of the world shows at the way there', () => {
  const land = { x: 500, y: 300 }, deep = { ...regions.reef }, peak = { ...regions.summit };
  assert.deepEqual([land, deep, peak].map(zoneOf), ['land', 'deep', 'peak']);
  assert.ok(Math.hypot(doorTo(land, peak).x - gate.x, doorTo(land, peak).y - gate.y) < 80);
  assert.ok(doorTo(land, deep).y > pier.bottom);
  for (const friend of [land, deep]) assert.ok(Math.hypot(doorTo(peak, friend).x - exit.x, doorTo(peak, friend).y - exit.y) < 80);
  assert.equal(doorTo(deep, land), null, 'under water one goes up from anywhere');
  assert.equal(doorTo(land, land), null);
  for (const [from, to] of [[land, peak], [land, deep], [peak, land]]) assert.equal(zoneOf(doorTo(from, to)), zoneOf(from));
});
