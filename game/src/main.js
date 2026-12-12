// THINICE boot: canvas, run loop, input actions, screenshot staging.
import { STAGE } from './config/board-geometry.js';
import { createRun } from './core/run-state-create.js';
import { movePlayer } from './core/run-move-player.js';
import { advanceView } from './core/run-view-advance.js';
import { useActiveTool } from './core/tools-in-hand.js';
import { mapFillPercent } from './core/map-fill-percent.js';
import { drawPlayScreen } from './render/draw-play-screen.js';
import { drawMenuScreen } from './render/draw-menu-screen.js';
import { drawMapScreen } from './render/draw-map-screen.js';
import { drawWonScreen } from './render/draw-won-ledger.js';
import { bindKeyboard } from './input/keyboard-controls.js';
import { bindMouse } from './input/mouse-controls.js';
import { playCrackSound } from './audio/ice-crack-sound.js';
import { startWindAmbience } from './audio/wind-ambience.js';
import { stageCoverRun } from './shots/stage-cover-run.js';
import { stageMapRun } from './shots/stage-map-run.js';
import { stageMenu } from './shots/stage-menu.js';
import { stageWonRun } from './shots/stage-won-run.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const lakeNumber = Math.min(144, Math.max(1, Number(params.get('seed')) || 85));
let run = createRun(lakeNumber);
run.mapPct = mapFillPercent(run.maze, run.visited);
run.wrongSteps = 0;
run.calloutA = 'PICK THROUGH: 25 steps, not 41';
run.calloutB = 'REEDS PILE UP: DEAD END';
const shot = params.get('shot');
if (shot === 'cover') stageCoverRun(run);
if (shot === 'map') stageMapRun(run);
if (shot === 'menu') stageMenu(run);
if (shot === 'won') stageWonRun(run);
if (!shot) run.screen = 'menu';

function resize() {
  const scale = Math.min(innerWidth / STAGE.width, innerHeight / STAGE.height);
  canvas.width = Math.round(STAGE.width * scale * devicePixelRatio);
  canvas.height = Math.round(STAGE.height * scale * devicePixelRatio);
}
addEventListener('resize', resize);
resize();

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(100, now - lastTime);
  lastTime = now;
  if (run.screen === 'play' && !shot) run.timeMs += dt;
  if (!advanceView(run, dt) && run.moveQueue.length && run.screen === 'play') {
    const [dx, dy] = run.moveQueue.shift();
    if (movePlayer(run, dx, dy)) playCrackSound();
    run.mapPct = mapFillPercent(run.maze, run.visited);
  }
  const scale = Math.min(canvas.width / STAGE.width, canvas.height / STAGE.height);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0b2239';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale,
    (canvas.width - STAGE.width * scale) / 2, (canvas.height - STAGE.height * scale) / 2);
  if (run.screen === 'menu') drawMenuScreen(ctx, run, now);
  else if (run.screen === 'map') drawMapScreen(ctx, run, now);
  else if (run.screen === 'won') drawWonScreen(ctx, run, now);
  else drawPlayScreen(ctx, run, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function freshRun(number) {
  run = createRun(number);
  run.mapPct = mapFillPercent(run.maze, run.visited);
  run.wrongSteps = 0;
  run.calloutA = 'PICK THROUGH: 25 steps, not 41';
  run.calloutB = 'REEDS PILE UP: DEAD END';
  run.screen = 'play';
}
function onAction(action) {
  startWindAmbience();
  const moves = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  if (moves[action] && run.screen === 'play') {
    if (run.glide && run.moveQueue.length < 3) run.moveQueue.push(moves[action]);
    else if (!run.glide) {
      if (movePlayer(run, moves[action][0], moves[action][1])) playCrackSound();
      run.mapPct = mapFillPercent(run.maze, run.visited);
    }
  }
  if (action === 'start' && run.screen === 'menu') freshRun(run.lake.number);
  if (action === 'map') run.screen = run.screen === 'map' ? 'play' : 'map';
  if (action === 'restart') freshRun(run.lake.number);
  if (action === 'next') freshRun(run.lake.number % 144 + 1);
  if (action === 'tool') useActiveTool(run);
  if (action.startsWith('tool') && action.length === 5) run.activeTool = Number(action[4]);
  document.getElementById('status').textContent = run.message;
}
bindKeyboard(onAction);
bindMouse(canvas, () => run, onAction);
