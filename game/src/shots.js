// Deterministic screenshot autopilot for The Clockwork Lighthouse.
// ?shot=<name>&seed=<n> jumps straight to a staged, fully solved state so
// screenshots are byte-stable renders of the real game, not composites.
// Every shot is produced by the game's own state and renderer.
import { SCREENS, SCENES } from './config.js';
import { say, addJournal, takeItem, updateRepairs } from './state.js';
import { makeItem } from './items.js';

export const SHOT_NAMES = ['title', 'explore', 'puzzle', 'complete'];

function stageCommon(state, scene) {
  state.screen = SCREENS.PLAY;
  state.scene = scene;
  state.startedAt = 1000;
  state.elapsedMs = 42000;
  state.showTitleRibbon = true;
  state.journalOpen = false;
  state.muted = true;
}

function stageTitle(state) {
  stageCommon(state, SCENES.CLIFF);
  state.flags.keeperMet = true;
  takeItem(state, makeItem('brassKey'));
  takeItem(state, makeItem('matches'));
  state.selectedItem = 'brassKey';
  state.hover = 'painting';
  state.hoverLabel = 'Old Painting';
  say(state, 'Keeper Marlowe', 'Marlowe: "New keeper, eh? The storm is coming, and the lamp is dark."');
  addJournal(state, 'Arrived at the Clockwork Lighthouse as the new keeper.');
  addJournal(state, 'Found a brass key behind the cliff cottage painting.');
  addJournal(state, 'Met Keeper Marlowe, the old keeper of the lighthouse.');
}

function stageExplore(state) {
  stageCommon(state, SCENES.WORKSHOP);
  state.flags.keyTaken = true;
  state.flags.drawerOpen = true;
  state.flags.drawerLooted = true;
  state.flags.matchesTaken = true;
  takeItem(state, makeItem('oilCan'));
  takeItem(state, makeItem('lensCloth'));
  takeItem(state, makeItem('gearSmall'));
  takeItem(state, makeItem('gearMedium'));
  takeItem(state, makeItem('gearLarge'));
  takeItem(state, makeItem('matches'));
  state.selectedItem = 'oilCan';
  state.hover = 'drawer';
  state.hoverLabel = 'Locked Drawer';
  say(state, 'You', 'Oil can, lens cloth, three gears — everything the lamp room needs.');
  addJournal(state, 'Unlocked the workshop drawer with the brass key.');
  addJournal(state, 'Took oil can, lens cloth and three brass gears from the drawer.');
  addJournal(state, 'Found a box of matches on the workshop shelf.');
  updateRepairs(state);
}

function stagePuzzle(state) {
  stageCommon(state, SCENES.LAMP);
  state.flags.keyTaken = true;
  state.flags.drawerOpen = true;
  state.flags.drawerLooted = true;
  state.flags.matchesTaken = true;
  state.flags.gearSlots = ['gearSmall', 'gearMedium', null];
  state.flags.gearsFitted = 2;
  takeItem(state, makeItem('gearLarge'));
  takeItem(state, makeItem('lensCloth'));
  takeItem(state, makeItem('oilCan'));
  takeItem(state, makeItem('matches'));
  state.selectedItem = 'gearLarge';
  state.hover = 'gearSlot2';
  state.hoverLabel = 'Gear Slot 3 — use gearLarge';
  say(state, 'Keeper Marlowe', 'Marlowe: "The clockwork needs all three gears seated before the lamp can turn."');
  addJournal(state, 'All three gears seated. The clockwork ticks again.');
  addJournal(state, 'The great lens is filmed with salt and soot.');
  addJournal(state, 'The oil tank gauge reads EMPTY.');
  updateRepairs(state);
}

function stageComplete(state) {
  stageCommon(state, SCENES.CLIFF);
  state.flags.keyTaken = true;
  state.flags.drawerOpen = true;
  state.flags.drawerLooted = true;
  state.flags.matchesTaken = true;
  state.flags.gearSlots = ['gearSmall', 'gearMedium', 'gearLarge'];
  state.flags.gearsFitted = 3;
  state.flags.lensClean = true;
  state.flags.oilFull = true;
  state.flags.lampLit = true;
  state.flags.shipSpotted = true;
  state.screen = SCREENS.WIN;
  state.startedAt = 1000;
  state.wonAt = 1000 + 214000;
  state.clicks = 47;
  updateRepairs(state);
  say(state, 'You', 'The lamp catches! Its beam sweeps the sea — and the ship turns toward home.');
  addJournal(state, 'Lit the lamp. The beam found the ship. The light is home.');
}

// Apply a named shot to a fresh state. Returns true when the name is known.
export function applyShot(state, name) {
  if (name === 'title') {
    stageTitle(state);
    return true;
  }
  if (name === 'explore') {
    stageExplore(state);
    return true;
  }
  if (name === 'puzzle') {
    stagePuzzle(state);
    return true;
  }
  if (name === 'complete') {
    stageComplete(state);
    return true;
  }
  return false;
}
