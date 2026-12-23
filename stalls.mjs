import { randomInt } from 'node:crypto';
import { botAnimals } from './public/world.mjs';
import { spendable, wardrobe } from './public/market.mjs';
import { attractions } from './public/world.mjs';
import { bottles, bumpKarts, driveKart, kartsLeast, kartsPrize, kartsRun, kartStarts, kartsWait, ringCatch, ringsPerGame, ringsToWin, tickets, tossComfort, tossSpots } from './public/park.mjs';

const chance = () => randomInt(1 << 24) / (1 << 24), tremble = size => (chance() + chance() - 1) * size;
const needs = price => 'Cần ' + price + ' xu để mua vé.';

/* Bumper cars: the server moves every car, the players only steer. */
export const createKarts = () => ({ phase: 'idle', startsAt: 0, endsAt: 0, cars: [], bumps: [], results: [] });
export const kartsView = ({ phase, startsAt, endsAt, cars, results }) => ({ phase, startsAt, endsAt, results, cars: cars.map(({ id, name, bot, animal, spot }) => ({ id, name, bot, animal, spot })) });
/** Fast changing part, sent ten times a second while the cars run. */
export const kartsMotion = ({ cars, bumps }, now) => ({ type: 'karts', time: now, cars: cars.map(({ id, x, y, a, vx, vy, hits }) => [id, ...[x, y].map(value => Math.round(value * 10) / 10), Math.round(a * 100) / 100, Math.round(vx), Math.round(vy), hits]), bumps });

export function kartsEvent(room, player, { mode }, now, { enter, release }) {
  const { karts } = room.fun;
  if (mode === 'join') {
    if (karts.phase === 'run') return { problem: 'Đang có lượt chơi, đợi một chút nhé.' };
    if (karts.cars.length >= kartStarts.length) return { problem: 'Hết xe rồi, đợi lượt sau nhé.' };
    if (spendable(player.wallet) < tickets.karts) return { problem: needs(tickets.karts) };
    if (karts.phase === 'idle') Object.assign(karts, { phase: 'gather', startsAt: now + kartsWait, results: [], cars: [], bumps: [] });
    const spot = kartStarts.findIndex((_, i) => !karts.cars.some(car => car.spot === i));
    karts.cars.push({ id: player.id, name: player.name, animal: player.animal, spot, ...kartStarts[spot], vx: 0, vy: 0, hits: 0, at: 0 });
    enter(player, { kind: 'karts' }, attractions.karts);
    player.steer = null;
    if (karts.cars.length === kartStarts.length) karts.startsAt = Math.min(karts.startsAt, now + 3000);
    return {};
  }
  if (mode === 'leave') { leaveKarts(room, player); release(player, 'karts'); return {}; }
}
/** A car without its driver goes on by itself, so the others can finish. */
export function leaveKarts(room, player) {
  const { karts } = room.fun, car = karts.cars.find(({ id }) => id === player.id);
  if (!car) return;
  if (karts.phase === 'run') Object.assign(car, { id: 'bot-' + car.spot, bot: true, name: 'Máy' });
  else karts.cars = karts.cars.filter(other => other !== car);
  if (karts.cars.every(({ bot }) => bot)) Object.assign(karts, createKarts());
  room.fun.changed = true;
}
function steerBot(car, cars, now) {
  if (!car.prey || now >= car.changeAt || car.prey.id === undefined) { const others = cars.filter(other => other !== car); car.prey = others[randomInt(others.length)]; car.changeAt = now + 1800 + randomInt(1800); car.lazy = .55 + chance() * .3; car.bend = tremble(.7); }
  const a = Math.atan2(car.prey.y - car.y, car.prey.x - car.x) + car.bend;
  return { x: Math.cos(a) * car.lazy, y: Math.sin(a) * car.lazy };
}
/** Moves the cars by one tick. Returns true while they run. */
export function updateKarts(room, now, seconds, { tell, paid, release }) {
  const { karts } = room.fun;
  if (karts.phase === 'gather' && now >= karts.startsAt) {
    for (const car of [...karts.cars]) {
      const player = room.players.get(car.id);
      if (player && spendable(player.wallet) >= tickets.karts) { player.wallet.coins -= tickets.karts; paid(player); }
      else { karts.cars = karts.cars.filter(other => other !== car); if (player) release(player, 'karts'); }
    }
    if (!karts.cars.length) { Object.assign(karts, createKarts()); room.fun.changed = true; return false; }
    for (let spot = 0; karts.cars.length < kartsLeast; spot++) if (!karts.cars.some(car => car.spot === spot)) karts.cars.push({ id: 'bot-' + spot, bot: true, name: 'Máy', animal: botAnimals[spot % botAnimals.length], spot, ...kartStarts[spot], vx: 0, vy: 0, hits: 0, at: 0 });
    Object.assign(karts, { phase: 'run', startsAt: now, endsAt: now + kartsRun });
    room.fun.changed = true;
  }
  if (karts.phase !== 'run') return false;
  const { cars } = karts;
  for (let step = 0; step < 2; step++) {
    for (const car of cars) driveKart(car, car.bot ? steerBot(car, cars, now) : room.players.get(car.id)?.steer ?? {}, seconds / 2);
    for (let i = 0; i < cars.length; i++) for (let k = i + 1; k < cars.length; k++) {
      const winner = bumpKarts(cars[i], cars[k]);
      if (!winner || now < winner.at + 500) continue;
      winner.hits++; winner.at = now;
      karts.bumps.push([winner.id, Math.round((cars[i].x + cars[k].x) / 2), Math.round((cars[i].y + cars[k].y) / 2)]);
    }
  }
  if (now < karts.endsAt) return true;
  // Whoever reached the best count first wins.
  const ranking = [...cars].sort((a, b) => b.hits - a.hits || a.at - b.at);
  karts.results = ranking.map(({ name, hits, bot }) => ({ name, hits, bot }));
  ranking.forEach((car, i) => {
    const player = room.players.get(car.id);
    if (!player) return;
    const prize = i === 0 && car.hits ? kartsPrize : 0;
    if (prize) { player.wallet.coins += prize; paid(player); }
    tell(player, { type: 'notice', message: (i ? '🚗 Hạng ' + (i + 1) : '🏆 Thắng rồi!') + ' · ' + car.hits + ' cú đụng' + (prize ? ' · +' + prize + ' xu' : ' · nhất là ' + ranking[0].name + ' với ' + ranking[0].hits) });
    release(player, 'karts');
  });
  Object.assign(karts, { phase: 'idle', cars: [] });
  room.fun.changed = true;
  return false;
}

