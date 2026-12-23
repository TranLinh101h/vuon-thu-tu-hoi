import { award } from './economy.mjs';
import { discover } from './farming.mjs';
import { gardenActors } from './garden.mjs';
import { dropPassenger, hopOff } from './riding.mjs';
import { spendable } from './public/market.mjs';
import { arrival, exit, flag, gate, gripLeft, gripRate, highlanderAt, highlanders, inPool, isPeak, landing, launch, near, onRope, onWall, rideAt, ropePrice, ropeSlope, ropeTime, sledge, stall,
  shoePrice, surfaceAt, terraceAt, treatFor, warmTime } from './public/peak.mjs';
import { openPosition } from './public/world.mjs';

export const createPeak = () => ({ ropes: [], flag: null, scores: [] });
export const peakView = ({ ropes, flag, scores }) => ({ ropes, flag, scores });

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const place = (room, player, point) => Object.assign(player, openPosition({ id: player.id, ...point }, gardenActors(room.garden, room.players)), { castAt: 0, input: { ...player.input, x: 0, y: 0 } });
const summitCoins = 20, againCoins = 6, againWait = 600000;

function reset(player) { player.grip = player.trip = null; player.roped = player.camp = false; player.climbAt = player.warmUntil = 0; }

/** Runs one request on the mountain: { problem } or { notice, save, changed, event }. */
export function hikeEvent(room, player, { mode, animal }, now) {
  const { wallet } = player, { peak } = room;
  if (mode === 'up') {
    if (isPeak(player) || !near(player, gate, 110)) return { problem: 'Lại gần Cổng núi sau Rừng Thông nhé.' };
    dropPassenger(room, player);
    if (player.behind) hopOff(room, player);
    player.ride = null; player.bow = false;
    reset(player);
    place(room, player, arrival);
    room.dirty = true;
    return {};
  }
  if (!isPeak(player)) return { problem: 'Bạn đang ở dưới chân núi.' };
  if (mode === 'down') {
    // From anywhere: the button only shows at the exit, but the simple picture has no mountain and leaves at once.
    reset(player);
    place(room, player, { x: gate.x, y: gate.y + 48 });
    room.dirty = true;
    return {};
  }
  if (mode === 'shoes' || mode === 'rope') {
    if (!near(player, stall, 100)) return { problem: 'Lại gần quầy ở trại nhé.' };
    const owned = mode === 'rope' ? wallet.rope : wallet.owned.includes('grip'), price = mode === 'rope' ? ropePrice : shoePrice;
    if (owned) return { problem: 'Bạn đã có món này rồi.' };
    if (spendable(wallet) < price) return { problem: 'Bạn chưa đủ xu mua món này.' };
    wallet.coins -= price;
    if (mode === 'rope') wallet.rope = true;
    else { wallet.owned.push('grip'); wallet.outfit.shoes = 'grip'; room.dirty = true; }
    return { save: true, notice: mode === 'rope' ? '🪢 Đã có dây leo. Lên tới mép vách thì thả xuống cho bạn nhé.' : '🥾 Đã mang giày bám đá, leo vách đỡ mỏi hẳn.' };
  }
  if (mode === 'drop') {
    const slope = ropeSlope(player);
    if (!wallet.rope) return { problem: 'Mua dây leo ở quầy trong trại trước nhé.' };
    if (slope < 0) return { problem: 'Đứng sát mép trên của vách rồi thả dây nhé.' };
    peak.ropes = [...peak.ropes.filter(({ id }) => id !== player.id), { id: player.id, slope, x: Math.round(player.x), until: now + ropeTime }];
    return { changed: true, notice: '🪢 Đã thả dây. Ai bám vào sẽ leo nhanh và không trượt.', event: { act: 'rope' } };
  }
  if (mode === 'flag') {
    if (!near(player, flag)) return { problem: 'Lên tới cột cờ trên đỉnh rồi hãy cắm nhé.' };
    if (peak.flag?.id === player.id && !player.climbAt) return { problem: 'Cờ của bạn đang bay trên đỉnh rồi.' };
    const took = player.climbAt ? now - player.climbAt : 0;
    player.climbAt = 0;
    peak.flag = { id: player.id, name: player.name, at: now };
    if (took) peak.scores = [...peak.scores.filter(({ id, best }) => id !== player.id || best < took), { id: player.id, name: player.name, best: took }]
      .filter(({ id }, index, list) => list.findIndex(entry => entry.id === id) === index).sort((a, b) => a.best - b.best).slice(0, 5);
    const first = !wallet.summitAt, coins = first ? summitCoins : now - wallet.summitAt >= againWait ? againCoins : 0;
    if (coins) { wallet.coins += coins; wallet.summitAt = now; }
    const hat = award(wallet, 'summitcap');
    room.dirty = true;
    return { changed: true, save: true, event: { act: 'flag' }, notice: '🚩 Đã cắm cờ' + (took ? ' sau ' + clockText(took) : '') + (coins ? ' · +' + coins + ' xu' : '') + (hat ? ' · Nhận ' + hat.icon + ' ' + hat.label : '') };
  }
  if (mode === 'sled' || mode === 'glide') {
    if (!near(player, mode === 'sled' ? sledge : launch, 95)) return { problem: 'Lại gần ' + (mode === 'sled' ? 'máng trượt' : 'bãi nhảy dù') + ' trên đỉnh nhé.' };
    reset(player);
    player.trip = { kind: mode, at: now };
    player.input = { ...player.input, x: 0, y: 0 };
    room.dirty = true;
    return {};
  }
  if (mode === 'feed') {
    const beast = Object.hasOwn(highlanders, animal ?? '') && highlanders[animal];
    if (!beast || gap(player, highlanderAt(animal, now)) > beast.reach + 60) return { problem: 'Lại gần hơn nhé.' };
    const known = wallet.found.includes(animal), treat = treatFor(animal, wallet);
    if (!treat) return known ? { event: { act: 'pet', animal } } : { problem: beast.label + ' còn nhát. Mang theo ' + beast.treat + ' để làm quen nhé.' };
    if (known) return { event: { act: 'pet', animal } };
    if (treat.good) wallet.goods[treat.good]--;
    else wallet.bucket.splice(treat.fish, 1);
    return { save: true, event: { act: 'pet', animal, fed: true }, notice: 'Bạn mới quen: ' + beast.icon + ' ' + beast.label + ' · ' + discover(wallet, animal, beast.gift) };
  }
  return { problem: 'Việc này không hợp lệ.' };
}
export const clockText = ms => Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0');

