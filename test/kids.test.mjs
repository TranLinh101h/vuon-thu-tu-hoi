import assert from 'node:assert/strict';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { accounts } from '../economy.mjs';
import { bear, bringKids, helpOut, kidEvent, kidsView, takeKids } from '../family.mjs';
import { createGarden, sellChild } from '../garden.mjs';
import { bedState, sow } from '../public/farm.mjs';
import { hauntIds, haunts, isBusy, kickFar, kidAt, kidReach, outing, placeOf, plays, wayBetween } from '../public/kids.mjs';
import { market } from '../public/market.mjs';
import { canMove, fields, inSea, loveHouse, zoneOf } from '../public/world.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const parent = (id, spawn) => ({ id, spawn, animal: 'cat', x: 0, y: 0, socket: {}, wallet: { coins: 0, kids: [], farm: Array(11).fill(null) } });
const child = (more = {}) => ({ id: 'baby', start: 0, born: 0, field: 2, ...more });

test('a child waves at the door, then plays at every place in turn, on free ground and without a jump', () => {
  const kid = child(), seen = new Set(), kinds = new Set();
  const first = kidAt(kid, 1000);
  assert.ok(gap(first, { x: loveHouse.x, y: loveHouse.doorY }) < 20 && first.act === 'wave');
  let last = first, doors = 0;
  for (let time = 0; time < outing * hauntIds.length; time += 250) {
    const now = kidAt(kid, time);
    assert.ok(canMove(now.x, now.y), [now.haunt.label, now.x, now.y].join());
    if (zoneOf(now) !== zoneOf(last)) doors++; else assert.ok(gap(now, last) < 42, time + ': ' + gap(now, last));
    if (!now.away) { seen.add(now.haunt); kinds.add(zoneOf(now)); if (now.act === 'swim') assert.ok(inSea(now)); }
    last = now;
  }
  assert.equal(seen.size, hauntIds.length);
  assert.deepEqual([...kinds].sort(), ['deep', 'land', 'peak']);
  assert.ok(doors >= 3 && doors <= 4, 'only through the gate and the diving spot');
});

test('children never grow up: the same plan goes on after a year', () => {
  const kid = child({ born: 0 }), later = 365 * 86400000, now = kidAt(kid, later);
  assert.ok(canMove(now.x, now.y));
  assert.ok(!Object.keys(now).some(key => /age|size|grow/i.test(key)));
  // Everybody who asks gets the same answer, also with a fresh copy.
  assert.deepEqual({ ...now }, { ...kidAt({ ...kid }, later) });
});

test('every place has room to play and a way to every other', () => {
  const keys = [...hauntIds.filter(id => id !== 'farm'), ...fields.map((_, field) => 'farm' + field)];
  for (const key of keys) {
    const { hub, spots } = placeOf(key);
    assert.ok(canMove(hub.x, hub.y) && spots.length >= 3, key);
    for (const spot of spots) assert.ok(canMove(spot.x, spot.y));
    const way = wayBetween('home', key);
    assert.ok(way.long > 0 && gap(way.points.at(-1), hub) < 1);
    // More than two points: a straight line through the woods would mean that no way was found.
    if (way.long > 900) assert.ok(way.points.length > 2, key);
  }
});

test('brothers and sisters go to different places', () => {
  const garden = createGarden(), a = parent('a', 0), b = parent('b', 1);
  let id = 0;
  for (let i = 0; i < 10; i++) assert.ok(bear(garden, [a, b], 1000, () => 'kid-' + ++id));
  assert.equal(bear(garden, [a, b], 1000, () => 'more'), null);
  const kids = [...garden.children.values()];
  assert.equal(new Set(kids.map(({ start }) => start)).size, 10);
  assert.equal(new Set(kids.map(({ name }) => name)).size, 10);
  assert.equal(new Set(kids.map(kid => kidAt(kid, 1000 + outing * .6).haunt)).size, 10);
});

