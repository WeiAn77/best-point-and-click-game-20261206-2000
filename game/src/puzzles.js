// The five chained puzzles of The Clockwork Lighthouse.
// Each function takes the state and the item used (or null) and reports
// what happened, so input.js can show the right dialogue and sound.
import { say, addJournal, takeItem, removeItem, hasItem, updateRepairs } from './state.js';
import { makeItem } from './items.js';

export function describeResult(ok, message) {
  return { ok, message };
}

// Puzzle 1: the brass key hides behind the painting on the cliff.
export function takeBrassKey(state) {
  if (state.flags.keyTaken) return describeResult(false, 'The painting hangs straight now. Nothing more behind it.');
  state.flags.keyTaken = true;
  takeItem(state, makeItem('brassKey'));
  say(state, 'You', 'A brass key! It was tucked behind the painting all along.');
  addJournal(state, 'Found a brass key behind the cliff cottage painting.');
  updateRepairs(state);
  return describeResult(true, 'Taken: Brass Key');
}

// Puzzle 2a: unlock the workshop drawer with the brass key.
export function unlockDrawer(state, itemId) {
  if (state.flags.drawerOpen) return describeResult(false, 'The drawer is already open.');
  if (itemId !== 'brassKey') {
    say(state, 'You', 'Locked tight. It needs a key — a brass one, by the look of it.');
    return describeResult(false, 'The drawer is locked.');
  }
  state.flags.drawerOpen = true;
  removeItem(state, 'brassKey');
  say(state, 'You', 'The key turns with a click. Inside: an oil can, a lens cloth, and three brass gears.');
  addJournal(state, 'Unlocked the workshop drawer with the brass key.');
  updateRepairs(state);
  return describeResult(true, 'Drawer unlocked!');
}

// Puzzle 2b: take the drawer contents once it is open.
export function lootDrawer(state) {
  if (!state.flags.drawerOpen) return describeResult(false, 'The drawer is locked.');
  if (state.flags.drawerLooted) return describeResult(false, 'The drawer is empty now.');
  state.flags.drawerLooted = true;
  takeItem(state, makeItem('oilCan'));
  takeItem(state, makeItem('lensCloth'));
  takeItem(state, makeItem('gearSmall'));
  takeItem(state, makeItem('gearMedium'));
  takeItem(state, makeItem('gearLarge'));
  say(state, 'You', 'Oil can, lens cloth, three gears — everything the lamp room needs.');
  addJournal(state, 'Took oil can, lens cloth and three brass gears from the drawer.');
  return describeResult(true, 'Taken: oil, cloth, 3 gears');
}

// Matches sit on the workshop shelf.
export function takeMatches(state) {
  if (state.flags.matchesTaken) return describeResult(false, 'No more matches on the shelf.');
  state.flags.matchesTaken = true;
  takeItem(state, makeItem('matches'));
  say(state, 'You', 'Matches — dry as tinder. The lamp will need these.');
  addJournal(state, 'Found a box of matches on the workshop shelf.');
  return describeResult(true, 'Taken: Matches');
}

// Puzzle 3: seat a gear in an empty clockwork slot.
export function fitGear(state, itemId, slotIndex) {
  if (state.scene !== 'lamp') return describeResult(false, 'No clockwork here.');
  if (state.flags.gearSlots[slotIndex]) return describeResult(false, 'That slot already holds a gear.');
  const gearIds = ['gearSmall', 'gearMedium', 'gearLarge'];
  if (!gearIds.includes(itemId)) {
    say(state, 'You', 'That does not fit the clockwork. It needs a brass gear.');
    return describeResult(false, 'Needs a brass gear.');
  }
  state.flags.gearSlots[slotIndex] = itemId;
  state.flags.gearsFitted += 1;
  removeItem(state, itemId);
  if (state.flags.gearsFitted >= 3) {
    say(state, 'You', 'The third gear clicks home — and the whole clockwork shudders awake. It ticks!');
    addJournal(state, 'All three gears seated. The clockwork ticks again.');
  } else {
    say(state, 'You', `Gear ${state.flags.gearsFitted} of 3 seated. The mechanism waits for the rest.`);
  }
  updateRepairs(state);
  return describeResult(true, `Gear fitted (${state.flags.gearsFitted}/3)`);
}

