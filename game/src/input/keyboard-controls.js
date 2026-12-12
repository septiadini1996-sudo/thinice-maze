// Keyboard: arrows and WASD skate, E tool, M map, R restart, N next lake.
export function bindKeyboard(onAction) {
  const keys = {
    ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
    KeyE: 'tool', KeyM: 'map', KeyR: 'restart', KeyN: 'next', Enter: 'start',
    Digit1: 'tool0', Digit2: 'tool1', Digit3: 'tool2', Digit4: 'tool3',
  };
  window.addEventListener('keydown', event => {
    const action = keys[event.code];
    if (action) { event.preventDefault(); onAction(action); }
  });
}
