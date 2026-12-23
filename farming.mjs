import { randomInt } from 'node:crypto';
import { afterHarvest, bedPrices, bedState, crops, finds, fits, giantChance, goods, goodsCount, goodsValue, isTreeSpot, mostBeds, openBed, reach, removeWorm, sow, spotsPerField, tools, water, wormChance } from './public/farm.mjs';
import { nearMarket, spendable } from './public/market.mjs';
import { award } from './economy.mjs';
import { befriend } from './hunting.mjs';
import { discoveries } from './public/notebook.mjs';
import { beastNow } from './public/hunt.mjs';
import { beasts, findAt, findReach, findSpots, herd, petReach } from './public/wild.mjs';
import { bedOf, regionAt, regions } from './public/world.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const manurePrice = 2;
const regionGift = 3, beastGift = 4, giftWait = 45000;
export const put = (wallet, id, count) => { wallet.goods[id] = (wallet.goods[id] ?? 0) + count; };

export const farmView = room => ({
  fields: [...room.players.values()].map(({ id, spawn, wallet }) => ({ id, field: spawn, beds: wallet.farm, open: wallet.beds, sprinklers: wallet.sprinklers, scarecrow: wallet.scarecrow || undefined })),
  taken: Object.fromEntries(room.taken),
});

/** Runs one farm job. Returns { problem } or { notice, work }. Anyone may water and catch worms for a friend. */
export function tend(room, player, { mode, field, bed, crop }, now, chance = () => randomInt(1000) / 1000) {
  if (mode === 'manure') {
    if (spendable(player.wallet) < manurePrice) return { problem: 'Cần ' + manurePrice + ' xu để mua phân bón.' };
    player.wallet.coins -= manurePrice;
    player.wallet.manure++;
    return { notice: 'Đã mua một túi phân bón.' };
  }
  const owner = [...room.players.values()].find(guest => guest.spawn === field);
  if (!owner || !Number.isInteger(bed) || bed < 0 || bed >= spotsPerField) return { problem: 'Luống này chưa có chủ.' };
  const spot = bedOf(field, bed);
  if (gap(player, spot) > reach + 12) return { problem: 'Lại gần luống đất nhé.' };
  const own = owner === player, { wallet } = player, plant = owner.wallet.farm[bed], state = bedState(plant, now);
  const worms = () => chance() < wormChance(wallet.farm, bed, wallet.scarecrow) ? .3 + chance() * .4 : 0;
  const done = (kind, notice) => ({ notice, work: { kind, x: spot.x, y: spot.y, crop: plant?.crop ?? crop }, owner });
  if (mode === 'open') {
    const next = wallet.beds ?? 6;
    if (!own || bed !== next || next >= mostBeds) return { problem: 'Chưa mở được luống này.' };
    if (spendable(wallet) < bedPrices[next]) return { problem: 'Cần ' + bedPrices[next] + ' xu để mở luống này.' };
    wallet.coins -= bedPrices[next];
    wallet.beds = next + 1;
    return done('clear', 'Bạn có ' + wallet.beds + ' luống đất rồi.');
  }
  if (!openBed(owner.wallet.beds, bed)) return { problem: 'Luống này chưa được mở.' };
  if (mode === 'sprinkler') {
    if (!own || isTreeSpot(bed)) return { problem: 'Vòi tưới chỉ đặt ở luống của bạn.' };
    if (wallet.sprinklers.includes(bed)) return { problem: 'Luống này có vòi tưới rồi.' };
    if (spendable(wallet) < tools.sprinkler.price) return { problem: 'Cần ' + tools.sprinkler.price + ' xu để mua vòi tưới.' };
    wallet.coins -= tools.sprinkler.price;
    wallet.sprinklers.push(bed);
    if (plant) { water(plant, now); plant.auto = true; }
    return done('water', '⛲ Luống này từ nay luôn đủ nước.');
  }
  if (mode === 'scarecrow') {
    if (!own) return { problem: 'Đây là vườn của ' + owner.name + '.' };
    if (wallet.scarecrow) return { problem: 'Vườn bạn có bù nhìn rồi.' };
    if (spendable(wallet) < tools.scarecrow.price) return { problem: 'Cần ' + tools.scarecrow.price + ' xu để mua bù nhìn.' };
    wallet.coins -= tools.scarecrow.price;
    wallet.scarecrow = true;
    return done('clear', 'Bù nhìn đã đứng gác, sâu sẽ ít ghé hơn.');
  }
  if (mode === 'sow') {
    if (!own) return { problem: 'Đây là luống của ' + owner.name + '.' };
    if (plant) return { problem: 'Luống này đang có cây.' };
    if (typeof crop !== 'string' || !Object.hasOwn(crops, crop)) return { problem: 'Hạt giống không hợp lệ.' };
    if (!fits(crop, bed)) return { problem: isTreeSpot(bed) ? 'Chỗ này để trồng cây ăn quả.' : 'Cây ăn quả trồng ở vườn cây phía đông nông trại.' };
    if (spendable(wallet) < crops[crop].seed) return { problem: 'Bạn chưa đủ xu mua hạt ' + crops[crop].label.toLowerCase() + '.' };
    wallet.coins -= crops[crop].seed;
    // Older profiles have a shorter list, the gap must stay a list of empty beds.
    while (wallet.farm.length < bed) wallet.farm.push(null);
    wallet.farm[bed] = sow(crop, now, worms(), wallet.sprinklers?.includes(bed));
    return done('sow');
  }
  if (!plant) return { problem: 'Luống này đang trống.' };
  if (mode === 'water') {
    if (state.ripe) return { problem: 'Cây chín rồi, thu hoạch thôi.' };
    if (!state.dry && (plant.auto || isTreeSpot(bed))) return { problem: 'Cây này không cần tưới.' };
    water(plant, now);
    return done('water');
  }
  if (mode === 'worm') {
    if (!state.worm) return { problem: 'Cây này không có sâu.' };
    removeWorm(plant, now);
    return done('worm');
  }
  if (!own) return { problem: 'Đây là luống của ' + owner.name + '.' };
  if (mode === 'feed') {
    if (plant.fed) return { problem: 'Cây này đã được bón phân.' };
    if (state.ripe) return { problem: 'Cây chín rồi, thu hoạch thôi.' };
    if (!wallet.manure) return { problem: 'Bạn chưa có phân bón. Nhặt 💩 trong vườn hoặc mua ở nông trại.' };
    wallet.manure--;
    plant.fed = true;
    if (!isTreeSpot(bed) && chance() < giantChance) plant.big = true;
    return done('feed', 'Bón phân xong, cây sẽ cho gấp đôi quả.');
  }
  if (mode === 'harvest') {
    if (!state.ripe) return { problem: 'Cây chưa chín.' };
    const { gives = 1, icon, label } = crops[plant.crop], count = gives * (plant.fed ? 2 : 1) - (plant.big ? 1 : 0), rest = afterHarvest(plant, now, worms());
    const result = done('harvest', (plant.big ? '🌟 Một ' + icon + ' khổng lồ! ' : '') + 'Thu được ' + count + ' ' + icon + ' ' + label + (rest?.times && crops[plant.crop].harvests ? ' · còn ' + (crops[plant.crop].harvests - rest.times) + ' lứa' : ''));
    put(wallet, plant.crop, count);
    if (plant.big) put(wallet, 'giant-' + plant.crop, 1);
    wallet.farm[bed] = rest;
    return result;
  }
  if (mode === 'clear') {
    wallet.farm[bed] = null;
    return done('clear');
  }
  return { problem: 'Việc này không hợp lệ.' };
}

