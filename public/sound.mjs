// All music and sound effects are played by the browser from the notes below. No audio files are downloaded.

const letters = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** 'F#4' → 369.99 */
export const pitch = name => {
  const [, letter, sharp, octave] = /^([A-G])(#|b)?(\d)$/.exec(name);
  return 440 * 2 ** ((letters[letter] + (sharp === '#' ? 1 : sharp === 'b' ? -1 : 0) + (Number(octave) - 4) * 12 - 9) / 12);
};
/** One token per eighth note: a pitch, '-' holds the last one, '.' rests. Bars are separated by '|'. */
export const readTune = text => {
  const notes = [];
  text.split('|').flatMap(bar => bar.trim().split(/\s+/)).forEach((token, step) => {
    if (token === '-') { if (notes.length) notes.at(-1).length++; } else if (token !== '.') notes.push({ step, pitch: pitch(token), length: 1 });
  });
  return notes;
};
const chordNotes = { C: 'C E G', Dm: 'D F A', Em: 'E G B', F: 'F A C', G: 'G B D', Am: 'A C E', D: 'D F# A', Bm: 'B D F#', A: 'A C# E', Gm: 'G Bb D', Bb: 'Bb D F', E: 'E G# B' };

/** style: how the accompaniment moves. lead: the instrument that plays the tune. */
export const songs = {
  village: { bpm: 118, style: 'bounce', lead: 'whistle', second: 'bell', chords: 'C G Am F C G F C  F C Dm G F C G C',
    tune: 'E5 G5 - E5 C5 . D5 E5 | D5 B4 - G4 . . G4 B4 | C5 E5 - C5 A4 . B4 C5 | A4 - F4 A4 C5 - . . | E5 G5 - E5 C5 . D5 E5 | D5 G5 - F5 E5 . D5 . | A5 - G5 F5 E5 - D5 - | C5 - E5 - C5 - . . |' +
      'A5 - A5 G5 F5 - A5 . | G5 - E5 - C5 - . . | F5 - F5 E5 D5 - F5 . | G5 - F5 E5 D5 - . . | A5 - C6 A5 F5 . A5 . | G5 - C6 G5 E5 . G5 . | F5 E5 D5 E5 F5 G5 A5 B5 | C6 - G5 - C5 - . .' },
  farm: { bpm: 126, style: 'country', lead: 'banjo', second: 'whistle', chords: 'G G C G D D C G  Em C G D C G D G',
    tune: 'B4 D5 G5 D5 B4 D5 G5 . | A5 G5 E5 D5 B4 - . . | C5 E5 G5 E5 C5 E5 G5 . | B5 A5 G5 E5 D5 - . . | F#5 A5 D5 A5 F#5 E5 D5 . | A5 B5 A5 F#5 D5 - . . | E5 G5 E5 C5 E5 G5 E5 D5 | G5 - B4 D5 G5 - . . |' +
      'B5 - G5 - E5 - G5 . | C6 - G5 - E5 - . . | B5 A5 G5 A5 B5 - D5 . | A5 - F#5 - D5 - . . | E5 G5 C6 G5 E5 G5 C6 . | D5 G5 B5 G5 D5 G5 B5 . | A5 B5 A5 G5 F#5 E5 D5 F#5 | G5 - D5 - G4 - . .' },
  pine: { bpm: 104, style: 'waltzy', lead: 'flute', second: 'bell', chords: 'F C Dm Bb F C Bb F  Dm Am Bb F Gm C F F',
    tune: 'A4 C5 F5 - - E5 D5 C5 | E5 - C5 - G4 - . . | F5 - E5 D5 - C5 A4 - | D5 - - - . . C5 D5 | F5 - A5 - G5 F5 E5 F5 | G5 - E5 - C5 - . . | D5 F5 - D5 C5 - A4 - | F4 - A4 C5 F5 - . . |' +
      'A5 - F5 - D5 - F5 - | A5 - G5 E5 C5 - . . | D5 - F5 - Bb5 - A5 G5 | A5 - - - F5 - . . | Bb5 - A5 G5 - F5 D5 - | G5 - E5 - C5 D5 E5 G5 | F5 - C5 - A4 - C5 - | F5 - - - . . . .' },
  bamboo: { bpm: 100, style: 'koto', lead: 'pluck', second: 'flute', chords: 'D Bm G A D Bm A D  G D Em A G D A D',
    tune: 'D5 . F#5 A5 B5 - A5 . | F#5 - E5 D5 B4 - . . | D5 E5 F#5 - E5 D5 B4 . | A4 - B4 D5 E5 - . . | F#5 A5 B5 - D6 - B5 A5 | F#5 - A5 - B5 - . . | A5 F#5 E5 D5 E5 F#5 E5 . | D5 - A4 - D5 - . . |' +
      'B5 - D6 B5 A5 - F#5 . | A5 - F#5 E5 D5 - . . | E5 F#5 A5 B5 A5 F#5 E5 . | A5 - - - E5 - . . | B5 A5 B5 D6 B5 - A5 . | F#5 - A5 F#5 D5 - . . | E5 - F#5 E5 D5 B4 A4 B4 | D5 - - - . . . .' },
  savanna: { bpm: 116, style: 'drums', lead: 'marimba', second: 'whistle', chords: 'C F C G C F G C  Am F C G F C G C',
    tune: 'G4 C5 . E5 G5 . E5 . | A5 . F5 A5 . F5 C5 . | G5 E5 . C5 E5 . G5 . | D5 . G5 . B4 D5 . . | G4 C5 . E5 G5 . C6 . | A5 . C6 A5 . F5 A5 . | G5 . F5 . E5 D5 . B4 | C5 . C5 . C5 - . . |' +
      'E5 - A5 . E5 . C5 . | F5 - A5 . F5 . C5 . | G5 - C6 . G5 . E5 . | D5 - G5 . D5 . . . | A5 C6 . A5 F5 . A5 . | G5 C6 . G5 E5 . G5 . | F5 E5 . D5 B4 . D5 . | C5 . E5 . C5 - . .' },
  mushroom: { bpm: 108, style: 'tiptoe', lead: 'bell', second: 'flute', chords: 'Am E Am Dm Am E Dm Am  F C Dm Am F C E Am',
    tune: 'A4 . C5 . E5 . C5 . | G#4 . B4 . E5 - . . | A4 C5 E5 A5 . G5 E5 . | F5 . D5 . A4 - . . | E5 . A5 . C6 . A5 . | B5 . G#5 . E5 - . . | F5 E5 D5 F5 E5 . B4 . | A4 . E5 . A5 - . . |' +
      'C6 - A5 . F5 . A5 . | G5 - E5 . C5 - . . | D5 F5 A5 . F5 . D5 . | E5 - C5 . A4 - . . | A5 C6 . A5 F5 . . . | G5 C6 . G5 E5 . . . | E5 G#5 B5 . G#5 . E5 . | A5 . E5 . A4 - . .' },
  maple: { bpm: 112, style: 'bounce', lead: 'accordion', second: 'bell', chords: 'D A Bm G D A G D  G D A Bm G D A D',
    tune: 'F#5 - A5 F#5 D5 . F#5 . | E5 - C#5 - A4 - . . | D5 F#5 B5 F#5 D5 . B4 . | G5 - F#5 E5 D5 - . . | A5 - F#5 - D5 . F#5 A5 | C#6 - A5 - E5 - . . | B5 A5 G5 F#5 E5 D5 B4 . | D5 - F#5 - D5 - . . |' +
      'B5 - G5 B5 D6 - B5 . | A5 - F#5 - D5 - . . | E5 G5 - E5 C#5 . E5 . | F#5 - D5 - B4 - . . | G5 B5 - G5 D5 . G5 . | F#5 A5 - F#5 D5 . F#5 . | E5 F#5 G5 E5 C#5 D5 E5 C#5 | D5 - A5 - D5 - . .' },
  park: { bpm: 138, style: 'swing', lead: 'accordion', second: 'whistle', chords: 'C G C F C G G C  F C G C F C G C',
    tune: 'G4 C5 E5 G5 - E5 C5 . | D5 G5 B4 D5 - B4 G4 . | C5 E5 G5 C6 - G5 E5 . | A5 - F5 - C5 - . . | G5 E5 C5 E5 G5 . E5 . | F5 D5 B4 D5 F5 . D5 . | G5 A5 G5 F5 E5 D5 B4 D5 | C5 - G4 - C5 - . . |' +
      'A5 . A5 C6 A5 . F5 . | G5 . G5 C6 G5 . E5 . | D5 E5 F5 D5 G5 . F5 . | E5 - G5 - C5 - . . | A5 C6 A5 F5 A5 C6 A5 . | G5 C6 G5 E5 G5 C6 G5 . | F5 E5 D5 B4 G4 B4 D5 F5 | E5 - D5 - C5 - . .' },
  beach: { bpm: 96, style: 'drums', lead: 'marimba', second: 'flute', chords: 'C Am F G C Am Dm G  F G C Am F G C C',
    tune: 'E5 - . G5 . E5 C5 . | C5 - . E5 . C5 A4 . | A4 . C5 F5 - . E5 D5 | D5 - B4 . G4 - . . | E5 - . G5 . A5 G5 . | E5 - . C5 . A4 C5 . | D5 . F5 A5 - . G5 F5 | G5 - D5 . B4 - . . |' +
      'A5 - . C6 . A5 F5 . | B5 - . A5 G5 - D5 . | G5 . E5 C5 - . E5 G5 | A5 - E5 . C5 - . . | F5 . A5 C6 - . A5 F5 | G5 . B5 D6 - . B5 G5 | C6 - G5 . E5 . C5 . | C5 - - - . . . .' },
  reef: { bpm: 92, style: 'waltzy', lead: 'bell', second: 'flute', chords: 'F Am Bb C F Dm Gm C  Dm Am Bb F Gm Bb C F',
    tune: 'C5 - F5 - A5 - G5 F5 | E5 - C5 - A4 - . . | D5 - F5 - Bb5 - A5 F5 | G5 - - - . . . . | A5 - C6 - A5 - F5 - | D5 - F5 - A5 - . . | Bb5 - A5 G5 - F5 D5 - | E5 - G5 - C5 - . . |' +
      'F5 - A5 - D5 - F5 - | E5 - A5 - C5 - . . | D5 - Bb5 - A5 - F5 - | C5 - F5 - A5 - . . | G5 - Bb5 - A5 G5 F5 - | D5 - F5 - Bb5 - . . | G5 - E5 - G5 - Bb5 - | A5 - F5 - - - . .' },
  wreck: { bpm: 84, style: 'tiptoe', lead: 'marimba', second: 'bell', chords: 'Dm Am Dm Gm Dm Bb A Dm  Bb F Gm Dm Bb Gm A Dm',
    tune: 'D5 - . F5 A5 - . . | E5 - . C5 A4 - . . | D5 F5 A5 - . F5 D5 . | G5 - . D5 Bb4 - . . | A5 - . D5 F5 - . . | D5 - F5 . Bb5 - A5 . | C#5 - E5 . A5 - . . | D5 - . . D5 - . . |' +
      'Bb5 - . F5 D5 - . . | A5 - . F5 C5 - . . | G5 Bb5 - . A5 G5 . . | F5 - A5 . D5 - . . | F5 - Bb5 . A5 . F5 . | G5 - . Bb4 D5 - . . | E5 - C#5 . A4 - . . | D5 - - - . . . .' },
  peak: { bpm: 98, style: 'waltzy', lead: 'flute', second: 'whistle', chords: 'G D Em C G D C D  Em Bm C G Am D G G',
    tune: 'D5 - G5 - B5 - A5 G5 | A5 - F#5 - D5 - . . | E5 - G5 - B5 - G5 E5 | C5 - E5 - G5 - . . | B5 - D6 - B5 - G5 - | A5 - D6 - A5 F#5 . . | E5 - G5 - C6 - B5 G5 | A5 - - - . . . . |' +
      'G5 - B5 - E5 - G5 - | F#5 - B5 - D5 - . . | E5 - C6 - B5 - A5 - | G5 - D5 - B4 - . . | C5 - E5 - A5 - G5 E5 | D5 - F#5 - A5 - . . | B5 - A5 G5 D5 - B4 - | G5 - - - . . . .' },
  table: { bpm: 132, style: 'swing', lead: 'marimba', second: 'whistle', chords: 'C Am Dm G C Am Dm G  F F C A Dm G C G',
    tune: 'E5 . G5 A5 . G5 E5 . | C5 . E5 G5 . E5 C5 . | D5 . F5 A5 . F5 D5 . | B4 . D5 G5 . . . . | E5 G5 . C6 . A5 G5 . | E5 . C5 E5 . A5 . . | F5 A5 . G5 F5 . D5 . | G5 . F5 D5 . B4 . . |' +
      'A5 . C6 A5 . F5 A5 . | A5 G5 F5 . C5 . . . | G5 . C6 G5 . E5 G5 . | C#5 E5 A5 . . G5 . . | F5 . A5 F5 . D5 F5 . | B4 D5 F5 . G5 . . . | E5 . C5 . G4 . C5 . | C5 - . . G4 . B4 .' },
};

/** Areas that borrow the song of another one. */
const alike = { kelp: 'reef', camp: 'peak', spring: 'peak', cave: 'mushroom', summit: 'peak' };

const loudness = { music: .5, fx: 1.25 };
/** Plays everything into `ctx`, which can also be an OfflineAudioContext. */
export function createSynth(ctx, output = ctx.destination) {
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -14; glue.ratio.value = 5; glue.attack.value = .004; glue.release.value = .2;
  const master = ctx.createGain(), music = ctx.createGain(), fx = ctx.createGain();
  const limit = ctx.createDynamicsCompressor();
  limit.threshold.value = -4; limit.ratio.value = 20; limit.attack.value = .001; limit.release.value = .08;
  master.gain.value = 1.9; music.gain.value = loudness.music; fx.gain.value = loudness.fx;
  music.connect(glue); fx.connect(glue); glue.connect(master); master.connect(limit); limit.connect(output);
  // A short, soft room so that notes do not sound dry.
  const echo = ctx.createDelay(.5), back = ctx.createGain(), damp = ctx.createBiquadFilter(), send = ctx.createGain();
  echo.delayTime.value = .21; back.gain.value = .26; damp.type = 'lowpass'; damp.frequency.value = 2400; send.gain.value = .22;
  send.connect(echo); echo.connect(damp); damp.connect(back); back.connect(echo); damp.connect(glue);
  music.connect(send);
  const hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), grains = hiss.getChannelData(0);
  for (let i = 0; i < grains.length; i++) grains[i] = Math.random() * 2 - 1;

  /** One oscillator with a pitch glide and a soft envelope. */
  function tone({ at = ctx.currentTime, from = 440, to = from, length = .2, volume = .2, type = 'sine', attack = .006, hold = 0, wobble = 0, wobbleRate = 6, bus = fx, filter }) {
    const wave = ctx.createOscillator(), level = ctx.createGain();
    wave.type = type;
    wave.frequency.setValueAtTime(Math.max(20, from), at);
    if (to !== from) wave.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
    level.gain.setValueAtTime(.0001, at);
    level.gain.exponentialRampToValueAtTime(Math.max(.0002, volume), at + attack);
    if (hold) level.gain.setValueAtTime(Math.max(.0002, volume), at + Math.max(attack, hold));
    level.gain.exponentialRampToValueAtTime(.0001, at + Math.max(length, attack + .01));
    if (wobble) {
      const shake = ctx.createOscillator(), depth = ctx.createGain();
      shake.frequency.value = wobbleRate; depth.gain.value = wobble;
      shake.connect(depth); depth.connect(wave.frequency); shake.start(at); shake.stop(at + length + .05);
    }
    let last = wave;
    if (filter) {
      const cut = ctx.createBiquadFilter();
      cut.type = filter.type ?? 'lowpass'; cut.frequency.setValueAtTime(filter.from, at); cut.Q.value = filter.q ?? 1;
      if (filter.to) cut.frequency.exponentialRampToValueAtTime(filter.to, at + length);
      wave.connect(cut); last = cut;
    }
    last.connect(level); level.connect(bus);
    wave.start(at); wave.stop(at + length + .05);
  }
  /** A burst of filtered noise: steps, splashes, shakers. */
  function noise({ at = ctx.currentTime, from = 2000, to = from, q = 1, length = .1, volume = .2, type = 'bandpass', attack = .003, bus = fx }) {
    const source = ctx.createBufferSource(), cut = ctx.createBiquadFilter(), level = ctx.createGain();
    source.buffer = hiss; source.loop = true;
    cut.type = type; cut.Q.value = q; cut.frequency.setValueAtTime(from, at);
    if (to !== from) cut.frequency.exponentialRampToValueAtTime(to, at + length);
    level.gain.setValueAtTime(.0001, at);
    level.gain.exponentialRampToValueAtTime(volume, at + attack);
    level.gain.exponentialRampToValueAtTime(.0001, at + length);
    source.connect(cut); cut.connect(level); level.connect(bus);
    source.start(at, Math.random() * .8); source.stop(at + length + .03);
  }

  const voices = {
    whistle(at, f, length, volume, bus) { tone({ at, from: f * .985, to: f, length: length * 1.02, hold: length * .7, volume: volume * .5, attack: .03, wobble: f * .008, bus }); noise({ at, from: f * 2, q: 8, length: length * .5, volume: volume * .03, bus }); },
    flute(at, f, length, volume, bus) { tone({ at, from: f, length: length * 1.1, hold: length * .7, volume: volume * .46, attack: .05, wobble: f * .006, wobbleRate: 5, bus }); tone({ at, from: f * 2, length, hold: length * .5, volume: volume * .09, attack: .06, bus }); },
    bell(at, f, length, volume, bus) { tone({ at, from: f, length: .75, volume: volume * .4, bus }); tone({ at, from: f * 2.76, length: .28, volume: volume * .12, bus }); tone({ at, from: f * 5.4, length: .12, volume: volume * .05, bus }); },
    marimba(at, f, length, volume, bus) { tone({ at, from: f / 2, length: .42, volume: volume * .55, bus }); tone({ at, from: f * 2, length: .12, volume: volume * .24, bus }); noise({ at, from: 1400, length: .02, volume: volume * .16, bus }); },
    pluck(at, f, length, volume, bus) { tone({ at, from: f, length: .6, volume: volume * .4, type: 'triangle', filter: { from: 5200, to: 700 }, bus }); tone({ at, from: f * 2.004, length: .24, volume: volume * .12, type: 'triangle', bus }); },
    banjo(at, f, length, volume, bus) { tone({ at, from: f * 1.01, to: f, length: .34, volume: volume * .26, type: 'sawtooth', filter: { from: 4600, to: 600, q: 3 }, bus }); tone({ at, from: f, length: .3, volume: volume * .24, type: 'triangle', bus }); },
    accordion(at, f, length, volume, bus) { for (const spread of [.996, 1.004]) tone({ at, from: f * spread, length: length * 1.02, hold: length * .8, volume: volume * .13, attack: .03, type: 'sawtooth', filter: { from: 2300 }, bus }); },
  };
  const thump = (at, volume = .4) => tone({ at, from: 140, to: 46, length: .16, volume, bus: music });
  const tick = (at, volume = .05) => noise({ at, from: 7600, q: .8, length: .045, volume, type: 'highpass', bus: music });
  const clap = (at, volume = .13) => { for (const late of [0, .012]) noise({ at: at + late, from: 1700, q: 1.2, length: .09, volume, bus: music }); };
  const strum = (at, notes, volume = .1, length = .28) => notes.forEach((f, i) => tone({ at: at + i * .011, from: f, length, volume, type: 'triangle', filter: { from: 3400, to: 700 }, bus: music }));
  const bass = (at, f, length = .26, volume = .3) => tone({ at, from: f, length, volume, type: 'triangle', filter: { from: 900 }, bus: music });

  const parsed = {};
  const song = name => parsed[name] ??= (({ chords, tune, ...rest }) => ({ ...rest, notes: readTune(tune),
    chords: chords.trim().split(/\s+/).map(chord => chordNotes[chord].split(' ').map((note, i) => pitch(note + (i && 'CD'.includes(note[0]) ? 5 : 4)))) }))(songs[name]);

  /** Schedules one eighth note of a song. */
  function step(name, count, at) {
    const { bpm, style, lead, second, notes, chords } = song(name), eighth = 30 / bpm, total = chords.length * 8;
    const place = count % total, beat = place % 8, pass = Math.floor(count / total), chord = chords[Math.floor(place / 8)], [root, third, fifth] = chord;
    const swing = ['swing', 'bounce'].includes(style) && beat % 2 ? eighth * (style === 'swing' ? .3 : .12) : 0, now = at + swing;
    const note = notes.find(entry => entry.step === place);
    // The tune changes instrument every other time so that it stays fresh.
    if (note) voices[pass % 2 && place < total / 2 ? second : lead](now, note.pitch, note.length * eighth, .42, music);
    if (note && pass % 2 && place >= total / 2) voices.bell(now, note.pitch * 2, .2, .1, music);
    const low = root / 2, fifthLow = fifth / 2 > low * 1.6 ? fifth / 4 : fifth / 2;
    if (style === 'bounce' || style === 'country') {
      if (beat === 0) { bass(now, low); thump(now, .3); }
      if (beat === 4) { bass(now, fifthLow); thump(now, .24); }
      if (beat % 4 === 2) { strum(now, chord); clap(now, style === 'country' ? .1 : .07); }
      if (style === 'country' && beat % 2) tone({ at: now, from: [third, fifth, root, fifth][(beat - 1) / 2], length: .2, volume: .055, type: 'triangle', bus: music });
      tick(now, beat % 2 ? .035 : .02);
    } else if (style === 'waltzy' || style === 'koto') {
      if (beat === 0) bass(now, low, .7, .22);
      const run = [root, third, fifth, root * 2, fifth, third, fifth, third][beat];
      voices.pluck(now, run, eighth, style === 'koto' ? .17 : .2, music);
      if (beat % 4 === 2) tick(now, .03);
      if (style === 'koto' && beat === 4) tone({ at: now, from: 620, to: 540, length: .09, volume: .06, bus: music });
    } else if (style === 'drums') {
      if ([0, 3, 6].includes(beat)) { thump(now, beat ? .26 : .36); bass(now, beat === 3 ? fifthLow : low, .2, .26); }
      if ([2, 5, 7].includes(beat)) tone({ at: now, from: beat === 5 ? 330 : 250, to: beat === 5 ? 260 : 190, length: .12, volume: .16, bus: music });
      if ([1, 4].includes(beat)) strum(now, chord, .06, .14);
      tick(now, beat % 2 ? .045 : .025);
    } else if (style === 'tiptoe') {
      if (beat % 4 === 0) bass(now, beat ? fifthLow : low, .14, .26);
      if (beat % 2 === 0 && beat % 4) strum(now, chord, .075, .1);
      if (beat % 4 === 3) tone({ at: now, from: 880, to: 760, length: .05, volume: .045, bus: music });
    } else {
      if (beat % 2 === 0) bass(now, [low, third / 2, fifthLow, low * 1.122][beat / 2], .24, .28);
      if ([3, 6].includes(beat)) strum(now, chord, .075, .16);
      tick(now, beat % 2 ? .05 : .025);
      if (beat % 4 === 2) clap(now, .045);
    }
    return eighth;
  }

  const some = (low, high) => low + Math.random() * (high - low);
  const melody = (list, gap, length, volume, voice = 'bell') => list.forEach((name, i) => voices[voice](ctx.currentTime + i * gap, pitch(name), length, volume, fx));
  /** v: volume from distance. */
  const effects = {
    tap: v => tone({ from: 720, to: 980, length: .07, volume: .22 * v }),
    open: v => { tone({ from: 420, to: 760, length: .11, volume: .12 * v }); tone({ at: ctx.currentTime + .05, from: 640, to: 1050, length: .1, volume: .08 * v }); },
    grass: v => { noise({ from: some(900, 1300), length: .055, volume: .16 * v, q: .8 }); tone({ from: some(120, 150), to: 80, length: .05, volume: .07 * v }); },
    sand: v => { noise({ from: some(2300, 2900), length: .05, volume: .12 * v, q: .7 }); tone({ from: some(170, 200), to: 110, length: .06, volume: .12 * v }); },
    sow: v => [0, .13, .26].forEach((late, i) => { const at = ctx.currentTime + late; noise({ at, from: 700, to: 400, length: .1, volume: .16 * v }); tone({ at: at + .04, from: 480 + i * 130, to: 700 + i * 130, length: .08, volume: .1 * v }); }),
    water: v => { for (let i = 0; i < 9; i++) { const at = ctx.currentTime + .1 + i * .07; tone({ at, from: some(700, 1500), to: some(1500, 2300), length: .06, volume: .045 * v }); noise({ at, from: some(2600, 4200), length: .09, volume: .05 * v, q: .6 }); } },
    worm: v => { tone({ from: 500, to: 1300, length: .16, volume: .13 * v, wobble: 90, wobbleRate: 24 }); tone({ at: ctx.currentTime + .2, from: 1300, to: 420, length: .12, volume: .12 * v }); },
    feed: v => { noise({ from: 380, to: 220, length: .16, volume: .2 * v, q: .8 }); tone({ at: ctx.currentTime + .15, from: 330, to: 660, length: .16, volume: .1 * v }); },
    harvest: v => { tone({ from: 240, to: 900, length: .12, volume: .2 * v }); ['C5', 'E5', 'G5', 'C6'].forEach((name, i) => voices.marimba(ctx.currentTime + .1 + i * .075, pitch(name), .2, .42 * v, fx)); },
    pick: v => { tone({ from: 520, to: 1040, length: .08, volume: .16 * v }); voices.bell(ctx.currentTime + .08, 1568, .2, .22 * v, fx); },
    coin: v => { for (const [late, f] of [[0, 988], [.075, 1319]]) tone({ at: ctx.currentTime + late, from: f, length: late ? .36 : .09, volume: .1 * v, type: 'square', filter: { from: 4200 } }); },
    buy: v => { effects.coin(v * .8); tone({ at: ctx.currentTime + .16, from: 392, to: 784, length: .14, volume: .1 * v }); },
    wear: v => { noise({ from: 1200, to: 3600, length: .17, volume: .12 * v, q: .7 }); voices.bell(ctx.currentTime + .13, 1175, .2, .25 * v, fx); },
    cast: v => { noise({ from: 700, to: 2800, length: .24, volume: .1 * v, q: 1.4 }); effects.splash(v * .7, .55); },
    splash: (v, late = 0) => { const at = ctx.currentTime + late; noise({ at, from: 1500, to: 480, length: .28, volume: .22 * v, q: .6 }); for (let i = 0; i < 4; i++) tone({ at: at + .06 + i * .055, from: some(300, 600), to: some(800, 1400), length: .07, volume: .07 * v }); },
    caught: v => { effects.splash(v); melody(['G5', 'C6', 'E6'], .08, .2, .4 * v); },
    discover: v => { melody(['C5', 'E5', 'G5', 'C6', 'E6', 'G6'], .085, .3, .4 * v); voices.accordion(ctx.currentTime + .5, pitch('C5'), .6, .25 * v, fx); voices.accordion(ctx.currentTime + .5, pitch('E5'), .6, .25 * v, fx); },
    emoji: v => tone({ from: 380, to: 1150, length: .12, volume: .26 * v }),
    chat: v => { voices.bell(ctx.currentTime, 1047, .1, .2 * v, fx); voices.bell(ctx.currentTime + .07, 1397, .1, .18 * v, fx); },
    toss: v => noise({ from: 500, to: 2600, length: .22, volume: .3 * v, q: 1.6 }),
    splat: v => { noise({ from: 900, to: 180, length: .2, volume: .3 * v, q: .8, type: 'lowpass' }); tone({ from: 260, to: 70, length: .18, volume: .24 * v }); },
    bonk: v => { tone({ from: 720, to: 170, length: .16, volume: .28 * v }); voices.marimba(ctx.currentTime, 520, .1, .5 * v, fx); },
    draw: v => { noise({ from: 500, to: 900, length: .16, volume: .06 * v, q: 5 }); tone({ from: 150, to: 210, length: .18, volume: .07 * v, type: 'triangle' }); },
    arrow: v => { tone({ from: 420, to: 150, length: .1, volume: .2 * v, type: 'triangle' }); noise({ from: 3200, to: 900, length: .26, volume: .12 * v, q: 1.2 }); },
    thud: v => { tone({ from: 210, to: 90, length: .1, volume: .3 * v }); noise({ from: 900, length: .05, volume: .2 * v }); },
    poof: v => { noise({ from: 1400, to: 300, length: .32, volume: .24 * v, q: .8 }); tone({ from: 520, to: 880, length: .16, volume: .12 * v }); },
    smash: v => { tone({ from: 260, to: 120, length: .09, volume: .3 * v, type: 'triangle' }); noise({ from: 1500, length: .04, volume: .2 * v }); },
    sand: v => { noise({ from: 900, to: 500, length: .16, volume: .16 * v, q: .7 }); noise({ from: 1300, to: 700, length: .1, volume: .1 * v }); },
    bump: v => { tone({ from: 190, to: 60, length: .16, volume: .4 * v }); noise({ from: 1100, to: 300, length: .12, volume: .3 * v }); },
    zoom: v => { tone({ from: 320, to: 1300, length: .32, volume: .13 * v, type: 'sawtooth', filter: { from: 900, to: 4200 } }); noise({ from: 700, to: 4000, length: .3, volume: .1 * v }); },
    beep: v => tone({ from: 660, length: .16, volume: .16 * v, type: 'square', filter: { from: 2600 } }),
    whistleblow: v => { for (const late of [0, .2]) for (const f of [784, 988]) tone({ at: ctx.currentTime + late, from: f * .97, to: f, length: late ? .5 : .14, volume: .1 * v, type: 'square', filter: { from: 2400 } }); },
    rattle: v => { noise({ from: 260, length: .05, volume: .12 * v, q: 2 }); tone({ from: 95, to: 80, length: .05, volume: .1 * v }); },
    bell: v => { for (const late of [0, .14]) { voices.bell(ctx.currentTime + late, 2093, .2, .3 * v, fx); voices.bell(ctx.currentTime + late, 2637, .2, .16 * v, fx); } },
    kiss: v => { tone({ from: 520, to: 1500, length: .09, volume: .16 * v }); noise({ at: ctx.currentTime + .08, from: 2600, to: 1500, length: .04, volume: .16 * v, q: 2 }); },
    smack: v => { noise({ from: 1700, to: 500, length: .07, volume: .4 * v, q: .8 }); tone({ from: 260, to: 120, length: .07, volume: .2 * v, type: 'triangle' }); },
    boing: v => { tone({ from: 160, to: 680, length: .34, volume: .22 * v, type: 'triangle', wobble: 22 }); noise({ from: 700, length: .05, volume: .2 * v }); },
    giggle: v => { for (let i = 0; i < 5; i++) tone({ at: ctx.currentTime + i * .1, from: 900 + (i % 2) * 180 - i * 30, to: 700 + (i % 2) * 160 - i * 30, length: .075, volume: .11 * v, type: 'triangle' }); },
    hug: v => { tone({ from: 440, to: 620, length: .3, volume: .1 * v, wobble: 16 }); melody(['E5', 'G5', 'B5'], .1, .2, .24 * v); },
    poop: v => { for (let i = 0; i < 6; i++) tone({ at: ctx.currentTime + i * .055, from: some(85, 125), to: some(60, 85), length: .075, volume: .2 * v, type: 'sawtooth', filter: { from: 640, q: 3 } }); tone({ at: ctx.currentTime + .75, from: 620, to: 260, length: .12, volume: .16 * v }); },
    door: v => { tone({ from: 190, to: 150, length: .12, volume: .22 * v }); voices.bell(ctx.currentTime + .1, 1319, .3, .3 * v, fx); voices.bell(ctx.currentTime + .24, 1047, .3, .3 * v, fx); },
    dice: v => { for (let i = 0; i < 12; i++) { const at = ctx.currentTime + i * .055 + some(0, .02); noise({ at, from: some(2200, 4200), length: .028, volume: .16 * v, q: 3 }); tone({ at, from: some(500, 900), length: .025, volume: .07 * v }); } },
    card: v => { noise({ from: 3400, to: 1500, length: .06, volume: .32 * v, q: .9 }); tone({ at: ctx.currentTime + .03, from: 240, to: 150, length: .05, volume: .12 * v }); },
    win: v => { melody(['G4', 'C5', 'E5', 'G5', 'E5', 'G5', 'C6'], .1, .3, .5 * v, 'marimba'); for (let i = 0; i < 5; i++) noise({ at: ctx.currentTime + .7 + i * .09, from: some(2500, 6000), length: .12, volume: .08 * v, q: .7 }); },
    lose: v => { [392, 370, 349, 311].forEach((f, i) => tone({ at: ctx.currentTime + i * .17, from: f, to: f * .96, length: i === 3 ? .5 : .16, volume: .11 * v, type: 'triangle', wobble: i === 3 ? 9 : 0 })); },
    oops: v => { tone({ from: 330, to: 250, length: .11, volume: .11 * v, type: 'triangle' }); tone({ at: ctx.currentTime + .11, from: 250, to: 190, length: .14, volume: .11 * v, type: 'triangle' }); },
    paddle: v => { noise({ from: 420, to: 760, length: .2, volume: .1 * v, q: .9, type: 'lowpass' }); for (let i = 0; i < 2; i++) tone({ at: ctx.currentTime + .05 + i * .07, from: some(420, 700), to: some(900, 1400), length: .06, volume: .05 * v }); },
    snow: v => { noise({ from: some(1500, 2100), to: 700, length: .09, volume: .15 * v, q: .9 }); noise({ at: ctx.currentTime + .03, from: some(3200, 4200), length: .04, volume: .06 * v, q: 1.4 }); },
    grab: v => { noise({ from: some(700, 1000), length: .05, volume: .15 * v, q: 1.6 }); tone({ from: some(170, 230), to: 120, length: .05, volume: .1 * v }); },
    wind: v => { noise({ from: 380, to: 900, length: 1.6, volume: .1 * v, q: 1.8, attack: .6 }); noise({ at: ctx.currentTime + .9, from: 800, to: 320, length: 1.5, volume: .08 * v, q: 1.8, attack: .4 }); },
    bubbles: v => { for (let i = 0; i < 7; i++) tone({ at: ctx.currentTime + i * some(.06, .11), from: some(300, 800), to: some(900, 1700), length: .07, volume: .05 * v }); },
    whale: v => { tone({ from: 190, to: 310, length: 1.1, volume: .07 * v, attack: .3, wobble: 8 }); tone({ at: ctx.currentTime + 1, from: 310, to: 150, length: 1.3, volume: .07 * v, attack: .1, wobble: 12 }); },
    bird: v => { const f = some(1900, 2900); for (let i = 0, count = 2 + Math.floor(Math.random() * 4); i < count; i++) tone({ at: ctx.currentTime + i * .13, from: f * some(.9, 1.1), to: f * some(1.15, 1.45), length: .085, volume: .028 * v }); },
    frog: v => { for (const late of [0, .19]) tone({ at: ctx.currentTime + late, from: 210, to: 290, length: .13, volume: .06 * v, type: 'sawtooth', wobble: 60, wobbleRate: 42, filter: { from: 1100, q: 4 } }); },
    cricket: v => { for (let i = 0; i < 6; i++) tone({ at: ctx.currentTime + i * .055, from: 4300, length: .03, volume: .02 * v }); },
  };
  const cry = (from, to, length, volume, type = 'sawtooth', cut = 1400, late = 0, wobble = 0, q = 3) => tone({ at: ctx.currentTime + late, from, to, length, hold: length * .55, volume, type, attack: .03, wobble, wobbleRate: 18, filter: { from: cut, q } });
  /** Cartoon voices for the wild animals and the pets. */
  const calls = {
    elephant: v => { cry(310, 620, .3, .16 * v, 'sawtooth', 1900, 0, 26); cry(620, 470, .42, .16 * v, 'sawtooth', 2100, .26, 34); },
    giraffe: v => { cry(150, 190, .3, .16 * v, 'triangle', 900); cry(190, 160, .34, .16 * v, 'triangle', 900, .32); },
    deer: v => { cry(620, 780, .13, .1 * v, 'triangle', 2200); cry(780, 560, .22, .1 * v, 'triangle', 2200, .13, 20); },
    bear: v => { cry(105, 82, .55, .24 * v, 'sawtooth', 620, 0, 14); },
    monkey: v => { for (let i = 0; i < 4; i++) { cry(420 + i * 60, 620 + i * 70, .09, .13 * v, 'triangle', 2400, i * .17); cry(900, 700, .06, .08 * v, 'triangle', 2600, i * .17 + .09); } },
    buffalo: v => { cry(140, 178, .3, .2 * v, 'sawtooth', 700); cry(178, 118, .6, .2 * v, 'sawtooth', 620, .28, 5); },
    turtle: v => { cry(330, 470, .16, .1 * v, 'sine', 1800); cry(470, 390, .2, .1 * v, 'sine', 1800, .17); },
    hedgehog: v => { for (let i = 0; i < 5; i++) { noise({ at: ctx.currentTime + i * .08, from: 2600, length: .04, volume: .08 * v, q: 4 }); cry(1300 + (i % 2) * 260, 1500, .05, .05 * v, 'sine', 3400, i * .08); } },
    boar: v => { for (const late of [0, .2, .34]) cry(210, 130, .13, .18 * v, 'sawtooth', 1000, late, 50, 6); },
    corgi: v => { for (const late of [0, .17]) { cry(430, 240, .1, .2 * v, 'sawtooth', 1500, late); noise({ at: ctx.currentTime + late, from: 1300, length: .05, volume: .06 * v }); } },
    cat: v => { cry(560, 880, .16, .13 * v, 'sawtooth', 2100); cry(880, 520, .32, .13 * v, 'sawtooth', 1700, .15, 12); },
    rabbit: v => { for (const late of [0, .11]) cry(1250, 1650, .07, .1 * v, 'sine', 3600, late); },
    panda: v => { cry(300, 370, .14, .16 * v, 'triangle', 1100); cry(350, 260, .24, .16 * v, 'triangle', 1000, .15); },
    duck: v => { for (const late of [0, .16, .3]) cry(340, 270, .11, .16 * v, 'sawtooth', 1500, late, 40, 7); },
    fox: v => { cry(700, 1000, .1, .11 * v, 'sawtooth', 2400); cry(1000, 760, .15, .11 * v, 'sawtooth', 2200, .11); },
    squirrel: v => { for (let i = 0; i < 4; i++) cry(1500, 1900, .045, .09 * v, 'triangle', 4200, i * .075); },
  };
  return { ctx, music, fx, step, effects, calls, songs: Object.keys(songs) };
}

