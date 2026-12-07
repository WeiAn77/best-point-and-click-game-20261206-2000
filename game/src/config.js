// Shared constants for The Clockwork Lighthouse: canvas size, palette,
// scene ids, puzzle ids and timing. Nothing here touches the network.
export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 720;

export const SCENES = {
  CLIFF: 'cliff',
  WORKSHOP: 'workshop',
  LAMP: 'lamp',
};

export const SCREENS = {
  TITLE: 'title',
  PLAY: 'play',
  WIN: 'win',
};

export const PUZZLES = {
  DRAWER: 'drawer',
  GEARS: 'gears',
  LENS: 'lens',
  OIL: 'oil',
  LAMP: 'lamp',
};

// Palette: foggy night blues, warm brass and lamplight.
export const COLORS = {
  skyTop: '#1b2f4a',
  skyMid: '#2c4a6b',
  skyLow: '#5d7d99',
  fog: '#a8bfc9',
  sea: '#16324a',
  seaLight: '#2a5578',
  cliff: '#4a4238',
  cliffDark: '#332d26',
  tower: '#e8ddc4',
  towerShade: '#c9b896',
  roof: '#8a2f2f',
  brass: '#d9a441',
  brassDark: '#9c6f1e',
  wood: '#6b4a2a',
  woodDark: '#4a3018',
  lampGlow: '#ffd97a',
  lampHot: '#fff3c4',
  ink: '#1c2430',
  paper: '#f2e8cf',
  paperEdge: '#cbb98d',
  uiBar: '#16202e',
  uiLine: '#3d5a74',
  accent: '#ffd97a',
  good: '#7fd08a',
  bad: '#e07856',
};

export const HINT_DELAY_MS = 60000;
export const MIDNIGHT_MINUTES = 240;
