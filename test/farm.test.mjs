import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { accounts } from '../economy.mjs';
import { bedState, crops, goods, nextCare, sow, water, wetFor, wormChance } from '../public/farm.mjs';
import { deliver, ordersOf } from '../public/orders.mjs';
import { beastAt, findAt, findSpots, herd } from '../public/wild.mjs';
import { bedOf, bounds, canMove, fields, gates, move, regions, woods, zoneOf } from '../public/world.mjs';
import { below } from '../public/deep.mjs';
import { arrival } from '../public/peak.mjs';
import { straighten, walkRoute } from '../public/route.mjs';
import { market, slots, wardrobe } from '../public/market.mjs';
import { explore, farmView, meetBeast, pickUp, sellGoods, tend } from '../farming.mjs';
import { createGarden } from '../garden.mjs';

const guest = (id, spawn, spot = bedOf(spawn, 0), coins = 30) => ({ id, spawn, name: id, x: spot.x, y: spot.y,
  wallet: { coins, owned: [], outfit: {}, hand: null, bucket: [], escrow: 0, goods: {}, farm: Array(6).fill(null), manure: 0, found: [] } });
const yard = (...players) => ({ players: new Map(players.map(player => [player.id, player])), taken: new Map(), garden: createGarden() });

test('plants grow only while the soil is wet and stop for a worm', () => {
  const bed = sow('tomato', 0, .5), { grow } = crops.tomato;
  assert.equal(bedState(bed, 1e9).growth, 0);
  assert.equal(nextCare(bed, 0, true), 'water');
  water(bed, 0);
  assert.equal(bedState(bed, 10000).growth, 10000);
  assert.equal(bedState(bed, 1e9).growth, wetFor('tomato'));
  water(bed, wetFor('tomato'));
  const later = bedState(bed, 1e9);
  assert.ok(later.worm && !later.ripe && later.growth === grow / 2);
  assert.equal(nextCare(bed, 1e9, false), 'worm');
});

test('sowing, caring, harvesting and selling moves coins and goods exactly once', () => {
  const owner = guest('a', 1), friend = guest('b', 2, bedOf(1, 0)), room = yard(owner, friend);
  assert.ok(tend(room, friend, { mode: 'sow', field: 1, bed: 0, crop: 'corn' }, 0).problem);
  assert.ok(tend(room, owner, { mode: 'sow', field: 1, bed: 0, crop: '__proto__' }, 0).problem);
  assert.ok(tend(room, owner, { mode: 'sow', field: 1, bed: 5.5, crop: 'corn' }, 0).problem);
  assert.equal(tend(room, owner, { mode: 'sow', field: 1, bed: 0, crop: 'corn' }, 0, () => .1).work.kind, 'sow');
  assert.equal(owner.wallet.coins, 26);
  assert.ok(tend(room, owner, { mode: 'sow', field: 1, bed: 0, crop: 'corn' }, 0).problem);
  assert.ok(tend(room, owner, { mode: 'harvest', field: 1, bed: 0 }, 0).problem);
  owner.wallet.manure = 1;
  assert.equal(tend(room, owner, { mode: 'feed', field: 1, bed: 0 }, 0, () => .9).work.kind, 'feed');
  assert.ok(tend(room, owner, { mode: 'feed', field: 1, bed: 0 }, 0).problem);
  let now = 0;
  for (let i = 0; i < 9 && !bedState(owner.wallet.farm[0], now).ripe; i++) {
    const { worm } = bedState(owner.wallet.farm[0], now);
    if (worm) assert.equal(tend(room, friend, { mode: 'worm', field: 1, bed: 0 }, now).work.kind, 'worm');
    assert.equal(tend(room, friend, { mode: 'water', field: 1, bed: 0 }, now).work.kind, 'water');
    now += wetFor('corn');
  }
  assert.ok(tend(room, friend, { mode: 'harvest', field: 1, bed: 0 }, now).problem);
  assert.ok(tend(room, owner, { mode: 'harvest', field: 1, bed: 0 }, now).notice);
  assert.equal(owner.wallet.goods.corn, 2);
  assert.ok(tend(room, owner, { mode: 'harvest', field: 1, bed: 0 }, now).problem);
  assert.ok(sellGoods(owner).problem);
  Object.assign(owner, { x: market.x, y: market.y });
  sellGoods(owner);
  assert.equal(owner.wallet.coins, 26 + 22);
  assert.ok(sellGoods(owner).problem);
  assert.equal(farmView(room).fields.length, 2);
});

test('farm work needs the player to stand next to the bed', () => {
  const owner = guest('a', 0, { x: 450, y: 280 }), room = yard(owner);
  assert.ok(tend(room, owner, { mode: 'sow', field: 0, bed: 0, crop: 'corn' }, 0).problem);
  assert.ok(tend(room, owner, { mode: 'water', field: 4, bed: 0 }, 0).problem);
});

