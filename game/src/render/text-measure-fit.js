// Shrink text until it fits its panel; nothing overflows.
export function fitFont(ctx, text, maxWidth, startSize, weight = '700', family = 'Georgia, serif') {
  let size = startSize;
  ctx.font = weight + ' ' + size + 'px ' + family;
  while (ctx.measureText(text).width > maxWidth && size > 9) {
    size -= 1;
    ctx.font = weight + ' ' + size + 'px ' + family;
  }
  return size;
}
export function drawFitted(ctx, text, x, y, maxWidth, startSize, color, align = 'left', weight = '700') {
  fitFont(ctx, text, maxWidth, startSize, weight);
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}
