import { zoneOf } from './world.mjs';
import { isBusy, kidAt, kidReach, plays } from './kids.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const words = { hug: ['Hihi, chụt!', 'Thương quá à!', 'Ôm nữa đi!'], spank: ['Ái da! 😳', 'Á, con xin lỗi!', 'Đau mông quá!'], kick: ['Áaaaa!', 'Bay nèeee!', 'Vui quá, nữa đi!'] };

/** Children at play: where they are, what they say and what friends can do with them. */
export function createNursery({ node, button, send, sound, show, stopMovement, startTrip, toast, state }) {
  let kids = [], placed = [], near = null;
  const timers = new Set();
  const list = node('div', '', 'places'), family = node('details', '', 'family'), title = node('summary');
  family.append(title, list);
  const mine = kid => kid.parents.includes(state.identity);
  const named = ({ name }) => 'bé ' + name;
  const ask = mode => { if (!near) return; stopMovement(); send('kid', { kid: near.id, mode }); };
  const later = (ms, run) => { const timer = setTimeout(() => { timers.delete(timer); run(); }, ms); timers.add(timer); };

  function noises({ play }) {
    const spot = state.self, loud = Math.max(0, 1 - gap(play, spot ?? play) / 620) * (play.by === state.identity ? 1 : .7);
    if (loud < .05) return;
    if (play.kind === 'hug') { sound.play('hug', loud); later(1250, () => sound.play('kiss', loud)); later(1900, () => sound.play('giggle', loud)); }
    else if (play.kind === 'spank') { for (const hit of plays.spank.hits) later(hit, () => sound.play('smack', loud)); later(1500, () => sound.play('giggle', loud)); }
    else { later(plays.kick.hits[0], () => sound.play('boing', loud)); later(1500, () => sound.play('thud', loud * .6)); later(2500, () => sound.play('giggle', loud)); }
  }
  /** What stands above a child: what it says, or its name and what it is up to. */
  function caption(kid) {
    if (kid.play) return kid.since < 2600 ? words[kid.play][Math.floor(kid.at / 1000) % 3] : 'Hihi!';
    return (mine(kid) ? '💕 ' : '') + 'Bé ' + kid.name + (kid.away ? ' · tới ' + kid.haunt.label : ' · ' + kid.haunt.doing);
  }

  return {
    sync(next) { kids = next ?? []; },
    receive(event) {
      if (event.type === 'kids') { kids = event.kids; return true; }
      if (event.type !== 'kid') return false;
      kids = kids.map(kid => kid.id === event.kid.id ? event.kid : kid);
      noises(event.kid);
      return true;
    },
    get mine() { return kids.filter(mine); },
    /** Everybody with their place right now. */
    place(time) {
      placed = kids.map(kid => {
        const spot = { id: kid.id, animal: kid.animal, name: kid.name, parents: kid.parents, at: kid.play?.at, ...kidAt(kid, time) };
        spot.text = caption(spot);
        return spot;
      });
      return placed;
    },
    /** The own children in one area, for the maps. */
    around: (zone, glyphs) => placed.filter(kid => mine(kid) && zoneOf(kid) === zone).map(({ x, y, animal, name }) => ({ x, y, name, icon: glyphs[animal] ?? '🐾', near: true })),
    /** While somebody plays with a child both keep still. */
    busy(time) { return kids.some(({ play }) => play?.by === state.identity && time < play.at + plays[play.kind].busy); },
    /** What each grown-up is doing with a child: { id, kind, time, x, y }. */
    minders(time) { return kids.flatMap(({ play }) => play && time >= play.at && time < play.at + plays[play.kind].busy ? [{ id: play.by, kind: play.kind, time: time - play.at, x: play.x, y: play.y }] : []); },
    look(time, active) {
      const spot = state.self, free = active && spot && !state.roster.find(({ id }) => id === state.identity)?.ride;
      near = null;
      if (free) { let best = kidReach; for (const kid of placed) { const away = gap(kid, spot); if (away < best) { best = away; near = kid; } } }
      const resting = near && isBusy(kids.find(({ id }) => id === near.id), time);
      for (const [mode, { label, icon }] of Object.entries(plays)) show('kid-' + mode, near && icon + ' ' + label + (mode === 'hug' ? ' ' + named(near) : ''), () => ask(mode), mode === 'hug' ? 'button primary' : 'button').disabled = Boolean(resting);
    },
    /** The family on the large map: a tap walks to the child. */
    openMap(zone, glyphs, close) {
      const own = placed.filter(mine);
      if (own.length) document.getElementById('map-places').prepend(family); else family.remove();
      title.textContent = '👶 Các bé nhà mình (' + own.length + ')';
      list.replaceChildren(...own.map(kid => button((glyphs[kid.animal] ?? '🐾') + ' ' + kid.name + ' · ' + kid.haunt.icon + ' ' + kid.haunt.label, () => {
        const now = placed.find(({ id }) => id === kid.id);
        if (!now) return;
        close();
        if (zoneOf(now) !== zone) return toast('Bé ' + kid.name + ' đang ở ' + kid.haunt.label + '. ' + { deep: 'Lặn xuống biển để gặp bé.', peak: 'Lên núi để gặp bé.', land: 'Về vườn để gặp bé.' }[zoneOf(now)]);
        startTrip(now, 46, () => {});
      })));
    },
    reset() { kids = placed = []; near = null; for (const timer of timers) clearTimeout(timer); timers.clear(); },
  };
}
