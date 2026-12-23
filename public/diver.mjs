import { airLeft, chest, chestReach, chestWait, deepRegion, deeps, isDeep, swimmerAt, swimmers } from './deep.mjs';
import { inSea } from './world.mjs';

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/** Everything a diver sees on the screen: how much air is left and what can be done down there. */
export function createDiver({ node, send, toast, sound, show, stopMovement, state }) {
  const gauge = node('div', '', 'air'), tank = node('i', '🫧'), bar = node('span', '', 'air-bar'), level = node('b'), text = node('small');
  gauge.hidden = true;
  gauge.setAttribute('role', 'status');
  bar.append(level);
  gauge.append(tank, bar, text);
  document.querySelector('.scene').append(gauge);
  let warned, told = '', leaving = false;
  const me = () => state.roster.find(player => player.id === state.identity);
  const ask = (mode, more) => { stopMovement(); send('dive', { mode, ...more }); };

  function drawAir({ air, stung }, spot, time) {
    if (!air) return;
    const left = airLeft(air, time), seconds = Math.ceil(left / Math.max(1, air.rate)), low = air.rate > 0 && seconds <= 10;
    level.style.transform = 'scaleX(' + (left / air.most).toFixed(3) + ')';
    gauge.classList.toggle('low', low);
    gauge.classList.toggle('fill', air.rate < 0);
    const words = stung ? '🪼 Tê tê, bơi chậm một lúc' : air.rate < 0 ? 'Đang nạp hơi' : 'Còn ' + (seconds >= 60 ? Math.floor(seconds / 60) + ' phút ' + seconds % 60 : seconds) + ' giây · sâu ' + deeps[deepRegion(spot.x)].metres + ' m';
    if (words !== told) text.textContent = told = words;
    if (low && seconds !== warned && (seconds <= 5 || seconds === 10)) {
      if (seconds === 10) toast('Sắp hết hơi! Bơi vào cột bong bóng hoặc nổi lên nhé.');
      sound.play('beep');
    }
    warned = seconds;
  }

  return {
    /** Something that happened down there. The 3D view shows the rest. */
    receive(event) {
      if (event.type !== 'sea') return false;
      if (event.act === 'chest') sound.play('win');
      else if (event.act === 'pull') sound.play('thud', event.id === state.identity ? 1 : .5);
      else sound.play('hug', event.id === state.identity ? 1 : .3);
      return true;
    },
    look(time, active) {
      const spot = state.self?.confirmed, own = me(), deep = Boolean(spot && own && isDeep(spot));
      // The simple picture has no sea floor, so whoever comes back to the game in it goes up at once.
      if (deep && !leaving && document.body.classList.contains('flat')) ask('up');
      leaving = deep;
      gauge.hidden = !deep || !own.air;
      if (deep) drawAir(own, spot, time);
      show('dive-down', active && !deep && state.solid && (own?.ride === 'boat' || !own?.ride && inSea(spot)) && '🤿 Lặn xuống', () => ask('down'));
      const free = active && deep, wait = free && gap(spot, chest) <= chestReach && Math.ceil(((state.wallet.chestAt ?? 0) + chestWait - time) / 60000);
      show('pull-chest', wait !== false && (wait > 0 ? '🎁 Rương trống · ' + wait + ' phút nữa' : '🎁 Kéo nắp rương'), () => ask('chest')).disabled = wait > 0;
      const friend = free && Object.keys(swimmers).find(id => { const at = swimmerAt(id, time); return at && gap(at, spot) <= swimmers[id].reach + 40; });
      show('pet-swimmer', friend && '🤚 Vuốt ve ' + swimmers[friend].icon + ' ' + swimmers[friend].label, () => ask('pet', { animal: friend }));
      show('dive-up', free && '⬆ Nổi lên', () => ask('up'), 'button');
    },
    reset() { gauge.hidden = true; warned = undefined; },
  };
}
