import { randomInt } from 'node:crypto';
import { ballReach, canBuild, castleReach, castleStages, castleStays, court } from './public/beach.mjs';
import { isAway } from './whereabouts.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const spread = far => randomInt(far * 2 + 1) - far;
const between = (value, low, high) => Math.max(low, Math.min(high, value));
const middle = { x: court.net - 70, y: (court.top + court.bottom) / 2 };
export const createBeach = () => ({ ball: { from: middle, to: middle, start: 0, end: 1, high: 0, rally: 0, idle: true }, castles: [], next: 1, changed: false });
export const beachView = ({ ball, castles }) => ({ ball: { from: ball.from, to: ball.to, start: ball.start, end: ball.end, high: ball.high, rally: ball.rally, last: ball.last }, castles });

/** Adds a stage to the castle at the player's feet, or starts a new one. */
export function buildCastle(room, player, now) {
  const { beach } = room;
  if (!canBuild(player)) return { problem: 'Tìm chỗ cát khô để đắp nhé.' };
  if (now < (player.builtAt ?? 0) + 700) return {};
  const near = beach.castles.filter(castle => gap(castle, player) <= castleReach).sort((a, b) => gap(a, player) - gap(b, player))[0];
  if (near && near.stage >= castleStages) return { problem: 'Lâu đài này xong rồi, đắp cái khác bên cạnh nhé.' };
  player.builtAt = now;
  const castle = near ?? { id: 'c' + beach.next++, x: Math.round(player.x + (player.facing || 1) * 34), y: Math.round(player.y - 6), stage: 0 };
  castle.stage++;
  castle.until = now + castleStays;
  if (!near) { beach.castles.push(castle); if (beach.castles.length > 8) beach.castles.shift(); }
  beach.changed = true;
  return { work: { kind: 'sand', x: castle.x, y: castle.y }, notice: castle.stage === castleStages ? '🏰 Xong một lâu đài cát!' : undefined };
}

function hit(beach, player, now) {
  const { ball } = beach, right = ball.to.x < court.net, friends = beach.players.filter(friend => friend !== player && friend.x > court.left - 40 && friend.x < court.right + 40 && friend.x > court.net === right && friend.y > court.top - 60 && friend.y < court.bottom + 60);
  const goal = friends.length ? friends[randomInt(friends.length)] : { x: court.net + (right ? 75 : -75), y: middle.y };
  const to = { x: Math.round(right ? between(goal.x + spread(48), court.net + 26, court.right) : between(goal.x + spread(48), court.left, court.net - 26)), y: Math.round(between(goal.y + spread(40), court.top, court.bottom)) };
  const rally = ball.rally + 1;
  Object.assign(ball, { from: ball.to, to, start: now, end: now + 1500 - Math.min(rally, 16) * 30, high: 2.9, rally, idle: false, last: player.id });
  beach.changed = true;
}

/** The ball bounces off whoever stands where it comes down. Returns true when everybody has to hear about it. */
export function updateBeach(room, now) {
  const { beach } = room, { ball } = beach;
  if (now >= ball.end) {
    beach.players = [...room.players.values()].filter(player => player.socket && !player.ride && !player.behind && !isAway(room, player));
    const player = beach.players.filter(guest => gap(guest, ball.to) <= ballReach).sort((a, b) => gap(a, ball.to) - gap(b, ball.to))[0];
    if (player) hit(beach, player, now);
    // A late step still counts, a slow connection should not lose the rally.
    else if (!ball.idle && now > ball.end + 250) { ball.idle = true; ball.rally = 0; beach.changed = true; }
  }
  const { length } = beach.castles;
  beach.castles = beach.castles.filter(({ until }) => now < until);
  const changed = beach.changed || length !== beach.castles.length;
  beach.changed = false;
  return changed;
}
