// Scenes of The Clockwork Lighthouse: three explorable places, each with
// its own procedurally painted background and its hotspot list.
// All art is drawn with Canvas 2D paths and gradients — no image files.
import { COLORS, SCENES } from './config.js';
import { drawGearShape } from './items.js';

export const SCENE_TOP = 56;
export const SCENE_BOTTOM = 560;

// Hotspots are rectangles in 1280x720 space. kind: examine, take, use,
// npc, exit, action. label is what the cursor shows on hover.
export function hotspotsFor(scene) {
  if (scene === SCENES.CLIFF) {
    return [
      { id: 'painting', x: 170, y: 170, w: 96, h: 116, label: 'Old Painting', kind: 'take' },
      { id: 'cottageDoor', x: 300, y: 300, w: 96, h: 168, label: 'Workshop Door', kind: 'exit', target: SCENES.WORKSHOP },
      { id: 'keeper', x: 430, y: 290, w: 84, h: 180, label: 'Keeper Marlowe', kind: 'npc' },
      { id: 'signpost', x: 580, y: 380, w: 70, h: 110, label: 'Signpost', kind: 'examine' },
      { id: 'gulls', x: 640, y: 110, w: 140, h: 60, label: 'Gulls', kind: 'examine' },
      { id: 'ship', x: 90, y: 478, w: 170, h: 62, label: 'Ship at Sea', kind: 'examine' },
      { id: 'sea', x: 700, y: 480, w: 300, h: 60, label: 'The Grey Sea', kind: 'examine' },
      { id: 'bushes', x: 60, y: 420, w: 130, h: 80, label: 'Salt Bushes', kind: 'examine' },
      { id: 'lampDoor', x: 920, y: 380, w: 76, h: 96, label: 'Lamp Room Stair', kind: 'exit', target: SCENES.LAMP },
      { id: 'tower', x: 880, y: 110, w: 150, h: 280, label: 'The Lighthouse', kind: 'examine' },
    ];
  }
  if (scene === SCENES.WORKSHOP) {
    return [
      { id: 'stair', x: 56, y: 200, w: 90, h: 260, label: 'Spiral Stair (up)', kind: 'exit', target: SCENES.LAMP },
      { id: 'drawer', x: 200, y: 300, w: 170, h: 96, label: 'Locked Drawer', kind: 'use' },
      { id: 'workbench', x: 430, y: 300, w: 250, h: 120, label: 'Workbench', kind: 'examine' },
      { id: 'wallClock', x: 620, y: 110, w: 96, h: 96, label: 'Wall Clock', kind: 'examine' },
      { id: 'shelf', x: 780, y: 170, w: 170, h: 90, label: 'Shelf (Matches)', kind: 'take' },
      { id: 'stove', x: 990, y: 310, w: 130, h: 140, label: 'Iron Stove', kind: 'examine' },
      { id: 'keeper', x: 1120, y: 280, w: 84, h: 180, label: 'Keeper Marlowe', kind: 'npc' },
      { id: 'cliffDoor', x: 1140, y: 470, w: 110, h: 60, label: 'Back to Cliff Path', kind: 'exit', target: SCENES.CLIFF },
    ];
  }
  return [
    { id: 'gearSlot0', x: 250, y: 280, w: 96, h: 96, label: 'Gear Slot 1', kind: 'use' },
    { id: 'gearSlot1', x: 380, y: 280, w: 96, h: 96, label: 'Gear Slot 2', kind: 'use' },
    { id: 'gearSlot2', x: 510, y: 280, w: 96, h: 96, label: 'Gear Slot 3', kind: 'use' },
    { id: 'mechanism', x: 230, y: 150, w: 420, h: 110, label: 'Clockwork Mechanism', kind: 'examine' },
    { id: 'lens', x: 760, y: 130, w: 210, h: 230, label: 'The Great Lens', kind: 'use' },
    { id: 'lamp', x: 820, y: 380, w: 100, h: 100, label: 'Lamp Wick', kind: 'use' },
    { id: 'tank', x: 170, y: 420, w: 150, h: 100, label: 'Oil Tank', kind: 'use' },
    { id: 'window', x: 1060, y: 140, w: 170, h: 150, label: 'Lamp Room Window', kind: 'examine' },
    { id: 'stairsDown', x: 60, y: 430, w: 110, h: 100, label: 'Stairs Down', kind: 'exit', target: SCENES.WORKSHOP },
  ];
}

