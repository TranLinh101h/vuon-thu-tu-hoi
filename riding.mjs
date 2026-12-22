import { bikes, inviteReach, inviteTime } from './public/bikes.mjs';
import { nearMarket, spendable } from './public/market.mjs';
import { inSea, openPosition } from './public/world.mjs';
import { gardenActors } from './garden.mjs';
import { isAway } from './whereabouts.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const driverOf = (room, player) => player.behind && room.players.get(player.behind);
export const passengerOf = (room, player) => [...room.players.values()].find(guest => guest.behind === player.id);

/** Puts whoever sits on the back of this bicycle or boat down beside it. */
export function dropPassenger(room, driver) {
  const guest = passengerOf(room, driver);
  if (!guest) return null;
  guest.behind = null;
  Object.assign(guest, openPosition({ id: guest.id, x: driver.x + 26, y: driver.y + 8 }, gardenActors(room.garden, room.players)));
  guest.input = { ...guest.input, x: 0, y: 0 };
  room.dirty = true;
  return guest;
}

/** Leaves the back seat. */
export function hopOff(room, player) {
  const driver = driverOf(room, player);
  if (driver) return dropPassenger(room, driver);
  player.behind = null;
}

/** Runs one bicycle request. Returns { problem } or { notice, save, invite }. */
export function rideEvent(room, player, { mode, item, target, from }, now) {
  const { wallet } = player;
  if (mode === 'buy') {
    if (typeof item !== 'string' || !Object.hasOwn(bikes, item)) return { problem: 'Loại xe này không có.' };
    if (!nearMarket(player)) return { problem: 'Xe đạp bán ở quầy hàng trong vườn nhà.' };
    if (wallet.bikes.includes(item)) return { problem: 'Bạn đã có xe này rồi.' };
    if (spendable(wallet) < bikes[item].price) return { problem: 'Bạn chưa đủ xu mua xe này.' };
    wallet.coins -= bikes[item].price;
    wallet.bikes.push(item);
    wallet.bike = item;
    if (player.ride) player.ride = item;
    return { save: true, notice: 'Bạn có ' + bikes[item].label.toLowerCase() + ' rồi ' + bikes[item].icon + ' Bấm Lên xe để chạy.' };
  }
  if (mode === 'pick') {
    if (!wallet.bikes.includes(item)) return { problem: 'Bạn chưa có xe này.' };
    wallet.bike = item;
    if (player.ride) player.ride = item;
    return { save: true };
  }
  if (mode === 'on') {
    if (!wallet.bike) return { problem: 'Bạn chưa có xe đạp. Mua ở quầy hàng nhé.' };
    if (inSea(player)) return { problem: 'Lên bờ rồi hãy đạp xe nhé.' };
    player.ride = wallet.bike;
    player.castAt = 0;
    return {};
  }
  if (mode === 'off') {
    if (player.behind) hopOff(room, player);
    else { dropPassenger(room, player); player.ride = null; }
    return {};
  }
  if (mode === 'invite') {
    const guest = room.players.get(target);
    if (!player.ride || player.ride === 'boat') return { problem: 'Lên xe rồi mới chở bạn được.' };
    if (passengerOf(room, player)) return { problem: 'Xe chỉ chở được một bạn.' };
    if (!guest?.socket || guest === player || guest.behind || isAway(room, guest)) return { problem: 'Bạn này chưa lên xe được.' };
    if (gap(player, guest) > inviteReach) return { problem: 'Hãy chạy lại gần bạn hơn.' };
    guest.invite = { from: player.id, until: now + inviteTime };
    return { invite: guest, notice: 'Đã mời ' + guest.name + ' lên xe.' };
  }
  if (mode === 'refuse') {
    player.invite = null;
    return {};
  }
  if (mode === 'accept') {
    const driver = room.players.get(from), invite = player.invite;
    if (!driver?.socket || invite?.from !== from || now > invite.until || !driver.ride || driver.ride === 'boat') return { problem: 'Lời mời đã hết hạn.' };
    player.invite = null;
    if (passengerOf(room, driver)) return { problem: 'Xe đã có người ngồi.' };
    if (gap(player, driver) > inviteReach + 40) return { problem: 'Xe chạy xa mất rồi.' };
    dropPassenger(room, player);
    player.ride = null;
    player.behind = driver.id;
    player.castAt = 0;
    player.input = { ...player.input, x: 0, y: 0 };
    Object.assign(player, { x: driver.x, y: driver.y });
    return {};
  }
  return { problem: 'Việc này không hợp lệ.' };
}

/** Passengers go where their driver goes. A bicycle that enters the water sets its passenger down on the sand. */
export function carry(room) {
  for (const player of room.players.values()) {
    if (!player.behind) continue;
    const driver = driverOf(room, player);
    if (!driver?.socket || !driver.ride || isAway(room, driver)) { hopOff(room, player); continue; }
    if (driver.ride !== 'boat' && inSea(driver)) { player.behind = null; room.dirty = true; continue; }
    if (player.x === driver.x && player.y === driver.y) continue;
    if (!(driver.ride !== 'boat' && inSea(driver))) Object.assign(player, { x: driver.x, y: driver.y, facing: driver.facing });
  }
}
