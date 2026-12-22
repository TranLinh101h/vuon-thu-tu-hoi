import { goods } from './public/farm.mjs';
import { arrowPrice, arrowTime, backAfter, beastNow, bowPrice, canHunt, escape, firstHit, firstRight, friendTime, healAfter, meatReach, meatStays, openLane, quiver, reload, toughness } from './public/hunt.mjs';
import { spendable } from './public/market.mjs';
import { beasts, herd } from './public/wild.mjs';
import { hut, nearHut } from './public/world.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const createHunt = () => ({ beasts: {}, meat: new Map(), next: 1, changed: false });
export const huntView = hunt => ({ beasts: hunt.beasts, meat: [...hunt.meat.values()] });
const stateOf = (hunt, id) => hunt.beasts[id] ??= { hits: 0 };

/** Fed animals are friends: nobody can shoot them for a while. */
export function befriend(hunt, id, now) {
  stateOf(hunt, id).fed = now + friendTime;
  hunt.changed = true;
}
/** Every kind keeps one animal, only the bear is alone and may disappear for a moment. */
export function lastOfKind(hunt, index, time) {
  const { kind } = herd[index], family = herd.filter(beast => beast.kind === kind);
  return family.length > 1 && family.filter(({ id }) => !(time < hunt.beasts[id]?.back)).length <= 1;
}

/** One request of a hunter. Returns { problem } or { save, notice, shot }. */
export function huntEvent(room, player, { mode, count, x, y, at, meat }, now) {
  const { hunt } = room, { wallet } = player;
  if (mode === 'bow' || mode === 'arrows') {
    if (!nearHut(player)) return { problem: 'Lại gần ' + hut.label.toLowerCase() + ' nhé.' };
    if (mode === 'bow') {
      if (wallet.bow) return { problem: 'Bạn có cung rồi.' };
      if (spendable(wallet) < bowPrice) return { problem: 'Cần ' + bowPrice + ' xu để mua cung.' };
      wallet.coins -= bowPrice;
      wallet.bow = true;
      return { save: true, notice: '🏹 Đã có cung. Mua thêm mũi tên rồi vào rừng nhé.' };
    }
    if (!Number.isInteger(count) || count < 1 || count > 20) return { problem: 'Số mũi tên không hợp lệ.' };
    if (wallet.arrows + count > quiver) return { problem: 'Ống tên chỉ đựng được ' + quiver + ' mũi.' };
    if (spendable(wallet) < count * arrowPrice) return { problem: 'Bạn chưa đủ xu mua mũi tên.' };
    wallet.coins -= count * arrowPrice;
    wallet.arrows += count;
    return { save: true };
  }
  if (mode === 'hold') {
    if (!wallet.bow) return { problem: 'Mua cung ở chòi thợ săn trước nhé.' };
    if (!canHunt(player)) return { problem: 'Vào rừng rồi hãy giương cung.' };
    player.bow = true;
    player.castAt = 0;
    room.dirty = true;
    return {};
  }
  if (mode === 'rest') { player.bow = false; room.dirty = true; return {}; }
  if (mode === 'take') {
    const found = hunt.meat.get(meat);
    if (!found || now < found.born) return { problem: 'Có người nhặt mất rồi.' };
    if (gap(player, found) > meatReach + 14) return { problem: 'Lại gần hơn một chút nhé.' };
    if (found.owner !== player.id && now < found.free) return { problem: found.name + ' được nhặt trước, đợi ' + Math.ceil((found.free - now) / 1000) + ' giây nhé.' };
    const id = 'meat-' + found.kind;
    hunt.meat.delete(meat);
    hunt.changed = true;
    wallet.goods[id] = (wallet.goods[id] ?? 0) + 1;
    return { save: true, notice: 'Nhặt được 🥩 ' + goods[id].label + ' · bán được ' + goods[id].sell + ' xu' };
  }
  if (mode !== 'shoot') return { problem: 'Việc này không hợp lệ.' };
  if (!player.bow || !wallet.bow || !canHunt(player)) return { problem: 'Vào rừng và cầm cung lên trước nhé.' };
  const long = Math.hypot(x, y);
  if (![x, y].every(Number.isFinite) || long < .5 || long > 1.5) return { problem: 'Hướng bắn này không hợp lệ.' };
  if (now < (player.shotAt ?? 0) + reload) return {};
  if (!wallet.arrows) return { problem: 'Hết mũi tên rồi, ghé chòi thợ săn mua thêm nhé.' };
  player.shotAt = now;
  // The hunter saw the animals a moment ago, so the arrow leaves at the time on the hunter's screen.
  const time = Number.isFinite(at) ? Math.max(now - 600, Math.min(now, at)) : now, way = { x: x / long, y: y / long };
  const reach = openLane(player, way), hit = firstHit(player, way, time, hunt.beasts, reach), far = hit?.far ?? reach, lands = Math.round(time + arrowTime(far));
  const shot = { type: 'shot', id: player.id, from: { x: Math.round(player.x), y: Math.round(player.y) }, way, far, time: Math.round(time) };
  if (!hit) { wallet.arrows--; return { save: true, shot }; }
  const { id, kind } = herd[hit.index], state = stateOf(hunt, id), spot = beastNow(hit.index, lands, state), { label, icon } = beasts[kind];
  Object.assign(shot, { beast: id, x: Math.round(spot.x), y: Math.round(spot.y) });
  // These arrows come back, nobody pays for a friend that may not be hunted.
  if (now < (state.fed ?? 0)) return { shot: { ...shot, safe: true }, notice: icon + ' ' + label + ' vừa được cho ăn, để bạn ấy yên nhé.' };
  if (lastOfKind(hunt, hit.index, now)) return { shot: { ...shot, safe: true }, notice: icon + ' Đây là ' + label.toLowerCase() + ' cuối cùng trong rừng, đợi cả đàn về đã nhé.' };
  wallet.arrows--;
  if (now > (state.hurt ?? 0) + healAfter) state.hits = 0;
  state.hits++;
  state.hurt = now;
  hunt.changed = true;
  shot.hits = state.hits;
  if (state.hits < toughness[kind]) {
    state.flee = { ...escape(hit.index, player, spot, lands), before: state.flee && { ...state.flee, before: undefined } };
    return { save: true, shot };
  }
  Object.assign(state, { hits: 0, down: lands, back: lands + backAfter[kind] });
  const meatId = 'm' + hunt.next++;
  hunt.meat.set(meatId, { id: meatId, kind, x: shot.x, y: shot.y, born: lands, owner: player.id, name: player.name, free: lands + firstRight, until: lands + meatStays });
  return { save: true, shot: { ...shot, down: true } };
}

/** Clears what is over. Returns true when everybody has to hear about it. */
export function updateHunt(room, now) {
  const { hunt } = room;
  for (const [id, { until }] of hunt.meat) if (now >= until) { hunt.meat.delete(id); hunt.changed = true; }
  for (const [id, state] of Object.entries(hunt.beasts)) if (!(now < state.back) && !(now < state.flee?.back) && !(now < state.fed) && !(state.hits && now < state.hurt + healAfter)) delete hunt.beasts[id];
  for (const player of room.players.values()) if (player.bow && (player.ride || player.fun || !canHunt(player))) { player.bow = false; room.dirty = true; }
  const { changed } = hunt;
  hunt.changed = false;
  return changed;
}
