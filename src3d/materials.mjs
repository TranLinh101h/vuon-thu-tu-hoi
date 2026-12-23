import * as THREE from 'three';
import { dyes } from '../public/market.mjs';

let ramp;
/** Soft three-step shading shared by everything in the garden. */
function shading() {
  if (ramp) return ramp;
  const size = 64, data = new Uint8Array(size * 4);
  const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < size; i++) {
    const x = i / (size - 1);
    const value = .5 + .27 * step(.34, .52, x) + .23 * step(.62, .84, x);
    data.fill(Math.round(value * 255), i * 4, i * 4 + 4);
  }
  ramp = new THREE.DataTexture(data, size, 1);
  ramp.minFilter = ramp.magFilter = THREE.LinearFilter;
  ramp.needsUpdate = true;
  return ramp;
}

const glsl = value => Number(value).toFixed(4);
const vec = values => 'vec3(' + values.map(glsl).join(',') + ')';
const rgb = color => vec(new THREE.Color(color).toArray());

/** Toon material with a warm rim. `paint` is GLSL that edits `diffuseColor.rgb` from the rest position `p`. */
export function toon({ color = '#ffffff', vertexColors = false, paint = '', rim = .22, sway = 0, key = '', ...rest } = {}) {
  const material = new THREE.MeshToonMaterial({ color, vertexColors, gradientMap: shading(), ...rest });
  material.onBeforeCompile = shader => {
    shader.uniforms.uTime = clock;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRest;\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vRest = position;
        ${sway ? `
        #ifdef USE_INSTANCING
          float bend = uTime * 1.3 + instanceMatrix[3].x * .9 + instanceMatrix[3].z * .7;
        #else
          float bend = uTime * 1.3 + modelMatrix[3].x * .9 + modelMatrix[3].z * .7;
        #endif
        float lift = max(0., position.y);
        transformed.x += sin(bend) * lift * ${glsl(sway)};
        transformed.z += cos(bend * .8) * lift * ${glsl(sway * .6)};` : ''}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vRest;
        uniform float uTime;
        float blob(vec3 p, vec3 c, vec3 r, float s) { return smoothstep(1. + s, 1. - s, length((p - c) / r)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 p = vRest; vec3 m = vec3(abs(p.x), p.yz); ${paint} }`)
      .replace('#include <opaque_fragment>', `
        float edge = 1. - saturate(dot(normalize(vViewPosition), normal));
        outgoingLight += (diffuseColor.rgb * .7 + vec3(.3, .26, .2)) * smoothstep(.55, .95, edge) * ${glsl(rim)} * (.45 + .55 * saturate(normal.y + .35));
        #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => [paint, rim, sway, key].join('|');
  return material;
}

const shade = new THREE.Color(), wish = {}, has = {};
/** Gives a colour another hue in place. White, grey and black parts stay as they are. */
export function dyeing(color, dye) {
  if (!dyes[dye]) return color;
  color.getHSL(has, THREE.SRGBColorSpace);
  if (has.s < .22 || has.l > .93) return color;
  shade.set(dyes[dye]).getHSL(wish, THREE.SRGBColorSpace);
  return color.setHSL(wish.h, Math.min(1, has.s * .35 + wish.s * .65), has.l * .6 + wish.l * .4, THREE.SRGBColorSpace);
}
export const dyed = (color, dye) => '#' + dyeing(new THREE.Color(color), dye).getHexString();

/** Shared time for wind and water, in seconds. */
export const clock = { value: 0 };

const copies = new WeakMap();
/**
 * The same material for meshes that are drawn many times at once. The renderer sets a material up again whenever
 * it goes from a single mesh to a repeated one, several times in every picture, so each sort has its own.
 */
export function repeated(material) {
  if (!copies.has(material)) {
    const copy = material.clone();
    copy.onBeforeCompile = material.onBeforeCompile;
    copy.customProgramCacheKey = material.customProgramCacheKey;
    copies.set(material, copy);
  }
  return copies.get(material);
}
/** Shadow materials, separate for the same reason. */
export const shadows = { repeated: new THREE.MeshDepthMaterial(), boned: new THREE.MeshDepthMaterial() };

export function coatPaint(pet) {
  return `diffuseColor.rgb = ${rgb(pet.coat)};` + pet.paint.map(([c, r, color, soft, one]) =>
    `diffuseColor.rgb = mix(diffuseColor.rgb, ${rgb(color)}, blob(${one ? 'p' : 'm'}, ${vec(c)}, ${vec(r)}, ${glsl(soft)}));`).join('\n');
}

const mixTo = (color, mask) => `diffuseColor.rgb = mix(diffuseColor.rgb, ${rgb(color)}, ${mask});`;
/** Fabric patterns, in the same rest space as the body. */
export const fabric = {
  vest: mixTo('#fff3ee', 'smoothstep(.03,.022,abs(p.x)) * step(0., p.z)') +
    'vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;' + mixTo('#fff6f0', 'smoothstep(.2,.14,length(g))'),
  melon: 'float s = sin(atan(p.x, p.z) * 9.);' + mixTo('#4f8f45', 'smoothstep(.1,.5,s)') + mixTo('#ff7d7a', 'smoothstep(.5,.485,p.y)') + mixTo('#fff5e6', 'smoothstep(.02,.008,abs(p.y-.51))'),
  denim: mixTo('#f2c56b', 'smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))') + mixTo('#4f74a3', 'smoothstep(.4,.45,p.y) * .5'),
  polka: 'vec2 q = vec2(atan(m.x - .0, p.z) * 4.5, p.y * 10.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5;' + mixTo('#fff7e8', 'smoothstep(.27,.2,length(g))'),
  sailor: mixTo('#3f6fb5', 'step(.5, fract(p.y * 9.)) * step(p.y, .74)') + mixTo('#3f6fb5', 'smoothstep(.76,.78,p.y)') + mixTo('#e84c4c', 'smoothstep(.075,.06,length(vec2(p.x, p.y - .72))) * step(0., p.z)'),
  bee: mixTo('#3a3038', 'smoothstep(.45,.55,fract(p.y * 5.6 + .1)) * smoothstep(1.,.92,fract(p.y * 5.6 + .1))'),
  bones: 'float rib = smoothstep(.36,.42,fract(p.y * 9.)) * smoothstep(.82,.76,fract(p.y * 9.)) * smoothstep(.21,.19,m.x) * step(.54,p.y) * step(p.y,.82) * step(0., p.z);' + mixTo('#fbf8ee', 'max(rib, smoothstep(.034,.026,m.x) * step(0., p.z))') + mixTo('#fbf8ee', 'smoothstep(.09,.075,length(vec2(m.x * .7, p.y - .49))) * step(0., p.z)'),
  galaxy: mixTo('#c763c9', 'smoothstep(-.2,1.,sin(p.x * 7. + p.y * 9.) * cos(p.y * 6. - p.z * 5.)) * .75') + mixTo('#4fb0ea', 'smoothstep(.3,1.,sin(p.z * 8. - p.y * 5.)) * .6') + 'vec2 q = vec2(atan(p.x, p.z) * 5., p.y * 13.); vec2 c = floor(q); vec2 g = fract(q) - .5; float star = fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5);' + mixTo('#fff8d8', 'step(.45, star) * smoothstep(.2,.1,length(g + (star - .7) * .5))'),
  trunks: 'vec2 q = vec2(atan(p.x, p.z) * 3.2, p.y * 9.); float wave = abs(fract(q.y + sin(q.x * 2.) * .16) - .5);' + mixTo('#e9fbff', 'smoothstep(.12,.07,wave)') + mixTo('#ff9b6b', 'smoothstep(.41,.42,p.y)'),
  hearts: 'vec2 q = vec2(atan(m.x, p.z) * 4.6, p.y * 10.5); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; g.y -= abs(g.x) * .75 - .08;' + mixTo('#f2456e', 'smoothstep(.27,.22,length(g))'),
  leopard: 'vec2 q = vec2(atan(p.x, p.z) * 4.8, p.y * 12.); vec2 c = floor(q); vec2 g = fract(q) - .5; float seedy = fract(sin(dot(c, vec2(41.3, 17.7))) * 9341.3); g += (seedy - .5) * .3; float d = length(g * vec2(1., 1. + seedy * .5));' + mixTo('#6b4226', 'smoothstep(.36,.31,d)') + mixTo('#c98436', 'smoothstep(.2,.15,d)'),
  rainbow: 'float band = clamp((p.y - .19) / .27, 0., .999) * 6.; vec3 hue = clamp(abs(fract(vec3(0., .667, .333) + (5. - floor(band)) / 6.8) * 6. - 3.) - 1., 0., 1.); diffuseColor.rgb = mix(vec3(1.), hue, .68);',
  aodai: mixTo('#ffd35e', 'smoothstep(.02,.012,abs(p.y-.84))') + 'vec2 q = vec2(atan(p.x, p.z) * 2.6, p.y * 6.); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float turn = atan(g.y, g.x);' + mixTo('#ffd98a', 'smoothstep(.02,-.02,length(g) - .2 - sin(turn * 5.) * .05)') + mixTo('#e2473f', 'smoothstep(.09,.07,length(g))'),
  puffer: mixTo('#ffffff', 'smoothstep(.45,.5,abs(fract(p.y * 7.7) - .5)) * .35'),
  wool: 'float knit = sin(atan(p.x, p.z) * 26. + step(.5, fract(p.y * 14.)) * 3.14) * sin(p.y * 88.);' + mixTo('#ffffff', 'smoothstep(.1,.9,knit) * .3') + mixTo('#fff6e8', 'smoothstep(.055,.045,abs(p.y - .7 + abs(fract(atan(p.x, p.z) * 2.5) - .5) * .09))') + mixTo('#fff6e8', 'smoothstep(.46,.44,p.y)'),
  super: mixTo('#ffd94a', 'smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .13) * step(0., p.z)') + mixTo('#e8433f', 'smoothstep(.02,-.02,abs(p.x) + abs(p.y - .68) * 1.1 - .075) * step(0., p.z)') + mixTo('#e8433f', 'smoothstep(.79,.8,p.y)'),
  raincoat: mixTo('#fff3a8', 'smoothstep(.025,.018,abs(p.x)) * step(0., p.z)'),
  hoodie: mixTo('#ffffff', 'smoothstep(.46,.45,p.y) * .4'),
  aloha: 'vec2 q = vec2(atan(p.x, p.z) * 2.4, p.y * 6.5); vec2 c = floor(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)); vec2 g = fract(q + vec2(step(1., mod(q.y, 2.)) * .5, 0.)) - .5; float petal = length(g) - .24 - cos(atan(g.y, g.x) * 5.) * .09;' + mixTo('#fff6e8', 'smoothstep(.03,-.03,petal)') + mixTo('#ff8fae', 'smoothstep(.03,-.03,petal) * step(.5, fract(sin(dot(c, vec2(12.9, 78.2))) * 437.5))') + mixTo('#ffd35e', 'smoothstep(.1,.07,length(g))'),
  tux: mixTo('#ffffff', 'smoothstep(.02,-.02,abs(p.x) - (p.y - .5) * .42) * step(0., p.z)') + mixTo('#33303a', 'smoothstep(.022,.014,length(vec2(p.x, fract(p.y * 9.) / 9. - .055))) * step(0., p.z)'),
  wetsuit: mixTo('#5fd0f0', 'smoothstep(.02,.012,abs(abs(p.x) - .17)) * step(0., p.z)') + mixTo('#5fd0f0', 'smoothstep(.74,.75,p.y)'),
  plaid: 'float across = atan(p.x, p.z) * 3.2;' + mixTo('#fff3e4', 'smoothstep(.2,.17,abs(fract(across) - .5)) * .55') + mixTo('#fff3e4', 'smoothstep(.2,.17,abs(fract(p.y * 6.5) - .5)) * .55') + mixTo('#5b2a2a', 'smoothstep(.05,.03,abs(fract(across) - .5))') + mixTo('#5b2a2a', 'smoothstep(.05,.03,abs(fract(p.y * 6.5) - .5))'),
  dungarees: mixTo('#f2c56b', 'smoothstep(.008,.003,abs(p.y-.415)) * step(.4, fract(atan(p.x, p.z) * 9.))'),
  jogger: mixTo('#ffffff', 'smoothstep(.05,.04,abs(p.z)) * smoothstep(.16,.18,m.x)') + mixTo('#ffffff', 'smoothstep(.43,.44,p.y) * .6'),
  silk: mixTo('#ffd98a', 'smoothstep(.23,.215,p.y)'),
  wetpants: mixTo('#5fd0f0', 'smoothstep(.03,.02,abs(p.z)) * smoothstep(.16,.18,m.x)') + mixTo('#ffc93c', 'smoothstep(.41,.42,p.y)'),
  snowpants: mixTo('#ffffff', 'smoothstep(.44,.49,abs(fract(p.y * 8.) - .5)) * .45') + mixTo('#ff9d5c', 'smoothstep(.02,.01,abs(p.x - .22)) * step(0., p.z)'),
};
