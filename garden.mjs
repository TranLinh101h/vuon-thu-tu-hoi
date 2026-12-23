import { nearMarket } from './public/market.mjs';
import { childRadius, houseDuration, loveHouse, move, nearHouse, openPosition, poopDuration, radius, speed } from './public/world.mjs';

const childLimit = 10;
const familyKey = parents => [...parents].sort().join('/');

function familySize(garden, key) {
  return [...garden.children.values()].filter(child => child.family === key).length;
}

export function createGarden() {
  return { visitors: [], houseEndsAt: 0, children: new Map(), piles: new Map() };
}

export function gardenActors(garden, players) {
  return [...[...players.values()].filter(player => player.socket && !garden.visitors.includes(player.id)),
    ...garden.children.values()];
}

const gapBetween = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function trailTarget(child, leader, spacing) {
  if (child.trail?.leader !== leader.id) child.trail = { leader: leader.id, points: [] };
  const points = child.trail.points;
  if (!points.length || gapBetween(points.at(-1), leader) >= 3) points.push({ x: leader.x, y: leader.y });
  if (points.length > 120) points.shift();
  while (points.length > 1 && gapBetween(child, points[0]) <= 3) points.shift();
  let remaining = gapBetween(child, points[0]);
  for (let index = 1; index < points.length; index++) remaining += gapBetween(points[index - 1], points[index]);
  return { point: points[0], travel: Math.min(gapBetween(child, points[0]), Math.max(0, remaining - spacing)) };
}

export function gardenView(garden) {
  return { visitors: garden.visitors, houseActive: !!garden.houseEndsAt,
    houseAtLimit: !!garden.houseEndsAt && familySize(garden, familyKey(garden.visitors)) >= childLimit,
    children: [...garden.children.values()].map(({ id, x, y, animal, facing, following, parents }) =>
      ({ id, x, y, animal, facing, following, parents })),
    piles: [...garden.piles.values()].map(({ id, x, y, endsAt }) => ({ id, x, y, endsAt })),
  };
}

export function sellChild(garden, player, id) {
  if (!nearMarket(player)) return 'Hãy tới quầy cá trước.';
  const child = garden.children.get(id);
  if (!child?.parents.includes(player.id)) return 'Bé đã rời vườn hoặc thuộc gia đình khác.';
  garden.children.delete(id);
  player.wallet.coins += 5;
}

function freeze(player) {
  player.input = { ...player.input, x: 0, y: 0 };
  player.castAt = 0;
}

export function visitHouse(garden, player, now, actors = []) {
  if (garden.houseEndsAt) return 'Ngôi nhà đang bận một chút.';
  if (garden.visitors.includes(player.id)) {
    Object.assign(player, openPosition(player, actors));
    garden.visitors = [];
    return null;
  }
  if (!nearHouse(player)) return 'Bạn cần đi đến cửa Nhà tình yêu.';
  if (player.gestureUntil > now) return 'Chờ bạn thú thực hiện xong hành động.';
  freeze(player);
  garden.visitors.push(player.id);
  if (garden.visitors.length === 2) garden.houseEndsAt = now + houseDuration;
  return null;
}

export function startPoop(player, now) {
  if (player.gestureUntil > now) return false;
  freeze(player);
  player.poopSpot = { x: player.x, y: player.y };
  player.poopAt = now + poopDuration;
  player.gestureUntil = player.poopAt;
  return true;
}

export function takeOffline(garden, id, players) {
  if (garden.visitors.includes(id)) {
    const other = garden.visitors.find(visitor => visitor !== id);
    const remaining = players?.get(other);
    if (remaining?.socket) Object.assign(remaining, openPosition(remaining, gardenActors(garden, players)));
    garden.visitors = [];
    garden.houseEndsAt = 0;
  }
  for (const [key, child] of garden.children) {
    if (child.parents.includes(id)) garden.children.delete(key);
  }
}

