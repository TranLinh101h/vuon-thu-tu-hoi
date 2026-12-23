import assert from 'node:assert/strict';
import test from 'node:test';
import { createPrediction, createTimeline, createTrack } from '../public/motion.mjs';
import { market } from '../public/market.mjs';
import { straighten, walkRoute } from '../public/route.mjs';
import { move, speed } from '../public/world.mjs';
import { createGameServer } from '../server.mjs';

test('another animal walks at an even pace although its messages arrive unevenly', () => {
  const timeline = createTimeline();
  const start = { x: 500, y: 330, push: { x: 1, y: 0 } };
  const delays = [40, 95, 30, 120, 60, 25, 110, 45, 80, 35];
  const messages = Array.from({ length: 60 }, (_, i) => ({ time: 5000 + i * 100, x: 500 + i * 100 * speed / 1000 * .25, y: 330,
    push: { x: .25, y: 0 }, at: i * 100 + delays[i % delays.length] })).sort((a, b) => a.at - b.at);
  const track = createTrack(start, 4900);
  const steps = [];
  let previous;
  for (let now = 0; now < 5900; now += 1000 / 60) {
    while (messages[0]?.at <= now) {
      const message = messages.shift();
      timeline.observe(message.time, now);
      track.add(message, message.time);
    }
    const { x } = track.sample(timeline.at(now));
    if (now > 2500) steps.push(x - previous);
    previous = x;
  }
  const even = speed * .25 / 60;
  assert.ok(steps.every(step => step > even * .7 && step < even * 1.3), 'uneven steps: ' + Math.min(...steps) + '…' + Math.max(...steps));
});

test('an animal that stood still does not slide before its first step', () => {
  const track = createTrack({ x: 500, y: 330 }, 1000);
  track.add({ x: 514, y: 330, push: { x: 1, y: 0 } }, 9000);
  assert.equal(track.sample(8850).x, 500);
  assert.equal(track.sample(8850).speed, 0);
  assert.ok(Math.abs(track.sample(8975).x - 507) < .01);
  track.add({ x: 514, y: 330 }, 9100);
  assert.deepEqual(track.sample(9900), { x: 514, y: 330, vx: 0, vy: 0, speed: 0 });
});

test('the own animal keeps an even pace on a slow connection and ends where the server says', () => {
  const start = { x: 460, y: 340 }, lag = 160, frame = 1 / 60;
  const own = createPrediction(start);
  let server = start, largest = 0, before = own.x;
  const held = now => now < 900 ? { x: 1, y: 0 } : { x: 0, y: 0 };
  const updates = [];
  for (let now = 0, tick = 0; now < 2600; now += 1000 / 60, tick++) {
    const pressed = held(now - lag);
    server = move(server, pressed.x, pressed.y, frame * .97);
    if (tick % 6 === 0) updates.push({ at: now + lag, point: server, still: !pressed.x && now - lag > 900 });
    while (updates[0]?.at <= now) {
      const { point, still } = updates.shift();
      own.confirm(point, still);
    }
    own.advance(held(now), frame, now);
    largest = Math.max(largest, Math.abs(own.x - before));
    before = own.x;
  }
  assert.ok(largest < speed * frame * 1.35, 'jumped ' + largest);
  assert.ok(Math.hypot(own.x - server.x, own.y - server.y) < .5);
});

test('a far server position replaces the predicted one at once', () => {
  const own = createPrediction({ x: 460, y: 340 });
  own.advance({ x: 0, y: 0 }, .016, 16);
  own.confirm({ x: 300, y: 226 }, true);
  assert.deepEqual([own.x, own.y], [300, 226]);
});

test('straightened routes stay walkable and never get longer', () => {
  const origin = { x: 560, y: 420 }, steps = walkRoute(origin, market, 78), direct = straighten(origin, steps);
  const length = points => points.reduce((sum, p, i) => sum + Math.hypot(p.x - (points[i - 1] ?? origin).x, p.y - (points[i - 1] ?? origin).y), 0);
  assert.ok(direct.length <= steps.length);
  assert.ok(length(direct) <= length(steps) + 1e-6);
  assert.deepEqual(direct.at(-1), steps.at(-1));
  // The game heads for the next point once it is within ten pixels, so corners are cut a little.
  for (const begin of [origin, { x: 700, y: 480 }, { x: 420, y: 330 }, { x: 800, y: 280 }]) {
    const route = straighten(begin, walkRoute(begin, market, 78));
    let at = begin, frames = 0;
    while (route.length && frames++ < 700) {
      at = move(at, route[0].x - at.x, route[0].y - at.y, 1 / 60);
      if (Math.hypot(route[0].x - at.x, route[0].y - at.y) < 10) route.shift();
    }
    assert.ok(frames < 700, 'stuck at ' + JSON.stringify(at));
  }
});

test('game files are compressed and answered from the browser cache when unchanged', async context => {
  const instance = createGameServer();
  context.after(() => instance.close());
  await new Promise(resolve => instance.server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + instance.server.address().port;
  for (const path of ['/game3d.js', '/models.bin', '/motion.mjs']) {
    const first = await fetch(base + path, { headers: { 'accept-encoding': 'gzip' } });
    assert.equal(first.status, 200);
    assert.equal(first.headers.get('content-encoding'), 'gzip');
    assert.ok((await first.arrayBuffer()).byteLength > 1000);
    const again = await fetch(base + path, { headers: { 'accept-encoding': 'gzip', 'if-none-match': first.headers.get('etag') } });
    assert.equal(again.status, 304);
  }
  const plain = await fetch(base + '/sign.png');
  assert.equal(plain.headers.get('content-encoding'), null);
});
