// Low-time crimson urgency vignette, active Keen-Eye combo streak toast & pause veil.

import { LEFT_PANEL, RIGHT_PANEL, RULES, STAGE_H, STAGE_W } from '../config.js';

export function drawUrgencyVignette(ctx, timeLeft, elapsed) {
  const severity = Math.min(1, (RULES.urgencyThresholdSec - timeLeft) / RULES.urgencyThresholdSec + 0.34);
  const pulse = 0.6 + 0.4 * Math.sin(elapsed * 6.8);
  const alpha = severity * (0.34 + 0.28 * pulse);

  ctx.save();
  for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
    const vig = ctx.createRadialGradient(
      panel.x + panel.w * 0.5,
      panel.y + panel.h * 0.5,
      panel.w * 0.28,
      panel.x + panel.w * 0.5,
      panel.y + panel.h * 0.5,
      panel.w * 0.72
    );
    vig.addColorStop(0, 'rgba(224,56,44,0)');
    vig.addColorStop(0.7, `rgba(224,56,44,${(alpha * 0.48).toFixed(3)})`);
    vig.addColorStop(1, `rgba(235,58,42,${(alpha * 1.05).toFixed(3)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(panel.x, panel.y, panel.w, panel.h);

    ctx.strokeStyle = `rgba(255,102,84,${(0.55 + 0.4 * pulse).toFixed(3)})`;
    ctx.lineWidth = 4;
    ctx.strokeRect(panel.x + 1.5, panel.y + 1.5, panel.w - 3, panel.h - 3);
  }

  ctx.strokeStyle = `rgba(255,84,70,${(0.4 + 0.38 * pulse).toFixed(3)})`;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(12, 7, STAGE_W - 24, STAGE_H - 14, 12);
  ctx.stroke();

  const secs = Math.max(0, Math.ceil(timeLeft));
  const label = `⏳ HURRY · 0:${String(secs).padStart(2, '0')}`;
  ctx.fillStyle = 'rgba(54,12,12,0.95)';
  ctx.strokeStyle = `rgba(255,114,98,${(0.68 + 0.32 * pulse).toFixed(3)})`;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(STAGE_W * 0.5 - 66, STAGE_H - 34, 132, 24, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffaba3';
  ctx.font = '800 11.5px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, STAGE_W * 0.5, STAGE_H - 21.5);
  ctx.restore();
}

export function drawComboStreakToast(ctx, toast) {
  if (!toast) return;
  const t = toast.age / toast.life;
  const alpha = t < 0.14 ? t / 0.14 : t > 0.78 ? Math.max(0, (1 - t) / 0.22) : 1;
  const cx = STAGE_W * 0.5;
  const cy = 40;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 14;
  const g = ctx.createLinearGradient(cx - 96, cy - 14, cx + 96, cy + 14);
  g.addColorStop(0, '#c77f22');
  g.addColorStop(0.5, '#f7d374');
  g.addColorStop(1, '#c77f22');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#fff5cf';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(cx - 94, cy - 14, 188, 28, 14);
  ctx.fill();
  ctx.stroke();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#1f1207';
  ctx.font = '900 12.5px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`✦ ${toast.text}`, cx, cy + 0.5);
  ctx.restore();
}

export function drawPauseCurtain(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(14,9,6,0.72)';
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  ctx.fillStyle = 'rgba(34,22,15,0.96)';
  ctx.strokeStyle = '#d9aa4e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(STAGE_W * 0.5 - 160, STAGE_H * 0.5 - 52, 320, 104, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff3d6';
  ctx.font = '700 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Lantern Paused', STAGE_W * 0.5, STAGE_H * 0.5 - 12);
  ctx.fillStyle = '#cbb99a';
  ctx.font = '600 12.5px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('Press P or click Resume to continue your study', STAGE_W * 0.5, STAGE_H * 0.5 + 20);
  ctx.restore();
}
