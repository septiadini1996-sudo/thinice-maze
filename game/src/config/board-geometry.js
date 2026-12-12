// One fixed logical stage; the canvas scales it to the window.
export const STAGE = { width: 1024, height: 640 };
export const BOARD = { x: 36, y: 92, width: 952, height: 492 };
export const GRID = { roomsX: 13, roomsY: 8 };
export function tileSize(gridWidth, gridHeight) {
  return { w: BOARD.width / gridWidth, h: BOARD.height / gridHeight };
}
export function tileCenter(x, y, tile) {
  return { cx: BOARD.x + (x + 0.5) * tile.w, cy: BOARD.y + (y + 0.5) * tile.h };
}
