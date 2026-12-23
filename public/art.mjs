import { dyes, market, wardrobe } from './market.mjs';
import { closeActions, gardenActions, height, loveHouse, pond, tables, trees, width } from './world.mjs';

const illustrations = {};
const species = ['corgi', 'cat', 'rabbit', 'panda', 'duck', 'fox', 'squirrel'];

export async function loadIllustrations() {
  await Promise.all(['garden.jpg', 'landmarks.png', 'animals.png', 'spring-pets.png', 'spring-props.png'].map(async file => {
    const image = new Image();
    image.src = '/' + file;
    try {
      await image.decode();
      illustrations[file] = image;
    } catch {
      // Canvas artwork is available while loading or if a download fails.
    }
  }));
}

function drawLandmark(ctx, index, x, y, w, h, file = 'landmarks.png') {
  const sheet = illustrations[file];
  if (!sheet) return false;
  const cw = sheet.width / 2, ch = sheet.height / 2;
  ctx.drawImage(sheet, (index % 2) * cw, Math.floor(index / 2) * ch, cw, ch, x, y, w, h);
  return true;
}

const ellipse = (ctx, x, y, rx, ry, color) => {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
};

function polygon(ctx, points, color) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function path(ctx, points, line, color) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let index = 1; index < points.length; index += 3) ctx.bezierCurveTo(...points.slice(index, index + 3).flat());
  ctx.lineCap = 'round';
  ctx.lineWidth = line;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function drawTree(ctx, x, y, index) {
  if (drawLandmark(ctx, index % 3 === 0 ? 1 : 3, x - 39, y - 59, 80, 76, 'spring-props.png')) return;
  const palettes = [
    ['#456c51','#62905c','#8fb572','#b1c783'], ['#486f57','#68966b','#8db385','#c3ce94'],
    ['#526f48','#719058','#a3b872','#cfd28b'],
  ];
  const [deep, leaf, light, tip] = palettes[index%3];
  ellipse(ctx,x+10,y+12,33,14,'#38594030');
  path(ctx,[[x,y+10],[x+2,y],[x-2,y-7],[x+2,y-19]],8,'#865f40');
  for (const [dx,dy,r] of [[-15,-13,16],[13,-14,18],[0,-28,19],[-1,-10,22]]) {
    ellipse(ctx,x+dx+2,y+dy+4,r,r*.81,deep);
    ellipse(ctx,x+dx,y+dy,r,r*.85,leaf);
    ellipse(ctx,x+dx-4,y+dy-4,r*.76,r*.5,light);
    ellipse(ctx,x+dx-6,y+dy-7,r*.34,r*.16,tip);
  }
  if (index%3===0) for (const [dx,dy] of [[-15,-17],[8,-11],[11,-27]]) {
    ellipse(ctx,x+dx,y+dy,3.3,3.6,'#c17c55');ellipse(ctx,x+dx-1,y+dy-1,1,1,'#ffdb9a');
  }
}

const coats = {
  corgi: ['#df9656','#aa673c'], cat: ['#ecad57','#b86e35'], rabbit: ['#fff2de','#ceada9'],
  fox: ['#d97848','#783e34'], panda: ['#f2eddf','#374442'], duck: ['#f0ce64','#d98746'],
  squirrel: ['#bd8059','#82503e'],
};
/** The colour of a worn item with its dye. */
const tinted = (outfit, slot) => wardrobe[outfit[slot]] && (dyes[outfit.dye?.[slot]] ?? wardrobe[outfit[slot]].color);
const walkRows = { rabbit: 0, cat: 1, fox: 2 };
const reduceMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

function drawWalkingPet(ctx, row, stride, outfit, time) {
  const atlas = illustrations['spring-pets.png'];
  const moving = Math.abs(stride) > .001;
  const phase = reduceMotion?.matches || !moving ? 0 : (time / 94) % 6;
  const cell = atlas.width / 6;
  const rhythm = reduceMotion?.matches ? 0 : moving ? Math.sin(phase * Math.PI * 2 / 3) : Math.sin(time / 670) * .28;
  ctx.scale(-1, 1);
  ctx.translate(0, -Math.max(0, rhythm) * 1.6);
  ctx.scale(1 - rhythm * .012, 1 + rhythm * .018);
  ctx.drawImage(atlas, Math.floor(phase) * cell, row * cell, cell, cell, -29, -53, 58, 55);
  const top = wardrobe[outfit.top], pants = wardrobe[outfit.pants];
  if (pants) ellipse(ctx, 10, -10, 7, 3, tinted(outfit, 'pants'));
  if (top) {
    polygon(ctx, [[-3,-18],[9,-19],[16,-11],[8,-8],[-1,-11]], tinted(outfit, 'top'));
    ellipse(ctx, 7, -15, 1.4, 1.4, '#ffefd8');
  }
  ctx.textAlign = 'center';
  if (outfit.back) {ctx.font = '17px system-ui'; ctx.fillText(wardrobe[outfit.back]?.icon ?? '', row === 0 ? 0 : -19, -14);}
  if (outfit.eyes) {ctx.font = '16px system-ui'; ctx.fillText(wardrobe[outfit.eyes]?.icon ?? '', -8, -24);}
  if (outfit.hat) {ctx.font = '17px system-ui'; ctx.fillText(wardrobe[outfit.hat]?.icon ?? '', -5, row === 0 ? -38 : -34);}
  if (outfit.friend) {ctx.font = '13px system-ui'; ctx.fillText(wardrobe[outfit.friend]?.icon ?? '', 24, 2);}
}

