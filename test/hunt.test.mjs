import assert from 'node:assert/strict';
import test from 'node:test';
import { accounts } from '../economy.mjs';
import { meetBeast, sellGoods } from '../farming.mjs';
import { createGarden } from '../garden.mjs';
import { createHunt, huntEvent, huntView, lastOfKind, updateHunt } from '../hunting.mjs';
import { goods, meats } from '../public/farm.mjs';
import { arrowTime, backAfter, beastNow, bowPrice, canHunt, escape, firstHit, firstRight, friendTime, reload, steady, toughness } from '../public/hunt.mjs';
import { market } from '../public/market.mjs';
import { beastAt, beasts, herd } from '../public/wild.mjs';
import { canMove, hut, regions } from '../public/world.mjs';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const guest = (id, spot, more) => ({ id, name: id, x: spot.x, y: spot.y, facing: 1, socket: {}, bow: true, input: { x: 0, y: 0, sequence: 0, at: 0 }, wallet: { coins: 60, goods: {}, found: [], owned: [], outfit: {}, bow: true, arrows: 50, ...more } });
const space = (...players) => ({ players: new Map(players.map(player => [player.id, player])), garden: createGarden(), tables: {}, hunt: createHunt() });
const base = 1e12;
/** Waits for a clear line, stands next to an animal and shoots at it. */
function shoot(room, player, index, now) {
  const { id } = herd[index], states = room.hunt.beasts;
  for (let at = now; at < now + 9000; at += 100) {
    const spot = beastNow(index, at, states[id]), from = { x: spot.x - 60, y: spot.y }, way = steady(from, { x: 1, y: 0 }, at, states);
    if (spot.gone || firstHit(from, way, at, states)?.index !== index) continue;
    Object.assign(player, from, { bow: true });
    return huntEvent(room, player, { mode: 'shoot', ...way, at }, at);
  }
  assert.fail('no clear line to ' + id);
}
const first = kind => herd.findIndex(beast => beast.kind === kind);

test('every animal can be hunted and its meat has a price', () => {
  for (const kind of Object.keys(beasts)) assert.ok(toughness[kind] > 0 && backAfter[kind] > 60000 && meats['meat-' + kind].sell > toughness[kind], kind);
  assert.ok(goods['meat-bear'].sell > goods['meat-turtle'].sell);
  assert.ok(canMove(hut.x, hut.y) && !canMove((hut.wall[0] + hut.wall[2]) / 2, hut.wall[3]));
  assert.ok(canHunt(regions.pine) && !canHunt(regions.village) && !canHunt(regions.park) && !canHunt(regions.beach));
});

test('bow and arrows are sold at the hut only', () => {
  const a = guest('a', regions.pine, { bow: false, arrows: 0, coins: 28 }), room = space(a);
  a.bow = false;
  assert.ok(huntEvent(room, a, { mode: 'bow' }, base).problem);
  Object.assign(a, hut);
  assert.ok(huntEvent(room, a, { mode: 'hold' }, base).problem);
  assert.ok(huntEvent(room, a, { mode: 'bow' }, base).save);
  assert.ok(huntEvent(room, a, { mode: 'bow' }, base).problem);
  assert.equal(a.wallet.coins, 28 - bowPrice);
  for (const count of [0, -5, 1.5, '3', 21]) assert.ok(huntEvent(room, a, { mode: 'arrows', count }, base).problem);
  assert.ok(huntEvent(room, a, { mode: 'arrows', count: 4 }, base).problem);
  huntEvent(room, a, { mode: 'arrows', count: 3 }, base);
  assert.deepEqual([a.wallet.coins, a.wallet.arrows], [0, 3]);
});

test('a hit animal runs off without a jump and stays in its clearing', () => {
  for (let index = 0; index < herd.length; index++) {
    const start = base + index * 777, spot = beastAt(index, start), home = regions[herd[index].region], flee = escape(index, { x: spot.x - 50, y: spot.y }, spot, start);
    let last = beastNow(index, start - 40, { flee });
    for (let time = start; time < flee.back + 400; time += 40) {
      const now = beastNow(index, time, { flee });
      assert.ok(Math.hypot(now.x - last.x, now.y - last.y) < 16, herd[index].id + ' jumps');
      assert.ok(Math.hypot(now.x - home.x, now.y - home.y) < home.r + 12);
      last = now;
    }
    assert.ok(Math.hypot(flee.to.x - spot.x, flee.to.y - spot.y) > 60, 'did not run');
  }
});

