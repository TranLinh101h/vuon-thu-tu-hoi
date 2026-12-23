import { randomInt } from 'node:crypto';
import { spendable } from './public/market.mjs';
import { archeryPrize, arrowsPerRound, boarding, bolts, boltTime, boltWait, coasterTime, drift, grid, lanes, laps, racePrize, racePrizeWait, rideSeats, ringPoints, sectorOf, sectors, tickets, wheelTime } from './public/park.mjs';
import { attractions, nearRide, openPosition } from './public/world.mjs';
import { gardenActors } from './garden.mjs';
import { dropPassenger } from './riding.mjs';
import { createKarts, kartsEvent, kartsView, leaveKarts, tossEvent, tossView, updateKarts } from './stalls.mjs';

const chance = () => randomInt(1 << 24) / (1 << 24);
/** A small unsteadiness of the hand, most often close to nothing. */
const tremble = size => (chance() + chance() - 1) * size;
const newRide = () => ({ phase: 'idle', seats: Array(rideSeats).fill(null), leavesAt: 0, startedAt: 0 });
export const createFun = () => ({ changed: false, coaster: newRide(), wheel: newRide(), karts: createKarts(), toss: new Map(), race: { phase: 'idle', startsAt: 0, racers: new Map(), taken: bolts.map(() => 0), results: [] }, archery: new Map(), scores: new Map() });

/** What everybody in the room may see of the attractions. */
export const funView = ({ coaster, wheel, karts, toss, race, archery, scores }) => ({
  coaster, wheel, karts: kartsView(karts), toss: tossView(toss), race: { ...race, racers: Object.fromEntries([...race.racers].map(([id, { lap, mark, place }]) => [id, { lap, mark, place }])) },
  archery: Object.fromEntries([...archery].map(([id, { lane, arrow, score, wind, hits, prize }]) => [id, { lane, arrow, score, wind, hits, prize }])),
  scores: [...scores.values()].sort((a, b) => b.best - a.best).slice(0, 6),
});

const canPay = (player, price) => spendable(player.wallet) >= price;
const needs = price => 'Cần ' + price + ' xu để mua vé.';

/** Enters an attraction: the bicycle is put away and nobody stays on its back seat. */
function enter(room, player, fun, spot) {
  dropPassenger(room, player);
  player.fun = fun;
  player.castAt = 0;
  player.input = { ...player.input, x: 0, y: 0 };
  if (spot) Object.assign(player, { x: spot.x, y: spot.y });
  room.dirty = true;
  room.fun.changed = true;
}
/** Back to the ground next to the attraction. */
function release(room, player, kind = player.fun?.kind) {
  player.fun = null;
  player.boost = 0;
  if (player.raceBike) { player.ride = player.rideBefore; player.raceBike = null; }
  if (kind) Object.assign(player, openPosition({ id: player.id, x: attractions[kind].x, y: attractions[kind].y }, gardenActors(room.garden, room.players)));
  player.input = { ...player.input, x: 0, y: 0 };
  room.dirty = true;
  room.fun.changed = true;
}

const rideLength = { coaster: () => coasterTime(), wheel: () => wheelTime };
const rideNames = { coaster: 'Tàu', wheel: 'Vòng quay' };
function rideEvent(room, player, kind, mode, now) {
  const ride = room.fun[kind];
  if (mode === 'join') {
    if (ride.phase === 'run') return { problem: rideNames[kind] + ' đang chạy, đợi chuyến sau nhé.' };
    const seat = ride.seats.indexOf(null);
    if (seat < 0) return { problem: 'Chuyến này đã đủ chỗ.' };
    if (!canPay(player, tickets[kind])) return { problem: needs(tickets[kind]) };
    if (ride.phase === 'idle') { ride.phase = 'wait'; ride.leavesAt = now + boarding; }
    ride.seats[seat] = player.id;
    if (!ride.seats.includes(null)) ride.leavesAt = Math.min(ride.leavesAt, now + 2000);
    enter(room, player, { kind, seat }, attractions[kind]);
    return {};
  }
  if (mode === 'leave' && player.fun?.kind === kind) {
    if (ride.phase === 'run') return { problem: rideNames[kind] + ' dừng rồi hãy xuống nhé.' };
    unseat(ride, player);
    release(room, player);
    return {};
  }
}
function unseat(ride, player) {
  const seat = ride.seats.indexOf(player.id);
  if (seat >= 0) ride.seats[seat] = null;
  if (ride.phase === 'wait' && ride.seats.every(id => !id)) ride.phase = 'idle';
}
/** The ticket is paid at the moment of departure, so leaving early costs nothing. */
function updateRide(room, kind, now, tools) {
  const ride = room.fun[kind];
  if (ride.phase === 'wait' && now >= ride.leavesAt) {
    for (const id of ride.seats.filter(Boolean)) {
      const player = room.players.get(id);
      if (player?.socket && canPay(player, tickets[kind])) { player.wallet.coins -= tickets[kind]; tools.paid(player); }
      else if (player) { unseat(ride, player); release(room, player); }
    }
    if (ride.phase === 'wait') { ride.phase = 'run'; ride.startedAt = now; room.fun.changed = true; }
  } else if (ride.phase === 'run' && now >= ride.startedAt + rideLength[kind]() + 600) {
    const guests = ride.seats.filter(Boolean).map(id => room.players.get(id)).filter(Boolean);
    Object.assign(ride, newRide());
    guests.forEach(player => release(room, player, kind));
    room.fun.changed = true;
  }
}

