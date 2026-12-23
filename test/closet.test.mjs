import assert from 'node:assert/strict';
import test from 'node:test';
import { accounts, award, dye, keepLook, wear, wearLook, wearSet } from '../economy.mjs';
import { dyes, dyeSlots, looksKept, outfitOf, prizes, setPrice, sets, slots, wardrobe } from '../public/market.mjs';
import { backs, faces, hats } from '../src3d/costumes.mjs';
import { buddies, cuts, shoes } from '../src3d/costumes-new.mjs';
import { dyed, fabric } from '../src3d/materials.mjs';

const rich = () => accounts().get();
const guest = coins => { const { wallet } = rich(); wallet.coins = coins; return wallet; };

test('every item of the wardrobe can be seen on the animal', () => {
  const made = { hat: hats, eyes: faces, back: backs, shoes, friend: buddies };
  for (const [id, { slot, color, label }] of Object.entries(wardrobe)) {
    if (made[slot]) assert.ok(made[slot][id], id + ' has no model');
    else assert.ok(color && (fabric[id] !== undefined || cuts[id]), id + ' has no fabric');
    assert.ok(label.length < 26, label);
  }
  for (const kind of [hats, faces, backs, shoes, buddies]) for (const id of Object.keys(kind)) assert.ok(wardrobe[id], id + ' is not for sale');
  assert.ok(Object.keys(wardrobe).length >= 90);
  assert.equal(new Set(Object.values(wardrobe).map(({ label }) => label)).size, Object.keys(wardrobe).length);
});

test('no item is so detailed that a crowd in full outfit would slow the game down', () => {
  const size = pieces => pieces.reduce((sum, [shape]) => sum + (shape.index ?? shape.attributes.position).count / 3, 0);
  const whole = make => typeof make === 'function' ? size(make()) : (make.pieces ? size(make.pieces()) : 0) + (make.moving ?? []).reduce((sum, part) => sum + size(part.pieces()), 0);
  for (const kind of [hats, faces, backs, shoes, cuts, buddies]) for (const [id, make] of Object.entries(kind)) assert.ok(whole(make) <= 3300, id + ' ' + whole(make));
});

test('sets hold one item for each slot, all of them for sale, and charge only for what is missing', () => {
  for (const [id, { items }] of Object.entries(sets)) {
    assert.equal(new Set(items.map(item => wardrobe[item].slot)).size, items.length, id);
    assert.ok(items.every(item => !wardrobe[item].prize && slots[wardrobe[item].slot]), id);
  }
  const wallet = guest(200), full = setPrice('diver', []);
  assert.equal(wear(wallet, 'tank'), undefined);
  assert.equal(wear(wallet, 'crab'), undefined);
  assert.equal(wearSet(wallet, 'diver'), undefined);
  assert.equal(wallet.coins, 200 - full - wardrobe.crab.price);
  assert.equal(wallet.outfit.friend, undefined);
  assert.equal(new Set(wallet.owned).size, wallet.owned.length);
  wallet.coins = 0;
  assert.equal(wearSet(wallet, 'diver'), undefined, 'owned sets are free');
  assert.ok(wearSet(wallet, 'climber'));
  assert.ok(wearSet(wallet, 'toString'));
  assert.equal(wallet.outfit.back, 'tank');
});

test('owned items take a dye that others see, and give it back', () => {
  const wallet = guest(100);
  assert.ok(dye(wallet, 'puffer', 2), 'not owned');
  wear(wallet, 'puffer');
  for (const wrong of [-1, dyes.length, 1.5, '2', undefined]) assert.ok(dye(wallet, 'puffer', wrong));
  assert.equal(outfitOf(wallet), wallet.outfit);
  assert.equal(dye(wallet, 'puffer', 2), undefined);
  assert.deepEqual(outfitOf(wallet), { top: 'puffer', dye: { top: 2 } });
  assert.equal(dye(wallet, 'puffer', 0), undefined);
  assert.deepEqual(wallet.dyes, {});
  wear(wallet, 'shades');
  assert.ok(dye(wallet, 'shades', 1), 'glasses keep their colour');
  assert.deepEqual(dyeSlots.filter(slot => !slots[slot]), []);
  assert.notEqual(dyed('#ff8a5c', 2), dyed('#ff8a5c', 0));
  assert.equal(dyed('#ffffff', 2), '#ffffff');
});

test('three outfits of their own are kept with their colours', () => {
  const wallet = guest(200);
  assert.ok(keepLook(wallet, 0), 'nothing worn');
  wear(wallet, 'puffer'); dye(wallet, 'puffer', 3); wear(wallet, 'grip');
  assert.equal(keepLook(wallet, 1), undefined);
  dye(wallet, 'puffer', 1); wear(wallet, 'wool');
  assert.ok(wearLook(wallet, 0), 'empty');
  assert.ok(keepLook(wallet, looksKept) && keepLook(wallet, -1) && wearLook(wallet, 'x'));
  assert.equal(wearLook(wallet, 1), undefined);
  assert.deepEqual([wallet.outfit, wallet.dyes], [{ top: 'puffer', shoes: 'grip' }, { puffer: 3 }]);
});

test('prize items are never for sale and are handed over once', () => {
  const wallet = guest(1000);
  const won = Object.keys(wardrobe).filter(id => wardrobe[id].prize);
  for (const id of won) { assert.ok(prizes[wardrobe[id].prize], id); assert.ok(wear(wallet, id)); }
  assert.equal(wallet.coins, 1000);
  assert.equal(award(wallet, 'captain'), wardrobe.captain);
  assert.equal(award(wallet, 'captain'), undefined);
  assert.equal(wear(wallet, 'captain'), undefined);
});
