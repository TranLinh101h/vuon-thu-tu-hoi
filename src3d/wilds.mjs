import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { attractions, hut, barn, beachTop, bounds, coast, fields, gates, height, inSea, island, lake, onTrack, pier, regionAt, regions, seeded, shoreline, trailDistance, width, woods } from '../public/world.mjs';
import { clock, repeated, shadows, toon } from './materials.mjs';
import { build, drum, orb, seeThrough, slab, textPlate, water } from './scenery.mjs';
import { fromX, fromZ, toX, toZ, unit } from './layout.mjs';

const margin = 1000;
const area = { left: bounds.left - margin, top: bounds.top - margin, width: bounds.right - bounds.left + margin * 2, height: bounds.bottom - bounds.top + margin * 2 };
const farmYard = (x, y) => fields.some(field => Math.abs(x - field.x) < 122 && Math.abs(y - field.y - 31) < 123) || Math.abs(x - barn.x) < 100 && Math.abs(y - barn.y) < 84;
const inLake = (x, y, grow = 1.16) => Math.hypot((x - lake.x) / lake.rx, (y - lake.y) / lake.ry) < grow;
const inVillage = (x, y) => x > -14 && x < width + 14 && y > -14 && y < height + 14;

/** Low-detail map of the land: rgb is the grass colour, alpha the distance to the nearest trail. */
function landMap(detail) {
  const cell = detail < 1 ? 16 : 12, w = Math.ceil(area.width / cell), h = Math.ceil(area.height / cell);
  const data = new Uint8Array(w * h * 4), colors = Object.fromEntries(Object.entries(regions).map(([id, { color }]) => [id, new THREE.Color(color).convertLinearToSRGB().toArray()]));
  const open = Object.values(regions).filter(({ r }) => r), smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const next = seeded(9), around = [[0, 0], [90, 20], [-80, 50], [20, -90], [-40, -70], [60, 80]];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = area.left + (i + .5) * cell, y = area.top + (j + .5) * cell, sum = [0, 0, 0], at = (j * w + i) * 4;
    const bendX = Math.sin(y / 130) * 46, bendY = Math.sin(x / 150) * 46;
    for (const [dx, dy] of around) colors[regionAt({ x: x + dx + bendX, y: y + dy + bendY })].forEach((value, axis) => { sum[axis] += value / around.length; });
    const shade = (.97 + next() * .05) * 255;
    // Clearings are a little brighter. Mixed in here once instead of for every pixel of every frame.
    const clear = .8 * Math.max(0, ...open.map(spot => 1 - smooth(spot.r * .5, spot.r + 24, Math.hypot(x - spot.x, y - spot.y))));
    for (let axis = 0; axis < 3; axis++) data[at + axis] = Math.min(255, sum[axis] * shade * (1 + clear * .05) + clear * [13, 13, 4][axis]);
    data[at + 3] = Math.min(255, trailDistance(x, y, 128) * 2);
  }
  const map = new THREE.DataTexture(data, w, h);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

