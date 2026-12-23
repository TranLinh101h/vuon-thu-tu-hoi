import { blackjackRank } from './rules.mjs';
import { randomBytes, randomInt } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, renameSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { bedsPerField } from './public/farm.mjs';
import { dyes, dyeSlots, faces, looksKept, prizes, requiredCoins, setPrice, sets, spendable, stakeUnit, wardrobe } from './public/market.mjs';

/** Older profiles gain the farm, the basket, the notebook, the bicycles, the bow and everything newer when they are first used. */
function complete(wallet) {
  wallet.goods ??= {};
  wallet.farm ??= Array(bedsPerField).fill(null);
  wallet.manure ??= 0;
  wallet.found ??= [];
  wallet.bikes ??= [];
  wallet.bike ??= null;
  wallet.bow ??= false;
  wallet.arrows ??= 0;
  wallet.beds ??= bedsPerField;
  wallet.sprinklers ??= [];
  wallet.scarecrow ??= false;
  wallet.orders ??= { day: 0, done: [] };
  wallet.dyes ??= {};
  wallet.looks ??= [];
  wallet.kids ??= [];
  return wallet;
}
const fresh = () => ({ coins: 15, owned: [], outfit: {}, hand: null, bucket: [], escrow: 0 });
export function accounts(file) {
  const records = file && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  function save() {
    if (!file) return;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file + '.tmp', JSON.stringify(records), { mode: 0o600 });
    renameSync(file + '.tmp', file);
  }
  // Open rounds are in memory. On restart restore prepaid tickets and dice bets, then release card holds.
  for (const account of Object.values(records)) {
    account.coins += (account.escrow ?? 0) + (account.ticketEscrow ?? 0);
    account.ticketEscrow = 0;
    account.locked = 0;
    account.escrow = 0;
  }
  return { save,
    /** A child that left its family leaves both profiles. */
    dropKid(id) { for (const wallet of Object.values(records)) if (wallet.kids?.some(kid => kid.id === id)) wallet.kids = wallet.kids.filter(kid => kid.id !== id); },
    has: key => typeof key === 'string' && Object.hasOwn(records,key), get(key) {
    if (typeof key === 'string' && Object.hasOwn(records, key)) return { key, wallet: complete(records[key]) };
    key = randomBytes(24).toString('base64url');
    records[key] = complete(fresh());
    save();
    return { key, wallet: records[key] };
  } };
}

export function wear(wallet, itemId) {
  if (!Object.hasOwn(wardrobe, itemId)) return 'Trang phục không tồn tại.';
  const item = wardrobe[itemId];
  if (!wallet.owned.includes(itemId)) {
    if (item.prize) return 'Món này không bán. ' + prizes[item.prize] + ' để nhận nhé.';
    if (spendable(wallet) < item.price) return 'Bạn chưa đủ xu để mua món này.';
    wallet.coins -= item.price;
    wallet.owned.push(itemId);
  }
  wallet.outfit[item.slot] = itemId;
}

/** Dyes an owned item. 0 brings back the first colour. */
export function dye(wallet, itemId, colour) {
  if (!wallet.owned.includes(itemId) || !dyeSlots.includes(wardrobe[itemId]?.slot) || !Number.isInteger(colour) || colour < 0 || colour >= dyes.length) return 'Chưa đổi màu được món này.';
  if (colour) wallet.dyes[itemId] = colour; else delete wallet.dyes[itemId];
}

/** Puts on a whole set and pays for what is still missing. Everything else comes off. */
export function wearSet(wallet, name) {
  if (!Object.hasOwn(sets, name)) return 'Bộ đồ không tồn tại.';
  const price = setPrice(name, wallet.owned);
  if (spendable(wallet) < price) return 'Bạn chưa đủ xu để mua phần còn thiếu của bộ này.';
  wallet.coins -= price;
  const { items } = sets[name];
  wallet.owned.push(...items.filter(id => !wallet.owned.includes(id)));
  wallet.outfit = Object.fromEntries(items.map(id => [wardrobe[id].slot, id]));
}

const isShelf = index => Number.isInteger(index) && index >= 0 && index < looksKept;
/** Remembers what is worn now, with its colours. */
export function keepLook(wallet, index) {
  if (!isShelf(index)) return 'Không có ngăn này.';
  const worn = Object.values(wallet.outfit);
  if (!worn.length) return 'Mặc gì đó lên rồi hãy lưu nhé.';
  while (wallet.looks.length <= index) wallet.looks.push(null);
  wallet.looks[index] = { outfit: { ...wallet.outfit }, dyes: Object.fromEntries(worn.filter(id => wallet.dyes[id]).map(id => [id, wallet.dyes[id]])) };
}
export function wearLook(wallet, index) {
  const look = isShelf(index) && wallet.looks[index];
  if (!look) return 'Ngăn này còn trống.';
  wallet.outfit = Object.fromEntries(Object.entries(look.outfit).filter(([, id]) => wallet.owned.includes(id)));
  for (const id of Object.values(wallet.outfit)) if (look.dyes[id]) wallet.dyes[id] = look.dyes[id]; else delete wallet.dyes[id];
}
/** Hands over an item that cannot be bought. Returns it the first time only. */
export function award(wallet, itemId) {
  if (wallet.owned.includes(itemId)) return;
  wallet.owned.push(itemId);
  return wardrobe[itemId];
}