// --- Character ---------------------------------------------------------

export function drawKeeper(ctx, x, y, scale, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const sway = Math.sin(t / 900) * 2;
  // Coat
  ctx.fillStyle = '#3a4a5a';
  ctx.beginPath();
  ctx.moveTo(-26, 10);
  ctx.quadraticCurveTo(-30, 70, -22, 118);
  ctx.lineTo(22, 118);
  ctx.quadraticCurveTo(30, 70, 26, 10);
  ctx.closePath();
  ctx.fill();
  // Belt and buttons
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(-24, 62, 48, 6);
  ctx.fillStyle = '#e8ddc4';
  ctx.beginPath();
  ctx.arc(0, 30, 3, 0, Math.PI * 2);
  ctx.arc(0, 46, 3, 0, Math.PI * 2);
  ctx.fill();
  // Head
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -8, 20, 0, Math.PI * 2);
  ctx.fill();
  // White beard
  ctx.fillStyle = '#e8e4d8';
  ctx.beginPath();
  ctx.moveTo(-18, -2);
  ctx.quadraticCurveTo(-14, 26, 0, 30);
  ctx.quadraticCurveTo(14, 26, 18, -2);
  ctx.quadraticCurveTo(8, 8, 0, 8);
  ctx.quadraticCurveTo(-8, 8, -18, -2);
  ctx.closePath();
  ctx.fill();
  // Eyes
  ctx.fillStyle = '#1c2430';
  ctx.beginPath();
  ctx.arc(-7, -10, 2.5, 0, Math.PI * 2);
  ctx.arc(7, -10, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Keeper cap
  ctx.fillStyle = '#2c3e50';
  ctx.beginPath();
  ctx.arc(0, -16, 20, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-22, -18, 44, 6);
  // Lantern in hand, gently swinging
  ctx.save();
  ctx.translate(34 + sway, 66);
  ctx.rotate(Math.sin(t / 700) * 0.08);
  ctx.strokeStyle = '#2c3e50';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  ctx.fillRect(-9, 4, 18, 22);
  ctx.strokeStyle = '#2c3e50';
  ctx.strokeRect(-9, 4, 18, 22);
  ctx.fillStyle = '#2c3e50';
  ctx.fillRect(-11, 0, 22, 5);
  ctx.restore();
  ctx.restore();
}

// --- Scene painters ----------------------------------------------------

function paintSky(ctx, lit) {
  const g = ctx.createLinearGradient(0, SCENE_TOP, 0, SCENE_BOTTOM);
  g.addColorStop(0, lit ? '#3a5a7d' : COLORS.skyTop);
  g.addColorStop(0.55, lit ? '#5d7d99' : COLORS.skyMid);
  g.addColorStop(1, COLORS.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, SCENE_TOP, 1280, SCENE_BOTTOM - SCENE_TOP);
  // Moon
  ctx.fillStyle = '#f2ead0';
  ctx.beginPath();
  ctx.arc(1120, 110, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(242,234,208,0.25)';
  ctx.beginPath();
  ctx.arc(1120, 110, 44, 0, Math.PI * 2);
  ctx.fill();
  // Stars
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  const stars = [[80, 90], [220, 70], [360, 120], [520, 80], [700, 95], [840, 70], [980, 130], [150, 150], [430, 60], [1180, 180]];
  stars.forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.arc(sx, sy, 2, 0, Math.PI * 2);
    ctx.fill();
  });
}

