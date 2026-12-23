/**
 * How many xu ten minutes of every activity bring, played by a patient but human player.
 * The real rules of the server run here, only the clock and the player are made up: npm run economy
 */
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { createFun, funEvent, updateFun } from '../fun.mjs';
import { pickCatch, pickSeaCatch } from '../fishing.mjs';
import { createGarden } from '../garden.mjs';
import { createHunt, huntEvent, updateHunt } from '../hunting.mjs';
import { below, chestCoins, flipperPace } from '../public/deep.mjs';
import { crops, goods } from '../public/farm.mjs';
import { arrival, gate, rides, slopes } from '../public/peak.mjs';
import { arrowPrice, arrowReach, beastNow, reload, toughness } from '../public/hunt.mjs';
import { market } from '../public/market.mjs';
import { arrowsPerRound, bottles, drift, ringsPerGame, tickets } from '../public/park.mjs';
import { findAt, findSpots, herd } from '../public/wild.mjs';
import { attractions, hut, paces, regions, speed } from '../public/world.mjs';
import { manurePrice } from '../farming.mjs';

const tenMinutes = 600000, start = 1e12;
const bell = () => { let sum = 0; for (let i = 0; i < 6; i++) sum += Math.random(); return (sum - 3) / .707; };
const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** Trails bend, so a walk is longer than the straight line. */
const walkTime = (from, to, pace = 1) => gap(from, to) * 1.25 / (speed * pace) * 1000;
const guest = spot => ({ id: 'a', account: 'a', name: 'a', animal: 'cat', x: spot.x, y: spot.y, facing: 1, socket: {}, ride: null, bow: true, input: { x: 0, y: 0, sequence: 0, at: 0 }, wallet: { coins: 1000, goods: {}, found: [], owned: [], outfit: {}, bow: true, arrows: 99, bikes: [], bike: null } });
const space = (...players) => ({ players: new Map(players.map(player => [player.id, player])), garden: createGarden(), tables: {}, fun: createFun(), hunt: createHunt() });
const average = (count, run) => Array.from({ length: count }, run).reduce((sum, value) => sum + value, 0) / count;

/** Six beds of one crop, watered in time, with or without bought manure. */
function planting(crop, manure) {
  const { grow, seed, sell } = crops[crop], work = 6 * 2600 * (grow > 100000 ? 3 : 2), round = grow + 6 * 1500, fruits = manure ? 2 : 1;
  // Selling is a walk to the market once every ten minutes.
  const rounds = Math.max(0, tenMinutes - 25000) / Math.max(round, work);
  return rounds * 6 * (fruits * sell - seed - (manure ? manurePrice : 0));
}
const fishing = pick => () => { let time = 0, earned = 0; while (time < tenMinutes) { time += 3400 + 2500; earned += pick().price; if (time % 60000 < 5900) time += 4000; } return earned; };

/** Picks up everything along the way through some regions. ways[region]: { from, lasts } when it takes more than a walk to get there; every: extra xu and time for one round. */
function gathering(places, { ways = {}, pace = 1, every = { coins: 0, lasts: 0 } } = {}) {
  let time = start, at = { ...market }, earned = 0;
  const taken = new Map();
  while (time < start + tenMinutes - 40000) {
    for (const place of places) {
      if (ways[place]) { time += ways[place].lasts; at = ways[place].from; }
      const spots = findSpots.map((spot, index) => ({ ...spot, index })).filter(({ region }) => region === place);
      for (let left = spots; left.length;) {
        left.sort((a, b) => gap(a, at) - gap(b, at));
        const spot = left.shift();
        const { cycle, kind } = findAt(spot.index, time);
        if (taken.get(spot.index) === cycle) continue;
        time += walkTime(at, spot, pace) + 500; at = spot;
        taken.set(spot.index, cycle);
        if (time < start + tenMinutes - 40000) earned += goods[kind].sell;
      }
      time += 1000;
    }
    time += every.lasts;
    if (time < start + tenMinutes) earned += every.coins;
  }
  return earned;
}