/** Random grey dots. Looking them up is far cheaper for a phone than working them out for every pixel. */
function noiseMap() {
  const next = seeded(5), data = new Uint8Array(256 * 256 * 4);
  for (let i = 0; i < data.length; i += 4) data.fill(next() * 256, i, i + 4);
  const map = new THREE.DataTexture(data, 256, 256);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

function land(detail) {
  const material = new THREE.MeshLambertMaterial({ color: '#ffffff' }), map = { value: landMap(detail) }, noise = { value: noiseMap() };
  material.onBeforeCompile = shader => {
    shader.uniforms.uLand = map;
    shader.uniforms.uNoise = noise;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPlace;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPlace = position.xz;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      uniform sampler2D uNoise;
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 256.).r; }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace('#include <color_fragment>', `
      vec2 at = vPlace * ${unit}. + vec2(${width / 2}., ${height / 2}.);
      vec4 land = texture2D(uLand, (at - vec2(${area.left}., ${area.top}.)) / vec2(${area.width}., ${area.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${lake.x}., ${lake.y}.)) / vec2(${lake.rx}., ${lake.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      if (at.y > ${beachTop - 80}.) {
        // The beach: dry sand, a darker wet band and the sea bed.
        float tide = min(at.y - (${coast.base}.${coast.waves.map(([high, long]) => ` + sin(at.x / ${long}.) * ${high}.`).join('')}), distance(at, vec2(${island.x}., ${island.y}.)) - ${island.r}.);
        float dry = smoothstep(${beachTop - 40}., ${beachTop + 30}., at.y + wobble * 14.);
        vec3 beach = mix(vec3(.976, .91, .72), vec3(.945, .85, .63), soft) * (.97 + fine * .06);
        beach = mix(beach, vec3(.85, .74, .55), smoothstep(-26., -6., tide + wobble * 5.));
        beach = mix(beach, vec3(.45, .78, .78), smoothstep(0., 90., tide));
        color = mix(color, beach, dry);
      }
      diffuseColor.rgb = paint(color);`);
  };
  // The painted village lawn hides the middle, so the land leaves it out.
  const [left, right, top, bottom] = [toX(area.left), toX(area.left + area.width), toZ(area.top), toZ(area.top + area.height)], hole = { x: 11.2, z: 6.9 };
  const mesh = new THREE.Mesh(mergeGeometries([[left, right, top, -hole.z], [left, right, hole.z, bottom], [left, -hole.x, -hole.z, hole.z], [hole.x, right, -hole.z, hole.z]].map(([x0, x1, z0, z1]) =>
    new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2))), material);
  mesh.position.y = -.02;
  // Last of the solid things: pixels behind trees and animals are never worked out.
  mesh.renderOrder = 1;
  mesh.receiveShadow = true;
  return mesh;
}

/** Trees past the edge of the land. Nobody walks there, so they exist only on screen. */
function frontier() {
  const next = seeded(31), list = [], sand = regions.beach.tree;
  for (let y = bounds.top - 560; y < bounds.bottom + 380; y += 84) for (let x = bounds.left - 620; x < bounds.right + 620; x += 92) {
    if (x > bounds.left + 10 && x < bounds.right - 10 && y > bounds.top + 10 && y < bounds.bottom - 10) continue;
    const spot = { x: x + (next() - .5) * 60, y: y + (next() - .5) * 54, size: 1 + next() * .5, turn: next() * 6.28 };
    const kind = regions[regionAt(spot)].tree ?? 'leafy';
    if (kind !== sand || spot.y < shoreline(spot.x) - 90) list.push({ ...spot, kind });
  }
  return list;
}

const cane = () => build([[0, 0, 2.9, .09], [.34, .2, 3.5, .1], [-.3, .24, 3.2, .085], [.1, -.34, 2.6, .08], [-.2, -.22, 3.7, .09]].flatMap(([x, z, tall, r], n) => {
  const lean = (n - 2) * .035, pieces = [];
  for (let y = 0; y < tall; y += .55) pieces.push([new THREE.CylinderGeometry(r * .93, r, .53, 7, 1, y + .55 < tall).translate(x + lean * y, y + .27, z), n % 2 ? '#8cc65a' : '#7ab84e'], [new THREE.CylinderGeometry(r * 1.12, r * 1.12, .05, 7, 1, true).translate(x + lean * y, y + .53, z), '#c5e08a']);
  for (let k = 0; k < 7; k++) {
    const a = k * 2.4 + n, y = tall * (.52 + k * .075), far = .24 + (k % 3) * .07;
    pieces.push([new THREE.SphereGeometry(1, 5, 3).scale(.32, .04, .1).rotateZ(-.35).rotateY(-a).translate(x + lean * y + Math.cos(a) * far, y, z + Math.sin(a) * far), k % 2 ? '#6fb34b' : '#9bd062']);
  }
  return pieces;
}));