test('enough arrows turn an animal into meat, the last shooter has the first right to it', () => {
  const a = guest('a', { x: 0, y: 0 }), b = guest('b', { x: 0, y: 0 }), room = space(a, b), index = first('deer');
  let now = base;
  assert.ok(shoot(room, a, index, now).shot.hits === 1);
  assert.deepEqual(huntEvent(room, a, { mode: 'shoot', x: 1, y: 0, at: a.shotAt }, a.shotAt + reload - 1), {}, 'too fast');
  assert.ok(updateHunt(room, now) && !updateHunt(room, now));
  const { shot } = shoot(room, b, index, now += 10000);
  assert.ok(shot.down);
  const [meat] = huntView(room.hunt).meat;
  now = meat.born + 10;
  assert.ok(beastNow(index, now, room.hunt.beasts[herd[index].id]).gone);
  assert.ok(meetBeast(Object.assign(a, { x: shot.x, y: shot.y }), { beast: herd[index].id }, now, room.hunt).problem);
  assert.match(huntEvent(room, a, { mode: 'take', meat: meat.id }, now).problem, /đợi/);
  Object.assign(a, { x: shot.x + 300 });
  assert.ok(huntEvent(room, a, { mode: 'take', meat: meat.id }, now + firstRight).problem);
  Object.assign(a, { x: shot.x });
  assert.ok(huntEvent(room, a, { mode: 'take', meat: meat.id }, now + firstRight).save);
  assert.ok(huntEvent(room, b, { mode: 'take', meat: meat.id }, now + firstRight).problem);
  assert.ok(huntEvent(room, b, { mode: 'take', meat: '__proto__' }, now).problem);
  Object.assign(a, market);
  const coins = a.wallet.coins;
  sellGoods(a);
  assert.equal(a.wallet.coins, coins + goods['meat-deer'].sell);
  assert.ok(!beastNow(index, meat.born + backAfter.deer + 1, room.hunt.beasts[herd[index].id]).gone);
});

test('one of every kind stays, a fed friend is safe', () => {
  const a = guest('a', { x: 0, y: 0 }), b = guest('b', { x: 0, y: 0 }), room = space(a, b), turtle = first('turtle');
  let now = base;
  assert.ok(shoot(room, a, turtle, now).shot.down);
  const { arrows } = a.wallet, spared = shoot(room, a, turtle + 1, now += 10000);
  assert.ok(spared.shot.safe && spared.notice && lastOfKind(room.hunt, turtle + 1, now));
  assert.equal(a.wallet.arrows, arrows, 'the arrow comes back');
  const bear = first('bear');
  assert.ok(!lastOfKind(room.hunt, bear, now));
  for (let i = 0; i < toughness.bear; i++) shoot(room, a, bear, now += 10000);
  assert.ok(room.hunt.beasts[herd[bear].id].back > now);
  const boar = first('boar'), spot = beastAt(boar, now += 10000);
  Object.assign(b, spot, { wallet: { ...b.wallet, goods: { pumpkin: 1 }, found: ['boar'] } });
  assert.ok(meetBeast(b, { beast: herd[boar].id, food: true }, now, room.hunt).notice);
  assert.ok(shoot(room, a, boar, now + 1000).shot.safe);
  assert.ok(shoot(room, a, boar, now + friendTime + 1).shot.hits);
});

test('bad shots are refused and the bow is lowered outside the forest', () => {
  const a = guest('a', regions.pine), room = space(a);
  for (const way of [{ x: NaN, y: 1 }, { x: 0, y: 0 }, { x: 9, y: 9 }, { x: '1', y: 0 }]) assert.ok(huntEvent(room, a, { mode: 'shoot', ...way, at: base }, base).problem);
  a.wallet.arrows = 0;
  assert.match(huntEvent(room, a, { mode: 'shoot', x: 1, y: 0 }, base).problem, /Hết/);
  Object.assign(a, { x: 450, y: 300 });
  assert.ok(huntEvent(room, a, { mode: 'shoot', x: 1, y: 0 }, base).problem);
  updateHunt(room, base); assert.equal(a.bow, false);
  assert.ok(arrowTime(400) < 600);
});

test('a profile from before the hunt keeps everything and gains an empty quiver', t => {
  const folder = mkdtempSync(join(tmpdir(), 'vuon-')); t.after(() => rmSync(folder, { recursive: true }));
  const file = join(folder, 'accounts.json'), old = { coins: 77, owned: ['frog'], outfit: { hat: 'frog' }, hand: null, bucket: [{ label: 'cá rô' }], escrow: 0 };
  writeFileSync(file, JSON.stringify({ abc: old }));
  const { wallet } = accounts(file).get('abc');
  for (const [key, value] of Object.entries(old)) assert.deepEqual(wallet[key], value);
  assert.deepEqual([wallet.bow, wallet.arrows, wallet.bikes, wallet.bike, wallet.goods], [false, 0, [], null, {}]);
});