export function diceRound(round, now) {
  return { kind: 'baucua', round, phase: 'bet', status: 'playing', deadline: now + 9000,
    bets: new Map(), actions: new Map(), ids: [], winners: [], effects: [], revision: 0 };
}

export function wager(game, account, wallet, face, amount, actionId, now) {
  if (game.phase !== 'bet' || now >= game.deadline) return 'Đã khóa cược cho lần lắc này.';
  if (!Object.hasOwn(faces, face) || !Number.isSafeInteger(amount) || amount < 1) return 'Cửa hoặc số xu chưa hợp lệ.';
  const seen = game.actions.get(account) ?? new Set();
  if (seen.has(actionId)) return;
  const bet = game.bets.get(account);
  if (spendable(wallet) < amount) return 'Số xu còn lại không đủ cho lần đặt này.';
  wallet.coins -= amount;
  wallet.escrow += amount;
  const stakes = bet?.stakes ?? {};
  stakes[face] = (stakes[face] ?? 0) + amount;
  game.bets.set(account, { wallet, stakes });
  seen.add(actionId);
  game.actions.set(account, seen);
  game.revision++;
}

export function rollDice(game, now, roll = () => Object.keys(faces)[randomInt(6)]) {
  if (now < game.deadline || game.phase === 'result') return false;
  game.revision++;
  if (game.phase === 'bet') {
    game.phase = 'shake';
    game.deadline = now + 1500;
  } else {
    game.phase = 'result';
    game.dice = Array.from({ length: 3 }, roll);
    game.deadline = now + 2400;
    for (const bet of game.bets.values()) {
      bet.paid = 0;
      for (const [face, amount] of Object.entries(bet.stakes)) {
        const matches = game.dice.filter(value => value === face).length;
        if (matches) bet.paid += amount * (1 + matches);
      }
      bet.wallet.coins += bet.paid;
      bet.wallet.escrow = 0;
    }
  }
  return true;
}

export function diceView(game, account) {
  const bet = game.bets.get(account);
  const totals = {};
  for (const { stakes } of game.bets.values()) {
    for (const [face, amount] of Object.entries(stakes)) totals[face] = (totals[face] ?? 0) + amount;
  }
  return { kind: game.kind, round: game.round, revision: game.revision, status: game.status,
    phase: game.phase, dice: game.dice, mine: bet?.stakes ?? {}, paid: bet?.paid, totals,
    remaining: Math.max(0, game.deadline - Date.now()), winners: [] };
}

export function fundRound(game, wallets) {
  const stakes = new Map();
  for (const id of game.ids) {
    const tickets = game.kind === 'loto' ? game.tickets[id].length / 3 : 0;
    const amount = requiredCoins(game.kind, tickets, id === game.dealer, game.ids.length);
    const wallet = wallets.get(id);
    if (wallet && spendable(wallet) < amount) throw new Error('Số dư không đủ để bắt đầu ván.');
    stakes.set(id, { wallet, amount });
  }
  for (const { wallet, amount } of stakes.values()) {
    if (!wallet) continue;
    if (game.kind === 'loto') {
      wallet.coins -= amount;
      wallet.ticketEscrow = (wallet.ticketEscrow ?? 0) + amount;
    } else wallet.locked = (wallet.locked ?? 0) + amount;
  }
  game.stakes = stakes;
  if (game.kind === 'loto') game.prize = [...stakes.values()].reduce((sum, stake) => sum + stake.amount, 0);
  if (game.kind === 'tienlen') game.prize = stakeUnit * stakes.size;
}

export function settleRound(game) {
  if (game?.status !== 'finished' || !game.stakes) return;
  const stakes = game.stakes;
  const net = Object.fromEntries([...stakes.keys()].map(id => [id, 0]));
  if (!game.cancelled) {
    if (game.kind === 'blackjack') {
      for (const [guest, result] of Object.entries(game.matchups)) {
        const winner = result === 'dealer' ? game.dealer : guest;
        const rank = blackjackRank(game.hands[winner]);
        const amount = ['Ngũ linh', 'Xì bàn'].includes(rank) ? stakeUnit * 2 : stakeUnit;
        net[guest] = result === 'dealer' ? -amount : amount;
        net[game.dealer] -= net[guest];
      }
    } else {
      for (const [id, { amount }] of stakes) {
        if (game.kind === 'loto' || !game.winners.includes(id)) net[id] -= amount;
      }
      // Integer xu. A remainder goes to the earliest winning seat.
      const winners = [...stakes.keys()].filter(id => game.winners.includes(id));
      winners.forEach((id, i) => {
        net[id] += Math.floor(game.prize / winners.length) + Number(i < game.prize % winners.length);
      });
    }
  }
  const affected = new Set();
  for (const [id, { wallet, amount }] of stakes) {
    if (!wallet) continue;
    if (game.kind === 'loto') {
      wallet.ticketEscrow -= amount;
      wallet.coins += amount;
    } else wallet.locked -= amount;
    wallet.coins += net[id];
    affected.add(wallet);
  }
  game.net = net;
  delete game.stakes;
  return affected;
}
