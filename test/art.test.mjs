import test from 'node:test';
import assert from 'node:assert/strict';
import { closeGesturePose, createTableScene, seatPositions } from '../public/art.mjs';
import { closeActions, tables } from '../public/world.mjs';

test('each participant has a distinct place around tables up to six seats', () => {
  for (const { capacity } of Object.values(tables)) {
    const ids = Array.from({ length: capacity }, (_, index) => 'guest-' + index);
    const seats = seatPositions(ids, ids[capacity - 1]);
    assert.equal(seats.length, capacity);
    assert.equal(seats[0].id, ids.at(-1));
    assert.equal(new Set(seats.map(seat => seat.x + ',' + seat.y)).size, capacity);
  }
});

test('card-game winners keep celebrating until the next round', () => {
  const drawCalls = [];
  const ctx = new Proxy({}, {
    get: (_, key) => (...args) => drawCalls.push([key, ...args]),
    set: (_, key, value) => { drawCalls.push([key, value]); return true; },
  });
  const canvas = { getContext: () => ctx };
  const seats = [{ id: 'a', x: 380, y: 318, online: true, animal: 'corgi' }];
  const renderedFirework = () => drawCalls.some(([key, value]) => key === 'fillStyle' && value === '#e17377');
  for (const kind of ['blackjack', 'tienlen']) {
    const scene = createTableScene(canvas);
    scene.update(kind, seats, { round: 1, status: 'finished', winners: ['a'] });
    for (const now of [350, 25000]) {
      drawCalls.length = 0;
      scene.draw(now);
      assert.ok(renderedFirework());
      assert.ok(drawCalls.some(([key, value]) => key === 'fillText' && value === '🏆'));
    }
    drawCalls.length = 0;
    scene.update(kind, seats, { round: 2, status: 'playing', winners: [] });
    scene.draw(26000);
    assert.equal(renderedFirework(), false);
  }
});

test('the hug rotates both actors and the stick taps three times', () => {
  const from = { x: 380, y: 323 };
  const to = { x: 420, y: 323 };
  const hug = { action: 'hug', from, to };
  assert.deepEqual(closeGesturePose(hug, 0).actor, { ...from, facing: 1 });
  const halfTurn = closeGesturePose(hug, 890);
  assert.ok(halfTurn.actor.x > halfTurn.target.x);
  const fullTurn = closeGesturePose(hug, 1590);
  assert.ok(fullTurn.actor.x < fullTurn.target.x);
  assert.equal(closeGesturePose(hug, closeActions.hug.duration), null);

  const bonk = { action: 'bonk', from, to };
  let impacts = 0;
  let lastHit = false;
  for (let elapsed = 0; elapsed < closeActions.bonk.duration; elapsed += 5) {
    const pose = closeGesturePose(bonk, elapsed);
    if (pose.hit && !lastHit) impacts++;
    lastHit = pose.hit;
  }
  assert.equal(impacts, 3);
  assert.ok(closeGesturePose(bonk, 438).target.y > to.y);
  assert.equal(closeGesturePose(bonk, closeActions.bonk.duration), null);
});
