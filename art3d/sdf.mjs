// Small sculpting kit: smooth-blended primitives are turned into a skinned triangle mesh.
const len = (x, y, z) => Math.sqrt(x * x + y * y + z * z);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Ellipsoid. c = centre, r = radii, rot = rotation around z then x. */
export const ball = (c, r, extra = {}) => ({ kind: 'ball', c, r: Array.isArray(r) ? r : [r, r, r], k: .08, ...extra });
/** Tapered capsule from a to b. flat squashes it along z. */
export const limb = (a, b, r0, r1, extra = {}) => ({ kind: 'limb', a, b, r0, r1, k: .08, flat: 1, ...extra });
/** Rounded box. */
export const box = (c, h, round, extra = {}) => ({ kind: 'box', c, h, round, k: .02, ...extra });

/** Adds the left copy of a part. Bones ending in R become L. */
export const pair = part => {
  const flip = p => [-p[0], p[1], p[2]];
  const copy = { ...part, bone: part.bone?.replace(/R$/, 'L') };
  for (const key of ['c', 'a', 'b']) if (part[key]) copy[key] = flip(part[key]);
  if (part.rot) copy.rot = [-part.rot[0], part.rot[1]];
  return [part, copy];
};

function partDistance(part, x, y, z) {
  if (part.kind === 'limb') {
    const { a, b, r0, r1, flat } = part;
    const px = x - a[0], py = y - a[1], pz = (z - a[2]) / flat;
    const bx = b[0] - a[0], by = b[1] - a[1], bz = (b[2] - a[2]) / flat;
    const t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1);
    return (len(px - bx * t, py - by * t, pz - bz * t) - (r0 + (r1 - r0) * t)) * Math.min(1, flat);
  }
  let px = x - part.c[0], py = y - part.c[1], pz = z - part.c[2];
  if (part.rot) {
    const [rz, rx = 0] = part.rot;
    [px, py] = [px * Math.cos(rz) + py * Math.sin(rz), -px * Math.sin(rz) + py * Math.cos(rz)];
    [py, pz] = [py * Math.cos(rx) + pz * Math.sin(rx), -py * Math.sin(rx) + pz * Math.cos(rx)];
  }
  if (part.kind === 'box') {
    const qx = Math.abs(px) - part.h[0] + part.round, qy = Math.abs(py) - part.h[1] + part.round,
      qz = Math.abs(pz) - part.h[2] + part.round;
    return len(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - part.round;
  }
  const [rx, ry, rz] = part.r;
  const k0 = len(px / rx, py / ry, pz / rz);
  const k1 = len(px / rx ** 2, py / ry ** 2, pz / rz ** 2);
  return k1 < 1e-6 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / k1;
}

export function field(parts) {
  return (x, y, z) => {
    let total = 1e3;
    for (const part of parts) {
      const d = partDistance(part, x, y, z);
      if (part.cut) {
        const h = clamp(.5 - .5 * (total + d) / part.k, 0, 1);
        total = total + (-d - total) * h + part.k * h * (1 - h);
      } else {
        const h = clamp(.5 + .5 * (total - d) / part.k, 0, 1);
        total = total + (d - total) * h - part.k * h * (1 - h);
      }
    }
    return total;
  };
}

export function gradient(f, x, y, z, e = .004) {
  const g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)];
  const size = len(...g) || 1;
  return g.map(v => v / size);
}