/** The sound of the game: starts with the first touch, follows the area and remembers both switches. */
export function createSound({ store = localStorage, changed = () => {} } = {}) {
  let synth, song = 'village', wanted = 'village', count = 0, nextAt = 0, timer, ducked = false, walkedAt = 0, natureAt = 0;
  const on = { music: store.getItem('vuon/music') !== '0', fx: store.getItem('vuon/fx') !== '0' };
  function levels() {
    if (!synth) return;
    const now = synth.ctx.currentTime;
    synth.music.gain.setTargetAtTime(on.music ? loudness.music * (ducked ? .22 : 1) : 0, now, .15);
    synth.fx.gain.setTargetAtTime(on.fx ? loudness.fx * (ducked ? .45 : 1) : 0, now, .05);
  }
  function schedule() {
    const { ctx } = synth;
    if (ctx.state !== 'running' || !on.music) { nextAt = 0; return; }
    if (nextAt < ctx.currentTime) nextAt = ctx.currentTime + .08;
    while (nextAt < ctx.currentTime + .35) {
      // Songs change on a bar line, never in the middle of a phrase.
      if (wanted !== song && count % 8 === 0) { song = wanted; count = 0; }
      nextAt += synth.step(song, count++, nextAt);
    }
  }
  function wake() {
    if (!synth) {
      const Engine = window.AudioContext ?? window.webkitAudioContext;
      if (!Engine) return;
      synth = createSynth(new Engine({ latencyHint: 'interactive' }));
      levels();
      timer = setInterval(schedule, 90);
    }
    if (synth.ctx.state !== 'running' && !document.hidden) synth.ctx.resume().catch(() => {});
  }
  for (const type of ['pointerdown', 'pointerup', 'keydown']) document.addEventListener(type, wake, { passive: true });
  document.addEventListener('visibilitychange', () => { if (synth) { if (document.hidden) synth.ctx.suspend(); else synth.ctx.resume().catch(() => {}); } });
  document.addEventListener('click', event => { if (event.target.closest?.('button,summary,label')) play('tap'); });
  const ready = () => synth?.ctx.state === 'running' && on.fx;
  function play(name, volume = 1) { if (ready() && volume > .03) synth.effects[name]?.(volume); }
  return {
    on, play,
    call(name, volume = 1) { if (ready() && volume > .03) synth.calls[name]?.(volume); },
    toggle(kind, value = !on[kind]) {
      on[kind] = value;
      store.setItem('vuon/' + kind, value ? '1' : '0');
      wake(); levels(); changed();
    },
    area(name) { wanted = songs[alike[name] ?? name] ? alike[name] ?? name : 'village'; },
    duck(value) { if (ducked !== value) { ducked = value; levels(); } },
    /** Footsteps while walking. */
    walk(now, pace, surface) {
      if (pace < .05 || now - walkedAt < 330 - pace * 90) return;
      walkedAt = now; play(surface, .5 + pace * .5);
    },
    /** Birds, frogs and crickets now and then, bubbles and far whales under water. */
    nature(now, area, nearWater) {
      if (now < natureAt) return;
      natureAt = now + 2600 + Math.random() * 5200;
      if (['reef', 'kelp', 'wreck'].includes(area)) play(Math.random() < (area === 'wreck' ? .4 : .15) ? 'whale' : 'bubbles');
      else if (['camp', 'spring', 'cave', 'summit'].includes(area)) play(area === 'camp' && Math.random() < .7 ? 'bird' : 'wind');
      else if (nearWater && Math.random() < .6) play('frog');
      else play(area === 'mushroom' || area === 'savanna' && Math.random() < .5 ? 'cricket' : 'bird');
    },
    stop() { clearInterval(timer); synth?.ctx.close(); },
  };
}