export function drawAnimal(ctx, x, y, animal, direction = 1, scale = 1, stride = 0, outfit = {}, time = 0) {
  const [coat, shade] = coats[animal] ?? coats.corgi;
  const cream = '#fff3da', ink = '#343e39';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((direction < 0 ? -1 : 1) * scale, scale);
  if (illustrations['spring-pets.png'] && Object.hasOwn(walkRows, animal)) {
    drawWalkingPet(ctx, walkRows[animal], stride, outfit, time);
    ctx.restore();
    return;
  }
  ellipse(ctx, 0, 1, 13, 3.4, '#29493340');
  // Feet alternate at the contact point while the hips, arms and head counter-swing.
  for (const side of [-1, 1]) {
    const swing = side * stride;
    const footX = side * 5 + swing * 5;
    const footY = -1 - Math.max(0, swing) * 3;
    path(ctx, [[side*5,-14],[side*5,-9],[footX,-7],[footX,footY-2]], 5.7, shade);
    ellipse(ctx, footX+1, footY, animal === 'duck' ? 5 : outfit.shoes ? 4.6 : 3.8, outfit.shoes ? 3 : 2.5, tinted(outfit, 'shoes') ?? shade);
  }
  ctx.translate(0, -Math.abs(stride)*1.5 + Math.sin(time/630)*.55);
  if (['fox','squirrel','cat','corgi'].includes(animal)) {
    path(ctx, [[-7,-12],[-15,-10],[-18,-15+stride*2],[-16,-21+stride*2]],
      animal === 'fox' || animal === 'squirrel' ? 8 : 4, coat);
    if (animal === 'fox') ellipse(ctx,-16,-21+stride*2,3.8,3.6,cream);
  }
  const top = wardrobe[outfit.top], pants = wardrobe[outfit.pants];
  ellipse(ctx, 0,-16,9.4,11.8,tinted(outfit, 'top') ?? coat);
  ellipse(ctx, 1,-16,5,7,top ? '#ffffff52' : cream);
  if (pants) {
    ellipse(ctx,0,-10,9,4,tinted(outfit, 'pants'));
    for (const side of [-1,1]) ellipse(ctx,side*5,-8,4,3.5,tinted(outfit, 'pants'));
    if (outfit.pants === 'polka') for (const dx of [-5,1,5]) ellipse(ctx,dx,-10,1,1,cream);
  }
  for (const side of [-1,1]) {
    const swing = -stride*side;
    path(ctx,[[side*7,-22],[side*11,-20],[side*9+swing*4,-17],[side*9+swing*5,-15-swing]],4.5,animal==='panda'?shade:coat);
  }
  ctx.translate(stride*.7,0);
  const heads = illustrations['animals.png'];
  const speciesIndex = species.indexOf(animal);
  if (heads && speciesIndex >= 0) {
    const cellWidth = heads.width / 4;
    const split = Math.round(heads.height * .513);
    const cellY = speciesIndex < 4 ? 0 : split;
    const cellHeight = speciesIndex < 4 ? split : heads.height - split;
    ctx.drawImage(heads, (speciesIndex % 4) * cellWidth, cellY, cellWidth, cellHeight, -16, -49, 33, 32);
  } else {
    if (animal === 'rabbit') {
      for (const dx of [-6,6]) {
        ellipse(ctx,dx,-41,3.7,9.2,coat); ellipse(ctx,dx,-42,1.7,6,'#ebaeb4');
      }
    } else if (['cat','corgi','fox'].includes(animal)) {
      for (const side of [-1,1]) {
        polygon(ctx,[[side*12,-33],[side*11,-46],[side*2,-36]],coat);
        polygon(ctx,[[side*10,-35],[side*10,-42],[side*5,-36]],'#da9582');
      }
    } else if (animal !== 'duck') {
      for (const side of [-1,1]) ellipse(ctx,side*9,-38,5,5,shade);
    } else polygon(ctx,[[-4,-37],[-3,-43],[1,-39],[4,-42],[4,-36]],coat);
    ellipse(ctx,1,-30,13.5,11.8,coat);
    if (animal==='panda') for (const dx of [-4,7]) ellipse(ctx,dx,-31,4.2,4.4,shade);
    if (animal==='cat') for (const dx of [-4,0,4]) ellipse(ctx,dx+1,-38,1.2,2.8,shade);
    if (animal==='corgi') ellipse(ctx,2,-33,2.8,7,cream);
    ellipse(ctx,3,-25,7,4.4,animal==='duck'?'#e3944c':cream);
    const blink = time && time%4100 > 3950;
    for (const dx of [-3,7]) {
      ellipse(ctx,dx,-31,1.55,blink ? .5 : 2.2,ink);
      if (!blink) ellipse(ctx,dx+.4,-31.8,.55,.6,'#fff');
    }
    if (animal!=='duck') ellipse(ctx,3,-26.8,2,1.4,ink);
    ellipse(ctx,-8,-27,2.6,1.25,'#e89e85');
  }
  ctx.textAlign='center';
  if (outfit.back) {ctx.font='17px system-ui';ctx.fillText(wardrobe[outfit.back]?.icon ?? '',-18,-14);}
  if (outfit.eyes) {ctx.font='15px system-ui';ctx.fillText(wardrobe[outfit.eyes]?.icon ?? '',2,-25);}
  if (outfit.hat) {ctx.font='18px system-ui';ctx.fillText(wardrobe[outfit.hat]?.icon ?? '',0,-36);}
  if (outfit.friend) {ctx.font='13px system-ui';ctx.fillText(wardrobe[outfit.friend]?.icon ?? '',-22,2);}
  ctx.restore();
}

