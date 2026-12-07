// Game state for The Clockwork Lighthouse: one plain object holding the
// screen, the current scene, puzzle flags, inventory, journal and stats.
// Every module reads or mutates this object; nothing else keeps game truth.
import { SCENES, SCREENS } from './config.js';

export function createGameState() {
  return {
    screen: SCREENS.TITLE,
    scene: SCENES.CLIFF,
    seed: 7,
    // Puzzle flags, in story order.
    flags: {
      keyTaken: false,
      drawerOpen: false,
      drawerLooted: false,
      gearsFitted: 0,
      gearSlots: [null, null, null],
      lensClean: false,
      oilFull: false,
      lampLit: false,
      matchesTaken: false,
      clothOiled: false,
      keeperMet: false,
      shipSpotted: false,
    },
    inventory: [],
    selectedItem: null,
    // Journal lines, newest last. The journal panel shows these.
    journal: [],
    // The line shown in the dialogue box at the bottom of the scene.
    dialogue: {
      speaker: '',
      text: 'Click anywhere to look around. The lamp must burn before midnight.',
    },
    // Objective tracker: how many of the five repairs are done.
    repairsDone: 0,
    hintShown: false,
    journalOpen: false,
    muted: false,
    clicks: 0,
    startedAt: 0,
    elapsedMs: 0,
    wonAt: 0,
    // Title ribbon shown on the cover screenshot and after starting.
    showTitleRibbon: false,
    // Hover feedback, set by input handling.
    hover: null,
    hoverLabel: '',
    // Toast line for small feedback ("Taken: Brass Key").
    toast: '',
    toastUntil: 0,
  };
}

export function repairsCount(state) {
  const f = state.flags;
  let done = 0;
  if (f.drawerOpen) done += 1;
  if (f.gearsFitted >= 3) done += 1;
  if (f.lensClean) done += 1;
  if (f.oilFull) done += 1;
  if (f.lampLit) done += 1;
  return done;
}

export function updateRepairs(state) {
  state.repairsDone = repairsCount(state);
}

export function addJournal(state, line) {
  if (state.journal[state.journal.length - 1] !== line) {
    state.journal.push(line);
  }
  if (state.journal.length > 40) state.journal.shift();
}

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

export function hasItem(state, itemId) {
  return state.inventory.some((item) => item.id === itemId);
}

export function takeItem(state, item) {
  if (!hasItem(state, item.id)) state.inventory.push(item);
}

export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((item) => item.id !== itemId);
  if (state.selectedItem === itemId) state.selectedItem = null;
}

export function resetGame(state) {
  const fresh = createGameState();
  fresh.muted = state.muted;
  fresh.seed = state.seed;
  Object.keys(fresh).forEach((key) => {
    state[key] = fresh[key];
  });
}
