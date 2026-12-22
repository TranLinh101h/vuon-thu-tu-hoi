import { driveKart, kartsLeast, kartStarts, ringsPerGame, ringsToWin, tickets } from './park.mjs';
import { wardrobe } from './market.mjs';

/** Bumper cars and ring toss as the player sees them. */
export function createFair({ send, toast, sound, tell, play, state }) {
  let cars = [], heard = 0, wish = { x: 0, y: 0 }, bumps = [], rings = [], beeped = 0;
  const me = () => state.roster.find(player => player.id === state.identity);
  const left = until => Math.max(0, Math.ceil((until - state.time()) / 1000));
  return {
    /** The stick steers a car now. */
    steering: fun => me()?.fun?.kind === 'karts' && fun?.karts.phase === 'run',
    steer(input) { wish = input; },
    receive(event) {
      if (event.type === 'karts') {
        heard = performance.now();
        const shown = new Map(cars.map(car => [car.id, car]));
        cars = event.cars.map(([id, x, y, a, vx, vy, hits]) => ({ id, hits, real: { x, y, a, vx, vy }, show: shown.get(id)?.show ?? { x, y, a } }));
        for (const [id, x, y] of event.bumps) {
          bumps.push({ x, y, started: heard });
          sound.play('bump', id === state.identity ? 1 : me()?.fun?.kind === 'karts' ? .5 : state.nearness({ x, y }) * .5);
        }
        return true;
      }
      if (event.type === 'ring') {
        const now = performance.now(), mine = event.id === state.identity;
        rings.push({ ...event, started: now });
        sound.play('arrow', mine ? .7 : .2);
        setTimeout(() => {
          sound.play(event.caught ? 'bell' : 'oops', mine ? 1 : .25);
          if (mine && event.caught) toast('⭕ Trúng cổ chai!');
        }, 520);
        return true;
      }
      return false;
    },
    /** Cars are drawn where they should be by now, so steering answers without waiting for the server. */
    frame(now, fun, seconds) {
      const late = Math.min(320, now - heard + 70) / 1000, blend = 1 - Math.exp(-seconds * 16);
      bumps = bumps.filter(({ started }) => now - started < 300);
      rings = rings.filter(({ started }) => now - started < 520);
      const { karts } = fun;
      if (karts.phase !== 'run') return { bumps, rings, cars: karts.cars.map(car => ({ ...car, ...kartStarts[car.spot], hits: 0 })) };
      return { bumps, rings, cars: karts.cars.map(car => {
        const known = cars.find(({ id }) => id === car.id);
        if (!known) return { ...car, ...kartStarts[car.spot], hits: 0 };
        const guess = { ...known.real }, { show } = known;
        for (let t = late; t > 0; t -= .04) driveKart(guess, car.id === state.identity ? wish : {}, Math.min(.04, t));
        show.x += (guess.x - show.x) * blend; show.y += (guess.y - show.y) * blend;
        show.a += Math.atan2(Math.sin(guess.a - show.a), Math.cos(guess.a - show.a)) * blend;
        return { ...car, x: show.x, y: show.y, a: show.a, hits: known.hits };
      }) };
    },
    kartsPanel(own, fun) {
      const { karts } = fun;
      if (karts.phase === 'gather') {
        const count = left(karts.startsAt);
        if (count !== beeped && count <= 3) sound.play(count ? 'beep' : 'zoom');
        beeped = count;
        return tell('🚗 Bắt đầu sau ' + count + ' giây', karts.cars.length + '/' + kartStarts.length + ' người · thiếu người thì có ' + kartsLeast + ' xe với máy. Lao vào xe khác để tính điểm', [['leave', 'Xuống xe', () => play('karts', 'leave')]]);
      }
      const list = karts.cars.map(car => ({ ...car, hits: cars.find(({ id }) => id === car.id)?.hits ?? 0 })).sort((a, b) => b.hits - a.hits), mine = list.find(({ id }) => id === own.id);
      tell('🚗 ' + (mine?.hits ?? 0) + ' cú đụng · còn ' + left(karts.endsAt) + ' giây', 'Dẫn đầu: ' + (list[0].id === own.id ? 'bạn' : list[0].name) + ' · ' + list[0].hits, [['leave', 'Bỏ cuộc', () => play('karts', 'leave')]]);
    },
    /** Returns true while a ring can be thrown. */
    tossPanel(own, fun) {
      const game = fun.toss[own.id];
      if (!game) { tell('', '', []); return false; }
      const over = game.ring >= ringsPerGame, leave = ['leave', 'Rời quầy', () => play('toss', 'leave')];
      if (!over) tell('⭕ Vòng ' + (game.ring + 1) + '/' + ringsPerGame + ' · trúng ' + game.caught, 'Kéo để ngắm cổ chai, thả để ném · trúng ' + ringsToWin + ' vòng là có thú bông', [leave]);
      else tell(game.prize ? '🎉 Trúng ' + game.caught + ' vòng' : '⭕ Trúng ' + game.caught + ' vòng', game.prize === 'coins' ? 'Bạn có đủ thú bông rồi nên nhận xu thay' : game.prize ? 'Bạn được ' + wardrobe[game.prize].icon + ' ' + wardrobe[game.prize].label + ', mặc ở Cửa hàng' : 'Cần trúng ' + ringsToWin + ' vòng để có thú bông',
        [['again', 'Chơi lại · ' + tickets.toss + ' xu', () => play('toss', 'join')], ...(game.prize && game.prize !== 'coins' ? [['wear', 'Đội luôn', () => { play('toss', 'leave'); send('shop', { mode: 'wear', item: game.prize }); }]] : []), leave]);
      return !over;
    },
    reset() { cars = []; bumps = []; rings = []; },
  };
}
