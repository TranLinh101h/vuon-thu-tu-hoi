import { spendable } from './market.mjs';
import { exit, flag, gate, gripLeft, highlanderAt, highlanders, isPeak, launch, metres, near, ropePrice, ropeSlope, scope, shoePrice, sledge, stall, treatFor } from './peak.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clockText = ms => Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0');

/** Everything a climber sees on the screen: strength, height, the clock of the climb and what can be done nearby. */
export function createClimber({ node, send, sound, show, stopMovement, openScope, state }) {
  const gauge = node('div', '', 'air grip'), icon = node('i', '🧗'), bar = node('span', '', 'air-bar'), level = node('b'), text = node('small');
  gauge.hidden = true;
  bar.append(level);
  gauge.append(icon, bar, text);
  document.querySelector('.scene').append(gauge);
  let world = { ropes: [], flag: null, scores: [] }, warned = false, told = '', leaving = false;
  const me = () => state.roster.find(player => player.id === state.identity);
  const ask = (mode, more) => { stopMovement(); send('hike', { mode, ...more }); };

  function draw({ grip, climbAt, warm }, spot, time) {
    const left = grip ? gripLeft(grip, time) : 1, tired = Boolean(grip) && grip.rate > 0 && left < .3;
    level.style.transform = 'scaleX(' + left.toFixed(3) + ')';
    gauge.classList.toggle('low', tired);
    gauge.classList.toggle('fill', Boolean(grip) && grip.rate < 0);
    const words = (tired ? 'Mỏi tay! Tìm gờ đá' : 'Cao ' + metres(spot).toLocaleString('vi') + ' m') + (climbAt ? ' · ⏱ ' + clockText(time - climbAt) : '') + (warm > time ? ' · ♨️' : '');
    if (words !== told) text.textContent = told = words;
    if (tired && !warned) sound.play('beep');
    warned = tired;
  }

  return {
    get world() { return world; },
    sync(next) { world = next ?? world; },
    receive(event) {
      if (event.type !== 'peak') return false;
      const { ropes, flag: owner, scores, act, id } = event, mine = id === state.identity;
      world = { ropes, flag: owner, scores };
      if (act === 'flag') sound.play('win', mine ? 1 : .4);
      else if (act === 'slip') sound.play('oops', mine ? 1 : .35);
      else if (act === 'rope') sound.play('cast', mine ? 1 : .5);
      else if (act === 'pet') sound.play('hug', mine ? 1 : .3);
      return true;
    },
    look(time, active) {
      const spot = state.self?.confirmed, own = me(), high = Boolean(spot && own && isPeak(spot)), free = active && high && !own.trip, { wallet } = state;
      // The simple picture has no mountain, so whoever comes back to the game in it goes home at once.
      if (high && !leaving && document.body.classList.contains('flat')) ask('down');
      leaving = high;
      gauge.hidden = !high || Boolean(own.trip);
      if (high) draw(own, spot, time);
      show('mountain-up', active && !high && state.solid && spot && !own?.behind && near(spot, gate, 90) && '🏔️ Vào núi', () => ask('up'));
      show('mountain-down', free && near(spot, exit) && '🏡 Về Rừng Thông', () => ask('down'));
      const shop = free && near(spot, stall, 90);
      show('buy-shoes', shop && !wallet.owned.includes('grip') && '🥾 Mua giày bám đá · ' + shoePrice + ' xu', () => ask('shoes')).disabled = spendable(wallet) < shoePrice;
      show('buy-rope', shop && !wallet.rope && '🪢 Mua dây leo · ' + ropePrice + ' xu', () => ask('rope')).disabled = spendable(wallet) < ropePrice;
      const mine = world.ropes.find(({ id }) => id === state.identity), edge = free && wallet.rope && ropeSlope(spot);
      show('drop-rope', edge !== false && edge >= 0 && !(mine?.slope === edge && Math.abs(mine.x - spot.x) < 60) && '🪢 Thả dây xuống', () => ask('drop'));
      const beast = free && Object.keys(highlanders).find(id => gap(highlanderAt(id, time), spot) <= highlanders[id].reach + 30), treat = beast && treatFor(beast, wallet);
      show('greet-beast', beast && (wallet.found.includes(beast) ? '🤚 Vuốt ve ' : treat ? '🥕 Cho ăn làm quen ' : '👀 Thích ' + highlanders[beast].treat + ' · ') + highlanders[beast].icon + ' ' + highlanders[beast].label, () => ask('feed', { animal: beast }));
      show('plant-flag', free && near(spot, flag) && (own.climbAt || world.flag?.id !== state.identity) && '🚩 Cắm cờ', () => ask('flag'));
      show('look-around', free && near(spot, scope) && '🔭 Ngắm toàn cảnh', () => { stopMovement(); openScope(); });
      show('ride-sled', free && near(spot, sledge) && '🛷 Trượt xuống trại', () => ask('sled'));
      show('ride-glider', free && near(spot, launch) && '🪂 Bay dù về làng', () => ask('glide'));
      const best = world.scores.length && free && near(spot, flag, 150);
      if (best) gauge.hidden = true;
      return best ? { title: '🏔️ Leo nhanh nhất phòng', text: world.scores.map(({ name, best }, i) => (i + 1) + '. ' + name + ' ' + clockText(best)).join(' · ') } : null;
    },
    reset() { gauge.hidden = true; world = { ropes: [], flag: null, scores: [] }; },
  };
}
