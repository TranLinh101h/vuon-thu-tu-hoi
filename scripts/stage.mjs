import { readFile } from 'node:fs/promises';

/**
 * A browser without a screen. Three.js counts its draw calls and triangles before they reach the graphics card,
 * so an empty card is enough to measure how heavy a picture is. That works on any machine, with no GPU.
 */
const constants = { VERSION: 0x1F02, SHADING_LANGUAGE_VERSION: 0x8B8C, SCISSOR_BOX: 0x0C10, VIEWPORT: 0x0BA2, ACTIVE_UNIFORMS: 0x8B86, ACTIVE_ATTRIBUTES: 0x8B89 };
const silent = () => {};
/** An object that accepts every call and every property. */
const anything = (known = {}) => new Proxy(known, { get: (all, name) => name in all ? all[name] : name === Symbol.toPrimitive ? () => 0 : silent, set: (all, name, value) => { all[name] = value; return true; } });

function card(canvas) {
  const known = {
    canvas, drawingBufferColorSpace: 'srgb',
    getContextAttributes: () => ({ alpha: true, antialias: false, depth: true, stencil: false }),
    getExtension: () => null, getSupportedExtensions: () => [], isContextLost: () => false, getError: () => 0,
    getShaderPrecisionFormat: () => ({ precision: 23, rangeMin: 127, rangeMax: 127 }),
    getParameter: name => name === constants.VERSION ? 'WebGL 2.0' : name === constants.SHADING_LANGUAGE_VERSION ? 'WebGL GLSL ES 3.00' :
      name === constants.SCISSOR_BOX || name === constants.VIEWPORT ? [0, 0, canvas.width, canvas.height] : 4096,
    getProgramParameter: (_, name) => name === constants.ACTIVE_UNIFORMS || name === constants.ACTIVE_ATTRIBUTES ? 0 : true,
    getShaderParameter: () => true, getProgramInfoLog: () => '', getShaderInfoLog: () => '', getUniformLocation: () => ({}), getAttribLocation: () => 0,
    checkFramebufferStatus: () => 0x8CD5, getUniformBlockIndex: () => 0, fenceSync: () => ({}), clientWaitSync: () => 0x911A,
  };
  return new Proxy(known, { get: (all, name) => {
    if (name in all) return all[name];
    if (typeof name !== 'string') return undefined;
    // Constants only have to differ from each other.
    if (/^[A-Z0-9_]+$/.test(name)) return all[name] = constants[name] ?? [...name].reduce((sum, letter) => (sum * 31 + letter.charCodeAt()) % 1e9, 7);
    return all[name] = name.startsWith('create') ? () => ({}) : silent;
  } });
}
const gradient = { addColorStop: silent };
const brush = () => anything({ createRadialGradient: () => gradient, createLinearGradient: () => gradient, createPattern: () => null, measureText: text => ({ width: String(text).length * 8 }),
  getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) });

function part(tag = 'div', size = { width: 844, height: 390 }) {
  const children = [], canvas = tag === 'canvas', made = {
    tagName: tag.toUpperCase(), width: canvas ? 300 : 0, height: canvas ? 150 : 0, dataset: {}, style: anything({ setProperty: silent }), children, childNodes: children, hidden: false, className: '', textContent: '',
    classList: { add: silent, remove: silent, toggle: silent, contains: () => false },
    append: (...list) => { children.push(...list); }, prepend: silent, replaceChildren: silent, remove: silent, addEventListener: silent, removeEventListener: silent, setAttribute: silent, removeAttribute: silent, setPointerCapture: silent,
    querySelector: () => part(), querySelectorAll: () => [], cloneNode: () => part(tag), getRootNode: () => made, getBoundingClientRect: () => ({ left: 0, top: 0, ...size }), clientWidth: size.width, clientHeight: size.height, offsetWidth: 60, offsetHeight: 20,
  };
  if (canvas) { let context; made.getContext = kind => context ??= kind === '2d' ? brush() : card(made); }
  return made;
}

/** Starts the real 3D view at the size of a phone held sideways. */
export async function openStage({ width = 844, height = 390 } = {}) {
  const read = url => readFile(new URL('../public' + url, import.meta.url));
  Object.assign(globalThis, {
    window: globalThis, self: globalThis, devicePixelRatio: 2, innerWidth: width, innerHeight: height,
    document: { hidden: false, createElement: tag => part(tag), createElementNS: (_, tag) => part(tag), addEventListener: silent, body: part(), querySelector: () => part() },
    matchMedia: () => ({ matches: false, addEventListener: silent }), localStorage: { getItem: () => null, setItem: silent },
    requestAnimationFrame: silent, cancelAnimationFrame: silent,
    fetch: async url => { const body = await read(url); return { ok: true, arrayBuffer: async () => body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength) }; },
  });
  const { createView } = await import('../src3d/view.mjs');
  const canvas = part('canvas', { width, height });
  canvas.parentElement = part('div', { width, height });
  return createView({ canvas, overlay: part(), stage: part(), still: { matches: false } });
}

const map = () => new Map(), idle = (seats, more) => ({ phase: 'idle', seats: Array(seats).fill(null), leavesAt: 0, startedAt: 0, ...more });
/** One frame of a garden where nothing happens. */
export const quietFrame = now => ({
  now, delta: 1 / 30, rawDelta: 0, players: [], identity: 'me', time: 1e12 + now, works: map(), farm: { fields: [], taken: {} }, garden: { visitors: [], houseActive: false, piles: [] }, children: [], bots: {}, gestures: [],
  impacts: map(), poops: map(), reactions: map(), speech: map(), projectiles: [], marketThrowing: false, still: false, marks: silent,
  fun: { state: { coaster: idle(6), wheel: idle(6), karts: { phase: 'idle', startsAt: 0, endsAt: 0, results: [], cars: [] }, toss: {}, archery: {}, scores: [], race: { phase: 'idle', startsAt: 0, racers: {}, taken: Array(7).fill(0), results: [] } }, flights: [], fair: { bumps: [], cars: [], rings: [], flights: [] }, seatView: false, pull: 1 },
  hunt: { beasts: {}, meat: [], flights: [], aim: null, armed: false, left: () => '' },
  peak: { ropes: [], flag: null, scores: [] }, beach: { ball: { from: { x: 260, y: 1582 }, to: { x: 260, y: 1582 }, start: 0, end: 1, high: 0, rally: 0 }, castles: [], now: null },
});