// The same painted faces appear on the betting tiles and the three revealed dice.
export function drawFace(ctx, face, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size/48, size/48);
  const ink = '#443d32', gold = '#e6b954', red = '#c95d47', leaf = '#59845d';
  if (face === 'bau') {
    path(ctx, [[0,-12],[-3,-18],[5,-20],[9,-17]], 2.6, leaf);
    ellipse(ctx,5,-16,4,2,leaf);
    ellipse(ctx,0,-6,7,7,'#b3974e'); ellipse(ctx,0,7,11,10,'#cfab54');
    ellipse(ctx,-2,-7,4,5,'#e4c572'); ellipse(ctx,-3,5,5,6,'#e9cb74');
  } else if (face === 'cua') {
    for (const sign of [-1,1]) {
      for (const dy of [1,6,10]) path(ctx,[[sign*7,4],[sign*12,3],[sign*15,dy],[sign*17,dy+3]],2,red);
      ellipse(ctx,sign*13,-7,5,5,red);
      polygon(ctx,[[sign*17,-7],[sign*18,-16],[sign*12,-10]],red);
      polygon(ctx,[[sign*13,-9],[sign*10,-15],[sign*10,-8]],red);
    }
    ellipse(ctx,0,2,12,8,red);ellipse(ctx,-2,0,7,4,'#df8060');
    for (const dx of [-4,4]) ellipse(ctx,dx,-5,1.6,1.8,ink);
  } else if (face === 'tom') {
    path(ctx,[[-12,-8],[5,-16],[22,3],[6,12]],7,'#d97f66');
    for (const [dx,dy] of [[0,-7],[6,-5],[10,0],[11,5]]) ellipse(ctx,dx,dy,1.2,2.5,'#b9654f');
    polygon(ctx,[[7,10],[1,9],[-3,17],[4,15],[7,18],[10,12]],red);
    ellipse(ctx,-10,-7,5,4,'#e69578');ellipse(ctx,-12,-8,1.2,1.2,ink);
    path(ctx,[[-13,-8],[-20,-9],[-18,-14],[-22,-15]],1.3,red);
  } else if (face === 'ca') {
    polygon(ctx,[[-8,0],[-18,-8],[-17,8]],'#458579');
    polygon(ctx,[[-3,-5],[2,-14],[6,-6]],'#538b7c');
    ellipse(ctx,2,0,13,8,'#75a894');ellipse(ctx,6,2,7,4,'#b5cba3');
    ellipse(ctx,8,-2,1.8,1.8,ink);
  } else if (face === 'ga') {
    for (const dx of [-13,-9,-5]) ellipse(ctx,dx,-3+dx/4,3,7,leaf);
    ellipse(ctx,-1,3,11,8,'#cb8954');ellipse(ctx,-4,1,6,4,'#e0ae65');
    ellipse(ctx,8,-5,6,7,'#edc680');ellipse(ctx,8,-12,5,2.7,red);
    polygon(ctx,[[13,-6],[19,-4],[13,-2]],gold); ellipse(ctx,10,-7,1.2,1.2,ink);
    for (const dx of [-3,3]) path(ctx,[[dx,9],[dx,12],[dx,12],[dx+2,14]],1.8,ink);
  } else {
    for (const sign of [-1,1]) {
      path(ctx,[[sign*5,-6],[sign*7,-9],[sign*13,-13],[sign*12,-18]],2.4,'#835d42');
      path(ctx,[[sign*8,-10],[sign*8,-12],[sign*7,-14],[sign*7,-16]],2,'#835d42');
      ellipse(ctx,sign*9,-3,5,3,'#bc885b');
    }
    ellipse(ctx,0,3,8,11,'#c39764');ellipse(ctx,0,9,5,4,'#ebd0a0');
    for (const dx of [-3,3]) ellipse(ctx,dx,1,1.3,1.6,ink);
    ellipse(ctx,0,8,2,1.6,ink);
  }
  ctx.restore();
}

export function drawMarket(ctx, now, throwing) {
  const { x, y } = market;
  ctx.save();ctx.translate(x,y);
  const cart = illustrations['landmarks.png'];
  if (cart) {
    drawLandmark(ctx, 2, -64, -101, 130, 116);
    drawAnimal(ctx, 1, -28, 'panda', 1, .73, throwing ? Math.sin(now / 70) : 0, {}, now);
    ctx.restore();
    return;
  }
  ellipse(ctx,0,4,49,11,'#314a353c');
  ctx.fillStyle='#7e5c41';ctx.fillRect(-31,-57,4,58);ctx.fillRect(27,-57,4,58);
  drawAnimal(ctx,0,-7,'panda',1,.85,throwing ? Math.sin(now/70) : 0,{},now);
  if (throwing) {
    const swing = Math.sin(now / 80);
    path(ctx,[[6,-25],[12,-25],[15+swing*4,-28],[17+swing*6,-32+swing*8]],4,'#374442');
  }
  ctx.fillStyle='#ac754e';ctx.fillRect(-36,-12,73,18);
  for (let i=0;i<7;i++) {
    const left=-39+i*11;
    ctx.fillStyle=i%2?'#fcdf9f':'#d97758';ctx.fillRect(left,-58,11,10);
    ellipse(ctx,left+5.5,-48,5.5,4,ctx.fillStyle);
  }
  ctx.textAlign='center';ctx.font='bold 12px system-ui';ctx.fillStyle='#fff2cf';ctx.fillText('QUẦY HÀNG',0,2);
  ctx.restore();
}