test('hug, smack and kick: only close by, one after the other, and the child goes on where it was', () => {
  for (const mode of Object.keys(plays)) {
    const garden = createGarden(), a = parent('a', 0), b = parent('b', 1), kid = bear(garden, [a, b], 0, () => 'kid-' + mode), time = outing * .7, before = kidAt(kid, time);
    assert.ok(kidEvent(garden, a, { kid: kid.id, mode }, time).problem, 'too far');
    Object.assign(a, { x: before.x + 40, y: before.y });
    assert.ok(kidEvent(garden, a, { kid: kid.id, mode: 'toString' }, time).problem);
    assert.ok(kidEvent(garden, { ...a, ride: 'red' }, { kid: kid.id, mode }, time).problem);
    const { busy } = kidEvent(garden, a, { kid: kid.id, mode }, time), { lasts } = plays[mode];
    assert.equal(busy, plays[mode].busy);
    assert.ok(isBusy(kid, time + 10) && kidEvent(garden, a, { kid: kid.id, mode }, time + 10).problem);
    let far = 0, high = 0, last = kidAt(kid, time);
    for (let t = 0; t <= lasts; t += 40) { const now = kidAt(kid, time + t); assert.ok(gap(now, last) < 40, mode + t); assert.ok(canMove(now.x, now.y) || mode === 'hug'); far = Math.max(far, gap(now, before)); high = Math.max(high, now.high); last = now; }
    assert.ok(gap(kidAt(kid, time + lasts + 1), before) < 2, mode);
    if (mode === 'kick') { assert.ok(far > 120 && far <= kickFar + 1, 'flies ' + far); assert.ok(high > .8); }
    if (mode === 'hug') assert.ok(high > .3 && far < kidReach);
    assert.ok(!isBusy(kid, time + lasts));
  }
});

test('children on the farm water thirsty beds of their parents and pick off worms', () => {
  const garden = createGarden(), a = parent('a', 3), b = parent('b', 1), start = hauntIds.indexOf('farm');
  a.wallet.farm = Array.from({ length: 11 }, () => sow('corn', 0));
  a.wallet.kids = [{ id: 'gardener', animal: 'fox', name: 'Na', born: 0, start }];
  bringKids(garden, a);
  const players = new Map([['a', a], ['b', b]]), dry = time => a.wallet.farm.slice(0, 6).filter(plant => { const state = bedState(plant, time); return state.dry || state.worm; }).length;
  let helped = 0;
  for (let time = 0; time < outing; time += 2000) helped += helpOut(garden, players, time).size;
  assert.ok(helped >= 4, 'helped ' + helped);
  assert.ok(dry(outing) < 6);
});

test('a family is kept in both profiles, comes back with either parent and leaves both when sent away', async () => {
  const file = join(await mkdtemp(join(tmpdir(), 'vuon-')), 'accounts.json'), bank = accounts(file), keys = [bank.get().key, bank.get().key];
  const players = keys.map((key, i) => ({ id: 'p' + i, spawn: i, animal: 'duck', x: market.x, y: market.y, wallet: bank.get(key).wallet })), garden = createGarden();
  const kid = bear(garden, players, Date.now(), () => 'baby');
  bank.save();
  const stored = JSON.parse(await readFile(file, 'utf8'));
  for (const key of keys) {
    assert.deepEqual(Object.keys(stored[key].kids[0]).sort(), ['animal', 'born', 'id', 'name', 'start']);
    // A profile code works like a password, so the family must not give it away.
    for (const other of keys) assert.ok(!JSON.stringify(stored[key]).includes(other));
    assert.ok(!JSON.stringify(kidsView(garden)).includes(key));
  }
  assert.ok(takeKids(garden, 'p0') && garden.children.size === 1);
  assert.ok(takeKids(garden, 'p1') && garden.children.size === 0);
  assert.ok(!takeKids(garden, 'p1'));
  const evening = createGarden();
  assert.ok(bringKids(evening, { ...players[1], id: 'again' }));
  assert.deepEqual(kidsView(evening)[0].parents, ['again']);
  assert.equal(kidsView(evening)[0].born, kid.born);
  assert.equal(sellChild(evening, { ...players[1], id: 'again' }, 'baby'), undefined);
  bank.dropKid('baby');
  assert.deepEqual(keys.map(key => bank.get(key).wallet.kids.length), [0, 0]);
});
