import { crops, sow } from '../public/farm.mjs';
import { gate, launch, rideAt, slopes } from '../public/peak.mjs';
import { haunts } from '../public/kids.mjs';
import { sets, wardrobe } from '../public/market.mjs';
import { animals } from '../public/world.mjs';
import { openStage, quietFrame } from './stage.mjs';

/** The most one picture may cost. A change that needs more has to save it somewhere else first. */
export const limits = { calls: 170, triangles: 360000 };

/** Six friends standing together, the most a room can hold, each in a full outfit with everything on. */
const outfits = [...Object.values(sets).map(({ items }) => Object.fromEntries(items.map(id => [wardrobe[id].slot, id]))), { hat: 'plushlion', eyes: 'googly', top: 'raincoat', pants: 'mermaid', back: 'angel', friend: 'penguin' }];
const full = outfits.map(outfit => ({ friend: 'crab', back: 'butterfly', eyes: 'mustache', ...outfit }));
const friends = (x, y, more = {}) => animals.map((animal, i) => ({ id: i ? 'p' + i : 'me', animal, name: animal, x: x + i % 3 * 60 - 60, y: y + (i > 2 ? 50 : 0), vx: 0, vy: 0, speed: 0, online: true, outfit: full[i], ...more }));
const ripe = (crop, now) => ({ ...sow(crop, now - 1e9), growth: 1e9 });
const inBeds = Object.keys(crops).filter(id => crops[id].place !== 'tree');
/** Every field sown with something else in every bed. */
const harvest = time => ({ taken: {}, fields: animals.map((_, field) => ({ id: field ? 'p' + field : 'me', field, beds: [...Array.from({ length: 9 }, (_, bed) => ripe(inBeds[(field * 9 + bed) % inBeds.length], time)), ripe('orange', time), ripe('mango', time)], open: 9, sprinklers: [0, 1, 2, 3], scarecrow: true })) });

/** Every glider that can be in the air at once. */
const gliders = time => friends(launch.x, launch.y).map((friend, i) => { const trip = { kind: 'glide', at: time - 6900 - i * 700 }, { x, y, vx, vy } = rideAt(trip, time); return { ...friend, x, y, vx, vy, trip }; });
const wall = slopes[1];
/** Children around their parents, more than a family usually has in one place. */
const kids = (x, y, haunt) => animals.map((animal, i) => ({ id: 'kid' + i, animal, name: animal, parents: ['me'], text: animal, haunt: haunts[haunt], x: x + i % 3 * 45 - 50, y: y + 70 + (i > 2 ? 40 : 0), vx: 0, vy: 0, speed: 0, high: 0, since: 0, act: haunts[haunt].acts[0] }));

/** name: what the players and the rest of the frame look like. */
export const areas = {
  'Vườn nhà': () => ({ children: kids(450, 280, 'village'), players: friends(450, 280) }),
  'Nông trại': () => ({ players: friends(480, 850) }),
  'Nông trại đầy cây': ({ time }) => ({ children: kids(480, 850, 'farm'), players: friends(480, 850), farm: harvest(time) }),
  'Vườn cây đầy quả': ({ time }) => ({ players: friends(980, 860), farm: harvest(time) }),
  'Rừng Thông': () => ({ children: kids(520, -470, 'pine'), players: friends(520, -470) }),
  'Đồng Voi': () => ({ children: kids(1520, 960, 'savanna'), players: friends(1520, 960) }),
  'Khu vui chơi': () => ({ children: kids(2250, 290, 'park'), players: friends(2250, 290) }),
  'Bãi biển': () => ({ children: kids(640, 1560, 'beach'), players: friends(640, 1560) }),
  'Đảo dừa': () => ({ players: friends(1240, 2110) }),
  'Rạn san hô': () => ({ children: kids(200, 8230, 'reef'), players: friends(200, 8230) }),
  'Rừng tảo bẹ': () => ({ players: friends(1640, 8330) }),
  'Xác tàu đắm': () => ({ players: friends(2640, 8330) }),
  'Cổng núi': () => ({ players: friends(gate.x, gate.y + 60) }),
  'Trại chân núi': () => ({ players: friends(560, -5440) }),
  'Suối nước nóng': () => ({ players: friends(610, -6330) }),
  'Vách đá': () => ({ players: friends((wall.wall[0] + wall.wall[1]) / 2, (wall.from + wall.to) / 2), peak: { ropes: slopes.map((slope, i) => ({ id: 'p' + (i + 1), slope: i, x: slope.wall[0] + 140 })), flag: null, scores: [] } }),
  'Hang pha lê': () => ({ players: friends(960, -7240) }),
  'Đỉnh núi': () => ({ children: kids(530, -7960, 'summit'), players: friends(530, -7960), peak: { ropes: [], flag: { id: 'me', name: 'corgi' }, scores: [] } }),
  'Dù bay về làng': ({ time }) => ({ players: gliders(time) }),
};

/** Opens the 3D view and returns a function that draws one area and tells what it cost. */
export async function measure() {
  const view = await openStage();
  let now = 10000;
  return name => {
    // The first pictures after a jump still load the surroundings.
    for (let i = 0; i < 14; i++) { const frame = quietFrame(now += 33); view.render(Object.assign(frame, areas[name](frame))); }
    return view.stats;
  };
}
