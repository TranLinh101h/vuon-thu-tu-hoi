import { effort, slide } from './world.mjs';

/** Smallest-first queue for the route search. */
function createHeap() {
  const list = [];
  const swap = (a, b) => { [list[a], list[b]] = [list[b], list[a]]; };
  return {
    get size() { return list.length; },
    push(entry) {
      let i = list.push(entry) - 1;
      while (i && list[(i - 1) >> 1].cost > list[i].cost) { swap(i, (i - 1) >> 1); i = (i - 1) >> 1; }
    },
    pop() {
      const top = list[0], last = list.pop();
      if (list.length) {
        list[0] = last;
        for (let i = 0; ;) {
          let small = i;
          for (const child of [2 * i + 1, 2 * i + 2]) if (child < list.length && list[child].cost < list[small].cost) small = child;
          if (small === i) break;
          swap(i, small); i = small;
        }
      }
      return top;
    },
  };
}

// Walkable grid anchored to the actual player position, using the same terrain limits as manual movement.
// hurry: above 1 the search heads straight for the goal. Much quicker, and the way is only a little longer.
export function walkRoute(origin, destination, reach, hurry = 1) {
  const step = 16, goal = Math.max(8, reach - 16);
  const left = point => Math.max(0, Math.hypot(point.x - destination.x, point.y - destination.y) - goal);
  const queue = createHeap(), best = new Map([['0,0', 0]]), done = new Set();
  queue.push({ i: 0, j: 0, x: origin.x, y: origin.y, walked: 0, cost: left(origin), parent: null });
  while (queue.size) {
    const point = queue.pop(), at = point.i + ',' + point.j;
    if (done.has(at)) continue;
    done.add(at);
    if (left(point) <= 0) {
      const route = [];
      for (let p = point; p.parent; p = p.parent) route.push({ x: p.x, y: p.y });
      return route.reverse();
    }
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]) {
      const i = point.i + dx, j = point.j + dy, key = i + ',' + j;
      if (done.has(key)) continue;
      const x = origin.x + i * step, y = origin.y + j * step, length = Math.hypot(dx, dy) * step, walked = point.walked + length * effort({ x, y });
      if (walked >= (best.get(key) ?? Infinity)) continue;
      const reached = slide(point, x - point.x, y - point.y);
      if (Math.hypot(x - reached.x, y - reached.y) > .01) continue;
      best.set(key, walked);
      queue.push({ i, j, x, y, walked, cost: walked + left({ x, y }) * hurry, parent: point });
    }
  }
  return null;
}

/** Drops waypoints that can be reached in a straight walk, so animals do not zigzag. */
export function straighten(origin, route) {
  const clear = (from, to) => {
    const length = Math.hypot(to.x - from.x, to.y - from.y), steps = Math.ceil(length / 6);
    // No short cuts through water or over a wall.
    const most = Math.max(effort(from), effort(to));
    let point = from;
    for (let i = 1; i <= steps; i++) {
      const next = { x: from.x + (to.x - from.x) * i / steps, y: from.y + (to.y - from.y) * i / steps };
      const reached = slide(point, next.x - point.x, next.y - point.y);
      if (effort(next) > most) return false;
      if (Math.hypot(reached.x - next.x, reached.y - next.y) > .5) return false;
      point = next;
    }
    return true;
  };
  const result = [];
  let at = origin;
  for (let i = 0; i < route.length;) {
    let far = i;
    for (let j = route.length - 1; j > i; j--) if (clear(at, route[j])) { far = j; break; }
    result.push(route[far]);
    at = route[far];
    i = far + 1;
  }
  return result;
}
