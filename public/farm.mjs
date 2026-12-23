import { bedOf, fields } from './world.mjs';

const minute = 60000;
/**
 * seed: price of one seed, sell: price of one fruit, grow: growing time while the soil is wet.
 * place 'vine' climbs a trellis and is picked `harvests` times, 'tree' stays in the orchard for good and never needs water.
 * gives: fruits per harvest.
 */
export const crops = {
  carrot: { label: 'Cà rốt', icon: '🥕', seed: 1, sell: 3, grow: minute },
  berry: { label: 'Dâu tây', icon: '🍓', seed: 2, sell: 5, grow: 2 * minute },
  tomato: { label: 'Cà chua', icon: '🍅', seed: 3, sell: 8, grow: 3 * minute },
  corn: { label: 'Bắp', icon: '🌽', seed: 4, sell: 11, grow: 4.5 * minute },
  sunflower: { label: 'Hướng dương', icon: '🌻', seed: 5, sell: 14, grow: 5.5 * minute },
  pumpkin: { label: 'Bí ngô', icon: '🎃', seed: 6, sell: 17, grow: 7 * minute },
  melon: { label: 'Dưa hấu', icon: '🍉', seed: 8, sell: 24, grow: 10 * minute },
  sweetpotato: { label: 'Khoai lang', icon: '🍠', seed: 3, sell: 9, grow: 3.5 * minute },
  chili: { label: 'Ớt', icon: '🌶️', seed: 4, sell: 12, grow: 5 * minute },
  pineapple: { label: 'Dứa', icon: '🍍', seed: 7, sell: 19, grow: 8 * minute },
  dragonfruit: { label: 'Thanh long', icon: '🐉', seed: 9, sell: 28, grow: 12 * minute },
  lavender: { label: 'Oải hương', icon: '🪻', seed: 4, sell: 10, grow: 4.5 * minute, calm: true },
  grape: { label: 'Nho', icon: '🍇', seed: 14, sell: 13, grow: 5 * minute, place: 'vine', harvests: 3 },
  passion: { label: 'Chanh dây', icon: '🟣', seed: 18, sell: 18, grow: 7.5 * minute, place: 'vine', harvests: 3 },
  orange: { label: 'Cam', icon: '🍊', seed: 45, sell: 6, grow: 20 * minute, place: 'tree', gives: 4 },
  mango: { label: 'Xoài', icon: '🥭', seed: 60, sell: 8, grow: 20 * minute, place: 'tree', gives: 4 },
};
/** A manured plant sometimes grows one enormous fruit. */
export const giantWorth = 3, giantChance = .14;
const giants = Object.fromEntries(Object.entries(crops).filter(([, { place }]) => place !== 'tree').map(([id, { label, icon, sell }]) => ['giant-' + id, { label: label + ' khổng lồ', icon: '🌟' + icon, sell: sell * giantWorth }]));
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
  coral: { label: 'San hô rụng', icon: '🪸', sell: 2, region: 'reef' },
  pearl: { label: 'Ngọc trai', icon: '🫧', sell: 3, region: 'kelp' },
  oldcoin: { label: 'Đồng tiền cổ', icon: '🪙', sell: 4, region: 'wreck' },
  mountainherb: { label: 'Thảo mộc núi', icon: '🌱', sell: 2, region: 'camp' },
  edelweiss: { label: 'Hoa nhung tuyết', icon: '💮', sell: 2, region: 'spring' },
  quartz: { label: 'Thạch anh', icon: '💠', sell: 3, region: 'cave' },
};
/** Meat from the hunt, one piece for one animal. */
export const meats = Object.fromEntries(Object.entries({ turtle: ['rùa', 3], hedgehog: ['nhím', 4], monkey: ['khỉ', 6], deer: ['nai', 7], boar: ['heo rừng', 10], buffalo: ['trâu', 15], bear: ['gấu', 19], giraffe: ['hươu cao cổ', 20], elephant: ['voi', 26] })
  .map(([kind, [name, sell]]) => ['meat-' + kind, { label: 'Thịt ' + name, icon: '🥩', sell }]));
