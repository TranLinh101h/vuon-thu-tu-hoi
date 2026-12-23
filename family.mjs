import { randomInt } from 'node:crypto';
import { bedState, removeWorm, water } from './public/farm.mjs';
import { freshStart, isBusy, kickEnd, kidAt, kidNames, kidReach, mostKids, plays } from './public/kids.mjs';

/** More than this and a room gets crowded. The others stay in the profiles of their parents. */
const mostInRoom = 60;
const chance = () => randomInt(1e6) / 1e6;

/** Children both parents have. A family is two profiles, whatever room they meet in. */
const shared = ([a, b]) => (a?.wallet?.kids ?? []).filter(({ id }) => b?.wallet?.kids?.some(other => other.id === id));
export const isFullHouse = parents => shared(parents).length >= mostKids;

/** A new child of two players. It is written into both profiles and never grows up. */
export function bear(garden, parents, now, makeId) {
  if (isFullHouse(parents)) return null;
  const taken = new Set(parents.flatMap(({ wallet }) => wallet.kids.map(({ name }) => name))), names = kidNames.filter(name => !taken.has(name)), pick = names.length ? names : kidNames;
  const record = { id: makeId(), animal: parents[0].animal, name: pick[randomInt(pick.length)], born: now, start: freshStart([...garden.children.values()], now, chance) };
  for (const { wallet } of parents) wallet.kids.push(record);
  for (const parent of parents) bringKids(garden, parent);
  return garden.children.get(record.id);
}

/** The children of somebody who came into the room play here too. Returns whether anything changed. */
export function bringKids(garden, player) {
  let changed = false;
  for (const record of player.wallet?.kids ?? []) {
    const kid = garden.children.get(record.id);
    if (!kid && garden.children.size >= mostInRoom) break;
    if (kid?.parents.some(({ id }) => id === player.id)) continue;
    if (kid) kid.parents.push({ id: player.id, field: player.spawn });
    else garden.children.set(record.id, { ...record, parents: [{ id: player.id, field: player.spawn }], late: 0, play: null,
      get field() { return this.parents[0]?.field ?? 0; } });
    changed = true;
  }
  return changed;
}
/** They stay as long as one of their parents has a place in the room. */
export function takeKids(garden, id) {
  let changed = false;
  for (const [key, kid] of garden.children) {
    if (!kid.parents.some(parent => parent.id === id)) continue;
    kid.parents = kid.parents.filter(parent => parent.id !== id);
    if (!kid.parents.length) garden.children.delete(key);
    changed = true;
  }
  return changed;
}

/** What everybody may know about a child. The first parent in the room decides which field it looks after. */
export const kidView = ({ id, animal, name, born, start, field, parents, late, play }) => ({ id, animal, name, born, start, field, parents: parents.map(parent => parent.id), late: late || undefined, play: play ?? undefined });
export const kidsView = garden => [...garden.children.values()].map(kidView);

/** A hug, a smack or a kick for a child close by: { problem } or { kid, busy }. */
export function kidEvent(garden, player, { kid: id, mode }, now) {
  const kid = garden.children.get(id);
  if (!kid || !Object.hasOwn(plays, mode ?? '')) return { problem: 'Bé vừa chạy đi chỗ khác rồi.' };
  if (player.ride) return { problem: 'Xuống xe rồi hãy chơi với bé nhé.' };
  if (isBusy(kid, now)) return { problem: 'Đợi bé một chút nhé.' };
  const { x, y } = kidAt(kid, now);
  // The picture of a player is a little behind, so running children get some leeway.
  if (Math.hypot(x - player.x, y - player.y) > kidReach + 45) return { problem: 'Lại gần bé thêm chút nhé.' };
  const round = value => Math.round(value * 10) / 10, dx = round(x - player.x), dy = round(y - player.y) || (dx ? 0 : 1);
  kid.play = { kind: mode, at: now, by: player.id, x: round(x), y: round(y), dx, dy };
  if (mode === 'kick') { const end = kickEnd({ x, y }, dx, dy); Object.assign(kid.play, { tx: round(end.x), ty: round(end.y) }); }
  kid.late += plays[mode].lasts;
  return { kid, busy: plays[mode].busy };
}

/** Children on the farm really help: they water thirsty beds of their parents and pick off worms. Returns the parents whose farm changed. */
export function helpOut(garden, players, now) {
  const helped = new Set();
  for (const kid of garden.children.values()) {
    const { act, bed } = kidAt(kid, now);
    if (bed === undefined || act !== 'pour' && act !== 'dig') continue;
    const parent = players.get(kid.parents[0]?.id), plant = parent?.wallet.farm[bed], state = bedState(plant, now);
    if (state?.worm) removeWorm(plant, now);
    else if (state?.dry) water(plant, now);
    else continue;
    helped.add(parent);
  }
  return helped;
}