export function closeGesturePose({ action, from, to }, elapsed) {
  if (elapsed < 0 || elapsed >= closeActions[action].duration) return null;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.hypot(dx, dy);
  const facing = dx < 0 ? -1 : 1;
  const blend = Math.min(1, elapsed / 190, (closeActions[action].duration - elapsed) / 210);
  const mix = (start, end) => start + (end - start) * blend;
  if (action === 'hug') {
    const center = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    const rotation = Math.atan2(dy, dx) + Math.max(0, Math.min(1, (elapsed - 190) / 1400)) * Math.PI * 2;
    const x = Math.cos(rotation) * 12;
    const y = Math.sin(rotation) * 9;
    const direction = x < 0 ? -1 : 1;
    return { actor: { x: mix(from.x, center.x - x), y: mix(from.y, center.y - y), facing: direction },
      target: { x: mix(to.x, center.x + x), y: mix(to.y, center.y + y), facing: -direction }, center, blend };
  }

  const approach = distance ? Math.max(0, distance - 32) / distance * blend : 0;
  const swingTime = elapsed - 160;
  const swing = swingTime < 0 || swingTime >= 1140 ? -1 : (swingTime % 380) / 380;
  const hit = swing >= .60 && swing < .88;
  const recoil = hit ? Math.sin((swing - .60) / .28 * Math.PI) : 0;
  const actor = { x: from.x + dx * approach, y: from.y + dy * approach, facing };
  const target = { x: to.x + facing * recoil * 6, y: to.y + recoil * 6, facing: -facing };
  const grip = { x: actor.x + facing * 12, y: actor.y - 19 };
  const raise = { x: grip.x - facing * 10, y: grip.y - 34 };
  const reach = { x: target.x - facing * 4, y: target.y - 28 };
  const swingDepth = swing < 0 ? 0 : Math.max(0, 1 - Math.abs(swing - .63) / .25);
  const tip = { x: raise.x + (reach.x - raise.x) * swingDepth, y: raise.y + (reach.y - raise.y) * swingDepth };
  return { actor, target, grip, tip, hit, swing: swingDepth, recoil };
}

export function drawCloseGesture(ctx, action, pose, elapsed) {
  ctx.save();
  ctx.textAlign = 'center';
  if (action === 'hug') {
    const { actor, target, center, blend } = pose;
    if (blend > .7) {
      ctx.strokeStyle = '#fff0cb';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(actor.x, actor.y - 12);
      ctx.quadraticCurveTo(center.x, center.y - 5, target.x, target.y - 12);
      ctx.stroke();
    }
    ctx.globalAlpha = blend;
    ctx.font = '25px system-ui';
    ctx.fillText('💗', center.x, center.y - 54 - Math.sin(elapsed / 180) * 5);
  } else {
    const { grip, tip, target, hit } = pose;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#805039';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(grip.x, grip.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ellipse(ctx, grip.x, grip.y, 3.7, 3.4, '#eed7a9');
    if (hit) {
      ctx.font = '20px system-ui';
      ctx.fillText('💫', target.x, target.y - 46);
    }
  }
  ctx.restore();
}

export function drawChatBubble(ctx, x, bottom, text, mine, tailAbove = false) {
  ctx.font = '600 14px system-ui';
  const lines = [''];
  for (const char of text.trim().replace(/\s+/g, ' ')) {
    const last = lines.length - 1;
    if (ctx.measureText(lines[last] + char).width <= 142) lines[last] += char;
    else if (lines.length < 3) lines.push(char.trimStart());
    else {
      lines[last] = lines[last].replace(/.$/u, '') + '…';
      break;
    }
  }
  const wide = Math.max(36, ...lines.map(line => ctx.measureText(line).width + 18));
  const tall = lines.length * 17 + 11;
  ctx.fillStyle = mine ? '#e6f3d1' : '#fff6df';
  const edge = tailAbove ? bottom - tall + 1 : bottom - 1;
  polygon(ctx, [[x - 5, edge], [x + 5, edge], [x, edge + (tailAbove ? -7 : 7)]], ctx.fillStyle);
  ctx.beginPath();
  ctx.roundRect(x - wide / 2, bottom - tall, wide, tall, 8);
  ctx.fill();
  ctx.fillStyle = '#284533';
  ctx.textAlign = 'center';
  lines.forEach((line, index) => ctx.fillText(line, x, bottom - tall + 17 + index * 17));
  return tall;
}

export function drawFishing(ctx, x, y, now) {
  const angle = Math.atan2(pond.y - y, pond.x - x);
  const rodX = x + Math.cos(angle) * 23;
  const rodY = y - 26 + Math.sin(angle) * 8;
  const floatX = pond.x + (x - pond.x) * .62;
  const floatY = pond.y + (y - pond.y) * .62 + Math.sin(now / 190) * 2;
  path(ctx, [[x, y - 9], [x, y - 9], [rodX, rodY], [rodX, rodY]], 3, '#80563b');
  path(ctx, [[rodX, rodY], [rodX, rodY], [floatX, floatY - 6], [floatX, floatY]], 1, '#f4f4ce');
  ellipse(ctx, floatX, floatY + 2, 8, 3, '#deefe291');
  ellipse(ctx, floatX, floatY, 3, 4, '#cf6857');
}

