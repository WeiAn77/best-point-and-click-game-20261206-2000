// Input for The Clockwork Lighthouse: mouse clicks and hovers, keyboard
// shortcuts, and the dispatch that turns a click into a puzzle action.
// Coordinates are scaled from the canvas box into 1280x720 game space.
import { SCREENS, SCENES } from './config.js';
import { hotspotsFor } from './scenes.js';
import { say, addJournal, hasItem, takeItem, removeItem, updateRepairs, resetGame } from './state.js';
import { findCombine, makeItem } from './items.js';
import {
  takeBrassKey, unlockDrawer, lootDrawer, takeMatches,
  fitGear, cleanLens, fillOil, lightLamp,
} from './puzzles.js';
import { talkToKeeper, contextualHint, EXAMINE_LINES } from './dialog.js';
import { playClick, playPickup, playSuccess, playError, playDoor, playWin, ensureAudio, startAmbient, stopAmbient } from './audio.js';

export function toGameCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 1280,
    y: ((clientY - rect.top) / rect.height) * 720,
  };
}

function pointIn(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

function showToast(state, message, now) {
  state.toast = message;
  state.toastUntil = now + 2200;
}

function flashResult(state, result, now) {
  if (result.ok) {
    showToast(state, result.message, now);
    playSuccess();
  } else if (result.message) {
    showToast(state, result.message, now);
    playError();
  }
}

// Inventory strip hit-test: returns the item under the point, or null.
function itemAt(state, x, y) {
  if (y < 654 || y > 712) return null;
  let ix = 430;
  for (const item of state.inventory) {
    if (x >= ix - 4 && x <= ix + 52) return item;
    ix += 66;
  }
  return null;
}

function handleInventoryClick(state, item, now) {
  if (!state.selectedItem) {
    state.selectedItem = item.id;
    say(state, 'You', `${item.name} — ${item.blurb}`);
    playClick();
    return;
  }
  if (state.selectedItem === item.id) {
    state.selectedItem = null;
    playClick();
    return;
  }
  // Two different items: try to combine them.
  const combinedId = findCombine(state.selectedItem, item.id);
  if (combinedId) {
    const first = state.selectedItem;
    removeItem(state, first);
    removeItem(state, item.id);
    takeItem(state, makeItem(combinedId));
    state.selectedItem = combinedId;
    say(state, 'You', `You rub oil into the cloth. Now it will cut through the lens grime in one wipe.`);
    addJournal(state, 'Combined oil and cloth into an oiled cloth.');
    showToast(state, 'Combined: Oiled Cloth', now);
    playSuccess();
  } else {
    say(state, 'You', 'Those two do not go together.');
    state.selectedItem = null;
    playError();
  }
}

function useItemOnHotspot(state, spot, now) {
  const itemId = state.selectedItem;
  if (spot.id === 'drawer') {
    flashResult(state, unlockDrawer(state, itemId), now);
    return;
  }
  if (spot.id === 'lens') {
    flashResult(state, cleanLens(state, itemId), now);
    return;
  }
  if (spot.id === 'tank') {
    flashResult(state, fillOil(state, itemId), now);
    return;
  }
  if (spot.id === 'lamp') {
    const before = state.screen;
    const result = lightLamp(state, itemId);
    if (state.screen === 'win' && before !== 'win') playWin();
    else flashResult(state, result, now);
    return;
  }
  if (spot.id.startsWith('gearSlot')) {
    const slotIndex = Number(spot.id.slice('gearSlot'.length));
    flashResult(state, fitGear(state, itemId, slotIndex), now);
    return;
  }
  say(state, 'You', 'That does not work here.');
  playError();
}

function handleHotspotClick(state, spot, now) {
  const f = state.flags;
  if (spot.kind === 'exit') {
    state.scene = spot.target;
    state.selectedItem = null;
    state.hover = null;
    say(state, 'You', spot.target === SCENES.LAMP ? 'Up the spiral stair, into the lamp room.' : spot.target === SCENES.WORKSHOP ? 'Inside the workshop, out of the wind.' : 'Back out onto the cliff path, sea wind in your face.');
    playDoor();
    return;
  }
  if (spot.kind === 'npc') {
    talkToKeeper(state);
    playClick();
    return;
  }
  if (state.selectedItem) {
    useItemOnHotspot(state, spot, now);
    return;
  }
  if (spot.id === 'painting') {
    const result = takeBrassKey(state);
    flashResult(state, result, now);
    if (result.ok) playPickup();
    return;
  }
  if (spot.id === 'drawer') {
    if (f.drawerOpen) {
      const result = lootDrawer(state);
      flashResult(state, result, now);
      if (result.ok) playPickup();
    } else {
      say(state, 'You', 'Locked tight. It needs a key — a brass one, by the look of it.');
      playError();
    }
    return;
  }
  if (spot.id === 'shelf') {
    const result = takeMatches(state);
    flashResult(state, result, now);
    if (result.ok) playPickup();
    return;
  }
  if (spot.kind === 'examine') {
    const line = EXAMINE_LINES[spot.id] || 'Nothing unusual here.';
    say(state, 'You', line);
    if (spot.id === 'ship') {
      f.shipSpotted = true;
      addJournal(state, 'Spotted the ship waiting out at sea for the light.');
    }
    playClick();
    return;
  }
  if (spot.kind === 'use') {
    say(state, 'You', 'Select an item from your inventory first, then click here to use it.');
    playClick();
  }
}

export function handleClick(state, canvas, clientX, clientY, now) {
  state.clicks += 1;
  ensureAudio(state.muted);
  startAmbient(state.muted);
  const { x, y } = toGameCoords(canvas, clientX, clientY);

  if (state.screen === SCREENS.TITLE) {
    if (x >= 500 && x <= 780 && y >= 472 && y <= 528) {
      state.screen = SCREENS.PLAY;
      state.startedAt = Date.now();
      state.showTitleRibbon = true;
      say(state, 'Keeper Marlowe', 'Marlowe: "New keeper, eh? The storm is coming, and the lamp is dark."');
      addJournal(state, 'Arrived at the Clockwork Lighthouse as the new keeper.');
      playDoor();
    }
    return;
  }
  if (state.screen === SCREENS.WIN) {
    if (x >= 500 && x <= 780 && y >= 400 && y <= 456) {
      const muted = state.muted;
      const seed = state.seed;
      resetGame(state);
      state.muted = muted;
      state.seed = seed;
      state.screen = SCREENS.TITLE;
    }
    return;
  }

  // Top bar buttons.
  if (y >= 10 && y <= 46) {
    if (x >= 1150 && x <= 1206) {
      state.muted = !state.muted;
      if (state.muted) {
        stopAmbient();
      } else {
        startAmbient(false);
      }
      playClick();
      return;
    }
    if (x >= 1212 && x <= 1268) {
      state.journalOpen = !state.journalOpen;
      playClick();
      return;
    }
  }
  if (state.journalOpen) {
    if (x >= 820 && x <= 1260 && y >= 70 && y <= 530) return;
    state.journalOpen = false;
  }

  // Inventory strip.
  const item = itemAt(state, x, y);
  if (item) {
    handleInventoryClick(state, item, now);
    return;
  }
  // Clicking empty inventory space deselects.
  if (y >= 648) {
    state.selectedItem = null;
    return;
  }
  // Dialogue box: click advances a hint when idle.
  if (y >= 566 && y < 648) return;

  const spot = hotspotsFor(state.scene).find((s) => pointIn(s, x, y));
  if (spot) {
    handleHotspotClick(state, spot, now);
  } else {
    state.selectedItem = null;
    playClick();
  }
}

export function handleHover(state, canvas, clientX, clientY) {
  if (state.screen !== SCREENS.PLAY) {
    state.hover = null;
    state.hoverLabel = '';
    canvas.style.cursor = 'default';
    return;
  }
  const { x, y } = toGameCoords(canvas, clientX, clientY);
  const item = itemAt(state, x, y);
  if (item) {
    state.hover = `item:${item.id}`;
    state.hoverLabel = item.name;
    canvas.style.cursor = 'pointer';
    return;
  }
  if (y >= 10 && y <= 46 && ((x >= 1150 && x <= 1206) || (x >= 1212 && x <= 1268))) {
    canvas.style.cursor = 'pointer';
    state.hover = null;
    state.hoverLabel = '';
    return;
  }
  const spot = hotspotsFor(state.scene).find((s) => pointIn(s, x, y));
  if (spot) {
    state.hover = spot.id;
    const suffix = state.selectedItem
      ? (spot.kind === 'use' || spot.id.startsWith('gearSlot') ? ` — use ${state.selectedItem}` : '')
      : '';
    state.hoverLabel = spot.label + suffix;
    canvas.style.cursor = 'pointer';
    return;
  }
  state.hover = null;
  state.hoverLabel = '';
  canvas.style.cursor = 'default';
}

export function handleKey(state, key, now) {
  if (key === 'j' || key === 'J') {
    if (state.screen === SCREENS.PLAY) state.journalOpen = !state.journalOpen;
    return;
  }
  if (key === 'm' || key === 'M') {
    state.muted = !state.muted;
    return;
  }
  if (key === 'h' || key === 'H') {
    if (state.screen === SCREENS.PLAY) {
      say(state, 'Keeper Marlowe', contextualHint(state));
      state.hintShown = true;
    }
    return;
  }
  if (key === 'Escape') {
    state.selectedItem = null;
    state.journalOpen = false;
  }
}
