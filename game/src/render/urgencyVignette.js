// Low Oil-Wick ember urgency vignette, Keen-Eye streak toast, Verdict stamp toast & Pause veil.

import { drawOilFlame } from './oilLanternFlameHud.js';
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
    vig.addColorStop(0, 'rgba(244,106,16,0)');
    vig.addColorStop(0.7, `rgba(244,106,16,${(alpha * 0.48).toFixed(3)})`);
    vig.addColorStop(1, `rgba(255,141,30,${(alpha * 1.05).toFixed(3)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(panel.x, panel.y, panel.w, panel.h);

    // Concentrate the wick glow at the edges to leave the evidence legible.
    for (const [x,y,dx,dy] of [[0,0,52,0],[panel.w,0,-52,0],[0,0,0,52],[0,panel.h,0,-52]]) {
      const glow = ctx.createLinearGradient(panel.x+x, panel.y+y, panel.x+x+dx, panel.y+y+dy);
      glow.addColorStop(0, `rgba(255,174,31,${alpha * 1.6})`);
      glow.addColorStop(.38, `rgba(255,81,10,${alpha * .55})`);
      glow.addColorStop(1, '#ff440000');
      ctx.fillStyle = glow;
      ctx.fillRect(panel.x+x, panel.y+y, dx || panel.w, dy || panel.h);
    }

    ctx.strokeStyle = `rgba(255,187,72,${(0.55 + 0.4 * pulse).toFixed(3)})`;
    ctx.lineWidth = 4;
    ctx.strokeRect(panel.x + 1.5, panel.y + 1.5, panel.w - 3, panel.h - 3);
  }

  ctx.strokeStyle = `rgba(255,84,70,${(0.4 + 0.38 * pulse).toFixed(3)})`;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(12, 6, STAGE_W - 24, STAGE_H - 12, 12);
  ctx.stroke();

  const secs = Math.max(0, Math.ceil(timeLeft));
  const label = `WICK LOW · 0:${String(secs).padStart(2, '0')}`;
  ctx.font = '900 15px ui-monospace, Menlo, monospace';
  const pillW = Math.max(190, ctx.measureText(label).width + 44);
  ctx.fillStyle = 'rgba(54,12,12,0.95)';
  ctx.strokeStyle = `rgba(255,114,98,${(0.68 + 0.32 * pulse).toFixed(3)})`;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(STAGE_W * 0.5 - pillW * 0.5, STAGE_H - 38, pillW, 30, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe394';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawOilFlame(ctx, STAGE_W * 0.5 - 73, STAGE_H - 12, 21 + pulse, true);
  ctx.fillText(label, STAGE_W * 0.5 + 9, STAGE_H - 21.5);
  ctx.restore();
}

export function drawComboStreakToast(ctx, toast) {
  if (!toast) return;
  const t = toast.age / toast.life;
  const alpha = t < 0.14 ? t / 0.14 : t > 0.78 ? Math.max(0, (1 - t) / 0.22) : 1;
  const cx = STAGE_W * 0.5;
  const cy = 38;
  const fullText = `✦ ${toast.text}`;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '900 12px -apple-system, BlinkMacSystemFont, sans-serif';
  const pillW = Math.max(194, Math.min(340, ctx.measureText(fullText).width + 32));
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 14;
  const g = ctx.createLinearGradient(cx - pillW * 0.5, cy - 14, cx + pillW * 0.5, cy + 14);
  g.addColorStop(0, '#c77f22');
  g.addColorStop(0.5, '#f7d374');
  g.addColorStop(1, '#c77f22');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#fff5cf';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(cx - pillW * 0.5, cy - 14, pillW, 28, 14);
  ctx.fill();
  ctx.stroke();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#1f1207';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(fullText, cx, cy + 0.5);
  ctx.restore();
}

export function drawVerdictBannerToast(ctx, verdict) {
  if (!verdict) return;
  const t = verdict.age / verdict.life;
  const alpha = t < 0.1 ? t / 0.1 : t > 0.8 ? Math.max(0, (1 - t) / 0.2) : 1;
  const cx = STAGE_W * 0.5;
  const cy = 44;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '900 12px -apple-system, BlinkMacSystemFont, sans-serif';
  const w1 = ctx.measureText(verdict.headline).width;
  ctx.font = '700 11.5px Georgia, serif';
  const w2 = ctx.measureText(verdict.sub).width;
  const pillW = Math.max(240, Math.min(410, Math.max(w1, w2) + 38));

  ctx.shadowColor = 'rgba(0,0,0,0.72)';
  ctx.shadowBlur = 16;
  ctx.fillStyle = verdict.correct ? 'rgba(20,56,42,0.96)' : 'rgba(66,18,18,0.96)';
  ctx.strokeStyle = verdict.correct ? '#57e8a4' : '#ff7a70';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - pillW * 0.5, cy - 22, pillW, 44, 11);
  ctx.fill();
  ctx.stroke();

  ctx.shadowColor = 'transparent';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = verdict.correct ? '#9affcb' : '#ffb8b0';
  ctx.font = '900 12px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(verdict.headline, cx, cy - 8);
  ctx.fillStyle = '#fff5dc';
  ctx.font = '700 11.5px Georgia, serif';
  ctx.fillText(verdict.sub, cx, cy + 9);
  ctx.restore();
}

export function drawPauseCurtain(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(14,9,6,0.74)';
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  ctx.fillStyle = 'rgba(34,22,15,0.96)';
  ctx.strokeStyle = '#d9aa4e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(STAGE_W * 0.5 - 168, STAGE_H * 0.5 - 52, 336, 104, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff3d6';
  ctx.font = '700 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Oil Lantern Paused', STAGE_W * 0.5, STAGE_H * 0.5 - 12);
  ctx.fillStyle = '#cbb99a';
  ctx.font = '600 12.5px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('Press P or click Resume to continue investigating', STAGE_W * 0.5, STAGE_H * 0.5 + 20);
  ctx.restore();
}
