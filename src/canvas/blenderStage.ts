export function drawBlenderStage(canvas: HTMLCanvasElement, timeSec: number, cameraZ = 10.8): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#070709';
  ctx.fillRect(0, 0, w, h);

  const scale = 10.8 / Math.max(8, cameraZ);
  const cx = w / 2;
  const cy = h / 2;

  const keyGrad = ctx.createRadialGradient(cx - 140, cy - 90, 20, cx, cy, w * 0.65);
  keyGrad.addColorStop(0, 'rgba(245, 240, 230, 0.16)');
  keyGrad.addColorStop(0.55, 'rgba(185, 28, 60, 0.08)');
  keyGrad.addColorStop(1, 'rgba(7, 7, 9, 0)');
  ctx.fillStyle = keyGrad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 45; i++) {
    const px = ((i * 97 + timeSec * (10 + (i % 7))) % w);
    const py = ((i * 53 + Math.sin(timeSec * 0.7 + i) * 28 + h) % h);
    const r = (i % 3) + 1.1;
    ctx.fillStyle = i % 5 === 0 ? 'rgba(185, 28, 60, 0.55)' : 'rgba(212, 175, 55, 0.65)';
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.save();
  ctx.rotate(timeSec * 0.35);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.75)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.ellipse(0, 0, 195, 72, 0.32, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.font = '700 84px "Cormorant Garamond", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f5f0e6';
  ctx.fillText('ONE', -34, 8);
  ctx.fillStyle = '#b91c3c';
  ctx.fillText('st', 112, 12);

  const pulse = 1 + Math.sin(timeSec * 2.2) * 0.05;
  ctx.save();
  ctx.translate(158, -56);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = '#b91c3c';
  ctx.beginPath();
  ctx.moveTo(-14, -18);
  ctx.lineTo(22, 0);
  ctx.lineTo(-14, 18);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}
