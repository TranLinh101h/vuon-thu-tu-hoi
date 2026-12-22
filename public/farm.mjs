import { bedOf, fields } from './world.mjs';

const minute = 60000;
/** seed: price of one seed, sell: price of one fruit, grow: growing time while the soil is wet. */
export const crops = {
  carrot: { label: 'Cà rốt', icon: '🥕', seed: 1, sell: 3, grow: minute },
  berry: { label: 'Dâu tây', icon: '🍓', seed: 2, sell: 5, grow: 2 * minute },
  tomato: { label: 'Cà chua', icon: '🍅', seed: 3, sell: 8, grow: 3 * minute },
  corn: { label: 'Bắp', icon: '🌽', seed: 4, sell: 11, grow: 4.5 * minute },
  sunflower: { label: 'Hướng dương', icon: '🌻', seed: 5, sell: 14, grow: 5.5 * minute },
  pumpkin: { label: 'Bí ngô', icon: '🎃', seed: 6, sell: 17, grow: 7 * minute },
  melon: { label: 'Dưa hấu', icon: '🍉', seed: 8, sell: 24, grow: 10 * minute },
};
/** Things found in the forests. */
export const finds = {
  pinecone: { label: 'Quả thông', icon: '🌰', sell: 2, region: 'pine' },
  bamboo: { label: 'Măng tre', icon: '🎍', sell: 3, region: 'bamboo' },
  feather: { label: 'Lông vũ', icon: '🪶', sell: 4, region: 'savanna' },
  mushroom: { label: 'Nấm thơm', icon: '🍄', sell: 3, region: 'mushroom' },
  leaf: { label: 'Lá phong', icon: '🍁', sell: 2, region: 'maple' },
  shell: { label: 'Vỏ sò', icon: '🐚', sell: 2, region: 'beach' },
  starfish: { label: 'Sao biển', icon: '⭐', sell: 3, region: 'beach' },
  crystal: { label: 'Pha lê', icon: '💎', sell: 12 },
};
/** Meat from the hunt, one piece for one animal. */
export const meats = Object.fromEntries(Object.entries({ turtle: ['rùa', 3], hedgehog: ['nhím', 4], monkey: ['khỉ', 6], deer: ['nai', 7], boar: ['heo rừng', 10], buffalo: ['trâu', 15], bear: ['gấu', 19], giraffe: ['hươu cao cổ', 20], elephant: ['voi', 26] })
  .map(([kind, [name, sell]]) => ['meat-' + kind, { label: 'Thịt ' + name, icon: '🥩', sell }]));
export const goods = { ...crops, ...finds, ...meats };
export const goodsCount = wallet => Object.values(wallet.goods ?? {}).reduce((sum, count) => sum + count, 0);
export const goodsValue = wallet => Object.entries(wallet.goods ?? {}).reduce((sum, [id, count]) => sum + (goods[id]?.sell ?? 0) * count, 0);
export const bedsPerField = 6;
export const reach = 74;
export const wetFor = crop => Math.max(35000, crops[crop].grow * .45);

/** Seeds a bed. `pest` is the share of growth at which a worm turns up, 0 for a lucky plant. */
export const sow = (crop, now, pest = 0) => ({ crop, at: now, growth: 0, wetUntil: 0, pest, fed: false });

/** Growth is worked out from timestamps, so plants keep growing while nobody watches. */
export function bedState(bed, now) {
  if (!bed) return null;
  const { grow } = crops[bed.crop];
  const limit = bed.pest ? grow * bed.pest : grow;
  const growth = Math.min(limit, bed.growth + Math.max(0, Math.min(now, bed.wetUntil) - bed.at));
  const ripe = growth >= grow, worm = Boolean(bed.pest) && growth >= limit;
  return { growth, share: growth / grow, ripe, worm, dry: !ripe && now >= bed.wetUntil, left: grow - growth };
}

export function water(bed, now) {
  bed.growth = bedState(bed, now).growth;
  bed.at = now;
  bed.wetUntil = now + wetFor(bed.crop);
}
export function removeWorm(bed, now) {
  bed.growth = bedState(bed, now).growth;
  bed.at = now;
  bed.pest = 0;
}

/** The most useful thing to do with a bed. */
export function nextCare(bed, now, own) {
  if (!bed) return own ? 'sow' : null;
  const state = bedState(bed, now);
  if (state.ripe) return own ? 'harvest' : null;
  if (state.worm) return 'worm';
  return state.dry ? 'water' : null;
}
export const careLabels = { sow: '🌱 Gieo hạt', water: '💧 Tưới nước', worm: '🐛 Bắt sâu', harvest: '🧺 Thu hoạch', feed: '💩 Bón phân' };

export function nearestBed(point, limit = reach) {
  let best = null, gap = limit;
  for (let field = 0; field < fields.length; field++) for (let bed = 0; bed < bedsPerField; bed++) {
    const spot = bedOf(field, bed), away = Math.hypot(point.x - spot.x, point.y - spot.y);
    if (away < gap) { gap = away; best = { field, bed, ...spot }; }
  }
  return best;
}
