// Snow falling over the frozen lake: three depth layers of flakes drifting
// down and sideways, seeded by a fixed hash and moved only by the clock,
// so gameplay state and the seeded run are never touched.
function flakeHash(index, salt) {
  const wave = Math.sin(index * 71.37 + salt * 29.53) * 27451.91;
  return wave - Math.floor(wave);
}

const LAYERS = [
  { count: 70, size: 1.1, speed: 0.016, alpha: 0.35 },
  { count: 46, size: 1.9, speed: 0.028, alpha: 0.55 },
  { count: 24, size: 3.0, speed: 0.045, alpha: 0.8 },
];

export function drawFallingSnow(ctx, tick) {
  ctx.save();
  LAYERS.forEach((layer, depth) => {
    for (let flake = 0; flake < layer.count; flake++) {
      const seed = depth * 1000 + flake;
      const fall = (flakeHash(seed, 1) * 700 + tick * layer.speed) % 700;
      const sway = Math.sin(tick / 900 + flakeHash(seed, 2) * Math.PI * 2)
        * (6 + depth * 5);
      const drift = tick * layer.speed * 0.22;
      const px = ((flakeHash(seed, 3) * 1100 + drift + sway) % 1100) - 38;
      const py = fall - 30;
      const radius = layer.size * (0.7 + flakeHash(seed, 4) * 0.6);
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${layer.alpha})`;
      ctx.fill();
      if (depth === 2) {
        // Nearest flakes catch a soft halo, like snow through lantern light.
        ctx.beginPath();
        ctx.arc(px, py, radius * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(220,240,255,0.10)';
        ctx.fill();
      }
    }
  });
  ctx.restore();
}
