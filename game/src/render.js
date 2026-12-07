// Rendering for The Clockwork Lighthouse: the top bar, the scene, the
// dialogue box, the inventory strip, the journal panel, and the title and
// win screens. Everything is drawn on one canvas.
import { COLORS, SCREENS, SCENES } from './config.js';
import { paintScene, hotspotsFor } from './scenes.js';
import { drawItemIcon } from './items.js';
import { repairsCount } from './state.js';

const INVENTORY_Y = 636;
const INVENTORY_H = 84;
const DIALOGUE_Y = 560;

export function sceneName(scene) {
  if (scene === SCENES.CLIFF) return 'Cliff Path';
  if (scene === SCENES.WORKSHOP) return 'Workshop';
  return 'Lamp Room';
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

export function drawTopBar(ctx, state, now) {
  ctx.fillStyle = COLORS.uiBar;
  ctx.fillRect(0, 0, 1280, 56);
  ctx.fillStyle = COLORS.uiLine;
  ctx.fillRect(0, 54, 1280, 2);
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('THE CLOCKWORK LIGHTHOUSE', 16, 34);
  const done = repairsCount(state);
  ctx.fillStyle = COLORS.paper;
  ctx.font = '15px Georgia, serif';
  ctx.fillText(`Objective: Light the lamp before midnight  •  ${done}/5 repairs done`, 380, 33);
  // Clock to midnight: cosmetic countdown from 240 minutes of play.
  const minutesLeft = Math.max(0, 240 - Math.floor(state.elapsedMs / 1000));
  const hh = String(Math.floor((minutesLeft + 660) / 60) % 12 || 12).padStart(2, '0');
  const mm = String((minutesLeft + 660) % 60).padStart(2, '0');
  ctx.fillStyle = minutesLeft < 30 ? COLORS.bad : COLORS.paper;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(`${hh}:${mm} to midnight`, 1010, 33);
  // Mute + journal buttons (drawn; input.js hit-tests the same rects).
  ctx.fillStyle = '#24344a';
  roundRect(ctx, 1150, 10, 56, 36, 6);
  ctx.fill();
  ctx.fillStyle = COLORS.paper;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(state.muted ? 'MUTE' : 'SOUND', 1158, 33);
  ctx.fillStyle = '#24344a';
  roundRect(ctx, 1212, 10, 56, 36, 6);
  ctx.fill();
  ctx.fillStyle = COLORS.paper;
  ctx.fillText('LOG', 1228, 33);
}

export function drawDialogueBox(ctx, state) {
  ctx.fillStyle = COLORS.paper;
  roundRect(ctx, 16, DIALOGUE_Y, 1248, 74, 10);
  ctx.fill();
  ctx.strokeStyle = COLORS.paperEdge;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 15px Georgia, serif';
  if (state.dialogue.speaker) ctx.fillText(state.dialogue.speaker, 32, DIALOGUE_Y + 24);
  ctx.font = '16px Georgia, serif';
  const lines = wrapText(ctx, state.dialogue.text, 1180);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 32, DIALOGUE_Y + 48 + i * 20);
  });
}

