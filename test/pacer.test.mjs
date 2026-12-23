import assert from 'node:assert/strict';
import test from 'node:test';
import { createPacer } from '../src3d/pacer.mjs';

/** Plays `seconds` on a screen that shows whole refreshes only. cost: drawing time in ms for every level. */
function play(pacer, cost, seconds, { hertz = 60, hiccup = 0 } = {}) {
  let time = 0, frames = 0, changes = 0;
  while (time < seconds) {
    const refresh = 1 / hertz, extra = hiccup && frames % hiccup === 0 ? .12 : 0;
    const frame = Math.ceil((cost[pacer.level] / 1000 + extra) / refresh - 1e-9) * refresh;
    time += frame; frames++;
    if (pacer.step(frame) !== undefined) changes++;
  }
  return changes;
}

test('goes on past a step that looks no faster because of the screen refresh', () => {
  const pacer = createPacer({ last: 5 });
  play(pacer, [31, 25, 20, 14, 10, 7], 10);
  assert.equal(pacer.level, 3);
});
test('a fast machine keeps the best picture, also with hiccups', () => {
  const pacer = createPacer({ last: 5 });
  assert.equal(play(pacer, [9, 7, 6, 5, 4, 3], 60, { hiccup: 20 }), 0);
  assert.equal(pacer.level, 0);
});
test('gives the good picture back when the screen itself is slow', () => {
  const pacer = createPacer({ last: 5 });
  play(pacer, [9, 7, 6, 5, 4, 3], 30, { hertz: 30 });
  assert.equal(pacer.level, 0);
});
test('keeps the lightest picture when it helps although it stays slow', () => {
  const pacer = createPacer({ last: 5 });
  play(pacer, [120, 90, 70, 55, 45, 30], 30);
  assert.equal(pacer.level, 5);
});
test('tries a better picture once things calm down, and rarely after that failed', () => {
  const light = createPacer({ last: 5, start: 4 });
  play(light, [12, 10, 9, 8, 7, 6], 120);
  assert.equal(light.level, 0);
  const heavy = createPacer({ last: 5, start: 2 });
  const changes = play(heavy, [30, 24, 14, 10, 8, 6], 300);
  assert.equal(heavy.level, 2);
  assert.ok(changes <= 6, changes + ' changes');
});
test('a tab that was hidden does not count', () => {
  const pacer = createPacer({ last: 5 });
  for (let i = 0; i < 400; i++) pacer.step(i % 10 ? .0167 : 5);
  assert.equal(pacer.level, 0);
});
