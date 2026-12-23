import { above, airLeft, airRate, below, chest, chestCoins, chestReach, chestWait, chestWindow, flipperPace, isDeep, jellies, jellyAt, mostAir, stingPace, stingReach, stingTime, swimmerAt, swimmers } from './public/deep.mjs';
import { goods } from './public/farm.mjs';
import { isPeak, ropePace } from './public/peak.mjs';
import { bounds, canSail, inSea, openPosition } from './public/world.mjs';
import { award } from './economy.mjs';
import { discover, put } from './farming.mjs';
import { gardenActors } from './garden.mjs';
import { dropPassenger } from './riding.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const place = (room, player, point) => Object.assign(player, openPosition({ id: player.id, ...point }, gardenActors(room.garden, room.players)), { castAt: 0, input: { ...player.input, x: 0, y: 0 } });

/** Back to the water above. A boat that was left there waits for its owner. */
export function rise(room, player) {
  const spot = above(player), boat = player.moored && canSail(spot.x, spot.y);
  if (boat) Object.assign(player, spot, { ride: 'boat', castAt: 0, input: { ...player.input, x: 0, y: 0 } });
  else place(room, player, spot);
  player.moored = false;
  player.air = null;
  player.stungUntil = 0;
  room.dirty = true;
}

/** Keeps the breath of a diver up to date. Only a change of place or outfit has to be told, the rest follows from the clock. */
function breathe(player, now) {
  const { outfit } = player.wallet, rate = airRate(player, outfit), most = mostAir(outfit);
  if (player.air?.rate === rate && player.air.most === most) return false;
  const left = player.air ? Math.min(most, airLeft(player.air, now)) : most;
  player.air = { left: Math.round(left * 10) / 10, at: now, rate, most };
  return true;
}

/** Runs one request of a diver: { problem } or { notice, save, sea }. */
export function diveEvent(room, player, { mode, animal }, now) {
  if (mode === 'down') {
    if (isDeep(player)) return {};
    if (!inSea(player) && player.ride !== 'boat') return { problem: 'Bơi ra biển hoặc chèo thuyền rồi hãy lặn nhé.' };
    if (player.ride === 'boat') dropPassenger(room, player);
    player.moored = player.ride === 'boat';
    player.ride = player.behind = null;
    player.bow = false;
    place(room, player, below({ x: Math.max(bounds.left + 60, Math.min(bounds.right - 60, player.x)), y: player.y }));
    player.air = null;
    breathe(player, now);
    room.dirty = true;
    return {};
  }
  if (!isDeep(player)) return { problem: 'Bạn đang ở trên mặt nước.' };
  if (mode === 'up') { rise(room, player); return {}; }
  if (mode === 'pet') {
    const spot = Object.hasOwn(swimmers, animal ?? '') && swimmerAt(animal, now);
    if (!spot || gap(player, spot) > swimmers[animal].reach + 60) return { problem: 'Bơi lại gần hơn nhé.' };
    return { sea: { act: 'pet', animal } };
  }
  if (mode === 'chest') return openChest(room, player, now);
  return { problem: 'Việc này không hợp lệ.' };
}

/** The lid is heavy: it opens when a second friend pulls within a few seconds. */
function openChest(room, player, now) {
  if (gap(player, chest) > chestReach + 12) return { problem: 'Bơi lại gần rương nhé.' };
  const { wallet } = player, wait = Math.ceil(((wallet.chestAt ?? 0) + chestWait - now) / 60000);
  if (wait > 0) return { problem: 'Rương còn trống với bạn, quay lại sau ' + wait + ' phút nhé.' };
  const pulls = room.pulls ??= new Map();
  for (const [id, at] of pulls) if (now - at > chestWindow || !room.players.has(id) || gap(room.players.get(id), chest) > chestReach + 40) pulls.delete(id);
  pulls.set(player.id, now);
  if (pulls.size < 2) return { notice: 'Nắp rương nặng quá! Rủ một bạn cùng kéo trong ' + chestWindow / 1000 + ' giây.', sea: { act: 'pull' } };
  const winners = [...pulls.keys()].map(id => room.players.get(id));
  pulls.clear();
  for (const friend of winners) {
    friend.wallet.chestAt = now;
    friend.wallet.coins += chestCoins;
    put(friend.wallet, 'oldcoin', 2);
  }
  return { winners: winners.map(friend => ({ friend, notice: '🎁 Mở được rương! +' + chestCoins + ' xu và 2 ' + goods.oldcoin.icon + (award(friend.wallet, 'captain') ? ' · Nhận 🏴‍☠️ Mũ thuyền trưởng!' : '') })), sea: { act: 'chest' } };
}

/** How much faster or slower than usual this player gets about. */
export function paceOf(player, now) {
  if (player.fun) return 1;
  if (isPeak(player)) return player.roped ? ropePace : 1;
  const wet = isDeep(player) || inSea(player) && player.ride !== 'boat';
  return (wet && player.wallet.outfit.shoes === 'flippers' ? flipperPace : 1) * (now < player.stungUntil ? stingPace : 1);
}

/** One step of the sea. tell(player, notice, save) informs a player. */
export function updateSea(room, now, tell) {
  for (const player of room.players.values()) {
    if (isDeep(player)) {
      // The breath is held for a friend whose connection dropped.
      if (!player.socket) { if (player.air) player.air = { ...player.air, left: airLeft(player.air, now), at: now, rate: 0 }; continue; }
      if (breathe(player, now)) room.dirty = true;
      if (airLeft(player.air, now) <= 0) { rise(room, player); tell(player, '🫧 Hết hơi rồi! Bạn nổi lên mặt nước.'); continue; }
      if (now > (player.stungUntil ?? 0) + stingTime && jellies.some((_, index) => gap(jellyAt(index, now), player) < stingReach)) {
        player.stungUntil = now + stingTime;
        room.dirty = true;
        tell(player, '🪼 Chạm phải sứa, tê tê một lúc thôi!');
      }
      for (const [id, { reach, label, icon, gift }] of Object.entries(swimmers)) {
        if (player.wallet.found.includes(id)) continue;
        const spot = swimmerAt(id, now);
        if (spot && gap(player, spot) < reach) tell(player, 'Bạn mới quen: ' + icon + ' ' + label + ' · ' + discover(player.wallet, id, gift), true);
      }
    } else if (player.air) { player.air = null; player.moored = false; room.dirty = true; }
    const pace = paceOf(player, now);
    if (pace !== (player.pace ?? 1)) { player.pace = pace; room.dirty = true; }
  }
}