const dock = { x: 712, y: 1990 }, foot = slope => ({ x: (slope.wall[0] + slope.wall[1]) / 2, y: slope.to - 30 });
/** Down from the pier with tank and flippers. Rests at the air vents are part of the pace. */
const diving = () => gathering(['reef', 'kelp', 'wreck'], { ways: { reef: { from: below(dock), lasts: walkTime(market, dock) } }, pace: flipperPace * .85, every: { coins: 0, lasts: walkTime(dock, market) } }) + chestCoins;
/** Up the walls with shoes, a flag on the summit, back by glider. */
const climbing = () => gathering(['camp', 'spring', 'cave'], { ways: { camp: { from: arrival, lasts: walkTime(market, gate) }, spring: { from: foot(slopes[0]), lasts: 9000 }, cave: { from: foot(slopes[1]), lasts: 11000 } }, every: { coins: 6, lasts: 13000 + 6000 + rides.glide.lasts } });

/** Hunts through some regions with a hand that is off by a few degrees. */
function hunting(places, { skill = .06, pace = 1 } = {}) {
  const player = guest(hut), room = space(player);
  let now = start, spent = 0;
  const end = start + tenMinutes - walkTime(regions[places[0]], market, pace);
  const travel = to => { const far = gap(player, to); now += far > 420 ? walkTime(player, to, pace) : far / speed * 1000; Object.assign(player, { x: to.x, y: to.y }); };
  for (let turn = 0; now < end; turn++) {
    const home = regions[places[turn % places.length]];
    if (gap(player, home) > 260) travel(home);
    let busy = true;
    while (busy && now < end) {
      busy = false;
      const targets = herd.map((beast, index) => ({ ...beast, index, spot: beastNow(index, now, room.hunt.beasts[beast.id]) })).filter(({ region, id, kind, spot }) => regions[region] === home && !spot.gone
        && !(herd.filter(other => other.kind === kind).length > 1 && herd.filter(other => other.kind === kind && !(now < room.hunt.beasts[other.id]?.back)).length <= 1 && room.hunt.beasts[id]?.back !== 0)).filter(({ kind }) => goods['meat-' + kind].sell > toughness[kind] * arrowPrice * 1.4);
      targets.sort((a, b) => (room.hunt.beasts[b.id]?.hits ?? 0) - (room.hunt.beasts[a.id]?.hits ?? 0) || gap(a.spot, player) - gap(b.spot, player));
      const [prey] = targets;
      if (!prey) break;
      busy = true;
      const far = gap(prey.spot, player);
      if (far > arrowReach * .55) { const step = Math.min(120, far - arrowReach * .5), a = Math.atan2(prey.spot.y - player.y, prey.spot.x - player.x); player.x += Math.cos(a) * step; player.y += Math.sin(a) * step; now += step / speed * 1000; continue; }
      let aim = prey.spot;
      for (let i = 0; i < 3; i++) aim = beastNow(prey.index, now + gap(aim, player) / 900 * 1000, room.hunt.beasts[prey.id]);
      const a = Math.atan2(aim.y - player.y, aim.x - player.x) + bell() * skill, before = player.wallet.arrows;
      player.bow = true;
      const { shot } = huntEvent(room, player, { mode: 'shoot', x: Math.cos(a), y: Math.sin(a), at: now }, now);
      spent += before - player.wallet.arrows; player.wallet.arrows = 99;
      // Looking, turning and drawing the bow again takes longer than the bow itself needs.
      now += Math.max(reload, 1150);
      if (shot?.down) { const [meat] = room.hunt.meat.values(); travel(meat); now += 450; now = Math.max(now, meat.born); huntEvent(room, player, { mode: 'take', meat: meat.id }, now); }
      updateHunt(room, now);
    }
    if (places.length === 1) now += 2500;
  }
  return Object.entries(player.wallet.goods).reduce((sum, [id, count]) => sum + goods[id].sell * count, 0) - spent * arrowPrice;
}

