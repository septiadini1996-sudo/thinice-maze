// Smooth skating between tiles: the logical player steps at once, the
// visible keeper glides after them with an ease-out, never teleporting.
export const GLIDE_MS = 190;
export function beginGlide(run, from, to) {
  run.glide = { from: { ...from }, to: { ...to }, t: 0 };
  run.view = { ...from };
}
export function advanceView(run, dtMs) {
  if (!run.glide) { run.view = { ...run.player }; return false; }
  run.glide.t = Math.min(1, run.glide.t + dtMs / GLIDE_MS);
  const t = run.glide.t;
  const ease = 1 - Math.pow(1 - t, 3);
  run.view = {
    x: run.glide.from.x + (run.glide.to.x - run.glide.from.x) * ease,
    y: run.glide.from.y + (run.glide.to.y - run.glide.from.y) * ease,
  };
  if (t >= 1) { run.glide = null; run.view = { ...run.player }; return false; }
  return true;
}