export function drawInventory(ctx, state, now) {
  ctx.fillStyle = COLORS.uiBar;
  ctx.fillRect(0, INVENTORY_Y, 1280, INVENTORY_H);
  ctx.fillStyle = COLORS.uiLine;
  ctx.fillRect(0, INVENTORY_Y, 1280, 2);
  ctx.fillStyle = COLORS.paper;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('INVENTORY', 16, INVENTORY_Y + 28);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#8fa8bd';
  ctx.fillText('Click an item to select it, then click where to use it.', 16, INVENTORY_Y + 50);
  ctx.fillText('Click two items to combine them.', 16, INVENTORY_Y + 70);
  let x = 430;
  state.inventory.forEach((item) => {
    const selected = state.selectedItem === item.id;
    const pulse = selected ? 2 + Math.sin(now / 200) * 2 : 0;
    ctx.fillStyle = selected ? '#3d5a74' : '#24344a';
    roundRect(ctx, x - 4, INVENTORY_Y + 6, 56, 70, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? COLORS.accent : COLORS.uiLine;
    ctx.lineWidth = selected ? 3 : 1;
    ctx.stroke();
    drawItemIcon(ctx, item, x, INVENTORY_Y + 10, 44);
    ctx.fillStyle = COLORS.paper;
    ctx.font = '11px Georgia, serif';
    ctx.fillText(item.name, x - 4, INVENTORY_Y + 70, 56);
    x += 66;
  });
  if (state.inventory.length === 0) {
    ctx.fillStyle = '#8fa8bd';
    ctx.font = '14px Georgia, serif';
    ctx.fillText('Empty — explore the cliff and the workshop to find tools.', 430, INVENTORY_Y + 38);
  }
}

function drawHotspotHighlights(ctx, state, now) {
  if (state.screen !== SCREENS.PLAY) return;
  hotspotsFor(state.scene).forEach((spot) => {
    const isHover = state.hover === spot.id;
    const pulse = 0.5 + Math.sin(now / 400 + spot.x) * 0.2;
    ctx.save();
    ctx.globalAlpha = isHover ? 0.9 : 0.45 + pulse * 0.25;
    ctx.strokeStyle = isHover ? COLORS.accent : '#ffffff';
    ctx.lineWidth = isHover ? 3 : 2;
    ctx.setLineDash([8, 6]);
    roundRect(ctx, spot.x - 4, spot.y - 4, spot.w + 8, spot.h + 8, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    // Little pulsing dot marking the hotspot.
    ctx.fillStyle = isHover ? COLORS.accent : '#ffffff';
    ctx.beginPath();
    ctx.arc(spot.x + spot.w - 8, spot.y + 8, isHover ? 7 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (isHover && state.hoverLabel) {
      ctx.font = 'bold 14px Georgia, serif';
      const w = ctx.measureText(state.hoverLabel).width + 20;
      const lx = Math.min(Math.max(spot.x, 8), 1280 - w - 8);
      ctx.fillStyle = 'rgba(22,32,46,0.92)';
      roundRect(ctx, lx, spot.y - 30, w, 24, 6);
      ctx.fill();
      ctx.fillStyle = COLORS.accent;
      ctx.fillText(state.hoverLabel, lx + 10, spot.y - 13);
    }
  });
}

function drawJournalPanel(ctx, state) {
  if (!state.journalOpen) return;
  ctx.fillStyle = 'rgba(13,22,34,0.55)';
  ctx.fillRect(0, 56, 1280, 504);
  ctx.fillStyle = COLORS.paper;
  roundRect(ctx, 820, 70, 440, 460, 12);
  ctx.fill();
  ctx.strokeStyle = COLORS.paperEdge;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = COLORS.ink;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText("Keeper's Journal", 848, 106);
  ctx.font = '15px Georgia, serif';
  const lines = [];
  state.journal.forEach((entry) => {
    wrapText(ctx, `• ${entry}`, 384).forEach((line) => lines.push(line));
  });
  lines.slice(-20).forEach((line, i) => {
    ctx.fillText(line, 848, 136 + i * 20);
  });
  if (state.journal.length === 0) {
    ctx.fillText('Nothing discovered yet. Click around and look closely.', 848, 136);
  }
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('Click LOG again or press J to close.', 848, 512);
}

function drawTitleRibbon(ctx, state) {
  if (!state.showTitleRibbon) return;
  ctx.fillStyle = 'rgba(22,32,46,0.85)';
  roundRect(ctx, 340, 66, 600, 54, 10);
  ctx.fill();
  ctx.strokeStyle = COLORS.accent;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE CLOCKWORK LIGHTHOUSE', 640, 102);
  ctx.textAlign = 'left';
}

export function drawTitleScreen(ctx, state, now) {
  paintScene(ctx, { ...state, scene: SCENES.CLIFF }, now);
  ctx.fillStyle = 'rgba(13,22,34,0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 56px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE CLOCKWORK', 640, 210);
  ctx.fillText('LIGHTHOUSE', 640, 276);
  ctx.fillStyle = COLORS.paper;
  ctx.font = '20px Georgia, serif';
  ctx.fillText('A point-and-click mystery on a foggy island.', 640, 326);
  ctx.fillText('The last ship before the storm needs your light.', 640, 356);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#b8c9d6';
  ctx.fillText('Click hotspots to look, take and use. Keeper Marlowe remembers what you do.', 640, 400);
  ctx.fillText('Find the key, fix the clockwork, clean the lens, fill the oil, light the lamp.', 640, 426);
  // Start button
  const pulse = 1 + Math.sin(now / 500) * 0.03;
  ctx.save();
  ctx.translate(640, 500);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = COLORS.brass;
  roundRect(ctx, -140, -28, 280, 56, 12);
  ctx.fill();
  ctx.strokeStyle = '#8a6414';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#1c2430';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('BEGIN THE NIGHT', 0, 8);
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#8fa8bd';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Mouse + keyboard  •  Sound on  •  No downloads, no accounts', 640, 580);
  ctx.textAlign = 'left';
}

export function drawWinScreen(ctx, state, now) {
  paintScene(ctx, { ...state, scene: SCENES.CLIFF, flags: { ...state.flags, lampLit: true } }, now);
  ctx.fillStyle = 'rgba(13,22,34,0.66)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = COLORS.lampHot;
  ctx.font = 'bold 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT IS HOME', 640, 210);
  ctx.fillStyle = COLORS.paper;
  ctx.font = '22px Georgia, serif';
  ctx.fillText('The beam sweeps the sea — the ship turns toward the harbour.', 640, 262);
  ctx.fillText('Keeper Marlowe tips his cap. The night is yours, keeper.', 640, 294);
  const seconds = Math.round((state.wonAt - state.startedAt) / 1000);
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, '0');
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#b8c9d6';
  ctx.fillText(`Finished in ${mins}:${secs}  •  ${state.clicks} clicks  •  5 of 5 repairs done`, 640, 350);
  ctx.fillStyle = COLORS.brass;
  roundRect(ctx, 500, 400, 280, 56, 12);
  ctx.fill();
  ctx.strokeStyle = '#8a6414';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#1c2430';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('PLAY AGAIN', 640, 436);
  ctx.textAlign = 'left';
}