export function drawLoveHouse(ctx, active, occupied, now) {
  const { x, y, doorY } = loveHouse;
  ctx.textAlign = 'center';
  if (!drawLandmark(ctx, 1, x - 81, y - 94, 161, 144)) {
    ellipse(ctx, x, y + 37, 59, 13, '#48654935');
    ctx.fillStyle = '#f5cca7';
    ctx.fillRect(x - 46, y - 25, 92, 61);
    polygon(ctx, [[x - 58, y - 20], [x, y - 70], [x + 58, y - 20]], '#b96770');
    polygon(ctx, [[x - 42, y - 24], [x, y - 60], [x + 42, y - 24]], '#db9395');
    ctx.fillStyle = occupied ? '#f3bb6d' : '#a66552';
    ctx.beginPath();
    ctx.roundRect(x - 13, y - 4, 26, 40, [10, 10, 0, 0]);
    ctx.fill();
    for (const dx of [-30, 30]) {
      ctx.fillStyle = active ? '#ffe39a' : '#8caf9c';
      ctx.fillRect(x + dx - 8, y - 5, 16, 17);
      ctx.strokeStyle = '#fff1d4';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + dx - 8, y - 5, 16, 17);
    }
    ctx.textAlign = 'center';
    ctx.font = '21px system-ui';
    ctx.fillText('💗', x, y - 22);
  } else if (occupied) {
    ellipse(ctx, x, y + 21, 6, 9, '#ffcb7699');
  }
  ctx.font = 'bold 13px system-ui';
  ctx.lineWidth = 3; ctx.strokeStyle = '#fff3d4'; ctx.strokeText('Nhà tình yêu', x, doorY - 5);
  ctx.fillStyle = '#553e34'; ctx.fillText('Nhà tình yêu', x, doorY - 5);
  if (active) {
    ctx.save();
    for (let index = 0; index < 5; index++) {
      const progress = ((now + index * 245) % 1450) / 1450;
      ctx.globalAlpha = 1 - progress;
      ctx.font = (18 + index % 3 * 4) + 'px system-ui';
      ctx.fillText(index % 2 ? '💕' : '💗', x + (index - 2) * 21 + Math.sin(progress * 5) * 7, y - 38 - progress * 71);
    }
    ctx.restore();
  }
}

export function makeBackground() {
  const layer = document.createElement('canvas');
  const resolution = illustrations['garden.jpg'] ? 2 : 1;
  layer.width = width * resolution;
  layer.height = height * resolution;
  const ctx = layer.getContext('2d');
  ctx.scale(resolution, resolution);
  if (illustrations['garden.jpg']) {
    ctx.drawImage(illustrations['garden.jpg'], 0, 0, width, height);
  } else {
    const grass = ctx.createLinearGradient(0, 0, 900, 560);
    grass.addColorStop(0, '#b8c982');
    grass.addColorStop(1, '#8fa968');
    ctx.fillStyle = grass;
    ctx.fillRect(0, 0, width, height);
    for (let index = 0; index < 1350; index++) {
      const x = (index * 173.63) % width;
      const y = (index * 89.83) % height;
      const color = ['#d5d69683','#728e534f','#e2d99a85'][index % 3];
      ellipse(ctx, x, y, 1 + index % 2, .8, color);
    }
    const trail = [[56, 480], [293, 476], [352, 327], [419, 309], [511, 274], [640, 334], [761, 362], [823, 388], [873, 406], [900, 403]];
    path(ctx, trail, 52, '#98a566');
    path(ctx, trail, 45, '#e2cd95');
    path(ctx, [[383,329],[338,279],[223,226],[157,175]], 24, '#d9c697');
    path(ctx, [[218,451],[195,451],[186,445],[174,444]], 24, '#e2cd95');
    path(ctx, [[431,310],[443,252],[480,190],[485,142]], 35, '#e2cd95');
    path(ctx, [[536,302],[576,278],[640,250],[665,196]], 32, '#e2cd95');
    for (const y of [25, 535]) {
      ctx.fillStyle = '#8d7648';
      ctx.fillRect(21, y, 858, 5);
      for (let x = 25; x < width - 15; x += 26) {
        ctx.fillStyle = '#a18d54';
        ctx.fillRect(x, y - 7, 6, 15);
      }
    }
    for (const x of [25, 870]) {
      ctx.fillStyle = '#8d7648';
      ctx.fillRect(x, 27, 5, 508);
      for (let y = 36; y < height - 23; y += 25) {
        ctx.fillStyle = '#a18d54';
        ctx.fillRect(x - 5, y, 12, 5);
      }
    }
  }
  if (!drawLandmark(ctx, 0, pond.x - 122, pond.y - 95, 259, 194, 'spring-props.png')) {
    ellipse(ctx, pond.x, pond.y + 5, 110, 80, '#819967');
    ellipse(ctx, pond.x, pond.y, 103, 73, '#7ba9a1');
    ellipse(ctx, pond.x - 3, pond.y - 3, 91, 62, '#91c2b2');
    for (let index = 0; index < 11; index++) {
      const x = pond.x + (index * 79 % 150) - 75;
      const y = pond.y + (index * 13 % 85) - 43;
      ellipse(ctx, x, y, 6 + index % 5, 1, '#ddedd078');
      if (!(index % 3)) {
        ellipse(ctx, x - 7, y + 5, 8, 5, '#608a61');
        ellipse(ctx, x - 8, y + 3, 2.7, 2.1, '#eda5ac');
      }
    }
    for (let i=0;i<26;i++) {
      const a=i*.24, px=pond.x+Math.cos(a)*103, py=pond.y+Math.sin(a)*72;
      if (i%3!==0) {ellipse(ctx,px,py,2+i%3,1.8,'#a5ac81');continue;}
      for (let j=-1;j<=1;j++) path(ctx,[[px,py],[px+j*2,py-3],[px+j*3,py-6],[px+j*4,py-9]],1.4,'#67876a');
    }
    ctx.save();
    ctx.translate(325, 322);
    ctx.fillStyle = '#8c6b46';
    ctx.fillRect(-17, -13, 31, 26);
    for (let index = -14; index < 14; index += 6) {
      ctx.fillStyle = '#d5ab70';
      ctx.fillRect(index, -11, 4, 22);
    }
    ctx.font = '18px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('🎣', 14, -7);
    ctx.restore();
  }
  for (const [x, y] of [[161,174],[265,134],[361,190],[565,421],[633,456],[756,265],[105,374]]) {
    for (let index = 0; index < 13; index++) {
      const dx = (index * 47 % 55) - 27;
      const dy = (index * 17 % 37) - 18;
      ellipse(ctx, x + dx, y + dy, 2.5, 2, ['#f7e4a1','#f5dfd5','#d58f84'][index % 3]);
    }
  }
  trees.forEach(([x, y], index) => drawTree(ctx, x, y, index));
  for (const [key, table] of Object.entries(tables)) {
    const { x, y, label, color } = table;
    ellipse(ctx, x + 2, y + 18, 48, 27, '#53654150');
    ellipse(ctx, x, y + 2, 45, 29, '#7b5839');
    ellipse(ctx, x, y - 4, 43, 27, '#ead2a0');
    ellipse(ctx, x, y - 5, 37, 22, color);
    ctx.save();
    ctx.translate(x, y - 6);
    ctx.rotate(-.17);
    if (key === 'loto') {
      ctx.fillStyle = '#f5dfae';
      ctx.fillRect(-16, -10, 31, 18);
      for (let index = -12; index < 14; index += 6) ellipse(ctx, index, -2, 1.8, 1.8, color);
    } else if (key === 'baucua') {
      drawFace(ctx,'cua',0,0,38);
    } else {
      ctx.fillStyle = '#f4e0b6';
      ctx.fillRect(-10, -13, 13, 19);
      ctx.rotate(.35);
      ctx.fillRect(5, -9, 13, 19);
      ellipse(ctx, 12, -1, 2, 3, '#ac594d');
    }
    ctx.restore();
    ctx.fillStyle = '#53483a';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    const plaqueWidth=ctx.measureText(label).width+16;
    ctx.beginPath();ctx.roundRect(x-plaqueWidth/2,y+29,plaqueWidth,20,7);
    ctx.fillStyle='#fbefd4';ctx.fill();ctx.strokeStyle='#a69870';ctx.lineWidth=1;ctx.stroke();
    ctx.fillStyle='#40513f';ctx.fillText(label,x,y+43);
  }
  return layer;
}