/** Picks up a forest find or a pile that becomes manure. */
export function pickUp(room, player, { spot, pile }, now) {
  if (typeof pile === 'string') {
    const found = room.garden.piles.get(pile);
    if (!found || gap(player, found) > findReach + 12) return { problem: 'Lại gần hơn một chút nhé.' };
    room.garden.piles.delete(pile);
    player.wallet.manure++;
    return { notice: 'Nhặt được một túi phân bón 💩', work: { kind: 'pick', x: found.x, y: found.y } };
  }
  if (!Number.isInteger(spot) || !findSpots[spot] || gap(player, findSpots[spot]) > findReach + 12) return { problem: 'Lại gần hơn một chút nhé.' };
  const { cycle, kind } = findAt(spot, now);
  if (room.taken.get(spot) === cycle) return { problem: 'Có người vừa nhặt mất rồi.' };
  room.taken.set(spot, cycle);
  put(player.wallet, kind, 1);
  return { notice: 'Nhặt được ' + goods[kind].icon + ' ' + goods[kind].label, work: { kind: 'pick', x: findSpots[spot].x, y: findSpots[spot].y } };
}

/** Writes something new into the notebook. Returns what the player gets for it as words, or nothing when it was known. */
export function discover(wallet, id, reward) {
  if (wallet.found.includes(id)) return '';
  wallet.found.push(id);
  wallet.coins += reward;
  const whole = discoveries.every(entry => wallet.found.includes(entry)) && award(wallet, 'explorer');
  return '+' + reward + ' xu' + (whole ? ' · 📖 Đủ Sổ khám phá! Nhận ' + whole.icon + ' ' + whole.label : '');
}

