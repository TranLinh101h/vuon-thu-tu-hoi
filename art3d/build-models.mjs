// npm run models → public/models.bin. All geometry of pets, clothes and soft scenery comes from here.
import { writeFile } from 'node:fs/promises';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { field, polygonize, skin, tint } from './sdf.mjs';
import { boneNames, bones, blush, species } from './species.mjs';
import { buildFace, moods } from './faces.mjs';
import { props } from './props.mjs';
import { beasts } from './beasts.mjs';

const meshes = [], blobs = [];
let offset = 0;
function push(array) {
  const at = offset, bytes = Buffer.from(array.buffer, array.byteOffset, array.byteLength);
  const pad = (4 - bytes.length % 4) % 4;
  blobs.push(bytes, Buffer.alloc(pad));
  offset += bytes.length + pad;
  return at;
}
const unit = 8000;
function store(name, { positions, normals, index, joints, weights, colors }) {
  if (positions.length / 3 > 65535) throw new Error(name + ' is too dense');
  const entry = { name, v: positions.length / 3, i: index.length };
  entry.p = push(Int16Array.from(positions, v => Math.round(v * unit)));
  entry.n = push(Int8Array.from(normals, v => Math.round(v * 127)));
  entry.x = push(Uint16Array.from(index));
  if (joints) {
    entry.j = push(Uint8Array.from(joints));
    entry.w = push(Uint8Array.from(weights, v => Math.round(v * 255)));
  }
  if (colors) entry.c = push(Uint8Array.from(colors, v => Math.round(Math.min(1, Math.max(0, v)) * 255)));
  meshes.push(entry);
}
function bounds(parts, margin = .12) {
  const lo = [9, 9, 9], hi = [-9, -9, -9];
  for (const p of parts) {
    const points = p.kind === 'limb' ? [[p.a, p.r0], [p.b, p.r1]] : [[p.c, p.kind === 'box' ? Math.hypot(...p.h) : Math.max(...p.r)]];
    for (const [c, r] of points) for (let axis = 0; axis < 3; axis++) {
      lo[axis] = Math.min(lo[axis], c[axis] - r - margin);
      hi[axis] = Math.max(hi[axis], c[axis] + r + margin);
    }
  }
  return [lo, hi];
}
const smoothMax = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k / 4; };

function indexed(parts) {
  const g = mergeGeometries(parts);
  const seen = new Map(), out = { positions: [], normals: [], colors: [], index: [] };
  const { position, normal, color } = g.attributes;
  for (let i = 0; i < position.count; i++) {
    const row = [position, normal, color].map(a => [a.getX(i), a.getY(i), a.getZ(i)]);
    const key = row.flat().map(v => v.toFixed(3)).join();
    if (!seen.has(key)) {
      seen.set(key, seen.size);
      out.positions.push(...row[0]); out.normals.push(...row[1]); out.colors.push(...row[2]);
    }
    out.index.push(seen.get(key));
  }
  return out;
}

const pets = {};
for (const [name, spec] of Object.entries(species)) {
  const f = field(spec.parts);
  const size = bounds(spec.parts);
  for (const [level, cell] of [['', .042], ['-lite', .08]]) {
    store(name + level, skin(polygonize(f, size, cell), spec.parts, boneNames));
  }
  for (const mood of moods) store(name + '-' + mood, indexed(buildFace(f, spec, mood)));
  const trunk = spec.parts.filter(p => ['hips', 'chest'].includes(p.bone) || (/^leg/.test(p.bone) && p.kind === 'limb'));
  const cloth = field(trunk);
  const garment = (id, low, high, grow) => store(name + '-' + id, skin(polygonize((x, y, z) =>
    smoothMax(cloth(x, y, z) - grow, Math.max(low - y, y - high), .035), bounds(trunk), .06), trunk, boneNames));
  garment('top', .43, .87, .03);
  garment('pants', .19, .47, .036);
  const { parts, ...rest } = spec;
  pets[name] = { ...rest, paint: [...rest.paint, blush] };
}
const sculpt = (parts, cell) => tint(polygonize(field(parts), bounds(parts, Math.max(.12, cell * 2.2)), cell), parts);
for (const [name, { parts, cell }] of Object.entries(props)) store('prop-' + name, sculpt(parts, cell));
// Lighter copies for everything that stands far from the camera or by the dozen.
for (const [name, cell] of Object.entries({ trunk: .21, leafy: .32, pine: .32, maple: .32, sakura: .32, shroom: .26, acacia: .3, rock: .19, bush: .25 })) store('prop-' + name + '-far', sculpt(props[name].parts, cell));
for (const [name, pieces] of Object.entries(beasts)) for (const [piece, parts] of Object.entries(pieces)) {
  const cell = piece === 'leg' ? .085 : name === 'elephant' || name === 'giraffe' || name === 'buffalo' || name === 'bear' ? .095 : .062;
  store('beast-' + name + '-' + piece, tint(polygonize(field(parts), bounds(parts, .2), cell), parts));
}
const header = Buffer.from(JSON.stringify({ unit, bones, pets, moods, meshes }));
const head = Buffer.alloc(8);
head.write('PETS', 0); head.writeUInt32LE(header.length, 4);
const fill = Buffer.alloc((4 - (8 + header.length) % 4) % 4);
await writeFile(new URL('../public/models.bin', import.meta.url), Buffer.concat([head, header, fill, ...blobs]));
for (const m of meshes) if (!/-(calm|happy|wow|dizzy|love|sleepy|top|pants)$/.test(m.name)) console.log(m.name, m.v, 'verts', m.i / 3, 'tris');
const groups = {};
for (const m of meshes) { const key = m.name.replace(/^(corgi|cat|rabbit|panda|duck|fox|squirrel)/, 'pet'); groups[key] = (groups[key] ?? 0) + m.v * (m.j === undefined ? 12 : 20) + m.i * 2; }
console.log(groups);
console.log('total', (offset / 1024).toFixed(0), 'KiB');