function archeryEvent(room, player, { mode, x, y }, now) {
  const { archery, scores } = room.fun;
  if (mode === 'join') {
    const own = archery.get(player.id);
    if (own && own.arrow < arrowsPerRound) return { problem: 'Bắn hết năm mũi tên đã nhé.' };
    if (!canPay(player, tickets.archery)) return { problem: needs(tickets.archery) };
    const used = new Set([...archery.values()].map(({ lane }) => lane)), lane = own?.lane ?? lanes.findIndex((_, i) => !used.has(i));
    player.wallet.coins -= tickets.archery;
    archery.set(player.id, { lane, arrow: 0, score: 0, hits: [], wind: tremble(1.4), readyAt: 0, prize: undefined });
    enter(room, player, { kind: 'archery', lane }, lanes[lane]);
    return { save: true };
  }
  const round = archery.get(player.id);
  if (!round) return { problem: 'Mua vé bắn cung trước nhé.' };
  if (mode === 'leave') {
    archery.delete(player.id);
    release(room, player);
    return {};
  }
  if (mode === 'shoot') {
    if (round.arrow >= arrowsPerRound || now < round.readyAt) return {};
    if (![x, y].every(value => Number.isFinite(value) && Math.abs(value) <= 4)) return { problem: 'Mũi tên này không hợp lệ.' };
    const hit = { x: x + drift(round.wind, round.arrow) + tremble(.1), y: y + tremble(.1) }, points = ringPoints(hit.x, hit.y);
    round.hits.push({ x: Math.round(hit.x * 1000) / 1000, y: Math.round(hit.y * 1000) / 1000, points });
    round.score += points;
    round.arrow++;
    round.readyAt = now + 700;
    round.wind = tremble(1.4);
    room.fun.changed = true;
    const shot = { type: 'arrow', id: player.id, lane: round.lane, index: round.arrow - 1, hit, points };
    if (round.arrow < arrowsPerRound) return { shot };
    round.prize = archeryPrize(round.score);
    player.wallet.coins += round.prize;
    const best = scores.get(player.account);
    if (!best || best.best < round.score) scores.set(player.account, { name: player.name, animal: player.animal, best: round.score });
    return { shot, save: true };
  }
}