export function meetBeast(player, { beast, food }, now, hunt) {
  const index = herd.findIndex(({ id }) => id === beast);
  const spot = index >= 0 && beastNow(index, now, hunt?.beasts[beast]);
  if (!spot || spot.gone || gap(player, spot) > petReach + 45) return { problem: 'Lại gần bạn thú hơn nhé.' };
  const { kind } = herd[index], { label, icon, likes, region } = beasts[kind], { wallet } = player;
  const first = discover(wallet, kind, beastGift);
  const greeting = first ? 'Bạn mới quen: ' + icon + ' ' + label + ' · ' + first : undefined;
  if (!food) return { notice: greeting, act: 'pet', index };
  if (!wallet.goods[likes]) return { problem: label + ' thích ' + goods[likes].icon + ' ' + goods[likes].label + '. Bạn chưa có món này.' };
  player.gifts ??= {};
  if (now < (player.gifts[beast] ?? 0)) return { problem: label + ' đang no, lát nữa cho ăn tiếp nhé.' };
  player.gifts[beast] = now + giftWait;
  wallet.goods[likes]--;
  // A fed animal always gives back more than the food would have sold for.
  const treasure = Object.keys(finds).find(id => finds[id].region === region), count = Math.ceil((goods[likes].sell + 4) / finds[treasure].sell);
  put(wallet, treasure, count);
  if (hunt) befriend(hunt, beast, now);
  return { notice: icon + ' ' + label + ' tặng bạn ' + count + ' ' + goods[treasure].icon + ' ' + goods[treasure].label, act: 'feed', index };
}

/** First visit to a region. */
export function explore(player) {
  const region = regionAt(player);
  if (player.region === region) return;
  player.region = region;
  if (region === 'village') return;
  const reward = discover(player.wallet, region, regionGift);
  if (reward) return 'Khám phá ' + regions[region].icon + ' ' + regions[region].label + ' · ' + reward;
}

export function sellGoods(player) {
  if (!nearMarket(player)) return { problem: 'Hãy mang giỏ đến quầy nhé.' };
  const count = goodsCount(player.wallet), earned = goodsValue(player.wallet);
  if (!count) return { problem: 'Giỏ đang trống.' };
  player.wallet.goods = {};
  player.wallet.coins += earned;
  return { notice: 'Bán ' + count + ' món trong giỏ được ' + earned + ' xu.' };
}