/** Bamboo seen from far away: whole stalks and a few big leaves. */
const farCane = () => build([[0, 0, 2.9, .1], [.34, .2, 3.5, .11], [-.3, .24, 3.2, .1], [-.2, -.22, 3.7, .1]].flatMap(([x, z, tall, r], n) => [[new THREE.CylinderGeometry(r * .9, r, tall, 4, 1, true).translate(x, tall / 2, z), n % 2 ? '#8cc65a' : '#7ab84e'],
  ...[0, 1, 2, 3].map(k => { const a = k * 1.7 + n, y = tall * (.55 + k * .13); return [new THREE.OctahedronGeometry(1).scale(.42, .06, .15).rotateZ(-.35).rotateY(-a).translate(x + Math.cos(a) * .3, y, z + Math.sin(a) * .3), k % 2 ? '#6fb34b' : '#9bd062']; })]));
const farPalm = () => { const x = .92, y = 2.62; return build([[new THREE.CylinderGeometry(.08, .15, 2.75, 5, 1, true).rotateZ(-.33).translate(x * .48, y * .5, 0), '#b1824f'],
  ...Array.from({ length: 7 }, (_, i) => [new THREE.OctahedronGeometry(1).scale(.78, .05, .2).rotateZ(-.32).translate(.72, .02, 0).rotateY(i / 7 * 6.283).translate(x, y, 0), i % 2 ? '#58b26a' : '#6cc77a'])]); };

/** Things farther from the camera target than this use the simple shapes and drop no shadow. */
const closeUp = 8.5;
/**
 * Draws only what the camera can see out of long lists of spots, with a fixed number of draw calls.
 * parts: [geometry, material, shadow, simple geometry]. The spots of one layer share all of its parts.
 */
export function streamed(parts, spots, limit, { tall = 2.6, wide = 1.4, far = false } = {}) {
  const make = (geometry, material, shadow, count) => {
    const mesh = new THREE.InstancedMesh(geometry, repeated(material), count);
    mesh.customDepthMaterial = shadows.repeated;
    mesh.frustumCulled = false; mesh.count = 0; mesh.visible = false; mesh.castShadow = Boolean(shadow);
    return mesh;
  };
  const close = parts.map(([geometry, material, shadow]) => make(geometry, material, shadow, limit));
  const plain = far ? parts.map(([geometry, material, , simple]) => make(simple ?? geometry, material, false, limit * 3)) : [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color(), ball = new THREE.Sphere();
  return {
    meshes: [...close, ...plain],
    refill(view) {
      let near = 0, back = 0;
      for (const spot of typeof spots === 'function' ? spots(view) : spots) {
        const x = toX(spot.x), z = toZ(spot.y), size = spot.size ?? 1;
        if (Math.abs(x - view.x) > view.wide || z < view.z - view.deep || z > view.z + view.near) continue;
        ball.center.set(x, tall * size * .5, z); ball.radius = Math.max(tall * .5, wide) * size + view.slack;
        const seen = view.frustum.intersectsSphere(ball), here = !far || Math.hypot(x - view.x, z - view.z) < closeUp;
        // A tree just outside the picture can still throw its shadow into it.
        if (!seen && !(far && here && close[0].castShadow)) continue;
        if (here ? near >= limit : back >= limit * 3) continue;
        m.compose(p.set(x, spot.h ?? 0, z), q.setFromAxisAngle(up, spot.turn ?? 0), s.setScalar(size));
        for (const mesh of here ? close : plain) { mesh.setMatrixAt(here ? near : back, m); if (spot.color) mesh.setColorAt(near, c.set(spot.color)); }
        if (here) near++; else back++;
      }
      for (const mesh of close) mesh.count = near;
      for (const mesh of plain) mesh.count = back;
      for (const mesh of [...close, ...plain]) {
        mesh.visible = mesh.count > 0;
        if (!mesh.visible) continue;
        mesh.instanceMatrix.clearUpdateRanges(); mesh.instanceMatrix.addUpdateRange(0, mesh.count * 16); mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) { mesh.instanceColor.clearUpdateRanges(); mesh.instanceColor.addUpdateRange(0, mesh.count * 3); mesh.instanceColor.needsUpdate = true; }
      }
    },
  };
}

