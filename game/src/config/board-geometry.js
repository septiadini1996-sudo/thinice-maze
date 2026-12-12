// One fixed logical stage; the canvas scales it to the window.
// The camera follows the keeper like a proper maze: big tiles, only part
// of the lake in frame, the rest hidden beyond the walls and the mist.
export const STAGE = { width: 1024, height: 640 };
export const BOARD = { x: 28, y: 88, width: 968, height: 500 };
export const GRID = { roomsX: 10, roomsY: 6 };
export const VIEW = { tilesX: 10.5, tilesY: 6.5 };
export const CAMERA = { x: 0, y: 0 };
export function tileSize() {
  return { w: BOARD.width / VIEW.tilesX, h: BOARD.height / VIEW.tilesY };
}
export function followCamera(run) {
  const view = run.view || run.player;
  const targetX = Math.max(0, Math.min(run.maze.width - VIEW.tilesX, view.x + 0.5 - VIEW.tilesX / 2));
  const targetY = Math.max(0, Math.min(run.maze.height - VIEW.tilesY, view.y + 0.5 - VIEW.tilesY / 2));
  if (!run.cam) run.cam = { x: targetX, y: targetY };
  else {
    run.cam.x += (targetX - run.cam.x) * 0.14;
    run.cam.y += (targetY - run.cam.y) * 0.14;
    if (Math.abs(targetX - run.cam.x) < 0.01) run.cam.x = targetX;
    if (Math.abs(targetY - run.cam.y) < 0.01) run.cam.y = targetY;
  }
  CAMERA.x = run.cam.x;
  CAMERA.y = run.cam.y;
  return CAMERA;
}
export function tileCenter(x, y, tile) {
  return {
    cx: BOARD.x + (x - CAMERA.x + 0.5) * tile.w,
    cy: BOARD.y + (y - CAMERA.y + 0.5) * tile.h,
  };
}
export function tileTopLeft(x, y, tile) {
  return { px: BOARD.x + (x - CAMERA.x) * tile.w, py: BOARD.y + (y - CAMERA.y) * tile.h };
}
