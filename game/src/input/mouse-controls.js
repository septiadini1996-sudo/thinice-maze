// Mouse: click a neighbouring corridor tile to skate toward it.
import { BOARD, tileSize } from '../config/board-geometry.js';
export function bindMouse(canvas, getRun, onAction) {
  canvas.addEventListener('pointerdown', event => {
    const run = getRun();
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / 1024, rect.height / 640);
    const ox = (rect.width - 1024 * scale) / 2, oy = (rect.height - 640 * scale) / 2;
    const px = (event.clientX - rect.left - ox) / scale;
    const py = (event.clientY - rect.top - oy) / scale;
    const tile = tileSize(run.maze.width, run.maze.height);
    const gx = Math.floor((px - BOARD.x) / tile.w);
    const gy = Math.floor((py - BOARD.y) / tile.h);
    const dx = gx - run.player.x, dy = gy - run.player.y;
    if (Math.abs(dx) + Math.abs(dy) !== 1) return;
    onAction(dx === 1 ? 'right' : dx === -1 ? 'left' : dy === 1 ? 'down' : 'up');
  });
}
