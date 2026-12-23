import test from 'node:test';
import assert from 'node:assert/strict';
import { createGarden, gardenView, startPoop, takeOffline, updateGarden, visitHouse } from '../garden.mjs';
import { kidsView, takeKids } from '../family.mjs';
import { houseDuration, loveHouse, poopDuration } from '../public/world.mjs';

const visitor = (id, x, y = loveHouse.doorY) =>
  ({ id, x, y, socket: true, animal: 'cat', input: { x: 1, y: 0 }, castAt: 0, gestureUntil: 0, wallet: { kids: [] } });

test('two voluntary house visitors leave with a child of both that keeps playing while one parent is in the room', () => {
  const garden = createGarden();
  const a = visitor('a', loveHouse.x - 26);
  const b = visitor('b', loveHouse.x + 26);
  const players = new Map([['a', a], ['b', b]]);
  const tick = now => updateGarden(garden, players, now, () => 'child');
  assert.equal(visitHouse(garden, a, 1000), null);
  assert.equal(tick(1050), false);
  assert.equal(garden.children.size, 0);
  assert.equal(visitHouse(garden, b, 1200), null);
  assert.equal(gardenView(garden, players).houseActive, true);
  tick(1200 + houseDuration);
  assert.deepEqual(gardenView(garden, players).visitors, []);
  const [child] = kidsView(garden);
  assert.deepEqual([child.id, child.animal, child.born, child.parents], ['child', 'cat', 1200 + houseDuration, ['a', 'b']]);
  assert.ok([a, b].every(({ wallet }) => wallet.kids.length === 1 && wallet.kids[0].id === 'child'));
  // Children walk by the clock, so nothing has to be sent about them.
  assert.equal(tick(1250 + houseDuration), false);
  takeOffline(garden, 'a', players);
  assert.equal(garden.children.size, 1);
});

test('a cancelled house visit spawns no child and a pile stays exactly fifteen seconds', () => {
  const garden = createGarden();
  const a = visitor('a', loveHouse.x);
  const b = visitor('b', loveHouse.x + 30);
  const players = new Map([['a', a], ['b', b]]);
  const tick = now => updateGarden(garden, players, now, () => 'pile');
  visitHouse(garden, a, 1000);
  visitHouse(garden, b, 1200);
  takeOffline(garden, 'b');
  tick(5000);
  assert.equal(garden.children.size, 0);
  const spot = { x: a.x, y: a.y };
  assert.equal(startPoop(a, 5000), true);
  assert.equal(startPoop(a, 5001), false);
  const spawn = 5000 + poopDuration;
  tick(spawn - 1);
  assert.deepEqual(gardenView(garden, players).piles, []);
  tick(spawn);
  assert.deepEqual(gardenView(garden, players).piles, [{ id: 'pile', ...spot, endsAt: spawn + 15000 }]);
  tick(spawn + 14999);
  assert.equal(gardenView(garden, players).piles.length, 1);
  tick(spawn + 15000);
  assert.deepEqual(gardenView(garden, players).piles, []);
});

test('a couple can return, and the first one inside decides what the next child looks like', () => {
  const garden = createGarden(), a = visitor('a', loveHouse.x - 26), b = { ...visitor('b', loveHouse.x + 26), animal: 'rabbit' }, players = new Map([['a', a], ['b', b]]);
  let born = 0;
  for (const [first, second, now] of [[a, b, 1000], [b, a, 9000]]) {
    visitHouse(garden, first, now);
    visitHouse(garden, second, now + 1);
    updateGarden(garden, players, now + 1 + houseDuration, () => 'child-' + ++born);
  }
  const children = kidsView(garden);
  assert.deepEqual(children.map(child => child.animal), ['cat', 'rabbit']);
  assert.notEqual(children[0].name, children[1].name);
});

test('the ten-child cap is per pair and a full family can still visit the house', () => {
  const garden = createGarden();
  const a = visitor('a', loveHouse.x - 26);
  const b = visitor('b', loveHouse.x + 26);
  const c = visitor('c', loveHouse.x);
  const players = new Map([['a', a], ['b', b], ['c', c]]);
  let identifier = 0;
  let now = 1000;
  function visitBoth(first, second, expectLimit) {
    assert.equal(visitHouse(garden, first, now), null);
    assert.equal(visitHouse(garden, second, now + 1), null);
    assert.equal(gardenView(garden, players).houseAtLimit, expectLimit);
    now += 1 + houseDuration;
    updateGarden(garden, players, now, () => 'child-' + ++identifier);
    assert.deepEqual(gardenView(garden, players).visitors, []);
    now += 100;
  }

  for (let birth = 0; birth < 10; birth++) visitBoth(a, b, false);
  assert.equal(garden.children.size, 10);
  visitBoth(b, a, true);
  assert.equal(garden.children.size, 10);
  visitBoth(a, c, false);
  assert.equal(garden.children.size, 11);
  takeKids(garden, b.id);
  assert.equal(garden.children.size, 11);
  takeKids(garden, a.id);
  assert.deepEqual(kidsView(garden).map(({ parents }) => parents), [['c']]);
});