export function drawGardenMotion(ctx, now) {
  if (reduceMotion?.matches) return;
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const phase = (now / 2800 + i / 3) % 1;
    ctx.globalAlpha = .48 * Math.sin(phase * Math.PI);
    ctx.strokeStyle = '#e8ffed';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(pond.x - 54 + 33 * i, pond.y + 14 - 11 * i, 3 + phase * 12, 1 + phase * 3, 0, 0, 2 * Math.PI);
    ctx.stroke();
  }
  for (let i = 0; i < 13; i++) {
    const phase = (now / (6600 + i * 147) + i * .318) % 1;
    ctx.globalAlpha = .67 * Math.sin(phase * Math.PI);
    const x = (i * 197) % width + Math.sin(phase * 6 + i) * 11 + phase * 27;
    const y = (i * 89) % height + phase * 66;
    ellipse(ctx, x, y, 1.2 + Math.abs(Math.sin(phase * 6)) * 1.1, 1.1, '#ffd6d7');
  }
  ctx.restore();
}

export const stageWidth = 760;
export const stageHeight = 390;
const oppositeSeats = [
  [],
  [[380, 127]],
  [[168, 156], [592, 156]],
  [[154, 170], [380, 117], [606, 170]],
  [[170, 143], [380, 112], [590, 143], [118, 267]],
  [[170, 143], [380, 112], [590, 143], [118, 267], [642, 267]],
];

export function seatPositions(ids, ownId, kind) {
  const others = ids.filter(id => id !== ownId);
  if (kind === 'baucua') {
    const positions = [[108,142],[652,142],[92,246],[680,246],[650,355]];
    return [{id:ownId,x:110,y:355}, ...others.map((id,i)=>({id,x:positions[i][0],y:positions[i][1]}))];
  }
  return [{ id: ownId, x: 380, y: 318 }, ...oppositeSeats[others.length].map(([x, y], index) =>
    ({ id: others[index], x, y }))];
}

function cardBack(ctx, x, y, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.roundRect(-9, -13, 18, 26, 3);
  ctx.fillStyle = '#f8eac5';
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(-7, -11, 14, 22, 2);
  ctx.fillStyle = '#477e69';
  ctx.fill();
  ctx.fillStyle = '#cce0a6';
  ctx.fillRect(-2, -2, 4, 4);
  ctx.restore();
}