/** Surface nets: even, rounded topology that bends well at the joints. */
export function polygonize(f, bounds, cell) {
  const [lo, hi] = bounds;
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / cell) + 1);
  const at = (i, j, k) => i + n[0] * (j + n[1] * k);
  const values = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) {
    values[at(i, j, k)] = f(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
  }
  const ids = new Int32Array(values.length).fill(-1);
  const positions = [], normals = [], index = [];
  const corners = [];
  for (let c = 0; c < 8; c++) corners.push([c & 1, c >> 1 & 1, c >> 2 & 1]);
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    const v = corners.map(([a, b, c]) => values[at(i + a, j + b, k + c)]);
    const inside = v.filter(d => d < 0).length;
    if (!inside || inside === 8) continue;
    let sum = [0, 0, 0], count = 0;
    for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) {
      const b = a | bit;
      if (a === b || v[a] < 0 === v[b] < 0) continue;
      const t = v[a] / (v[a] - v[b]);
      for (let axis = 0; axis < 3; axis++) sum[axis] += corners[a][axis] + (corners[b][axis] - corners[a][axis]) * t;
      count++;
    }
    let p = [lo[0] + (i + sum[0] / count) * cell, lo[1] + (j + sum[1] / count) * cell, lo[2] + (k + sum[2] / count) * cell];
    for (let pass = 0; pass < 2; pass++) {
      const g = gradient(f, ...p), d = clamp(f(...p), -cell * .5, cell * .5);
      p = p.map((value, axis) => value - g[axis] * d);
    }
    ids[at(i, j, k)] = positions.length / 3;
    positions.push(...p);
    normals.push(...gradient(f, ...p));
  }
  const quad = (a, b, c, d, turn) => turn ? index.push(a, c, b, b, c, d) : index.push(a, b, c, b, d, c);
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const here = values[at(i, j, k)] < 0;
    if (here !== values[at(i + 1, j, k)] < 0) quad(ids[at(i, j - 1, k - 1)], ids[at(i, j, k - 1)], ids[at(i, j - 1, k)], ids[at(i, j, k)], !here);
    if (here !== values[at(i, j + 1, k)] < 0) quad(ids[at(i - 1, j, k - 1)], ids[at(i - 1, j, k)], ids[at(i, j, k - 1)], ids[at(i, j, k)], !here);
    if (here !== values[at(i, j, k + 1)] < 0) quad(ids[at(i - 1, j - 1, k)], ids[at(i, j - 1, k)], ids[at(i - 1, j, k)], ids[at(i, j, k)], !here);
  }
  return { positions, normals, index };
}

/** Up to four bone weights per vertex, from the distance to every part. */
export function skin(mesh, parts, bones, sharpness = 22) {
  const joints = [], weights = [];
  for (let i = 0; i < mesh.positions.length; i += 3) {
    const near = new Map();
    const p = mesh.positions.slice(i, i + 3);
    for (const part of parts) {
      if (part.cut) continue;
      const d = partDistance(part, ...p);
      near.set(part.bone, Math.min(near.get(part.bone) ?? 1e3, d));
    }
    const best = Math.min(...near.values());
    let list = [...near].map(([bone, d]) => [bones.indexOf(bone), Math.exp(-(d - best) * sharpness)])
      .sort((a, b) => b[1] - a[1]).slice(0, 4).filter(([, w]) => w > .02);
    const total = list.reduce((sum, [, w]) => sum + w, 0);
    while (list.length < 4) list.push([0, 0]);
    joints.push(...list.map(([bone]) => bone));
    weights.push(...list.map(([, w]) => w / total));
  }
  return { ...mesh, joints, weights };
}

/** Vertex colours blended from the colour of the closest parts. */
export function tint(mesh, parts, sharpness = 60) {
  const colors = [];
  for (let i = 0; i < mesh.positions.length; i += 3) {
    const p = mesh.positions.slice(i, i + 3);
    const d = parts.map(part => part.cut ? 1e3 : partDistance(part, ...p));
    const best = Math.min(...d);
    let total = 0;
    const rgb = [0, 0, 0];
    parts.forEach((part, n) => {
      if (part.cut) return;
      const w = Math.exp(-(d[n] - best) * sharpness);
      total += w;
      for (let c = 0; c < 3; c++) rgb[c] += w * (parseInt(part.color.slice(1 + c * 2, 3 + c * 2), 16) / 255);
    });
    colors.push(...rgb.map(v => v / total));
  }
  return { ...mesh, colors };
}