test('finds are taken once per cycle and piles turn into manure', () => {
  const a = guest('a', 0, findSpots[3]), room = yard(a), { kind, cycle } = findAt(3, 5000);
  assert.ok(pickUp(room, a, { spot: 3 }, 5000).notice);
  assert.equal(a.wallet.goods[kind], 1);
  assert.ok(pickUp(room, a, { spot: 3 }, 5001).problem);
  assert.ok(findAt(3, 5000 + 150000).cycle > cycle);
  assert.ok(pickUp(room, a, { spot: 3 }, 155000).notice);
  room.garden.piles.set('p', { id: 'p', x: a.x, y: a.y, until: 9e9 });
  pickUp(room, a, { pile: 'p' }, 1);
  assert.equal(a.wallet.manure, 1);
  assert.ok(pickUp(room, a, { pile: 'p' }, 1).problem);
});

test('meeting and feeding wild animals rewards once', () => {
  const now = 1e12, a = guest('a', 0, beastAt(0, now));
  meetBeast(a, { beast: herd[0].id }, now);
  meetBeast(a, { beast: herd[0].id }, now);
  assert.equal(a.wallet.coins, 34);
  assert.ok(meetBeast(a, { beast: herd[0].id, food: true }, now).problem);
  a.wallet.goods.carrot = 2;
  assert.ok(meetBeast(a, { beast: herd[0].id, food: true }, now).notice);
  assert.equal(a.wallet.goods.carrot, 1);
  assert.ok(meetBeast(a, { beast: herd[0].id, food: true }, now + 1).problem);
  Object.assign(a, { x: 450, y: 280 });
  assert.ok(meetBeast(a, { beast: herd[0].id }, now).problem);
  Object.assign(a, regions.pine);
  assert.match(explore(a), /Rừng Thông/);
  a.region = 'village';
  assert.equal(explore(a), undefined);
});

test('wild animals walk smoothly and stay inside their clearing', () => {
  for (let index = 0; index < herd.length; index++) {
    const home = regions[herd[index].region];
    let last = beastAt(index, 1e12);
    for (let time = 100; time < 60000; time += 100) {
      const next = beastAt(index, 1e12 + time);
      assert.ok(Math.hypot(next.x - last.x, next.y - last.y) < 16, herd[index].id);
      assert.ok(Math.hypot(next.x - home.x, next.y - home.y) <= home.r);
      last = next;
    }
  }
});

test('every place, bed and find can be reached from the village, or from where a dive or a climb begins', () => {
  const starts = { land: { x: 410, y: 363 }, deep: below({ x: 712, y: 2010 }), peak: arrival };
  const spots = [...Object.values(regions), ...findSpots, ...fields.flatMap((_, field) => [0, 5].map(bed => bedOf(field, bed)))];
  for (const spot of spots) {
    const start = starts[zoneOf(spot)], route = walkRoute(start, spot, 48);
    assert.ok(route, spot.x + ',' + spot.y);
    straighten(start, route);
  }
  assert.ok(woods.length > 250);
});

test('the fence only opens at the gates and the land has an edge', () => {
  assert.ok(canMove(gates.top, 28) && canMove(28, gates.left) && canMove(872, gates.right) && canMove(gates.bottom, 532));
  assert.ok(!canMove(300, 28) && !canMove(28, 100) && !canMove(872, 100) && !canMove(300, 532));
  assert.equal(move({ x: bounds.left + 15, y: 0 }, -1, 0, 1).x, bounds.left + 15);
});

test('every wardrobe item has a slot, a price and a picture', () => {
  for (const [id, item] of Object.entries(wardrobe)) assert.ok(slots[item.slot] && item.price > 0 && item.icon && item.label, id);
});

test('older profiles keep their belongings and gain the farm fields', async () => {
  const file = join(await mkdtemp(join(tmpdir(), 'vuon-')), 'accounts.json');
  await writeFile(file, JSON.stringify({ old: { coins: 9, owned: ['beret'], outfit: { hat: 'beret' }, hand: null, bucket: [], escrow: 0 } }));
  const bank = accounts(file), { wallet } = bank.get('old');
  assert.deepEqual([wallet.coins, wallet.outfit.hat, wallet.farm.length, wallet.manure, wallet.goods, wallet.found], [9, 'beret', 6, 0, {}, []]);
  wallet.goods.corn = 2;
  bank.save();
  assert.equal(JSON.parse(await readFile(file, 'utf8')).old.goods.corn, 2);
});

