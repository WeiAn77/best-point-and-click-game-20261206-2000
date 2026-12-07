// Dialogue for Keeper Marlowe and the contextual hint system.
// Marlowe remembers what the player has already done, so his lines change
// as the repairs progress. Hints point at the next unsolved puzzle.
import { say, addJournal } from './state.js';

export const KEEPER_LINES = {
  firstMeeting: [
    'Marlowe: "New keeper, eh? The storm is coming, and the lamp is dark."',
    'Marlowe: "The clockwork seized up, the lens is filthy, and the oil tank is dry."',
    'Marlowe: "Start by the old painting in the cliff cottage. Things hide behind paint."',
  ],
  needKey: 'Marlowe: "The drawer in the workshop is locked. A brass key opens it — check behind the painting."',
  haveKey: 'Marlowe: "That key fits the workshop drawer. Open it and see what the old keeper left."',
  drawerOpen: 'Marlowe: "Gears, oil and cloth — everything you need. The lamp room is up the spiral stair."',
  gearsMissing: 'Marlowe: "The clockwork needs all three gears seated before the lamp can turn."',
  gearsDone: 'Marlowe: "Hear that? The clockwork ticks again. Now the lens — it has not been cleaned in years."',
  lensDirty: 'Marlowe: "Wipe the lens with the cloth until it shines. A dirty lens swallows the light."',
  lensDone: 'Marlowe: "Clear as a winter morning. Fill the tank with oil, then strike a match."',
  oilEmpty: 'Marlowe: "The tank is dry. Pour in the oil from the can, slow and steady."',
  readyToLight: 'Marlowe: "Gears turning, lens shining, tank full. Strike a match and light the lamp, keeper."',
  afterWin: 'Marlowe: "The light is home. The ship will see us now. Well done, keeper."',
};

// Pick the line Marlowe says right now, based on puzzle progress.
export function keeperLineFor(state) {
  const f = state.flags;
  if (f.lampLit) return KEEPER_LINES.afterWin;
  if (f.oilFull) return KEEPER_LINES.readyToLight;
  if (f.lensClean) return KEEPER_LINES.lensDone;
  if (f.gearsFitted >= 3) return KEEPER_LINES.gearsDone;
  if (f.drawerOpen && !f.drawerLooted) return KEEPER_LINES.drawerOpen;
  if (f.drawerOpen) return KEEPER_LINES.gearsMissing;
  if (f.keyTaken) return KEEPER_LINES.haveKey;
  return KEEPER_LINES.needKey;
}

// Talk to Marlowe: advance his greeting once, then give the current hint.
export function talkToKeeper(state) {
  const f = state.flags;
  if (!f.keeperMet) {
    f.keeperMet = true;
    say(state, 'Keeper Marlowe', KEEPER_LINES.firstMeeting[0]);
    addJournal(state, 'Met Keeper Marlowe, the old keeper of the lighthouse.');
    addJournal(state, 'The lamp is dark: clockwork seized, lens dirty, oil tank dry.');
    return;
  }
  const line = keeperLineFor(state);
  say(state, 'Keeper Marlowe', line);
}

// A contextual hint for a player who has been idle for a while.
export function contextualHint(state) {
  const f = state.flags;
  if (!f.keyTaken) return 'Hint: something glints behind the painting by the cottage door.';
  if (!f.drawerOpen) return 'Hint: the brass key fits the locked drawer in the workshop.';
  if (!f.drawerLooted) return 'Hint: take everything from the open drawer — gears, oil, cloth.';
  if (!f.matchesTaken) return 'Hint: matches sit on the workshop shelf, beside the stove.';
  if (f.gearsFitted < 3) return 'Hint: in the lamp room, select a gear, then click an empty brass slot.';
  if (!f.lensClean) return 'Hint: select the lens cloth and wipe the great lens clean.';
  if (!f.oilFull) return 'Hint: select the oil can and pour it into the lamp tank.';
  if (!f.lampLit) return 'Hint: select the matches and strike them at the lamp wick.';
  return 'Hint: the lamp burns. The ship is safe.';
}

// Short examine lines for scenery hotspots.
export const EXAMINE_LINES = {
  ship: 'A ship fights the swell out on the grey sea. It is watching for our light.',
  sea: 'The sea is iron-grey and restless. The storm will be here by midnight.',
  gulls: 'Gulls wheel over the cliff, crying against the wind.',
  signpost: 'The signpost reads: LIGHTHOUSE — 1 MILE. Someone scratched "hurry" beneath it.',
  bushes: 'Salt-bent bushes. Nothing hidden here but wind and thorns.',
  cottageDoor: 'The cottage door stands open. Warm lamplight spills from the workshop inside.',
  workbench: 'The workbench is scarred with a hundred repairs. Tools hang in neat rows.',
  wallClock: 'The wall clock has stopped at eleven. Its hands point at the storm.',
  stove: 'A small iron stove. A box of matches rests on its shelf.',
  shelf: 'Shelves of oil, rags and spare brass. The keeper kept everything.',
  stair: 'A spiral stair winds up to the lamp room, cold iron underfoot.',
  mechanism: 'The clockwork mechanism: three empty brass slots where gears should mesh.',
  tank: 'The oil tank gauge reads EMPTY. The lamp cannot burn on air.',
  lampGlass: 'The great lens is filmed with salt and soot. Light would die inside it.',
  beamWindow: 'Through the lamp room window, the sea stretches to the horizon.',
};