// Puzzle 4: clean the great lens with the cloth (plain or oiled).
export function cleanLens(state, itemId) {
  if (state.flags.lensClean) return describeResult(false, 'The lens already shines like a winter morning.');
  if (itemId !== 'lensCloth' && itemId !== 'oiledCloth') {
    say(state, 'You', 'The lens is filmed with salt and soot. It needs a soft cloth.');
    return describeResult(false, 'The lens needs a cloth.');
  }
  state.flags.lensClean = true;
  // The oiled cloth stays in the inventory: it is damp, not used up, so it
  // can still be wrung into the oil tank afterwards. Combining oil and
  // cloth must never strand the player without a way to finish.
  say(state, 'You', 'One long wipe — the grime lifts and the lens gleams, clear as glass.');
  addJournal(state, 'Cleaned the great lens until it shone.');
  updateRepairs(state);
  return describeResult(true, 'Lens cleaned!');
}

// Puzzle 5: fill the oil tank from the can (or wring out the oiled cloth).
export function fillOil(state, itemId) {
  if (state.flags.oilFull) return describeResult(false, 'The tank is already full.');
  if (itemId !== 'oilCan' && itemId !== 'oiledCloth') {
    say(state, 'You', 'The tank gauge reads EMPTY. It needs lamp oil.');
    return describeResult(false, 'The tank needs oil.');
  }
  state.flags.oilFull = true;
  // The oil can is spent; the oiled cloth is wrung out but kept, so the
  // combine path can never strand the player.
  if (itemId === 'oilCan') removeItem(state, itemId);
  if (itemId === 'oiledCloth') {
    say(state, 'You', 'You wring the oiled cloth over the tank until the gauge reads FULL.');
  } else {
    say(state, 'You', 'Oil glugs into the tank until the gauge reads FULL.');
  }
  addJournal(state, 'Filled the lamp oil tank.');
  updateRepairs(state);
  return describeResult(true, 'Tank filled!');
}

// Puzzle 6 (the finale): light the lamp with matches, once all else is done.
export function lightLamp(state, itemId) {
  if (state.flags.lampLit) return describeResult(false, 'The lamp already burns bright.');
  if (itemId !== 'matches') {
    say(state, 'You', 'The wick is ready, but it needs a flame. Matches would do it.');
    return describeResult(false, 'The lamp needs a flame.');
  }
  if (state.flags.gearsFitted < 3) {
    say(state, 'You', 'The lamp sputters — the clockwork is not turning yet. Seat all three gears first.');
    return describeResult(false, 'The clockwork is still.');
  }
  if (!state.flags.lensClean) {
    say(state, 'You', 'The flame catches, then dies in the dirty lens. Clean the lens first.');
    return describeResult(false, 'The lens is too dirty.');
  }
  if (!state.flags.oilFull) {
    say(state, 'You', 'The wick flares and gutters out — the tank is empty. Fill it with oil first.');
    return describeResult(false, 'The tank is empty.');
  }
  state.flags.lampLit = true;
  state.flags.shipSpotted = true;
  removeItem(state, 'matches');
  state.wonAt = Date.now();
  state.screen = 'win';
  say(state, 'You', 'The lamp catches! Its beam sweeps the sea — and the ship turns toward home.');
  addJournal(state, 'Lit the lamp. The beam found the ship. The light is home.');
  updateRepairs(state);
  return describeResult(true, 'The lamp burns!');
}

// Which items can be used on a hotspot, for the cursor hint.
export function usableOn(hotspotId, itemId) {
  if (hotspotId === 'drawer') return itemId === 'brassKey';
  if (hotspotId === 'lens') return itemId === 'lensCloth' || itemId === 'oiledCloth';
  if (hotspotId === 'tank') return itemId === 'oilCan' || itemId === 'oiledCloth';
  if (hotspotId === 'lamp') return itemId === 'matches';
  if (hotspotId && hotspotId.startsWith('gearSlot')) {
    return itemId === 'gearSmall' || itemId === 'gearMedium' || itemId === 'gearLarge';
  }
  return false;
}
