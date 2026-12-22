import { fishPrices } from './public/market.mjs';
import { randomInt } from 'node:crypto';

const catches = [
  { label: 'chiếc dép', icon: '🩴', category: 'object', weight: 25 },
  { label: 'chiếc ủng', icon: '🥾', category: 'object', weight: 20 },
  { label: 'cây chà bồn cầu', icon: '🪥', category: 'object', weight: 15 },
  { label: 'cá rô', icon: '🐟', category: 'fish', weight: 8 },
  { label: 'cá chép', icon: '🐠', category: 'fish', weight: 7 },
  { label: 'cá trê', icon: '🐟', category: 'fish', weight: 6 },
  { label: 'cá lóc', icon: '🐟', category: 'fish', weight: 5 },
  { label: 'cá diếc', icon: '🐟', category: 'fish', weight: 5 },
  { label: 'cá sặc', icon: '🐠', category: 'fish', weight: 4 },
  { label: 'cá bống', icon: '🐟', category: 'fish', weight: 3 },
  { label: 'cá koi', icon: '🎏', category: 'fish', weight: 2 },
];

const totalWeight = catches.reduce((sum, item) => sum + item.weight, 0);

export function pickCatch(roll = randomInt(totalWeight)) {
  for (const { weight, ...item } of catches) {
    if (roll < weight) return { ...item, price: fishPrices[item.label] ?? 0 };
    roll -= weight;
  }
  throw new RangeError('Fishing roll is outside the catch table.');
}