function paintSea(ctx, y, lit) {
  const g = ctx.createLinearGradient(0, y, 0, SCENE_BOTTOM);
  g.addColorStop(0, COLORS.seaLight);
  g.addColorStop(1, COLORS.sea);
  ctx.fillStyle = g;
  ctx.fillRect(0, y, 1280, SCENE_BOTTOM - y);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const wy = y + 12 + i * 9;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 40) {
      ctx.lineTo(x, wy + Math.sin(x / 90 + i * 1.7) * 3);
    }
    ctx.stroke();
  }
  if (lit) {
    ctx.fillStyle = 'rgba(255,217,122,0.35)';
    ctx.beginPath();
    ctx.moveTo(880, y);
    ctx.lineTo(1020, y);
    ctx.lineTo(1120, SCENE_BOTTOM);
    ctx.lineTo(780, SCENE_BOTTOM);
    ctx.closePath();
    ctx.fill();
  }
}

function paintShip(ctx, x, y, lit) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#2c2018';
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.lineTo(150, 18);
  ctx.lineTo(132, 44);
  ctx.lineTo(18, 44);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(66, -34, 6, 52);
  ctx.fillStyle = '#e8ddc4';
  ctx.beginPath();
  ctx.moveTo(72, -32);
  ctx.lineTo(72, 4);
  ctx.lineTo(108, 4);
  ctx.closePath();
  ctx.fill();
  if (lit) {
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath();
    ctx.arc(30, 8, 5, 0, Math.PI * 2);
    ctx.arc(120, 8, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintTower(ctx, lit, t) {
  // Tapered tower with red roof and lamp room.
  ctx.fillStyle = COLORS.towerShade;
  ctx.beginPath();
  ctx.moveTo(890, 470);
  ctx.lineTo(910, 190);
  ctx.lineTo(1010, 190);
  ctx.lineTo(1030, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.tower;
  ctx.beginPath();
  ctx.moveTo(898, 470);
  ctx.lineTo(915, 190);
  ctx.lineTo(985, 190);
  ctx.lineTo(1002, 470);
  ctx.closePath();
  ctx.fill();
  // Brick bands
  ctx.fillStyle = 'rgba(140,110,70,0.35)';
  [260, 330, 400].forEach((by) => ctx.fillRect(900, by, 120, 10));
  // Door
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(934, 392, 52, 78);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(978, 430, 4, 0, Math.PI * 2);
  ctx.fill();
  // Lamp room + roof
  ctx.fillStyle = '#2c3e50';
  ctx.fillRect(896, 128, 128, 64);
  ctx.fillStyle = lit ? COLORS.lampHot : '#3d5a74';
  ctx.fillRect(908, 136, 104, 48);
  ctx.fillStyle = COLORS.roof;
  ctx.beginPath();
  ctx.moveTo(884, 130);
  ctx.lineTo(960, 84);
  ctx.lineTo(1036, 130);
  ctx.closePath();
  ctx.fill();
  if (lit) {
    const beamAngle = (t / 2400) % (Math.PI * 2);
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#ffe9a8';
    ctx.translate(960, 160);
    ctx.rotate(beamAngle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(420, -46);
    ctx.lineTo(420, 46);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(255,217,122,0.35)';
    ctx.beginPath();
    ctx.arc(960, 160, 70, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintCottage(ctx) {
  ctx.fillStyle = '#7a6a4f';
  ctx.fillRect(120, 260, 300, 210);
  ctx.fillStyle = '#5d4f38';
  ctx.fillRect(120, 260, 300, 14);
  ctx.fillStyle = '#8a2f2f';
  ctx.beginPath();
  ctx.moveTo(100, 262);
  ctx.lineTo(270, 180);
  ctx.lineTo(440, 262);
  ctx.closePath();
  ctx.fill();
  // Painting on the wall
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(170, 170, 96, 116);
  ctx.fillStyle = '#2c4a6b';
  ctx.fillRect(178, 178, 80, 100);
  ctx.fillStyle = '#e8ddc4';
  ctx.beginPath();
  ctx.moveTo(190, 260);
  ctx.lineTo(218, 210);
  ctx.lineTo(246, 260);
  ctx.closePath();
  ctx.fill();
  // Door with warm light
  ctx.fillStyle = '#ffd97a';
  ctx.fillRect(300, 300, 96, 168);
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(308, 308, 80, 160);
  ctx.fillStyle = '#ffd97a';
  ctx.fillRect(322, 322, 20, 30);
  ctx.fillRect(356, 322, 20, 30);
  // Window
  ctx.fillStyle = '#ffd97a';
  ctx.fillRect(150, 310, 60, 60);
  ctx.strokeStyle = '#4a3018';
  ctx.lineWidth = 4;
  ctx.strokeRect(150, 310, 60, 60);
  ctx.beginPath();
  ctx.moveTo(180, 310);
  ctx.lineTo(180, 370);
  ctx.moveTo(150, 340);
  ctx.lineTo(210, 340);
  ctx.stroke();
}

function paintCliffGround(ctx) {
  ctx.fillStyle = COLORS.cliff;
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(300, 440, 640, 462);
  ctx.quadraticCurveTo(980, 480, 1280, 452);
  ctx.lineTo(1280, SCENE_BOTTOM);
  ctx.lineTo(0, SCENE_BOTTOM);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.cliffDark;
  ctx.beginPath();
  ctx.moveTo(0, 500);
  ctx.quadraticCurveTo(400, 480, 800, 505);
  ctx.lineTo(1280, 490);
  ctx.lineTo(1280, SCENE_BOTTOM);
  ctx.lineTo(0, SCENE_BOTTOM);
  ctx.closePath();
  ctx.fill();
  // Path stones
  ctx.fillStyle = '#8a7d68';
  [[560, 500], [620, 512], [690, 500], [760, 514], [830, 502]].forEach(([px, py]) => {
    ctx.beginPath();
    ctx.ellipse(px, py, 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  // Signpost
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(610, 380, 10, 96);
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(578, 384, 74, 26);
  ctx.fillStyle = '#e8ddc4';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText('LIGHTHOUSE', 582, 401);
  // Bushes
  ctx.fillStyle = '#2f4a2f';
  [[80, 460], [120, 450], [160, 462]].forEach(([bx, by]) => {
    ctx.beginPath();
    ctx.arc(bx, by, 26, 0, Math.PI * 2);
    ctx.fill();
  });
  // Gulls
  ctx.strokeStyle = '#1c2430';
  ctx.lineWidth = 2;
  [[660, 130], [700, 118], [740, 138]].forEach(([gx, gy]) => {
    ctx.beginPath();
    ctx.moveTo(gx - 12, gy);
    ctx.quadraticCurveTo(gx - 4, gy - 8, gx, gy);
    ctx.quadraticCurveTo(gx + 4, gy - 8, gx + 12, gy);
    ctx.stroke();
  });
}

export function paintScene(ctx, state, t) {
  const lit = state.flags.lampLit;
  if (state.scene === SCENES.CLIFF) {
    paintSky(ctx, lit);
    paintSea(ctx, 470, lit);
    paintShip(ctx, 90, 478, lit);
    paintTower(ctx, lit, t);
    paintCottage(ctx);
    paintCliffGround(ctx);
    drawKeeper(ctx, 470, 330, 1.0, t);
  } else if (state.scene === SCENES.WORKSHOP) {
    paintWorkshop(ctx, state, t);
  } else {
    paintLampRoom(ctx, state, t);
  }
}

function paintWorkshop(ctx, state, t) {
  // Wooden interior
  ctx.fillStyle = '#5d4630';
  ctx.fillRect(0, SCENE_TOP, 1280, SCENE_BOTTOM - SCENE_TOP);
  ctx.fillStyle = '#6b4a2a';
  for (let x = 0; x < 1280; x += 90) ctx.fillRect(x, SCENE_TOP, 4, SCENE_BOTTOM - SCENE_TOP);
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(0, 470, 1280, 90);
  // Warm hanging lamp
  ctx.strokeStyle = '#2c2018';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, SCENE_TOP);
  ctx.lineTo(640, 110);
  ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.arc(640, 128, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,217,122,0.18)';
  ctx.beginPath();
  ctx.arc(640, 128, 120, 0, Math.PI * 2);
  ctx.fill();
  // Spiral stair (left)
  ctx.fillStyle = '#2c3e50';
  ctx.fillRect(56, 200, 90, 260);
  ctx.fillStyle = '#3d5a74';
  for (let i = 0; i < 6; i++) ctx.fillRect(60, 214 + i * 40, 82, 14);
  ctx.fillStyle = '#e8ddc4';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('UP', 88, 480);
  // Drawer cabinet
  ctx.fillStyle = COLORS.wood;
  ctx.fillRect(200, 260, 170, 200);
  ctx.fillStyle = state.flags.drawerOpen ? '#2c2018' : '#8a5f36';
  ctx.fillRect(214, 300, 142, 96);
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 3;
  ctx.strokeRect(214, 300, 142, 96);
  if (state.flags.drawerOpen) {
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(214, 300, 142, 10);
  } else {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(285, 348, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#e8ddc4';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText(state.flags.drawerOpen ? 'OPEN DRAWER' : 'LOCKED DRAWER', 208, 420);
  // Workbench
  ctx.fillStyle = '#7a5a34';
  ctx.fillRect(430, 360, 250, 26);
  ctx.fillStyle = '#5d4630';
  ctx.fillRect(440, 386, 14, 84);
  ctx.fillRect(656, 386, 14, 84);
  ctx.fillStyle = '#8a99a8';
  ctx.fillRect(470, 330, 60, 30);
  ctx.fillRect(560, 336, 40, 24);
  // Wall clock, stopped at eleven
  ctx.fillStyle = '#e8ddc4';
  ctx.beginPath();
  ctx.arc(668, 158, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4a3018';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = '#1c2430';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(668, 158);
  ctx.lineTo(668, 122);
  ctx.moveTo(668, 158);
  ctx.lineTo(640, 150);
  ctx.stroke();
  // Shelf with matches
  ctx.fillStyle = '#7a5a34';
  ctx.fillRect(780, 240, 170, 14);
  ctx.fillStyle = '#8a99a8';
  ctx.fillRect(790, 210, 40, 30);
  ctx.fillStyle = '#a8442f';
  if (!state.flags.matchesTaken) {
    ctx.fillRect(860, 208, 56, 32);
    ctx.fillStyle = '#e8ddc4';
    ctx.fillRect(860, 220, 56, 8);
  }
  ctx.fillStyle = '#e8ddc4';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('SHELF', 840, 280);
  // Stove
  ctx.fillStyle = '#3a3a3a';
  ctx.fillRect(990, 330, 130, 140);
  ctx.fillStyle = '#e07856';
  ctx.beginPath();
  ctx.arc(1055, 400, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c2c2c';
  ctx.fillRect(1040, 300, 30, 34);
  drawKeeper(ctx, 1160, 320, 1.0, t);
  // Exit door bottom right
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(1140, 470, 110, 60);
  ctx.fillStyle = '#ffd97a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('CLIFF PATH', 1150, 505);
}

function paintLampRoom(ctx, state, t) {
  const f = state.flags;
  // Round room walls
  const g = ctx.createLinearGradient(0, SCENE_TOP, 0, SCENE_BOTTOM);
  g.addColorStop(0, '#3a4a5e');
  g.addColorStop(1, '#232f40');
  ctx.fillStyle = g;
  ctx.fillRect(0, SCENE_TOP, 1280, SCENE_BOTTOM - SCENE_TOP);
  // Riveted wall arcs
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(640, 700, 260 + i * 60, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  ctx.fillStyle = '#1a2432';
  ctx.fillRect(0, 500, 1280, 60);
  // Window with sea
  ctx.fillStyle = '#2c4a6b';
  ctx.fillRect(1060, 140, 170, 150);
  ctx.fillStyle = '#5d7d99';
  ctx.fillRect(1070, 150, 150, 80);
  ctx.fillStyle = '#16324a';
  ctx.fillRect(1070, 230, 150, 50);
  ctx.strokeStyle = '#0d1622';
  ctx.lineWidth = 6;
  ctx.strokeRect(1060, 140, 170, 150);
  ctx.beginPath();
  ctx.moveTo(1145, 140);
  ctx.lineTo(1145, 290);
  ctx.stroke();
  // Clockwork mechanism panel
  ctx.fillStyle = '#5d4630';
  ctx.fillRect(210, 140, 460, 260);
  ctx.fillStyle = '#2c2018';
  ctx.fillRect(230, 160, 420, 220);
  ctx.fillStyle = '#e8ddc4';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('CLOCKWORK', 380, 185);
  // Gear slots
  for (let i = 0; i < 3; i++) {
    const gx = 298 + i * 130;
    const gy = 328;
    ctx.fillStyle = '#1a2432';
    ctx.beginPath();
    ctx.arc(gx, gy, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 3;
    ctx.stroke();
    if (f.gearSlots[i]) {
      const r = f.gearSlots[i] === 'gearSmall' ? 26 : f.gearSlots[i] === 'gearMedium' ? 32 : 40;
      drawGearShape(ctx, gx, gy, r, 8);
    } else {
      ctx.fillStyle = '#8a99a8';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.fillText('EMPTY', gx - 24, gy + 5);
    }
  }
  // Spinning indicator when all gears are in
  if (f.gearsFitted >= 3) {
    const spin = (t / 300) % (Math.PI * 2);
    ctx.save();
    ctx.translate(440, 220);
    ctx.rotate(spin);
    ctx.strokeStyle = '#ffd97a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-24, 0);
    ctx.lineTo(24, 0);
    ctx.moveTo(0, -24);
    ctx.lineTo(0, 24);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#7fd08a';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('TICKING', 400, 420);
  }
  // The great lens
  ctx.save();
  ctx.translate(865, 245);
  const lensGlow = f.lampLit ? 1 : f.lensClean ? 0.25 : 0;
  ctx.fillStyle = f.lensClean ? 'rgba(200,230,255,0.85)' : 'rgba(120,130,110,0.9)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 88, 110, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(-24, -40, 30, 44, -0.4, 0, Math.PI * 2);
  ctx.stroke();
  if (!f.lensClean) {
    ctx.fillStyle = 'rgba(90,85,60,0.55)';
    ctx.beginPath();
    ctx.ellipse(20, 30, 50, 40, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  if (lensGlow > 0) {
    ctx.fillStyle = `rgba(255,243,196,${0.5 * lensGlow + 0.3})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, 60, 80, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Lamp base + wick
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(820, 360, 100, 100);
  ctx.fillStyle = f.lampLit ? '#ffd97a' : '#8a99a8';
  ctx.beginPath();
  ctx.arc(870, 380, 16, 0, Math.PI * 2);
  ctx.fill();
  if (f.lampLit) {
    ctx.fillStyle = 'rgba(255,217,122,0.5)';
    ctx.beginPath();
    ctx.arc(870, 380, 60, 0, Math.PI * 2);
    ctx.fill();
    // Rotating beam out of the lens
    const beamAngle = (t / 2400) % (Math.PI * 2);
    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = '#ffe9a8';
    ctx.translate(865, 245);
    ctx.rotate(Math.sin(beamAngle) * 0.5 - 0.4);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(400, -50);
    ctx.lineTo(400, 50);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Oil tank
  ctx.fillStyle = '#5d6b7a';
  ctx.fillRect(170, 420, 150, 100);
  ctx.fillStyle = f.oilFull ? '#d9a441' : '#2c343c';
  ctx.fillRect(180, 440, 130, f.oilFull ? 60 : 10);
  ctx.strokeStyle = '#1c2430';
  ctx.lineWidth = 3;
  ctx.strokeRect(170, 420, 150, 100);
  ctx.fillStyle = '#e8ddc4';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText(f.oilFull ? 'OIL: FULL' : 'OIL: EMPTY', 190, 505);
  // Stairs down
  ctx.fillStyle = '#2c3e50';
  ctx.fillRect(60, 430, 110, 100);
  ctx.fillStyle = '#e8ddc4';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('DOWN', 88, 485);
}
