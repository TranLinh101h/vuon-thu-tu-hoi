const sample = 45, spikes = 4;
/** Slower than this many seconds per frame counts as lagging, faster than the second value as fluent. */
const lagging = .02, fluent = .0182;

/**
 * Picks the picture quality from the time between frames. Level 0 is the best picture, `last` the lightest.
 *
 * A screen only shows whole refreshes, so a lighter picture often looks no faster until several steps are gone.
 * Therefore it keeps going down while frames are late, and goes back only when even the lightest picture did not help.
 */
export function createPacer({ last, start = 0 }) {
  let level = Math.min(last, Math.max(0, start)), times = [], clock = 0;
  let origin = null, calmSince = 0, retryAfter = 12, resting = 0, rest = 90, trial = false;
  const go = next => { level = next; times = []; calmSince = clock; return level; };
  return {
    get level() { return level; },
    /** Feed the seconds since the previous frame. Returns the new level when it changes. */
    step(seconds) {
      if (!(seconds > 0) || seconds > 1) { times = []; return; }
      clock += seconds;
      times.push(seconds);
      if (times.length < sample) return;
      // A few long frames are hiccups, not the pace of the machine.
      const steady = times.sort((a, b) => a - b).slice(0, sample - spikes), pace = steady.reduce((sum, value) => sum + value, 0) / steady.length;
      times = [];
      if (pace > lagging) {
        calmSince = clock;
        if (trial) { trial = false; retryAfter = Math.min(600, retryAfter * 4); return go(level + 1); }
        if (clock < resting) return;
        if (level < last) { origin ??= { level, pace }; return go(Math.min(last, level + (pace > .045 ? 2 : 1))); }
        // Battery saving, a busy processor or a slow screen: the better picture costs nothing here.
        if (origin && pace > origin.pace * .92) { const { level: back } = origin; origin = null; resting = clock + rest; rest = Math.min(1200, rest * 3); return go(back); }
        origin = null;
        return;
      }
      if (pace > fluent) { calmSince = clock; return; }
      origin = null;
      if (trial && clock - calmSince > 6) trial = false;
      if (level > 0 && clock - calmSince > retryAfter) { trial = true; return go(level - 1); }
    },
  };
}