/** hand: how far an aimed shot usually is off, in rings of the target or in widths of the table. */
function stall(kind, hand, aimOf, shots, pause, rest) {
  const player = guest(attractions[kind]), room = space(player);
  let now = start;
  const before = player.wallet.coins;
  while (now < start + tenMinutes) {
    funEvent(room, player, { kind, mode: 'join' }, now);
    for (let i = 0; i < shots; i++) { const aim = aimOf(room.fun[kind].get('a'), i); funEvent(room, player, { kind, mode: 'shoot', x: aim.x + bell() * hand, y: aim.y + bell() * hand }, now += pause); }
    now += rest;
  }
  return player.wallet.coins - before;
}
/** The panel tells the wind in whole rings. */
const archery = hand => stall('archery', hand, ({ wind }, i) => ({ x: -Math.round(drift(wind, i) * 10) / 10, y: 0 }), arrowsPerRound, 2600, 3000);
const tossing = hand => { let owned; return stall('toss', hand, (game, i) => { owned = i; return bottles[i * 3]; }, ringsPerGame, 2400, 3000); };

function bumping(skill) {
  const player = guest(attractions.karts), room = space(player), { karts } = room.fun;
  let now = start;
  const before = player.wallet.coins;
  while (now < start + tenMinutes) {
    now += 50;
    if (karts.phase === 'idle') { now += 1500; funEvent(room, player, { kind: 'karts', mode: 'join' }, now); }
    if (karts.phase === 'run') {
      const own = karts.cars.find(({ id }) => id === 'a'), prey = karts.cars.filter(car => car !== own).sort((a, b) => gap(a, own) - gap(b, own))[skill < .5 ? 1 : 0], a = Math.atan2(prey.y - own.y, prey.x - own.x) + bell() * (1 - skill);
      if (now % 300 < 50) player.steer = { x: Math.cos(a), y: Math.sin(a) };
    }
    updateFun(room, now, { paid() {}, tell() {}, seconds: .05 });
  }
  return player.wallet.coins - before;
}

export const activities = {
  ...Object.fromEntries(Object.entries(crops).filter(([, { place }]) => !place).map(([id, { label }]) => ['Trồng ' + label.toLowerCase(), () => planting(id)])),
  'Trồng cà rốt': () => planting('carrot'), 'Trồng dưa hấu': () => planting('melon'), 'Trồng dưa hấu, bón phân mua': () => planting('melon', true),
  'Câu cá hồ': () => average(40, fishing(pickCatch)), 'Câu cá biển': () => average(40, fishing(pickSeaCatch)),
  'Nhặt đồ rừng (thông, trúc)': () => gathering(['pine', 'bamboo']), 'Nhặt vỏ sò, sao biển': () => gathering(['beach']),
  'Lặn biển, đủ đồ lặn': diving, 'Leo núi, có giày bám đá': climbing,
  'Săn Đồng Voi': () => average(16, () => hunting(['savanna'])), 'Săn Rừng Thông': () => average(16, () => hunting(['pine'])), 'Săn Rừng Thông và Rừng Trúc': () => average(16, () => hunting(['pine', 'bamboo'])),
  'Săn ba khu, đi xe đạp, bắn giỏi': () => average(16, () => hunting(['savanna', 'bamboo', 'pine'], { skill: .025, pace: paces.bike })),
  'Bắn cung, mới chơi': () => average(20, () => archery(.24)), 'Bắn cung, quen tay': () => average(20, () => archery(.13)), 'Bắn cung, rất giỏi': () => average(20, () => archery(.07)),
  'Ném vòng, quen tay (đủ thú bông)': () => average(20, () => tossing(.1)),
  'Xe điện đụng, một mình với máy': () => average(8, () => bumping(.7)), 'Xe điện đụng, mới chơi': () => average(8, () => bumping(.35)),
};
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  console.log('Xu mỗi 10 phút');
  for (const [name, run] of Object.entries(activities)) console.log(String(Math.round(run())).padStart(5) + '  ' + name);
  console.log('    · Đua xe đạp: tối đa 10 (về nhất 5 xu, 5 phút một lần). Tàu siêu tốc −2, vòng quay −' + tickets.wheel + ' mỗi lượt.');
}
