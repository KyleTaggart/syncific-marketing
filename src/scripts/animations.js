// Counter animation
export function animateCounter(el, start, end, duration = 2000, format = (n) => n.toLocaleString()) {
  const startTime = performance.now();
  const update = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    el.textContent = format(Math.floor(start + (end - start) * eased));
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// Particle traveling along a path
export function createPathParticle(ctx, from, to, color, duration = 1500) {
  const startTime = performance.now();
  const cx = (from.x + to.x) / 2 + (Math.random() - 0.5) * 80;
  const cy = (from.y + to.y) / 2 + (Math.random() - 0.5) * 40;

  return {
    draw(now) {
      const t = Math.min((now - startTime) / duration, 1);
      const mt = 1 - t;
      const x = mt * mt * from.x + 2 * mt * t * cx + t * t * to.x;
      const y = mt * mt * from.y + 2 * mt * t * cy + t * t * to.y;

      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Glow
      const g = ctx.createRadialGradient(x, y, 0, x, y, 12);
      g.addColorStop(0, color.replace(')', ',0.3)').replace('rgb', 'rgba'));
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(x - 12, y - 12, 24, 24);

      return t < 1;
    }
  };
}

// Draw dashed line with animated offset
export function drawDashedLine(ctx, from, to, offset = 0) {
  ctx.beginPath();
  ctx.setLineDash([4, 6]);
  ctx.lineDashOffset = -offset;
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.setLineDash([]);
}
