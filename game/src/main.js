// Bootstrap for The Clockwork Lighthouse: canvas setup, the render loop,
// pointer and keyboard wiring, the idle hint timer, and the ?shot=
// deterministic screenshot mode.
import { VIEW_WIDTH, VIEW_HEIGHT, HINT_DELAY_MS } from './config.js';
import { createGameState } from './state.js';
import { renderGame } from './render.js';
import { handleClick, handleHover, handleKey } from './input.js';
import { applyShot } from './shots.js';
import { contextualHint } from './dialog.js';
import { say } from './state.js';

const canvas = document.getElementById('game');
const statusLine = document.getElementById('status');
const ctx = canvas.getContext('2d');

const state = createGameState();
let lastHintAt = 0;
let lastTick = performance.now();

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = VIEW_WIDTH * ratio;
  canvas.height = VIEW_HEIGHT * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function readShotParams() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seed = Number(params.get('seed') || '7');
  return { shot, seed: Number.isFinite(seed) ? seed : 7 };
}

function announceStatus() {
  if (!statusLine) return;
  const sceneNames = { cliff: 'Cliff Path', workshop: 'Workshop', lamp: 'Lamp Room' };
  statusLine.textContent =
    state.screen === 'title'
      ? 'The Clockwork Lighthouse. Title screen. Click Begin The Night to play.'
      : state.screen === 'win'
        ? 'You won. The lamp burns and the ship is safe.'
        : `${sceneNames[state.scene] || state.scene}. ${state.dialogue.text}`;
}

function tick(now) {
  const dt = now - lastTick;
  lastTick = now;
  if (state.screen === 'play') {
    state.elapsedMs += dt;
    if (!state.hintShown && now - lastHintAt > HINT_DELAY_MS && !state.flags.lampLit) {
      state.hintShown = true;
      say(state, 'Keeper Marlowe', contextualHint(state));
    }
  }
  renderGame(ctx, state, now);
  announceStatus();
  requestAnimationFrame(tick);
}

function bindInput() {
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    lastHintAt = performance.now();
    state.hintShown = false;
    handleClick(state, canvas, event.clientX, event.clientY, performance.now());
  });
  canvas.addEventListener('pointermove', (event) => {
    handleHover(state, canvas, event.clientX, event.clientY);
  });
  window.addEventListener('keydown', (event) => {
    lastHintAt = performance.now();
    handleKey(state, event.key, performance.now());
  });
  window.addEventListener('resize', resizeCanvas);
}

function startGame() {
  resizeCanvas();
  // Test hook: the play-test driver reads inventory order and puzzle flags
  // through this handle. It changes nothing about the game itself.
  window.__lighthouseState = state;
  const { shot, seed } = readShotParams();
  state.seed = seed;
  if (shot) {
    // Screenshot mode: stage the game deterministically and render once.
    // No audio, no timers, no animation drift beyond the fixed clock.
    state.muted = true;
    applyShot(state, shot);
    renderGame(ctx, state, 1000);
    announceStatus();
    document.title = `The Clockwork Lighthouse — shot ${shot}`;
    return;
  }
  lastHintAt = performance.now();
  bindInput();
  requestAnimationFrame(tick);
}

startGame();
