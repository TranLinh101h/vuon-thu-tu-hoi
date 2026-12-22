import { ballAt, canBuild, castleReach, castleStages, dockAt } from './beach.mjs';

/** Boats, sandcastles and the ball as the player sees them. */
export function createBeachgoer({ send, toast, sound, show, stopMovement, state }) {
  let world = { ball: null, castles: [] };
  const me = () => state.roster.find(player => player.id === state.identity);
  return {
    get world() { return world; },
    sync(next) { world = next ?? world; },
    receive(event) {
      if (event.type !== 'beach') return false;
      const { ball } = event, fresh = ball.start !== world.ball?.start;
      world = event;
      if (fresh && ball.rally) {
        sound.play('smash', state.nearness(ball.from));
        if (ball.rally % 10 === 0 && state.nearness(ball.from) > .3) toast('🏐 ' + ball.rally + ' lần liên tiếp!');
      }
      return true;
    },
    look(time, active) {
      const spot = state.self?.confirmed, own = me(), free = active && spot && !own?.ride && !own?.behind;
      show('take-boat', free && dockAt(spot) && '🚣 Lên thuyền', () => { stopMovement(); send('bike', { mode: 'sail' }); });
      const castle = free && canBuild(spot) && world.castles.find(({ x, y }) => Math.hypot(x - spot.x, y - spot.y) <= castleReach);
      show('build-castle', free && canBuild(spot) && !(castle?.stage >= castleStages) && (castle ? '🏰 Đắp tiếp · ' + castle.stage + '/' + castleStages : '🏰 Đắp lâu đài cát'), () => { stopMovement(); send('castle'); }, 'button');
    },
    ball: time => world.ball && ballAt(world.ball, time),
    reset() { world = { ball: null, castles: [] }; },
  };
}
