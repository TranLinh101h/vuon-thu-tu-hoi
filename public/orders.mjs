import { crops, finds, goods } from './farm.mjs';
import { fishPrices } from './market.mjs';
import { regions, seeded } from './world.mjs';

/** Days change at midnight in Vietnam. */
export const dayOf = now => Math.floor((now + 7 * 3600000) / 86400000);
const names = ['Bà Thỏ', 'Chú Gấu', 'Cô Sóc', 'Bác Rùa', 'Chị Nai', 'Anh Cáo', 'Dì Mèo', 'Ông Cú'];
const worth = ({ id, fish }) => fish ? fishPrices[fish] : goods[id].sell;
const beds = Object.entries(crops).filter(([, { place }]) => place !== 'tree').sort(([, a], [, b]) => a.sell - b.sell).map(([id]) => id);
const third = Math.ceil(beds.length / 3);

/** Three wishes of the day, the same for everybody: an easy one, one with fish and a big one. */
export function ordersOf(day) {
  const next = seeded(day * 7919 + 13), pick = list => list[Math.floor(next() * list.length)], many = (low, high) => low + Math.floor(next() * (high - low + 1));
  const crop = (from, low, high) => { const id = pick(beds.slice(from * third, (from + 1) * third)); return { id, icon: crops[id].icon, label: crops[id].label, count: many(low, high) }; };
  const fish = (low, high) => { const name = pick(Object.keys(fishPrices).filter(entry => entry.startsWith('cá ') && fishPrices[entry] < 8)); return { fish: name, icon: '🐟', label: name[0].toUpperCase() + name.slice(1), count: many(low, high) }; };
  const find = (low, high) => { const id = pick(Object.keys(finds).filter(entry => finds[entry].region && !regions[finds[entry].region].zone && finds[entry].sell <= 5)); return { id, icon: finds[id].icon, label: finds[id].label, count: many(low, high) }; };
  const wishes = [[crop(0, 4, 6)], [crop(1, 2, 3), fish(1, 2)], [crop(2, 2, 3), crop(1, 2, 3), find(2, 3)]];
  return wishes.map((items, index) => {
    const value = items.reduce((sum, item) => sum + worth(item) * item.count, 0);
    return { index, from: names[(day + index * 3) % names.length], items, value, reward: Math.ceil(value * 1.5) + 4 + index * 3 };
  });
}
/** How many of a wished item the player carries. */
export const stockOf = (wallet, { id, fish }) => fish ? [...wallet.bucket, wallet.hand].filter(item => item?.category === 'fish' && item.label.toLowerCase() === fish).length : wallet.goods[id] ?? 0;
export const canDeliver = (wallet, order) => order.items.every(item => stockOf(wallet, item) >= item.count);
export const delivered = (wallet, day, index) => wallet.orders?.day === day && wallet.orders.done.includes(index);

/** Takes the wished things out of the basket and the bucket and pays. Returns false when something is missing. */
export function deliver(wallet, day, index) {
  const order = ordersOf(day)[index];
  if (!order || delivered(wallet, day, index) || !canDeliver(wallet, order)) return false;
  for (const { id, fish, count } of order.items) {
    if (!fish) { wallet.goods[id] -= count; continue; }
    for (let left = count; left; left--) {
      const at = wallet.bucket.findIndex(item => item.category === 'fish' && item.label.toLowerCase() === fish);
      if (at >= 0) wallet.bucket.splice(at, 1); else wallet.hand = null;
    }
  }
  if (wallet.orders?.day !== day) wallet.orders = { day, done: [] };
  wallet.orders.done.push(index);
  wallet.coins += order.reward;
  return order;
}
