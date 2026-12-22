// Facial features are thin meshes laid on the sculpted head, one merged mesh per expression.
import * as THREE from 'three';
import { gradient } from './sdf.mjs';

export const eye = { x: .255, y: 1.255 };

export function faceKit(f) {
  const hit = (x, y) => {
    let z = 1.4;
    for (let step = 0; step < 90 && z > 0; step++) {
      const d = f(x, y, z);
      if (d < .0008) break;
      z -= Math.max(.0008, d * .7);
    }
    return { point: new THREE.Vector3(x, y, z), normal: new THREE.Vector3(...gradient(f, x, y, z)) };
  };
  const paint = (geometry, color) => {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    const rgb = new THREE.Color().setStyle(color, THREE.LinearSRGBColorSpace);
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) rgb.toArray(colors, i);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.deleteAttribute('uv');
    return g;
  };
  /** Flattened ball resting on the surface. */
  const button = (x, y, [rx, ry, rz], color, lift = 0, detail = 14) => {
    const { point, normal } = hit(x, y);
    const g = new THREE.SphereGeometry(1, detail, Math.ceil(detail * .7)).scale(rx, ry, rz);
    const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    g.applyQuaternion(turn).translate(...point.addScaledVector(normal, lift).toArray());
    return paint(g, color);
  };
  /** Line drawn over the surface through 2D points. */
  const stroke = (points, radius, color, lift = .004) => {
    const flat = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(points.length * 3);
    const curve = new THREE.CatmullRomCurve3(flat.map(p => {
      const { point, normal } = hit(p.x, p.y);
      return point.addScaledVector(normal, lift);
    }));
    const g = [new THREE.TubeGeometry(curve, flat.length, radius, 5)];
    for (const end of [0, 1]) g.push(new THREE.SphereGeometry(radius, 6, 5).translate(...curve.getPoint(end).toArray()));
    return g.map(part => paint(part, color));
  };
  /** Filled 2D shape wrapped on the surface. */
  const patch = (outline, color, lift = .008) => {
    const middle = outline.reduce((sum, p) => [sum[0] + p[0] / outline.length, sum[1] + p[1] / outline.length], [0, 0]);
    const rings = 3, positions = [];
    const at = (n, r) => {
      const p = outline[(n + outline.length) % outline.length];
      const { point, normal } = hit(middle[0] + (p[0] - middle[0]) * r, middle[1] + (p[1] - middle[1]) * r);
      return point.addScaledVector(normal, lift).toArray();
    };
    for (let n = 0; n < outline.length; n++) for (let ring = 0; ring < rings; ring++) {
      const a = at(n, ring / rings), b = at(n, (ring + 1) / rings), c = at(n + 1, ring / rings), d = at(n + 1, (ring + 1) / rings);
      positions.push(...a, ...b, ...d);
      if (ring) positions.push(...a, ...d, ...c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    // Outlines may run either way round; the visible side must follow the head.
    if (new THREE.Vector3().fromBufferAttribute(g.attributes.normal, 0).dot(hit(...middle).normal) < 0) {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i += 3) {
        const a = [p.getX(i), p.getY(i), p.getZ(i)];
        p.setXYZ(i, p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1));
        p.setXYZ(i + 1, ...a);
      }
      g.computeVertexNormals();
    }
    return paint(g, color);
  };
  return { hit, button, stroke, patch, paint };
}

const circle = (cx, cy, rx, ry, from = 0, to = Math.PI * 2, n = 18) =>
  Array.from({ length: n }, (_, i) => [cx + Math.cos(from + (to - from) * i / n) * rx, cy + Math.sin(from + (to - from) * i / n) * ry]);
const heart = (cx, cy, s) => Array.from({ length: 26 }, (_, i) => {
  const t = i / 26 * Math.PI * 2;
  return [cx + s * Math.sin(t) ** 3, cy + s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16];
});

export const moods = ['calm', 'happy', 'wow', 'dizzy', 'love', 'sleepy'];

