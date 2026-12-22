import { inSea, island, pier, regionAt, shoreline, trailDistance } from './world.mjs';

/** The volleyball court. The net runs along x = net. */
export const court = { net: 330, left: 190, right: 470, top: 1520, bottom: 1645 };
export const ballReach = 48;
export const inCourt = ({ x, y }, room = 0) => x > court.left - room && x < court.right + room && y > court.top - room && y < court.bottom + room;
/** Where the ball is: { x, y, high, resting }. */
export function ballAt(ball, time) {
  const t = Math.max(0, Math.min(1, (time - ball.start) / (ball.end - ball.start)));
  return { x: ball.from.x + (ball.to.x - ball.from.x) * t, y: ball.from.y + (ball.to.y - ball.from.y) * t, high: Math.sin(t * Math.PI) * ball.high, resting: t >= 1 };
}

export const castleStages = 5;
export const castleStays = 5 * 60000;
export const castleReach = 62;
/** Dry sand with room for a castle. */
export const canBuild = point => regionAt(point) === 'beach' && point.y > 1450 && !inSea(point) && !inCourt(point, 30) && Math.abs(point.x - pier.x) > 60 && trailDistance(point.x, point.y, 40) >= 40;

/** Rowing boats wait at the end of the pier and around the island. Returns where the boat floats, or nothing. */
export function dockAt({ x, y }) {
  if (Math.hypot(x - pier.x, y - (pier.bottom - 25)) < 90) return { x: pier.x + 66, y: pier.bottom - 14 };
  const far = Math.hypot(x - island.x, y - island.y) || 1;
  if (far < island.r + 40) return { x: island.x + (far < 4 ? 0 : (x - island.x) / far) * (island.r + 32), y: island.y + (far < 4 ? -1 : (y - island.y) / far) * (island.r + 32) };
}
/** Where somebody steps ashore, or nothing in open water. */
export function landingAt({ x, y }) {
  if (Math.hypot(x - pier.x, y - pier.bottom) < 120) return { x: pier.x, y: pier.bottom - 24 };
  const far = Math.hypot(x - island.x, y - island.y) || 1;
  if (far < island.r + 90) return { x: island.x + (x - island.x) / far * (island.r - 26), y: island.y + (y - island.y) / far * (island.r - 26) };
  if (y - shoreline(x) < 110) return { x, y: shoreline(x) - 26 };
}
