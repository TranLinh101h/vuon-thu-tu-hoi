import { nearMarket } from './public/market.mjs';
import { bear, isFullHouse } from './family.mjs';
import { houseDuration, loveHouse, nearHouse, openPosition, poopDuration } from './public/world.mjs';

export function createGarden() {
  return { visitors: [], houseEndsAt: 0, children: new Map(), piles: new Map() };
}

export function gardenActors(garden, players) {
  return [...players.values()].filter(player => player.socket && !garden.visitors.includes(player.id));
}

export function gardenView(garden, players) {
  return { visitors: garden.visitors, houseActive: !!garden.houseEndsAt,
    houseAtLimit: !!garden.houseEndsAt && isFullHouse(garden.visitors.map(id => players.get(id))),
    piles: [...garden.piles.values()].map(({ id, x, y, endsAt }) => ({ id, x, y, endsAt })),
  };
}

export function sellChild(garden, player, id) {
  if (!nearMarket(player)) return 'Hãy tới quầy cá trước.';
  const child = garden.children.get(id);
  if (!child?.parents.some(parent => parent.id === player.id)) return 'Bé đã rời vườn hoặc thuộc gia đình khác.';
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
}

export function updateGarden(garden, players, now, makeId) {
  let changed = false;
  if (garden.houseEndsAt && now >= garden.houseEndsAt) {
    const parents = garden.visitors.map(id => players.get(id));
    if (parents.length === 2 && parents.every(parent => parent?.socket)) {
      parents.forEach((parent, index) => {
        Object.assign(parent, openPosition({ id: parent.id, x: loveHouse.x + (index ? 46 : -46),
          y: loveHouse.doorY + 5 }, []));
      });
      garden.newborn = bear(garden, parents, now, makeId);
    }
    garden.visitors = [];
    garden.houseEndsAt = 0;
    changed = true;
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