export function buildFace(f, spec, mood) {
  const { button, stroke, patch } = faceKit(f);
  const ink = '#3a2a2c', out = [];
  const sides = [-1, 1];
  const [ex, ey] = [eye.x, eye.y];
  if (mood === 'calm' || mood === 'wow') {
    const big = mood === 'wow' ? 1.16 : 1;
    for (const side of sides) {
      out.push(button(side * ex, ey, [.086 * big, .114 * big, .04], ink, .004, 16));
      out.push(button(side * ex, ey - .052, [.058 * big, .05, .02], '#7a5348', .03, 10));
      out.push(button(side * ex - .026, ey + .046, [.034, .04, .012], '#ffffff', .043, 8));
      out.push(button(side * ex + .032, ey - .036, [.017, .019, .01], '#ffffff', .044, 6));
    }
  } else for (const side of sides) {
    const x = side * ex;
    if (mood === 'happy') out.push(...stroke([[x - .09, ey - .03], [x - .05, ey + .035], [x, ey + .056], [x + .05, ey + .035], [x + .09, ey - .03]], .018, ink, .01));
    if (mood === 'sleepy') out.push(...stroke([[x - .09, ey + .015], [x - .045, ey - .025], [x, ey - .038], [x + .045, ey - .025], [x + .09, ey + .015]], .017, ink, .01));
    if (mood === 'dizzy') out.push(...stroke([[x - .07, ey + .07], [x, ey], [x + .07, ey - .07]], .018, ink, .01), ...stroke([[x + .07, ey + .07], [x, ey], [x - .07, ey - .07]], .018, ink, .01));
    if (mood === 'love') out.push(patch(heart(x, ey + .005, .105), '#ef4f6d', .016), button(x - .04, ey + .045, [.02, .017, .006], '#ffffff', .024, 8));
  }
  for (const side of sides) if (mood === 'wow') out.push(...stroke([[side * .18, 1.45], [side * .25, 1.48], [side * .32, 1.455]], .012, ink, .006));

  const open = ['happy', 'love'].includes(mood);
  if (spec.beak) {
    for (const side of sides) out.push(button(side * .055, 1.17, [.013, .009, .007], '#c56b20', 0, 6));
  } else {
    const noseY = 1.178;
    out.push(button(0, noseY, [...spec.nose, .04], spec.noseColor, .005, 12));
    out.push(button(-spec.nose[0] * .3, noseY + spec.nose[1] * .42, [spec.nose[0] * .28, spec.nose[1] * .2, .008], '#ffffff', .042, 8));
    const m = noseY - spec.nose[1] - .024;
    if (open) {
      out.push(patch([[-.085, m], ...circle(0, m, .085, .115, Math.PI, Math.PI * 2, 14), [.085, m]], '#8c3340', .008));
      out.push(patch(circle(0, m - .07, .052, .032), '#ff8f97', .014));
      out.push(...stroke([[-.1, m + .012], [-.05, m - .006], [0, m + .008], [.05, m - .006], [.1, m + .012]], .011, ink, .006));
    } else if (mood === 'wow') out.push(patch(circle(0, m - .035, .038, .047), '#8c3340', .01));
    else if (mood === 'dizzy') out.push(...stroke([[-.1, m - .02], [-.05, m + .005], [0, m - .022], [.05, m + .005], [.1, m - .02]], .012, ink, .005));
    else out.push(...stroke([[-.105, m + .004], [-.085, m - .03], [-.045, m - .038], [-.008, m - .012], [0, m + .012], [.008, m - .012], [.045, m - .038], [.085, m - .03], [.105, m + .004]], .0115, ink, .005));
    if (spec.teeth && !open && mood !== 'wow') out.push(patch([[-.032, m - .024], [-.032, m - .064], [.032, m - .064], [.032, m - .024]], '#ffffff', .016));
  }
  if (spec.whiskers) for (const side of sides) for (const [dy, tilt] of [[.03, .03], [-.03, -.015]]) {
    out.push(...stroke([[side * .34, 1.13 + dy], [side * .42, 1.14 + dy + tilt * .5], [side * .5, 1.14 + dy + tilt]], .007, '#b9673a', .006));
  }
  return out;
}