/* Ring toss */
export const plushes = Object.keys(wardrobe).filter(id => wardrobe[id].prize === 'toss');
export const tossView = toss => Object.fromEntries([...toss].map(([id, { spot, ring, thrown, caught, prize }]) => [id, { spot, ring, thrown, caught, prize }]));
export function tossEvent(room, player, { mode, x, y }, now, { enter, release }) {
  const { toss } = room.fun;
  if (mode === 'join') {
    const own = toss.get(player.id);
    if (own && own.ring < ringsPerGame) return { problem: 'Ném hết năm vòng đã nhé.' };
    if (spendable(player.wallet) < tickets.toss) return { problem: needs(tickets.toss) };
    const used = new Set([...toss.values()].map(game => game.spot)), spot = own?.spot ?? tossSpots.findIndex((_, i) => !used.has(i));
    if (spot < 0) return { problem: 'Quầy đang đông, đợi một chút nhé.' };
    player.wallet.coins -= tickets.toss;
    toss.set(player.id, { spot, ring: 0, thrown: [], caught: 0, readyAt: 0 });
    enter(player, { kind: 'toss', spot }, tossSpots[spot]);
    return { save: true };
  }
  const game = toss.get(player.id);
  if (!game) return { problem: 'Mua vé ném vòng trước nhé.' };
  if (mode === 'leave') { toss.delete(player.id); release(player, 'toss'); return {}; }
  if (mode !== 'shoot') return;
  if (game.ring >= ringsPerGame || now < game.readyAt) return {};
  if (![x, y].every(value => Number.isFinite(value) && Math.abs(value) <= 3)) return { problem: 'Cú ném này không hợp lệ.' };
  const hit = { x: x + tremble(.13), y: y + tremble(.13) }, taken = new Set(game.thrown.map(({ bottle }) => bottle));
  const bottle = bottles.findIndex((spot, i) => !taken.has(i) && Math.hypot(spot.x - hit.x, spot.y - hit.y) <= ringCatch);
  if (bottle >= 0) { Object.assign(hit, bottles[bottle]); game.caught++; }
  const index = game.ring++;
  game.thrown.push({ x: Math.round(hit.x * 1000) / 1000, y: Math.round(hit.y * 1000) / 1000, bottle });
  game.readyAt = now + 700;
  room.fun.changed = true;
  const shot = { type: 'ring', id: player.id, spot: game.spot, index, hit, caught: bottle >= 0 };
  if (game.ring < ringsPerGame) return { shot };
  if (game.caught < ringsToWin) { game.prize = null; return { shot }; }
  const missing = plushes.filter(id => !player.wallet.owned.includes(id));
  if (missing.length) { game.prize = missing[randomInt(missing.length)]; player.wallet.owned.push(game.prize); }
  else { game.prize = 'coins'; player.wallet.coins += tossComfort; }
  return { shot, save: true };
}