/** One step of the mountain. tell(player, notice), slip(player, from) inform everybody. Returns whether ropes changed. */
export function updatePeak(room, now, { tell, slip }) {
  const { peak } = room, count = peak.ropes.length;
  peak.ropes = peak.ropes.filter(({ until, id }) => until > now && room.players.has(id));
  for (const player of room.players.values()) {
    if (player.trip) {
      const { x, y, done } = rideAt(player.trip, now);
      Object.assign(player, { x, y });
      room.dirty = true;
      if (done) { reset(player); place(room, player, { x, y }); }
      continue;
    }
    if (!isPeak(player)) { if (player.grip || player.climbAt) { reset(player); room.dirty = true; } continue; }
    // The clock runs from the last step in the camp to the flag.
    const camp = terraceAt(player.y) === 'camp' && surfaceAt(player) === 'flat';
    if (camp !== !player.climbAt && (camp || player.camp)) { player.climbAt = camp ? 0 : now; room.dirty = true; }
    player.camp = camp;
    if (inPool(player) && (player.warmUntil ?? 0) < now + warmTime - 5000) {
      if (!(player.warmUntil > now)) tell(player, '♨️ Ấm quá! Trong 3 phút tới leo vách đỡ mỏi hơn.');
      player.warmUntil = now + warmTime;
      room.dirty = true;
    }
    hang(room, player, now, { tell, slip });
  }
  return peak.ropes.length !== count;
}

/** Arms get tired on a wall. Like the breath of a diver, only a change of the rate has to be told. */
function hang(room, player, now, { tell, slip }) {
  const wall = onWall(player), rope = wall && onRope(room.peak.ropes, player);
  player.roped = rope;
  if (!wall && !player.grip) return;
  // Someone whose connection dropped keeps hanging there.
  if (!player.socket) { if (player.grip) player.grip = { left: gripLeft(player.grip, now), at: now, rate: 0 }; return; }
  const rate = gripRate(player, { rope, shoes: player.wallet.outfit.shoes === 'grip', warm: player.warmUntil > now }), left = player.grip ? gripLeft(player.grip, now) : 1;
  if (!wall && left >= 1) { player.grip = null; room.dirty = true; return; }
  if (left <= 0 && rate > 0) {
    const from = { x: player.x, y: player.y };
    Object.assign(player, landing(player));
    // On a ledge the arms get a second chance at once.
    player.grip = { left: .25, at: now, rate: gripRate(player) };
    player.roped = false;
    room.dirty = true;
    slip(player, from);
    tell(player, '😵 Trượt tay! Nghỉ ở gờ đá cho lại sức rồi leo tiếp nhé.');
    return;
  }
  if (player.grip?.rate !== rate) { player.grip = { left: Math.round(left * 1000) / 1000, at: now, rate }; room.dirty = true; }
}