export function drawToast(ctx, state, now) {
  if (!state.toast || now > state.toastUntil) return;
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(state.toast).width + 28;
  ctx.fillStyle = 'rgba(22,32,46,0.92)';
  roundRect(ctx, 640 - w / 2, 120, w, 36, 8);
  ctx.fill();
  ctx.fillStyle = COLORS.good;
  ctx.textAlign = 'center';
  ctx.fillText(state.toast, 640, 144);
  ctx.textAlign = 'left';
}

export function renderGame(ctx, state, now) {
  ctx.clearRect(0, 0, 1280, 720);
  if (state.screen === SCREENS.TITLE) {
    drawTitleScreen(ctx, state, now);
    return;
  }
  if (state.screen === SCREENS.WIN) {
    drawWinScreen(ctx, state, now);
    return;
  }
  paintScene(ctx, state, now);
  drawHotspotHighlights(ctx, state, now);
  drawTitleRibbon(ctx, state);
  drawTopBar(ctx, state, now);
  // Scene name tag
  ctx.fillStyle = 'rgba(22,32,46,0.85)';
  roundRect(ctx, 16, 66, 200, 30, 8);
  ctx.fill();
  ctx.fillStyle = COLORS.paper;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(sceneName(state.scene), 28, 87);
  drawDialogueBox(ctx, state);
  drawInventory(ctx, state, now);
  drawJournalPanel(ctx, state);
  drawToast(ctx, state, now);
}