export function updateGarden(garden, players, now, step, makeId) {
  let changed = false;
  let newborn;
  if (garden.houseEndsAt && now >= garden.houseEndsAt) {
    const parents = garden.visitors.map(id => players.get(id));
    if (parents.length === 2 && parents.every(parent => parent?.socket)) {
      const actors = gardenActors(garden, players);
      parents.forEach((parent, index) => {
        Object.assign(parent, openPosition({ id: parent.id, x: loveHouse.x + (index ? 46 : -46),
          y: loveHouse.doorY + 5 }, []));
        actors.push(parent);
      });
      const family = familyKey(garden.visitors);
      const slot = familySize(garden, family);
      if (slot < childLimit) {
        newborn = { id: makeId(), family, parents: [...garden.visitors], radius: childRadius,
          animal: parents[0].animal, facing: 1, following: parents[0].id,
          ...openPosition({ x: (parents[0].x + parents[1].x) / 2,
            y: (parents[0].y + parents[1].y) / 2, radius: childRadius }, actors) };
        garden.children.set(newborn.id, newborn);
      }
    }
    garden.visitors = [];
    garden.houseEndsAt = 0;
    changed = true;
  }
  const tails = new Map();
  const waitingSlots = new Map();
  for (const child of garden.children.values()) {
    if (child === newborn) continue;
    const parents = child.parents.map(id => players.get(id));
    const waiting = parents.some(parent => garden.visitors.includes(parent.id));
    const predecessor = tails.get(child.family) ??
      (gapBetween(child, parents[0]) <= gapBetween(child, parents[1]) ? parents[0] : parents[1]);
    tails.set(child.family, child);
    let destination;
    let travel;
    if (waiting) {
      child.trail = undefined;
      const slot = waitingSlots.get(child.family) ?? 0;
      waitingSlots.set(child.family, slot + 1);
      destination = { x: loveHouse.x + (slot % 5) * 22, y: loveHouse.doorY + 14 + Math.floor(slot / 5) * 24 };
      travel = Math.max(0, gapBetween(child, destination) - 2);
    } else {
      const bodyGap = childRadius + (predecessor.radius ?? radius);
      ({ point: destination, travel } = trailTarget(child, predecessor, bodyGap + 6));
      // Leave visual space to the one animal being followed when cutting a corner.
      const towardLeader = (destination.x - child.x) * (predecessor.x - child.x) +
        (destination.y - child.y) * (predecessor.y - child.y);
      if (towardLeader > 0) travel = Math.min(travel, gapBetween(child, predecessor) - bodyGap);
    }
    // Nobody follows a diver or a climber out of the garden: the little ones wait where they are.
    if (!waiting && Math.abs(predecessor.y - child.y) > 3000) { child.trail = undefined; continue; }
    const following = waiting ? null : predecessor.id;
    if (child.following !== following) {
      child.following = following;
      changed = true;
    }
    const gap = gapBetween(child, destination);
    if (travel <= 0 || !gap) continue;
    const dx = (destination.x - child.x) / gap;
    const dy = (destination.y - child.y) / gap;
    const seconds = Math.min(step * .84, travel / speed);
    let next = move(child, dx, dy, seconds);
    if (Math.hypot(next.x - child.x, next.y - child.y) < .4) {
      const side = child.detour ?? (child.x < destination.x ? 1 : -1);
      child.detour = side;
      next = move(child, -dy * side, dx * side, seconds);
      if (next.x === child.x && next.y === child.y) {
        child.detour = -side;
        next = move(child, dy * side, -dx * side, seconds);
      }
    } else child.detour = undefined;
    if (next.x !== child.x || next.y !== child.y) {
      if (Math.abs(next.x - child.x) > .1) child.facing = next.x > child.x ? 1 : -1;
      Object.assign(child, next);
      changed = true;
    }
  }
  for (const player of players.values()) {
    if (!player.poopAt || now < player.poopAt) continue;
    player.poopAt = 0;
    const id = makeId();
    garden.piles.set(id, { id, ...player.poopSpot, endsAt: now + 15000 });
    player.poopSpot = undefined;
    changed = true;
  }
  for (const [id, pile] of garden.piles) {
    if (now >= pile.endsAt) {
      garden.piles.delete(id);
      changed = true;
    }
  }
  return changed;
}