function raceEvent(room, player, { mode }, now) {
  const { race } = room.fun;
  if (mode === 'join') {
    if (race.phase === 'run') return { problem: 'Cuộc đua đang chạy, đợi vòng sau nhé.' };
    if (race.racers.size >= grid.length) return { problem: 'Đường đua đã đủ người.' };
    if (race.phase !== 'gather') Object.assign(race, { phase: 'gather', startsAt: now + 10000, results: [], taken: bolts.map(() => 0) });
    const spot = grid.find(({ x, y }) => ![...race.racers.values()].some(({ grid: used }) => used.x === x && used.y === y));
    race.racers.set(player.id, { lap: 0, mark: 0, place: 0, grid: spot });
    enter(room, player, { kind: 'race' }, spot);
    player.rideBefore = player.ride;
    player.ride = player.raceBike = player.wallet.bike ?? 'bike';
    return {};
  }
  if (mode === 'leave' && player.fun?.kind === 'race') {
    retire(room, player);
    release(room, player);
    return {};
  }
}
function retire(room, player) {
  const { race } = room.fun;
  race.racers.delete(player.id);
  if (!race.racers.size) race.phase = 'idle';
}
function updateRace(room, now, tools) {
  const { race } = room.fun;
  if (race.phase === 'gather' && now >= race.startsAt) {
    Object.assign(race, { phase: 'run', field: race.racers.size, endsAt: now + 120000 });
    for (const id of race.racers.keys()) { const player = room.players.get(id); player.fun.free = true; }
    room.fun.changed = true;
  }
  if (race.phase !== 'run') return;
  for (const [id, racer] of [...race.racers]) {
    const player = room.players.get(id), sector = sectorOf(player);
    // Every eighth of the track has to be passed in order, so there is no short cut across the grass.
    if (sector === (racer.mark + 1) % sectors) { racer.mark++; racer.lap = Math.floor(racer.mark / sectors); room.fun.changed = true; }
    bolts.forEach((bolt, i) => {
      if (now < race.taken[i] || Math.hypot(player.x - bolt.x, player.y - bolt.y) > 24) return;
      race.taken[i] = now + boltWait;
      player.boostUntil = now + boltTime;
      room.fun.changed = true;
      tools.tell(player, { type: 'bolt' });
    });
    const boost = now < player.boostUntil ? 1 : 0;
    if (boost !== player.boost) { player.boost = boost; room.dirty = true; }
    if (racer.lap < laps) continue;
    const place = race.results.length + 1, first = place === 1 && race.field >= 2, waited = now >= (player.wallet.racedAt ?? -racePrizeWait) + racePrizeWait;
    const prize = first && waited ? racePrize : 0;
    race.results.push({ id, name: player.name, place, prize, time: now - race.startsAt });
    if (prize) { player.wallet.coins += prize; player.wallet.racedAt = now; tools.paid(player); }
    tools.tell(player, { type: 'notice', message: (place === 1 ? '🏆 Về nhất' : 'Về thứ ' + place) + ' · ' + ((now - race.startsAt) / 1000).toFixed(1) + ' giây' + (prize ? ' · +' + prize + ' xu' : first ? ' · thưởng xu mỗi 5 phút một lần' : '') });
    // Those still riding get a little time to reach the line.
    race.endsAt = Math.min(race.endsAt, now + 25000);
    race.racers.delete(id);
    release(room, player);
  }
  if (race.racers.size && now >= race.endsAt) for (const id of [...race.racers.keys()]) { race.racers.delete(id); release(room, room.players.get(id)); }
  if (!race.racers.size) { race.phase = 'idle'; room.fun.changed = true; }
}

const doors = room => ({ enter: (player, fun, spot) => enter(room, player, fun, spot), release: (player, kind) => release(room, player, kind) });
const events = { wheel: (room, player, message, now) => rideEvent(room, player, 'wheel', message.mode, now),
  karts: (room, player, message, now) => kartsEvent(room, player, message, now, doors(room)), toss: (room, player, message, now) => tossEvent(room, player, message, now, doors(room)), coaster: (room, player, message, now) => rideEvent(room, player, 'coaster', message.mode, now), archery: archeryEvent, race: raceEvent };
/** Runs one request for an attraction. Returns { problem } or { save, shot, notice }. */
export function funEvent(room, player, message, now) {
  if (typeof message.kind !== 'string' || !Object.hasOwn(events, message.kind)) return { problem: 'Trò này chưa mở.' };
  if (player.fun && player.fun.kind !== message.kind) return { problem: 'Chơi xong trò này đã nhé.' };
  if (!player.fun && !(message.mode === 'join' && nearRide(player, message.kind))) return { problem: 'Lại gần ' + attractions[message.kind].label + ' hơn nhé.' };
  return events[message.kind](room, player, message, now) ?? { problem: 'Việc này không hợp lệ.' };
}

/** tools: paid(player) after coins changed, tell(player, event). Returns true when the shared view changed. */
export function updateFun(room, now, tools) {
  updateRide(room, 'coaster', now, tools);
  updateRide(room, 'wheel', now, tools);
  updateKarts(room, now, tools.seconds ?? .05, { ...tools, ...doors(room) });
  updateRace(room, now, tools);
  const { changed } = room.fun;
  room.fun.changed = false;
  return changed;
}
/** Somebody lost the connection. Trains keep their guests, everything else lets go. */
export function quitFun(room, player, forGood) {
  const kind = player.fun?.kind;
  if (!kind) return;
  if (rideLength[kind]) {
    if (room.fun[kind].phase === 'run' && !forGood) return;
    unseat(room.fun[kind], player);
  } else if (kind === 'karts') leaveKarts(room, player);
  else if (kind === 'race') retire(room, player);
  else room.fun[kind].delete(player.id);
  release(room, player, kind);
}
/** How a player moves now: the pace of the race track, or nothing while an attraction holds them. */
export const heldBy = player => Boolean(player.trip || player.fun && !player.fun.free);