/** The sea: long swells, sun glints and foam that breathes along the sand. */
function sea() {
  const far = 1500, left = bounds.left - margin, right = bounds.right + margin, top = coast.base - 70, bottom = bounds.bottom + far;
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: clock, uAir: { value: new THREE.Color('#bfe9f2') } }, transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 vAt; varying float vFar; void main(){ vAt = position.xz; vec4 eye = modelViewMatrix * vec4(position, 1.); vFar = -eye.z; gl_Position = projectionMatrix * eye; }',
    fragmentShader: `varying vec2 vAt; varying float vFar; uniform float uTime; uniform vec3 uAir;
      float swell(vec2 p){ return sin(p.x*1.1+uTime*.6)+sin(p.y*2.3-uTime*.9)+sin((p.x-p.y)*1.7+uTime*.4)+sin(p.y*3.9+sin(p.x*.8+uTime*.3)*1.6-uTime*.5); }
      void main(){
        vec2 at = vAt * ${unit}. + vec2(${width / 2}., ${height / 2}.);
        float line = at.y - (${coast.base}.${coast.waves.map(([high, long]) => ` + sin(at.x / ${long}.) * ${high}.`).join('')});
        float tide = min(line, distance(at, vec2(${island.x}., ${island.y}.)) - ${island.r}.);
        float reach = tide + 7. - (sin(uTime * .8 + at.x * .012) * .5 + .5) * 12. + sin(at.x * .06 + uTime) * 2.;
        if (reach < 0.) discard;
        vec3 color = mix(vec3(.56,.9,.86), vec3(.2,.64,.8), smoothstep(0., 230., tide));
        float ripple = swell(vAt * 1.3);
        color += vec3(.13) * smoothstep(.16, .0, abs(ripple)) * .7;
        color += vec3(.45) * smoothstep(3.1, 3.6, swell(vAt * 1.9 + 7.));
        float foam = smoothstep(9., 2., reach) + smoothstep(4.5, 1., abs(reach - 24. - sin(at.x * .045) * 5.)) * .55;
        color = mix(color, vec3(1.), clamp(foam, 0., 1.) * .9);
        float alpha = mix(.62, .93, smoothstep(0., 160., tide)) + foam * .3;
        gl_FragColor = vec4(mix(color, uAir, smoothstep(24., 46., vFar)), min(alpha, 1.));
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry((right - left) / unit, (bottom - top) / unit).rotateX(-Math.PI / 2).translate(toX((left + right) / 2), .02, toZ((top + bottom) / 2)), material);
  mesh.renderOrder = 1;
  return mesh;
}

/** Curved trunk with a crown of drooping leaves and two coconuts. */
const palm = () => {
  const pieces = [];
  let x = 0, y = 0;
  for (let i = 0; i < 8; i++) { const lean = i * .035; pieces.push([new THREE.CylinderGeometry(.13 - i * .007, .15 - i * .007, .36, 7).rotateZ(-lean).translate(x, y + .16, 0), i % 2 ? '#b98a5c' : '#a97a4e']); x += Math.sin(lean) * .33; y += .33; }
  for (let i = 0; i < 8; i++) {
    const turn = i / 8 * 6.283;
    for (let k = 0; k < 4; k++) pieces.push([new THREE.SphereGeometry(1, 6, 4).scale(.3, .035, .17 - k * .022).rotateZ(.25 - k * .42).translate(.26 + k * .37, .1 + [0, .06, -.06, -.3][k], 0).rotateY(turn).translate(x, y, 0), (i + k) % 2 ? '#58b26a' : '#6cc77a']);
  }
  for (const [dx, dz] of [[.14, .1], [-.12, .12], [.02, -.15]]) pieces.push([orb(.11, x + dx, y - .08, dz, 8), '#8a5a3a']);
  return build(pieces);
};

const growth = {
  farm: { tuft: ['#a9cf57', '#c2dd6d'], bloom: ['#fff3a6', '#ffffff', '#ffcf7a'], many: 1 },
  pine: { tuft: ['#5fa45c', '#7dbc68'], bloom: ['#cfe3ff', '#ffffff', '#b9c8ff'], many: 1.1 },
  bamboo: { tuft: ['#8fc867', '#a8d97b'], bloom: ['#ffe3f0', '#ffffff', '#fff0a6'], many: 1 },
  savanna: { tuft: ['#d8b957', '#ecd07a'], bloom: ['#ffb25c', '#fff0a6', '#ff8f6b'], many: 1.6 },
  mushroom: { tuft: ['#6fae8c', '#8cc7a4'], bloom: ['#d9b3ff', '#b3e6ff', '#ffc4ee'], many: 1 },
  maple: { tuft: ['#cf9b4c', '#b9b45c'], bloom: ['#ff9b5c', '#ffd27a', '#e9664c'], many: 1.2 },
  park: { tuft: ['#a5d46a', '#c0e283'], bloom: ['#ff9dbb', '#ffffff', '#ffe07a', '#c79be0', '#8fd8f5'], many: 1.1 },
};
const paved = [hut.wall, ...Object.values(attractions).flatMap(({ yard }) => yard ? [yard] : [])];
const onPaving = (x, y) => paved.some(([left, top, right, bottom]) => x > left - 24 && x < right + 24 && y > top - 24 && y < bottom + 40);
const bare = [];
/** Grass and flowers grow from the cell number, so only the cells somebody has seen are kept. */
function meadow(kind, detail, share, size) {
  const step = 44, cells = new Map();
  /** The plants of one cell. Worked out once, because walking back and forth asks for the same cells again. */
  const grow = (i, j) => {
    const key = i * 4096 + j;
    let list = cells.get(key);
    if (!list) { list = [...plants(i, j)]; cells.set(key, list.length ? list : bare); }
    return list;
  };
  function* plants(i, j) {
    const next = seeded(i * 73856093 ^ j * 19349663 ^ share * 1000);
    const x = (i + next()) * step, y = (j + next()) * step, region = regionAt({ x, y });
    const set = growth[region];
    if (!set || inVillage(x, y) || next() > share * set.many * detail || trailDistance(x, y, 40) < 31 || inLake(x, y) || farmYard(x, y) || region === 'park' && (onPaving(x, y) || onTrack({ x, y }).off < 70)) return;
    const colors = set[kind], color = new THREE.Color(colors[Math.floor(next() * colors.length)]);
    for (let n = kind === 'bloom' ? 3 : 2; n; n--) yield { x: x + (next() - .5) * 30, y: y + (next() - .5) * 26, turn: next() * 6, size: size * (.8 + next() * .6), color };
  }
  return function* (view) {
    // Small plants are not worth drawing from a height or from far away.
    const wide = Math.min(16, view.wide), deep = Math.min(18, view.deep), near = Math.min(12, view.near);
    const x0 = Math.floor(fromX(view.x - wide) / step), x1 = Math.ceil(fromX(view.x + wide) / step);
    const y0 = Math.floor(fromZ(view.z - deep) / step), y1 = Math.ceil(fromZ(view.z + near) / step);
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) yield* grow(i, j);
  };
}

const sky = { village: '#cdebd9', farm: '#dcefcd', pine: '#b9dccb', bamboo: '#d5edc4', savanna: '#f6e4b4', mushroom: '#bcd6dc', maple: '#f3d7b4', park: '#d3eef5', beach: '#bfe9f2' };
const drift = { pine: ['#d9f0dc', '#ffffff'], bamboo: ['#a9d97b', '#c8e89a'], savanna: ['#fff0b8', '#f7d98a'], mushroom: ['#c8fff0', '#e3c8ff', '#fff6b0'], maple: ['#f29a3f', '#e2663a', '#f9c45c'], farm: ['#fff3c0', '#ffffff'], park: ['#ffb3cb', '#ffe07a', '#8fd8f5'] };

/** The wooden pier. */
function jetty(material) {
  const pieces = [], long = (pier.bottom - pier.top) / unit;
  for (let i = 0; i * .32 < long; i++) pieces.push([slab(1.62, .09, .28, 0, .1 + (i % 3) * .008, i * .32 + .14, .03), i % 2 ? '#c98f5e' : '#dba872']);
  for (let z = .3; z < long; z += 1.5) for (const side of [-.82, .82]) pieces.push([drum(.07, .08, .9, side, .1, z, 8), '#96633f'], [orb(.085, side, .56, z, 7), '#e8b679']);
  const mesh = new THREE.Mesh(build(pieces), material);
  mesh.position.set(toX(pier.x), 0, toZ(pier.top)); mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

function gate({ x, y, turn, text }) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(build([...[-1.12, 1.12].flatMap(side => [[drum(.13, .16, 2.3, side, 1.15, 0, 10), '#b77d4f'], [orb(.2, side, 2.36, 0, 10), '#e8b679'], [drum(.2, .24, .16, side, .08, 0, 10), '#96633f']]),
    [slab(2.7, .16, .2, 0, 2.02, 0, .06), '#c98f5e'], [slab(1.9, .5, .12, 0, 1.68, .02, .08), '#dba872'],
    ...Array.from({ length: 15 }, (_, i) => [orb(.12 + (i % 3) * .03, -1.15 + i * .165, 2.2 + Math.sin(i / 14 * Math.PI) * .22, (i % 2) * .08 - .04, 8), i % 4 === 1 ? '#ffb3cb' : i % 4 === 3 ? '#ffe07a' : '#7dbf58'])]), toon({ vertexColors: true })));
  const plate = textPlate(text, { width: 384, height: 88, font: 'bold 46px system-ui' });
  for (const side of [0, Math.PI]) {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.76, .4), plate);
    sign.position.set(0, 1.68, side ? -.05 : .09); sign.rotation.y = side;
    group.add(sign);
  }
  group.position.set(toX(x), 0, toZ(y)); group.rotation.y = turn;
  return group;
}

/** Everything outside the village fence. */
export function createWilds(library, scene, effects, { detail = 1 } = {}) {
  // Phones get the lighter sculpts even up close.
  const group = new THREE.Group(), geometry = detail < 1 ? new Proxy(library.geometry, { get: (all, name) => all[name + '-far'] ?? all[name] }) : library.geometry;
  const bark = seeThrough(toon({ vertexColors: true })), solid = seeThrough(toon({ vertexColors: true })), plain = toon({ vertexColors: true });
  const leaves = seeThrough(toon({ vertexColors: true, sway: .02, rim: .3 })), reedy = seeThrough(toon({ vertexColors: true, sway: .035, rim: .2 }));
  const trees = [...woods, ...frontier()], of = kind => trees.filter(tree => tree.kind === kind);
  const stem = drum(.16, .24, .9, 0, .4, 0, 9);
  const blade = mergeGeometries([-.06, 0, .06].map((x, i) => new THREE.ConeGeometry(.026, .2 + i % 2 * .1, 3).translate(x, .1, (i % 2) * .03)));
  const bloom = build([...Array.from({ length: 5 }, (_, i) => [new THREE.SphereGeometry(.056, 5, 2).scale(1, .45, 1).translate(Math.cos(i * 1.257) * .065, .22, Math.sin(i * 1.257) * .065), '#ffffff']), [orb(.038, 0, .235, 0, 4), '#ffc845'], [drum(.01, .012, .22, 0, .11, 0, 4), '#6fae4e']]);
  const stone = [], bush = [], cap = [], next = seeded(23);
  for (const { x, y, r } of Object.values(regions)) if (r) for (let n = 0; n < 16; n++) {
    const a = next() * 6.28, far = r + 8 + next() * 46, spot = { x: x + Math.cos(a) * far, y: y + Math.sin(a) * far * .96, turn: next() * 6, size: .5 + next() * .6 };
    if (trailDistance(spot.x, spot.y) > 46) (n % 3 ? bush : stone).push(spot);
  }
  for (let n = 0; n < 40; n++) { const x = bounds.left + 60 + next() * (bounds.right - bounds.left - 120); stone.push({ x, y: shoreline(x) + 14 + next() * 26, turn: next() * 6, size: .35 + next() * .55 }); }
  for (let n = 0; n < 22; n++) { const a = n / 22 * 6.283 + next() * .2; stone.push({ x: island.x + Math.cos(a) * (island.r + 6), y: island.y + Math.sin(a) * (island.r + 4), turn: next() * 6, size: .45 + next() * .5 }); }
  for (let n = 0; n < 34; n++) { const a = n / 34 * 6.283; stone.push({ x: lake.x + Math.cos(a) * (lake.rx + 14), y: lake.y + Math.sin(a) * (lake.ry + 12), turn: next() * 6, size: .5 + next() * .45 }); }
  for (const tree of of('shroom')) for (let n = 0; n < 3; n++) { const a = next() * 6.28; cap.push({ x: tree.x + Math.cos(a) * 40, y: tree.y + Math.sin(a) * 36, turn: a, size: .9 + next() * 1.3 }); }
  const lod = name => library.geometry[name + '-far'], forest = { far: true, tall: 3.4, wide: 1.6 };
  const trunk = [geometry['prop-trunk'], bark, true, lod('prop-trunk')];
  const layers = [
    streamed([[stem, toonBark(), true, stem], [geometry['prop-pine'], leaves, true, lod('prop-pine')]], of('pine'), 60, forest),
    streamed([[cane(), reedy, true, farCane()]], of('bamboo'), 50, { ...forest, tall: 4 }),
    streamed([trunk, [geometry['prop-maple'], leaves, true, lod('prop-maple')]], of('maple'), 60, forest),
    streamed([[geometry['prop-shroom'], solid, true, lod('prop-shroom')]], of('shroom'), 50, forest),
    streamed([[geometry['prop-acacia'], leaves, true, lod('prop-acacia')]], of('acacia'), 40, forest),
    streamed([trunk, [geometry['prop-leafy'], leaves, true, lod('prop-leafy')]], of('leafy'), 50, forest),
    streamed([[palm(), leaves, true, farPalm()]], [...of('palm'), { x: island.x - 34, y: island.y - 30, size: 1.15, turn: 1 }, { x: island.x + 38, y: island.y - 14, size: .95, turn: 4 }], 30, forest),
    streamed([[lod('prop-rock'), plain, false]], stone, 60, { tall: .6, wide: .5 }),
    streamed([[lod('prop-bush'), toon({ vertexColors: true, sway: .02 }), false]], bush, 50, { tall: 1, wide: .9 }),
    streamed([[geometry['prop-morel'], plain, false]], cap, 60, { tall: .8, wide: .4 }),
    streamed([[blade, toon({ sway: .3, rim: .1 }), false]], meadow('tuft', detail, .5, 1.05), 900, { tall: .3, wide: .2 }),
    streamed([[bloom, toon({ vertexColors: true, sway: .16, rim: .1 }), false]], meadow('bloom', detail, .13, 1), 320, { tall: .3, wide: .2 }),
  ];
  function toonBark() { return seeThrough(toon({ color: '#94694c' })); }
  for (const { meshes } of layers) group.add(...meshes);
  const ocean = sea();
  group.add(land(detail), water(lake), ocean, jetty(plain));
  const rail = [
    { x: gates.top, y: 28, turn: 0, text: '🌲 Rừng Thông' }, { x: gates.bottom, y: 532, turn: 0, text: '🌾 Nông trại' },
    { x: 2275, y: 283, turn: Math.PI / 2, text: '🎡 Khu vui chơi' }, { x: 612, y: 1452, turn: 0, text: '🏖️ Bãi biển' },
    { x: 28, y: gates.left, turn: Math.PI / 2, text: '🍁 Rừng Phong' }, { x: 872, y: gates.right, turn: Math.PI / 2, text: '🎋 Rừng Trúc' },
  ];
  for (const entry of rail) group.add(gate(entry));

  const fishes = [0, 1, 2, 3].map(i => {
    const mesh = new THREE.Mesh(geometry['prop-fish'], plain);
    mesh.scale.setScalar(1.5 - i * .2); mesh.visible = false; group.add(mesh);
    return mesh;
  });
  scene.add(group);
  const last = { x: 1e9, z: 1e9 }, frustum = new THREE.Frustum(), lens = new THREE.Matrix4(), slack = 1.7;
  let waiting = [];
  const air = new THREE.Color(sky.village), goal = new THREE.Color();
  return {
    group,
    /** The colour of the sky here. */
    air,
    update(delta, now, eye, still, camera, sight) {
      const view = { x: eye.x, z: eye.z, ...sight, tilt: eye.tilt ?? 0, slack };
      if (eye.reach) Object.assign(view, { wide: eye.reach, deep: eye.reach, near: eye.reach });
      const moved = Math.hypot(view.x - last.x, view.z - last.z);
      if (!waiting.length && (moved > 1.3 || Math.abs(view.wide - last.wide) > .8 || Math.abs(view.tilt - last.tilt) > .06) || moved > 4) {
        Object.assign(last, view);
        view.frustum = frustum.setFromProjectionMatrix(lens.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
        waiting = layers.map(layer => () => layer.refill(view));
        // Walking spreads the work over a few frames. A jump or a turn needs everything at once.
        if (moved > 4 || eye.filming) { for (const refill of waiting) refill(); waiting = []; }
      }
      for (const refill of waiting.splice(0, 3)) refill();
      const region = regionAt({ x: fromX(eye.x), y: fromZ(eye.z) });
      air.lerp(goal.set(sky[region]), 1 - Math.exp(-delta * 1.4));
      ocean.material.uniforms.uAir.value.copy(air);
      ocean.visible = eye.z > 20 || eye.reach > 40;
      if (!still && drift[region] && Math.random() < delta * (region === 'maple' ? 9 : 5)) {
        const colors = drift[region], color = colors[Math.floor(Math.random() * colors.length)], x = eye.x + (Math.random() - .4) * 16, z = eye.z + (Math.random() - .6) * 10;
        if (region === 'mushroom') effects.add('puff', x, .3 + Math.random() * 1.6, z, { vx: (Math.random() - .5) * .3, vy: .16, vz: 0, life: 4, size: .5, color });
        else effects.add('flake', x, 5, z, { vx: -.5, vy: -.5, vz: .15, life: 7, size: 1.7, color });
      }
      if (Math.abs(eye.x - toX(lake.x)) < 20) fishes.forEach((fish, i) => {
        const a = now / (5200 + i * 1100) + i * 1.7, r = .3 + i * .15;
        fish.position.set(toX(lake.x) + Math.cos(a) * lake.rx / unit * r, -.12, toZ(lake.y) + Math.sin(a) * lake.ry / unit * r);
        fish.rotation.y = -a;
      });
      const lakeside = Math.abs(eye.x - toX(lake.x)) < 20;
      for (const fish of fishes) fish.visible = lakeside;
    },
  };
}
