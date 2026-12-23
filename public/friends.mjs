import { placesAt } from './map.mjs';
import { regionAt, regions, zoneOf } from './world.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** Pixels of the land in one metre. */
const metre = 40;
/** From here on somebody counts as standing still. */
const rest = 700;

/** Remembers which way everybody walks, from one look at the map to the next. */
export function createTracks() {
  const tracks = new Map();
  return {
    watch(players, now) {
      const here = new Set(players.map(({ id }) => id));
      for (const id of tracks.keys()) if (!here.has(id)) tracks.delete(id);
      for (const { id, x, y } of players) {
        const last = tracks.get(id), moved = last ? gap(last, { x, y }) : 0;
        // A jump is a new part of the world or a seat, not a walk.
        if (!last || moved > 300) tracks.set(id, { x, y, heading: 0, at: -Infinity });
        else if (moved > 9) Object.assign(last, { heading: Math.atan2(x - last.x, last.y - y), at: now, x, y });
      }
    },
    /** The direction on the map with north up, or null for somebody who stands still. */
    headingOf(id, now) { const track = tracks.get(id); return track && now - track.at < rest ? track.heading : null; },
  };
}

/** Where to go for a friend in another part of the world. Under water the way out is up, from anywhere. */
export function doorTo(self, friend) {
  const here = zoneOf(self), there = zoneOf(friend);
  if (here === there || here === 'deep') return null;
  return placesAt(self).find(({ id }) => id === (here === 'peak' ? 'exit' : there === 'deep' ? 'dive' : 'gate')) ?? null;
}

/** Friends on the maps: where they are, which way they walk, and a walk that keeps up with them. */
export function createFriends({ node, button, toast, startTrip, glyphs, state }) {
  const tracks = createTracks(), section = node('details', '', 'family friends'), title = node('summary'), list = node('div', '', 'places'), rows = new Map();
  section.open = true;
  section.append(title, list);
  let leave = () => {};
  const all = () => state.players.filter(({ id, online }) => id !== state.identity && online);
  const find = id => all().find(friend => friend.id === id);
  const icon = ({ animal }) => glyphs[animal] ?? '🐾';

  function describe(friend) {
    const away = zoneOf(friend) === zoneOf(state.self) ? Math.round(gap(friend, state.self) / metre) + ' m' : regions[regionAt(friend)].icon;
    return icon(friend) + ' ' + friend.name + ' · ' + regions[regionAt(friend)].label + ' · ' + away;
  }
  function visit(id) {
    leave();
    const friend = find(id);
    if (!friend) return toast('Bạn ấy vừa rời vườn.');
    const here = zoneOf(state.self), there = zoneOf(friend);
    if (here === there) return startTrip(friend, 64, () => toast('Tới chỗ ' + friend.name + ' rồi!'), () => { const now = find(id); return now && zoneOf(now) === here ? now : null; });
    const door = doorTo(state.self, friend), way = { deep: 'Nổi lên mặt nước', peak: 'Xuống núi', land: '' }[here], last = { deep: 'tới Điểm lặn rồi lặn xuống', peak: 'tới Cổng núi rồi leo lên', land: '' }[there], text = [way, last].filter(Boolean).join(', ');
    toast(friend.name + ' đang ở ' + regions[regionAt(friend)].label + '. ' + text[0].toUpperCase() + text.slice(1) + ' nhé.');
    if (door) startTrip(door, door.reach, () => {});
  }

  return {
    visit,
    watch(now) { tracks.watch(all(), now); },
    /** Marks for the maps. A friend in another part of the world stands at the way there. */
    marks(now) {
      return all().flatMap(friend => {
        const { id, name, x, y } = friend, mark = { id, name, icon: icon(friend) };
        if (zoneOf(friend) === zoneOf(state.self)) return [{ ...mark, x, y, heading: tracks.headingOf(id, now) }];
        const door = doorTo(state.self, friend);
        return door ? [{ ...mark, name: name + ' ' + regions[regionAt(friend)].icon, x: door.x, y: door.y, heading: null }] : [];
      });
    },
    /** The list next to the large map. A tap walks to the friend. */
    openMap(close) { leave = close; this.refresh(); },
    refresh() {
      const friends = all(), places = document.getElementById('map-places');
      if (!friends.length) return section.remove();
      if (section.parentElement !== places) places.prepend(section);
      // Buttons stay in place while the text changes, so that a tap never misses.
      for (const [id, row] of rows) if (!friends.some(friend => friend.id === id)) { row.remove(); rows.delete(id); }
      for (const friend of friends) {
        if (!rows.has(friend.id)) { const row = button('', () => visit(friend.id)); rows.set(friend.id, row); list.append(row); }
        const row = rows.get(friend.id), text = describe(friend);
        if (row.textContent !== text) row.textContent = text;
      }
      const heading = '🧭 Bạn đang chơi (' + friends.length + ')';
      if (title.textContent !== heading) title.textContent = heading;
    },
  };
}
