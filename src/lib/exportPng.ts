import { getDepthMeta } from '../lib/scoring';
import { PILLAR_ACCENTS } from './accentTheme';
import { PillarDataset, PillarEvaluationResult } from '../types/worldview';

export function exportPillarResultAsPng(
  pillar: PillarDataset,
  result: PillarEvaluationResult,
  theme: 'light' | 'dark'
): void {
  const width = 1400;
  const height = 980;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(scale, scale);

  const isDark = theme === 'dark';
  const bg = isDark ? '#121214' : '#FAF9F6';
  const surface = isDark ? '#19191D' : '#F3F1EB';
  const border = isDark ? '#2A2A30' : '#E4E0D8';
  const textPrimary = isDark ? '#F2EFE9' : '#1A1A1D';
  const textMuted = isDark ? '#A09D95' : '#5C5C64';
  const accent = isDark
    ? PILLAR_ACCENTS[pillar.id].hexDark
    : PILLAR_ACCENTS[pillar.id].hexLight;

  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle top accent bar
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, width, 6);

  // Header
  const depthMeta = getDepthMeta(result.depth);
  const dateStr = new Date(result.completedAt).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  ctx.fillStyle = textMuted;
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `ÁGORA · ${pillar.title.toUpperCase()} · ${depthMeta.title.toUpperCase()} (${depthMeta.count} ÍTEMS) · ${dateStr.toUpperCase()}`,
    64,
    58
  );

  const primary = result.traditions[0];
  ctx.fillStyle = textPrimary;
  ctx.font = '500 40px "Newsreader", Georgia, serif';
  ctx.fillText(primary ? primary.item.name : pillar.title, 64, 110);

  if (primary) {
    ctx.fillStyle = accent;
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText(
      `${primary.item.family} · ${primary.compositeScore}% afinidad compuesta (Coseno ${primary.cosineSimilarity}% · Euclidiana ${primary.euclideanProximity}%)`,
      64,
      142
    );
  }

  // Divider
  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(64, 168);
  ctx.lineTo(width - 64, 168);
  ctx.stroke();

  // Left: Radar Chart
  const cx = 310;
  const cy = 430;
  const maxR = 165;
  const axes = pillar.axes;
  const angleAt = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / axes.length;

  const rings = [0.16, 0.37, 0.58, 0.79, 1.0];
  rings.forEach((frac, idx) => {
    ctx.beginPath();
    axes.forEach((_, i) => {
      const a = angleAt(i);
      const r = frac * maxR;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = idx === 2 ? textMuted : border;
    ctx.setLineDash(idx === 2 ? [4, 4] : []);
    ctx.lineWidth = idx === 2 ? 1.2 : 1;
    ctx.stroke();
    ctx.setLineDash([]);
  });

  axes.forEach((axis, i) => {
    const a = angleAt(i);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.stroke();

    const lx = cx + Math.cos(a) * (maxR + 28);
    const ly = cy + Math.sin(a) * (maxR + 28);
    const cos = Math.cos(a);
    ctx.textAlign = Math.abs(cos) < 0.2 ? 'center' : cos > 0 ? 'left' : 'right';
    ctx.fillStyle = textPrimary;
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(axis.shortName, lx, ly);

    const score = result.vector[axis.id] ?? 0;
    ctx.fillStyle = accent;
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.fillText(score > 0 ? `+${score}` : `${score}`, lx, ly + 16);
  });

  // User Polygon
  ctx.beginPath();
  axes.forEach((axis, i) => {
    const score = Math.max(-100, Math.min(100, result.vector[axis.id] ?? 0));
    const r = (0.58 + (score / 100) * 0.42) * maxR;
    const a = angleAt(i);
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = `${accent}33`;
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = 'left';

  // Right: 7 Axes Bars
  const rightX = 610;
  const barWidth = 720;
  ctx.fillStyle = textPrimary;
  ctx.font = '500 22px "Newsreader", Georgia, serif';
  ctx.fillText(`Perfil en ${result.axisAnalyses.length === 9 ? 'nueve' : 'siete'} ejes (-100 a +100)`, rightX, 218);

  result.axisAnalyses.forEach((a, idx) => {
    const y = 260 + idx * 64;
    ctx.fillStyle = textPrimary;
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${a.axis.order}. ${a.axis.name}`, rightX, y);

    ctx.textAlign = 'right';
    ctx.fillStyle = accent;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(a.score > 0 ? `+${a.score}` : `${a.score}`, rightX + barWidth, y);
    ctx.textAlign = 'left';

    // Track
    ctx.fillStyle = surface;
    ctx.fillRect(rightX, y + 10, barWidth, 10);

    // Center tick
    ctx.fillStyle = textMuted;
    ctx.fillRect(rightX + barWidth / 2 - 0.5, y + 8, 1, 14);

    // Fill
    const w = (Math.abs(a.score) / 100) * (barWidth / 2);
    const fx = a.score < 0 ? rightX + barWidth / 2 - w : rightX + barWidth / 2;
    ctx.fillStyle = accent;
    ctx.fillRect(fx, y + 10, w, 10);

    ctx.fillStyle = textMuted;
    ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(a.axis.negativePole.shortLabel, rightX, y + 36);
    ctx.textAlign = 'right';
    ctx.fillText(a.axis.positivePole.shortLabel, rightX + barWidth, y + 36);
    ctx.textAlign = 'left';
  });

  // Bottom Summary Boxes: Top 3 + Antithesis
  const boxY = 735;
  const colW = 300;
  const cols = [
    {
      title: `Top 3 ${pillar.labels.traditionsTab}`,
      items: result.traditions.slice(0, 3).map((m) => `${m.item.name} (${m.compositeScore}%)`),
      antithesis: result.traditions[result.traditions.length - 1],
    },
    {
      title: `Top 3 ${pillar.labels.thinkersTab}`,
      items: result.thinkers.slice(0, 3).map((m) => `${m.item.name} (${m.compositeScore}%)`),
      antithesis: result.thinkers[result.thinkers.length - 1],
    },
    {
      title: `Top 3 ${pillar.labels.historicalTab}`,
      items: result.historicalFigures
        .slice(0, 3)
        .map((m) => `${m.item.name} (${m.compositeScore}%)`),
      antithesis: result.historicalFigures[result.historicalFigures.length - 1],
    },
  ];

  cols.forEach((col, i) => {
    const x = 64 + i * (colW + 30);
    ctx.fillStyle = surface;
    ctx.fillRect(x, boxY, colW, 185);
    ctx.strokeStyle = border;
    ctx.strokeRect(x, boxY, colW, 185);

    ctx.fillStyle = accent;
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(col.title, x + 16, boxY + 28);

    ctx.fillStyle = textPrimary;
    ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
    col.items.forEach((line, j) => {
      const truncated = line.length > 38 ? `${line.slice(0, 35)}...` : line;
      ctx.fillText(`${j + 1}. ${truncated}`, x + 16, boxY + 56 + j * 24);
    });

    if (col.antithesis) {
      ctx.fillStyle = textMuted;
      ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
      const anti = `${col.antithesis.item.name} (${col.antithesis.compositeScore}%)`;
      const truncAnti = anti.length > 36 ? `${anti.slice(0, 33)}...` : anti;
      ctx.fillText(`Antítesis: ${truncAnti}`, x + 16, boxY + 154);
    }
  });

  // Footer
  ctx.fillStyle = textMuted;
  ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'Ágora · Plataforma de Cosmovisión Filosófica, Política y Religiosa · Similitud del Coseno y Distancia Euclidiana Ponderada',
    64,
    952
  );

  const link = document.createElement('a');
  link.download = `agora-${pillar.id}-${result.depth}-${result.completedAt.slice(0, 10)}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