export const goods = { ...crops, ...finds, ...meats, ...giants };
export const goodsCount = wallet => Object.values(wallet.goods ?? {}).reduce((sum, count) => sum + count, 0);
export const goodsValue = wallet => Object.entries(wallet.goods ?? {}).reduce((sum, [id, count]) => sum + (goods[id]?.sell ?? 0) * count, 0);
/** Every player starts with six beds and may buy three more. Two spots in the orchard come on top. */
export const bedsPerField = 6, mostBeds = 9, spotsPerField = mostBeds + 2;
export const bedPrices = { 6: 60, 7: 90, 8: 130 };
export const tools = { sprinkler: { label: 'Vòi tưới tự động', icon: '⛲', price: 60, hint: 'Tưới một luống mãi mãi' }, scarecrow: { label: 'Bù nhìn', icon: '🎃', price: 35, hint: 'Cả vườn ít sâu hơn' } };
export const isTreeSpot = bed => bed >= mostBeds;
/** Beds that belong to the owner already. */
export const openBed = (beds, bed) => isTreeSpot(bed) || bed < (beds ?? bedsPerField);
export const fits = (crop, bed) => isTreeSpot(bed) === (crops[crop].place === 'tree');
export const reach = 74;
export const wetFor = crop => Math.max(35000, crops[crop].grow * .45);

/** Seeds a bed. `pest` is the share of growth at which a worm turns up, 0 for a lucky plant. */
export const sow = (crop, now, pest = 0, auto = false) => ({ crop, at: now, growth: 0, wetUntil: 0, pest, fed: false, ...(auto ? { auto } : {}) });
/** How likely a worm is. A scarecrow and lavender in a bed next to it keep worms away. */
export function wormChance(farm, bed, scarecrow) {
  const scent = [bed - 1, bed + 1, bed - 3, bed + 3].some(other => other >= 0 && other < mostBeds && (Math.abs(other - bed) === 3 || Math.floor(other / 3) === Math.floor(bed / 3)) && crops[farm[other]?.crop]?.calm);
  return isTreeSpot(bed) ? 0 : .45 * (scarecrow ? .3 : 1) * (scent ? .35 : 1);
}
/** What stays in the bed after picking: nothing, or a plant that bears fruit again. */
export function afterHarvest(bed, now, pest = 0) {
  const { place, harvests = place === 'tree' ? Infinity : 1 } = crops[bed.crop], times = (bed.times ?? 0) + 1;
  return times < harvests ? { ...sow(bed.crop, now, pest, bed.auto), times } : null;
}

/** Growth is worked out from timestamps, so plants keep growing while nobody watches. */
export function bedState(bed, now) {
  if (!bed) return null;
  const { grow, place } = crops[bed.crop], always = bed.auto || place === 'tree';
  const limit = bed.pest ? grow * bed.pest : grow;
  const growth = Math.min(limit, bed.growth + Math.max(0, (always ? now : Math.min(now, bed.wetUntil)) - bed.at));
  const ripe = growth >= grow, worm = Boolean(bed.pest) && growth >= limit;
  return { growth, share: growth / grow, ripe, worm, dry: !ripe && !always && now >= bed.wetUntil, left: grow - growth };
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
export const careLabels = { sow: '🌱 Gieo hạt', open: '🪵 Mở thêm luống', water: '💧 Tưới nước', worm: '🐛 Bắt sâu', harvest: '🧺 Thu hoạch', feed: '💩 Bón phân' };

export function nearestBed(point, limit = reach) {
  let best = null, gap = limit;
  for (let field = 0; field < fields.length; field++) for (let bed = 0; bed < spotsPerField; bed++) {
    const spot = bedOf(field, bed), away = Math.hypot(point.x - spot.x, point.y - spot.y);
    if (away < gap) { gap = away; best = { field, bed, ...spot }; }
  }
  return best;
}
