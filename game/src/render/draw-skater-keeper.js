// The skater keeper: teal coat, red scarf, lantern, skates on the ice.
import { PALETTE } from '../config/palette-ink-wash-ice.js';
export function drawSkaterKeeper(ctx, cx, cy, facing, tick, scale = 1) {
  const bob = Math.sin(tick / 240) * 1.6;
  ctx.save();
  ctx.translate(cx, cy + bob);
  ctx.scale(scale * facing, scale);
  ctx.save();
  ctx.globalAlpha = 0.34;
  ctx.beginPath();
  ctx.arc(2, -2, 27, 0, Math.PI * 2);
  ctx.fillStyle = '#bfeaff';
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(0, 20, 19, 5.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(20,70,110,0.42)';
  ctx.fill();
  ctx.strokeStyle = '#33566e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-13, 21); ctx.lineTo(4, 21);
  ctx.moveTo(2, 24); ctx.lineTo(18, 24);
  ctx.stroke();
  ctx.fillStyle = '#4a2f1a';
  ctx.fillRect(-7, 9, 6, 12);
  ctx.fillRect(5, 9, 6, 12);
  ctx.beginPath();
  ctx.moveTo(-11, 12); ctx.lineTo(-8, -14); ctx.lineTo(9, -14); ctx.lineTo(12, 12);
  ctx.closePath();
  ctx.fillStyle = PALETTE.coat;
  ctx.fill();
  ctx.strokeStyle = 'rgba(4,38,45,0.72)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#0a454a';
  ctx.fillRect(-11, 6, 23, 4);
  ctx.strokeStyle = PALETTE.coat;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(8, -9); ctx.lineTo(19, 1);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-8, -9); ctx.lineTo(-16, 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1, -22, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#f2c79b';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(1, -26, 9.5, Math.PI, Math.PI * 2);
  ctx.fillStyle = '#7a3b1e';
  ctx.fill();
  ctx.fillRect(-9, -27, 20, 4);
  ctx.fillStyle = '#2a1c10';
  ctx.beginPath(); ctx.arc(5, -22, 1.6, 0, Math.PI * 2); ctx.fill();
  const scarfWave = Math.sin(tick / 200) * 3;
  ctx.beginPath();
  ctx.moveTo(-4, -15);
  ctx.quadraticCurveTo(-20, -13 + scarfWave, -27, -6 + scarfWave);
  ctx.lineTo(-23, -1 + scarfWave);
  ctx.quadraticCurveTo(-14, -6, -3, -8);
  ctx.closePath();
  ctx.fillStyle = PALETTE.scarf;
  ctx.fill();
  ctx.fillRect(-6, -16, 15, 5);
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.beginPath(); ctx.arc(22, 4, 15, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd977'; ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#5a3a1c';
  ctx.fillRect(18, -2, 8, 11);
  ctx.fillStyle = '#ffd977';
  ctx.fillRect(20, 0, 4, 7);
  // Face detail: second eye, nose, rosy cheek, determined little mouth.
  ctx.fillStyle = '#2a1c10';
  ctx.beginPath(); ctx.arc(-3, -22, 1.45, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#b97a4e';
  ctx.lineWidth = 1.15;
  ctx.beginPath(); ctx.moveTo(1.5, -21); ctx.lineTo(0.4, -18.6); ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(6.8, -17.8, 2.7, 1.7, -0.25, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(232,110,90,0.55)';
  ctx.fill();
  ctx.strokeStyle = '#8a4632';
  ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.arc(1.6, -16.4, 3.1, 0.25, Math.PI - 0.55); ctx.stroke();
  // Hair fringe under the hat band and a cream pompom on top.
  ctx.fillStyle = '#5a2c14';
  for (let tuft = 0; tuft < 4; tuft++) {
    ctx.beginPath();
    ctx.moveTo(-6 + tuft * 4.4, -24.6);
    ctx.lineTo(-3.8 + tuft * 4.4, -21.4);
    ctx.lineTo(-1.6 + tuft * 4.4, -24.6);
    ctx.closePath();
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(1, -34.5, 3.6, 0, Math.PI * 2);
  ctx.fillStyle = '#fff3d6';
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,110,60,0.55)';
  ctx.lineWidth = 0.9;
  ctx.stroke();
  // Scarf stripes and fringe on the flying tail.
  ctx.strokeStyle = '#ffd977';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(-19, -10.5 + scarfWave);
  ctx.quadraticCurveTo(-14, -8.2 + scarfWave * 0.6, -8, -9.6);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.scarf;
  ctx.lineWidth = 1.25;
  for (let fringe = 0; fringe < 3; fringe++) {
    ctx.beginPath();
    ctx.moveTo(-26.4 + fringe * 1.5, -5.4 + scarfWave + fringe * 1.7);
    ctx.lineTo(-29.6 + fringe * 1.5, -3.2 + scarfWave + fringe * 1.7);
    ctx.stroke();
  }
  // Coat buttons and cream fur trim down the front.
  ctx.fillStyle = '#ffd977';
  for (let button = 0; button < 3; button++) {
    ctx.beginPath();
    ctx.arc(1.2, -6 + button * 6.4, 1.45, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,243,214,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-9.6, 10.6); ctx.lineTo(10.6, 10.6); ctx.stroke();
  // Lantern iron frame, handle arc, and a teardrop flame inside the glass.
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(17.6, -2.6, 8.8, 12.2);
  ctx.beginPath();
  ctx.moveTo(18.4, -2.6);
  ctx.quadraticCurveTo(22, -9.4, 25.6, -2.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(22, 0.4);
  ctx.quadraticCurveTo(24.1, 3.6, 22, 7.2);
  ctx.quadraticCurveTo(19.9, 3.6, 22, 0.4);
  ctx.fillStyle = '#ff9d2e';
  ctx.fill();
  ctx.beginPath(); ctx.arc(22, 5.4, 1.15, 0, Math.PI * 2);
  ctx.fillStyle = '#fff6cf';
  ctx.fill();
  ctx.restore();
}
