import { move, speed } from './world.mjs';

/** Time between two snapshots of the server while something moves. */
const beat = 50;
/** Maps server timestamps to this device's clock and picks how far in the past others are drawn. */
export function createTimeline() {
  const lags = [];
  let shift;
  return {
    observe(serverTime, now) {
      lags.push(now - serverTime);
      if (lags.length > 120) lags.shift();
      const sorted = [...lags].sort((a, b) => a - b);
      const jitter = sorted[Math.floor(sorted.length * .9)] - sorted[0];
      const wanted = sorted[0] + Math.min(280, Math.max(beat + 30, beat + 20 + jitter));
      shift = shift === undefined || Math.abs(wanted - shift) > 600 ? wanted : shift + (wanted - shift) * .12;
    },
    at: now => now - (shift ?? 0),
    clear() { lags.length = 0; shift = undefined; },
  };
}

const longestGuess = 120;

/** Recent server positions of one animal, drawn slightly in the past so motion never stutters. */
export function createTrack(first, time) {
  const points = [{ time, x: first.x, y: first.y, push: first.push, ride: first.ride, boost: first.boost }];
  return {
    add({ x, y, push, ride, boost }, time) {
      const last = points.at(-1);
      if (time <= last.time) return;
      if (Math.hypot(x - last.x, y - last.y) > 150) points.length = 0;
      // The server is silent while nothing moves, so the old position held until just before this one.
      else if (time - last.time > beat * 4) points.push({ ...last, time: time - beat, push: undefined });
      points.push({ time, x, y, push, ride, boost });
      while (points.length > 24) points.shift();
    },
    sample(time) {
      while (points.length > 2 && points[1].time <= time) points.shift();
      const [from, to] = points;
      if (!to || time <= from.time) return { x: from.x, y: from.y, vx: 0, vy: 0, speed: 0 };
      if (time >= to.time) {
        const late = Math.min(longestGuess, time - to.time) / 1000;
        const { x = 0, y = 0 } = to.push ?? {};
        if (!x && !y) return { x: to.x, y: to.y, vx: 0, vy: 0, speed: 0 };
        const fresh = time - to.time < longestGuess * 2;
        return { ...move(to, x, y, late, to.ride, to.boost), vx: x, vy: y, speed: fresh ? Math.min(1, Math.hypot(x, y)) : 0 };
      }
      const span = to.time - from.time, step = (time - from.time) / span;
      const vx = (to.x - from.x) / span * 1000 / speed, vy = (to.y - from.y) / span * 1000 / speed;
      const pace = Math.min(1, Math.hypot(vx, vy));
      return { x: from.x + (to.x - from.x) * step, y: from.y + (to.y - from.y) * step, vx, vy, speed: pace < .03 ? 0 : pace };
    },
  };
}

/** The player's own animal: reacts at once, then bends gently towards what the server confirmed. */
export function createPrediction({ x, y }) {
  const trail = [{ x, y, time: 0 }];
  let fixX = 0, fixY = 0;
  const own = {
    x, y,
    /** ride and boost: how the animal gets about, see move(). */
    advance(input, seconds, now, ride, boost) {
      const next = move(own, input.x, input.y, seconds, ride, boost);
      const ease = 1 - Math.exp(-seconds * 9);
      const dx = fixX * ease, dy = fixY * ease;
      fixX -= dx; fixY -= dy;
      if (dx || dy) for (const point of trail) { point.x += dx; point.y += dy; }
      own.x = next.x + dx; own.y = next.y + dy;
      trail.push({ x: own.x, y: own.y, time: now });
      while (trail.length > 2 && trail[0].time < now - 900) trail.shift();
    },
    /** settled: the server has processed every input and the player stands still. */
    confirm(point, settled, pace = 1) {
      let near = own, gap = Math.hypot(point.x - own.x, point.y - own.y);
      if (!settled) for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1], dx = trail[i].x - a.x, dy = trail[i].y - a.y, long = dx * dx + dy * dy;
        const t = long ? Math.min(1, Math.max(0, ((point.x - a.x) * dx + (point.y - a.y) * dy) / long)) : 0;
        const spot = { x: a.x + dx * t, y: a.y + dy * t }, away = Math.hypot(point.x - spot.x, point.y - spot.y);
        if (away < gap) { gap = away; near = spot; }
      }
      if (gap > 38 * Math.max(1, pace)) {
        own.x = point.x; own.y = point.y;
        trail.length = 0; trail.push({ x: own.x, y: own.y, time: 0 });
        fixX = fixY = 0;
      } else if (gap > (settled ? .3 : 3 * Math.max(1, pace))) { fixX = point.x - near.x; fixY = point.y - near.y; }
      else fixX = fixY = 0;
    },
  };
  return own;
}