function writingTicket(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-.12);
  ctx.fillStyle = '#fff2ce';
  ctx.fillRect(-17, -8, 34, 17);
  ctx.strokeStyle = '#b67e54';
  ctx.lineWidth = 1;
  for (let index = 0; index < 5; index++) ctx.strokeRect(-14 + index * 6, -4, 5, 8);
  ctx.strokeStyle = '#3b6b51';
  ctx.beginPath();
  ctx.moveTo(-10, 3);
  ctx.lineTo(-7, 0);
  ctx.lineTo(-4, 3);
  ctx.stroke();
  ctx.translate(10 + Math.sin(tick / 72) * 4, -6);
  ctx.rotate(.46);
  ctx.fillStyle = '#dca240';
  ctx.fillRect(-2, -15, 4, 16);
  ctx.fillStyle = '#513d31';
  ctx.fillRect(-1, 0, 2, 3);
  ctx.restore();
}

function drawFireworks(ctx, seat, now) {
  const colors = ['#e17377', '#db9938', '#498f81', '#916dba'];
  ctx.save();
  for (let burst = 0; burst < 2; burst++) {
    const time = now + burst * 420 + seat.x * .6;
    const stage = (time % 900) / 900;
    const cycle = Math.floor(time / 900);
    const x = seat.x + (burst ? 51 : -51);
    const y = Math.max(26, seat.y - 62 - (cycle % 3) * 11);
    const spread = 7 + stage * 35;
    ctx.globalAlpha *= 1 - stage;
    for (let spark = 0; spark < 9; spark++) {
      const angle = spark * Math.PI * 2 / 9 + cycle * .5;
      ellipse(ctx, x + Math.cos(angle) * spread, y + Math.sin(angle) * spread + stage * stage * 16,
        2.2, 2.2, colors[(spark + cycle + burst) % colors.length]);
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

export function createTableScene(canvas) {
  const ctx = canvas.getContext('2d');
  let kind;
  let players = [];
  let game;
  const poses = new Map();
  const flights = [];
  const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

  function poseOf(id) {
    if (!poses.has(id)) poses.set(id, {});
    return poses.get(id);
  }

  function update(table, seats, round) {
    if (kind !== table || game?.round !== round?.round) {
      poses.clear();
      flights.length = 0;
    }
    kind = table;
    players = seats;
    game = round;
  }

  function effect(event, now) {
    if (!players.some(seat => seat.id === event.id)) return;
    const actor = poseOf(event.id);
    if (event.kind === 'slam' || event.kind === 'draw') {
      actor.cardMotion = { start: now, draw: event.kind === 'draw' };
    }
    if (event.kind === 'mark') actor.writing = now + 850;
    if (event.kind === 'emoji') actor.emoji = { value: event.value, until: now + 2450 };
    if (event.kind === 'deal') {
      const count = Math.min(13, event.count);
      actor.dealing = now + 650 + count * event.targets.length * 27;
      for (let index = 0; index < count; index++) {
        event.targets.forEach((id, seat) => flights.push({
          kind: 'card', id: event.id, target: id, at: now + 130 + (index * event.targets.length + seat) * 27,
          duration: 370,
        }));
      }
    }
    if (event.kind === 'kinh') {
      actor.celebration = now + 1350;
      event.targets.forEach((id, index) => flights.push({
        kind: 'poop', id: event.id, target: id, at: now + 410 + index * 410, duration: 450,
      }));
    }
    if (event.kind === 'prank' && Object.hasOwn(gardenActions, event.action)) {
      flights.push({ kind: event.action, id: event.id, target: event.target, at: now, duration: 470 });
    }
  }

  function draw(now) {
    if (!kind) return;
    const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(stageWidth * ratio);
    const pixelHeight = Math.round(stageHeight * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    ctx.setTransform(canvas.width / stageWidth, 0, 0, canvas.height / stageHeight, 0, 0);
    ctx.clearRect(0, 0, stageWidth, stageHeight);
    for (const seat of players) {
      const current = game?.status === 'playing' && game.turn === seat.id;
      ellipse(ctx, seat.x, seat.y + 1, 50, 21, current ? '#d9a24f' : '#756344');
      ellipse(ctx, seat.x, seat.y - 5, 45, 19, current ? '#f1cc79' : '#b7b486');
    }
    ellipse(ctx, 380, 216, 248, 85, '#77523535');
    ellipse(ctx, 380, 201, 237, 79, '#875e42');
    ellipse(ctx, 380, 191, 237, 80, '#c28e5d');
    ellipse(ctx, 380, 190, 226, 70, '#eacc9a');
    ellipse(ctx, 380, 190, 215, 63, '#255e4a');
    ctx.beginPath();ctx.ellipse(380,190,207,58,0,0,Math.PI*2);
    ctx.strokeStyle='#fff4c755';ctx.lineWidth=1.5;ctx.setLineDash([4,5]);ctx.stroke();ctx.setLineDash([]);
    ellipse(ctx, 380, 190, 199, 54, '#ffffff12');
    ctx.fillStyle = '#fff4d18f';
    ctx.font = '600 28px Georgia, serif';
    ctx.textAlign = 'center';
    if (game?.status !== 'playing') ctx.fillText(tables[kind].label, 380, 201);
    if (kind === 'baucua') {
      const shake = game?.phase === 'shake' && !reducedMotion?.matches ? Math.sin(now/68) : 0;
      ellipse(ctx,380,124,42,14,'#c4ac78');
      drawAnimal(ctx, 380 + shake*4, 124, 'panda', 1, 1.45, shake, {}, now);
      ctx.font = 'bold 13px system-ui'; ctx.fillStyle='#563f34'; ctx.fillText('CÁI · GẤU TRÚC',380,54);
      ctx.font = '30px system-ui';
      if (game?.phase === 'result') {
        game.dice.forEach((face,i)=>{
          const x=338+i*42;
          ctx.beginPath();ctx.roundRect(x-17,139,34,34,6);ctx.fillStyle='#fff1d4';ctx.fill();
          drawFace(ctx,face,x,156,35);
        });
      } else {
        const x = 380 + shake*11, y=149-Math.abs(shake)*7;
        ellipse(ctx,x,y+3,22,6,'#e6c397');
        ellipse(ctx,x,y,19,12,'#b65f48');ellipse(ctx,x-4,y-3,10,6,'#d68161');
        ellipse(ctx,x,y-10,4,3,'#edc686');
      }
    }
    for (const seat of players) drawSeat(seat, now);
    for (let index = flights.length - 1; index >= 0; index--) {
      const flight = flights[index];
      if (now < flight.at) continue;
      const source = players.find(seat => seat.id === flight.id);
      const target = players.find(seat => seat.id === flight.target);
      const step = (now - flight.at) / flight.duration;
      if (!source || !target || step >= 1) {
        if (target && flight.kind !== 'card' && step >= 1 && step <= 2) {
          poseOf(target.id).impact = { value: flight.kind, until: now + 1050 };
        }
        flights.splice(index, 1);
        continue;
      }
      const travel = step * step * (3 - 2 * step);
      const x = source.x + (target.x - source.x) * travel;
      const y = source.y + (target.y - source.y) * travel - 25 - Math.sin(step * Math.PI) * 42;
      if (flight.kind === 'card') cardBack(ctx, x, y, step * .7);
      else {
        ctx.font = '29px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(gardenActions[flight.kind].icon, x, y);
      }
    }
  }

  function drawSeat(seat, now) {
    const pose = poseOf(seat.id);
    const impact = pose.impact?.until > now ? gardenActions[pose.impact.value] : null;
    const cheering = pose.celebration > now;
    const winner = kind !== 'loto' && game?.status === 'finished' && game.winners?.includes(seat.id);
    const celebrating = winner && !reducedMotion?.matches;
    const writing = pose.writing > now;
    const dealing = pose.dealing > now;
    const towardCenter = seat.x <= 380 ? 1 : -1;
    const bounce = celebrating ? -Math.abs(Math.sin(now / 185)) * 33 :
      cheering ? -Math.abs(Math.sin(now / 122)) * 27 :
      impact === gardenActions.flower ? -Math.abs(Math.sin(now / 108)) * 13 : 0;
    const shake = impact && impact !== gardenActions.flower ? Math.sin(now / 30) * 8 : 0;
    const motion = writing || dealing ? Math.sin(now / 68) : 0;
    ctx.globalAlpha = seat.online ? 1 : .55;
    if (game?.status === 'playing' && game.hands?.[seat.id]) {
      for (let index = 0; index < Math.min(3, game.hands[seat.id]); index++) {
        cardBack(ctx, seat.x + 56 * towardCenter + index * 4, seat.y - 13, index * .13);
      }
    }
    const spin = celebrating ? Math.cos(now / 175) : 1;
    ctx.save();
    ctx.translate(seat.x + shake, seat.y + bounce);
    ctx.scale(Math.sign(spin || 1) * Math.max(.34, Math.abs(spin)), 1);
    const elapsed = pose.cardMotion ? (now - pose.cardMotion.start) / 650 : 2;
    const kick = elapsed < 1 ? Math.sin(elapsed * Math.PI) : 0;
    ctx.rotate(kick * towardCenter * .16);
    drawAnimal(ctx, 0, -kick*6, seat.animal, towardCenter, 1.6, motion || kick, seat.outfit, now);
    if (kick) {
      const t = pose.cardMotion.draw ? 1-elapsed : elapsed;
      cardBack(ctx, (380-seat.x)*t*.8 + 16*towardCenter, (190-seat.y)*t*.8-17-Math.sin(t*Math.PI)*28, t*.5);
      if (!pose.cardMotion.draw) {
        ellipse(ctx, towardCenter*(8+kick*17), -kick*10, 7, 4, '#955e3d');
        if (elapsed > .68) { ctx.font='18px system-ui';ctx.fillText('✦', (380-seat.x)*.8+12*towardCenter,(190-seat.y)*.8-9); }
      }
    }
    ctx.restore();
    if (celebrating) drawFireworks(ctx, seat, now);
    if (writing) writingTicket(ctx, seat.x + 38 * towardCenter, seat.y - 8, now);
    if (dealing) cardBack(ctx, seat.x + 33 * towardCenter, seat.y - 20, Math.sin(now / 90) * .28);
    if (impact) {
      const radius = 22 + (1050 - pose.impact.until + now) / 35;
      for (let index = 0; index < 6; index++) {
        const angle = index * Math.PI / 3;
        ellipse(ctx, seat.x + Math.cos(angle) * radius, seat.y - 18 + Math.sin(angle) * radius * .5,
          3, 3, impact.color);
      }
    }
    const symbol = cheering ? '🎉 Kinh!' : impact?.impact ||
      (pose.emoji?.until > now ? pose.emoji.value : winner ? '🏆' : '');
    if (symbol) {
      ctx.font = cheering ? 'bold 25px system-ui' : '27px system-ui';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fff7df';
      ctx.fillStyle = '#2b503a';
      ctx.strokeText(symbol, seat.x, Math.max(25, seat.y + bounce - 75));
      ctx.fillText(symbol, seat.x, Math.max(25, seat.y + bounce - 75));
    }
    ctx.globalAlpha = 1;
  }

  return { update, effect, draw };
}
