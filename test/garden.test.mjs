import test from 'node:test';
import assert from 'node:assert/strict';
import { createGarden, gardenView, startPoop, takeOffline, updateGarden, visitHouse } from '../garden.mjs';
import { childRadius, houseDuration, loveHouse, poopDuration, radius } from '../public/world.mjs';

const visitor = (id, x, y = loveHouse.doorY) =>
  ({ id, x, y, socket: true, animal: 'cat', input: { x: 1, y: 0 }, castAt: 0, gestureUntil: 0 });

test('two voluntary house visitors leave with a child that follows the nearer parent until either disconnects', () => {
  const garden = createGarden();
  const a = visitor('a', loveHouse.x - 26);
  const b = visitor('b', loveHouse.x + 26);
  const players = new Map([['a', a], ['b', b]]);
  const tick = now => updateGarden(garden, players, now, .05, () => 'child');
  assert.equal(visitHouse(garden, a, 1000), null);
  assert.equal(tick(1050), false);
  assert.equal(gardenView(garden).children.length, 0);
  assert.equal(visitHouse(garden, b, 1200), null);
  assert.equal(gardenView(garden).houseActive, true);
  tick(1200 + houseDuration);
  assert.deepEqual(gardenView(garden).visitors, []);
  const [child] = gardenView(garden).children;
  assert.equal(child.x, (a.x + b.x) / 2);
  b.x = child.x + 33;
  tick(1250 + houseDuration);
  const [following] = gardenView(garden).children;
  assert.equal(following.following, 'b');
  assert.ok(following.x > child.x);
  takeOffline(garden, 'a');
  assert.deepEqual(gardenView(garden).children, []);
});

test('a cancelled house visit spawns no child and a pile stays exactly fifteen seconds', () => {
  const garden = createGarden();
  const a = visitor('a', loveHouse.x);
  const b = visitor('b', loveHouse.x + 30);
  const players = new Map([['a', a], ['b', b]]);
  const tick = now => updateGarden(garden, players, now, .05, () => 'pile');
  visitHouse(garden, a, 1000);
  visitHouse(garden, b, 1200);
  takeOffline(garden, 'b');
  tick(5000);
  assert.equal(gardenView(garden).children.length, 0);
  const spot = { x: a.x, y: a.y };
  assert.equal(startPoop(a, 5000), true);
  assert.equal(startPoop(a, 5001), false);
  const spawn = 5000 + poopDuration;
  tick(spawn - 1);
  assert.deepEqual(gardenView(garden).piles, []);
  tick(spawn);
  assert.deepEqual(gardenView(garden).piles, [{ id: 'pile', ...spot, endsAt: spawn + 15000 }]);
  tick(spawn + 14999);
  assert.equal(gardenView(garden).piles.length, 1);
  tick(spawn + 15000);
  assert.deepEqual(gardenView(garden).piles, []);
});

test('a couple can return, older siblings wait outside, and birth order controls the next appearance', () => {
  const garden = createGarden();
  const a = visitor('a', loveHouse.x - 26);
  const b = { ...visitor('b', loveHouse.x + 26), animal: 'rabbit' };
  const players = new Map([['a', a], ['b', b]]);
  let identifier = 0;
  const tick = now => updateGarden(garden, players, now, .05, () => 'child-' + ++identifier);
  assert.equal(visitHouse(garden, a, 1000), null);
  assert.equal(visitHouse(garden, b, 1001), null);
  tick(1001 + houseDuration);
  const [first] = gardenView(garden).children;
  assert.equal(first.animal, 'cat');

  const nextVisit = 2000 + houseDuration;
  assert.equal(visitHouse(garden, b, nextVisit), null);
  for (let frame = 0; frame < 12; frame++) tick(nextVisit + frame * 50);
  const [waiting] = gardenView(garden).children;
  assert.equal(waiting.id, first.id);
  assert.equal(waiting.following, null);
  assert.ok(waiting.y >= loveHouse.doorY);
  assert.equal(visitHouse(garden, a, nextVisit + 700), null);
  tick(nextVisit + 701);
  assert.deepEqual(gardenView(garden).children[0], waiting);
  tick(nextVisit + 700 + houseDuration);
  const children = gardenView(garden).children;
  assert.deepEqual(children.map(child => child.animal), ['cat', 'rabbit']);
  assert.equal(children[0].id, first.id);
  assert.ok(children[0].following);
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
    assert.equal(gardenView(garden).houseAtLimit, expectLimit);
    now += 1 + houseDuration;
    updateGarden(garden, players, now, .05, () => 'child-' + ++identifier);
    assert.deepEqual(gardenView(garden).visitors, []);
    now += 100;
  }

  for (let birth = 0; birth < 10; birth++) visitBoth(a, b, false);
  assert.equal(gardenView(garden).children.length, 10);
  visitBoth(b, a, true);
  assert.equal(gardenView(garden).children.length, 10);
  visitBoth(a, c, false);
  assert.equal(gardenView(garden).children.length, 11);
  takeOffline(garden, b.id);
  assert.equal(gardenView(garden).children.length, 1);
});

test('a following child walks straight through a bystander and a child of another family', () => {
  const garden = createGarden();
  const players = new Map([
    ['a', visitor('a', 590, 340)], ['b', visitor('b', 650, 340)],
    ['c', visitor('c', 525, 340)], ['d', visitor('d', 800, 340)],
  ]);
  const baby = { id: 'baby', family: 'a/b', parents: ['a','b'], x: 440, y: 340, radius: childRadius };
  const other = { id: 'other', family: 'c/d', parents: ['c','d'], x: 500, y: 340, radius: childRadius };
  for (const child of [baby, other]) garden.children.set(child.id, child);
  for (let i = 0; i < 30; i++) updateGarden(garden, players, i * 50, .05, () => 'unused');
  assert.equal(baby.y, 340);
  assert.equal(other.x, 500);
  assert.ok(baby.x > players.get('c').x + radius + childRadius);
});

test('siblings take distinct places in a trail round a corner and keep their order', () => {
  const garden = createGarden();
  const a = visitor('a', 500, 340);
  const b = visitor('b', 820, 485);
  const players = new Map([['a', a], ['b', b]]);
  for (let index = 0; index < 3; index++) {
    const id = 'baby-' + index;
    garden.children.set(id, { id, family: 'a/b', parents: ['a', 'b'],
      x: 465 - index * 30, y: 340, radius: childRadius, animal: 'cat', facing: 1 });
  }
  const tick = index => updateGarden(garden, players, 1000 + index * 50, .05, () => 'unused');
  for (let index = 0; index < 50; index++) {
    if (index < 24) a.x += 4;
    else a.y += 4;
    tick(index);
    const children = gardenView(garden).children;
    assert.deepEqual(children.map(child => child.following), ['a', 'baby-0', 'baby-1']);
    const points = [a, ...children];
    for (let first = 0; first < points.length; first++) {
      for (let second = first + 1; second < points.length; second++) {
        const minimum = first === 0 ? radius + childRadius : childRadius * 2;
        assert.ok(Math.hypot(points[first].x - points[second].x, points[first].y - points[second].y) >= minimum - .001);
      }
    }
  }
  const [oldest, , youngest] = gardenView(garden).children;
  assert.ok(oldest.y > youngest.y);
  b.x = oldest.x - 31;
  b.y = oldest.y;
  a.x += 70;
  tick(51);
  assert.deepEqual(gardenView(garden).children.map(child => child.following), ['b', 'baby-0', 'baby-1']);
});