test('trellis plants bear three times and trees for good, giant fruit comes on top', () => {
  const owner = guest('a', 1, bedOf(1, 0), 500), room = yard(owner), { farm } = owner.wallet;
  assert.ok(tend(room, owner, { mode: 'sow', field: 1, bed: 0, crop: 'orange' }, 0).problem);
  tend(room, owner, { mode: 'sow', field: 1, bed: 0, crop: 'grape' }, 0, () => .9);
  let now = 0;
  for (let round = 1; round <= 3; round++) {
    while (!bedState(farm[0], now).ripe) { water(farm[0], now); now += 60000; }
    assert.ok(tend(room, owner, { mode: 'harvest', field: 1, bed: 0 }, now, () => .9).notice);
    assert.equal(owner.wallet.goods.grape, round);
  }
  assert.equal(farm[0], null);
  Object.assign(owner, bedOf(1, 9));
  assert.ok(tend(room, owner, { mode: 'sow', field: 1, bed: 9, crop: 'carrot' }, now).problem);
  tend(room, owner, { mode: 'sow', field: 1, bed: 9, crop: 'mango' }, now);
  assert.ok(farm.slice(0, 9).every(bed => bed === null), 'the gap stays a list of empty beds');
  assert.equal(nextCare(farm[9], now, true), null, 'trees never need water');
  for (let round = 1; round <= 4; round++) { now += crops.mango.grow; tend(room, owner, { mode: 'harvest', field: 1, bed: 9 }, now); assert.equal(owner.wallet.goods.mango, round * 4); }
  assert.ok(JSON.parse(JSON.stringify(farm))[9].times === 4);
  Object.assign(owner, bedOf(1, 1));
  owner.wallet.manure = 1;
  tend(room, owner, { mode: 'sow', field: 1, bed: 1, crop: 'pumpkin' }, now, () => .9);
  tend(room, owner, { mode: 'feed', field: 1, bed: 1 }, now, () => 0);
  farm[1].growth = 1e9;
  tend(room, owner, { mode: 'harvest', field: 1, bed: 1 }, now);
  assert.deepEqual([owner.wallet.goods.pumpkin, owner.wallet.goods['giant-pumpkin']], [1, 1]);
  assert.equal(goods['giant-pumpkin'].sell, crops.pumpkin.sell * 3);
});

test('more beds, sprinklers, scarecrows and lavender make farming easier', () => {
  const owner = guest('a', 1, bedOf(1, 6), 400), room = yard(owner), { wallet } = owner;
  Object.assign(wallet, { beds: 6, sprinklers: [], scarecrow: false });
  assert.ok(tend(room, owner, { mode: 'sow', field: 1, bed: 6, crop: 'corn' }, 0).problem);
  assert.ok(tend(room, owner, { mode: 'open', field: 1, bed: 7 }, 0).problem);
  assert.ok(tend(room, owner, { mode: 'open', field: 1, bed: 6 }, 0).notice);
  assert.deepEqual([wallet.beds, wallet.coins], [7, 340]);
  tend(room, owner, { mode: 'sprinkler', field: 1, bed: 6 }, 0);
  assert.ok(tend(room, owner, { mode: 'sprinkler', field: 1, bed: 6 }, 0).problem);
  tend(room, owner, { mode: 'sow', field: 1, bed: 6, crop: 'corn' }, 0, () => .9);
  assert.ok(bedState(wallet.farm[6], crops.corn.grow).ripe, 'grows without watering');
  assert.equal(wormChance([], 4, false), .45);
  assert.ok(wormChance([], 4, true) < .2);
  const beside = Array(9).fill(null); beside[4] = sow('lavender', 0);
  assert.ok(wormChance(beside, 5, false) < .2 && wormChance(beside, 1, false) < .2);
  assert.equal(wormChance(beside, 0, false), .45);
  const edge = Array(9).fill(null); edge[3] = sow('lavender', 0);
  assert.equal(wormChance(edge, 2, false), .45, 'the end of one row is not next to the start of the next');
});

test('orders of the day take the goods once and pay more than the market', () => {
  for (let day = 20000; day < 20060; day++) for (const { items, value, reward } of ordersOf(day)) {
    assert.ok(reward > value && reward < value * 2.2 && items.every(({ count }) => count > 0));
  }
  const [order, second] = ordersOf(20000), wallet = { coins: 0, goods: Object.fromEntries(order.items.map(({ id, count }) => [id, count + 1])), bucket: [], hand: null, orders: { day: 0, done: [] } };
  assert.equal(deliver(wallet, 20000, 1), false);
  assert.ok(deliver(wallet, 20000, 0));
  assert.equal(deliver(wallet, 20000, 0), false);
  assert.equal(wallet.coins, order.reward);
  assert.ok(order.items.every(({ id }) => wallet.goods[id] === 1));
  const { fish, count } = second.items.find(item => item.fish);
  for (const { id, count: many } of second.items) if (id) wallet.goods[id] = many;
  wallet.bucket = Array.from({ length: count }, () => ({ category: 'fish', label: fish, price: 1 }));
  assert.ok(deliver(wallet, 20000, 1));
  assert.equal(wallet.bucket.length, 0);
});
