import { PILLAR_ACCENTS } from '../lib/accentTheme';
import { AxisDefinition, PillarId, Vector7D } from '../types/worldview';

interface RadarChart7DProps {
  pillarId: PillarId;
  axes: AxisDefinition[];
  userVector: Vector7D;
  comparisonVector?: Vector7D;
  comparisonLabel?: string;
}

export function RadarChart7D({
  pillarId,
  axes,
  userVector,
  comparisonVector,
  comparisonLabel,
}: RadarChart7DProps) {
  const accent = PILLAR_ACCENTS[pillarId];
  const size = 430;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 132;
  const rings = [
    { val: -100, frac: 0.16 },
    { val: -50, frac: 0.37 },
    { val: 0, frac: 0.58, isZero: true },
    { val: 50, frac: 0.79 },
    { val: 100, frac: 1.0 },
  ];

  const valueToRadius = (v: number) => {
    const clamped = Math.max(-100, Math.min(100, v));
    return (0.58 + (clamped / 100) * 0.42) * maxR;
  };

  const angleForIndex = (idx: number) => -Math.PI / 2 + (idx * 2 * Math.PI) / axes.length;

  const pointAt = (idx: number, radius: number) => {
    const angle = angleForIndex(idx);
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  };

  const buildPolygonPoints = (vector: Vector7D) =>
    axes
      .map((axis, idx) => {
        const p = pointAt(idx, valueToRadius(vector[axis.id] ?? 0));
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');

  const userPoints = buildPolygonPoints(userVector);
  const compPoints = comparisonVector ? buildPolygonPoints(comparisonVector) : null;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[430px] select-none overflow-visible"
        role="img"
        aria-label={`Diagrama de los ${axes.length} ejes`}
      >
        {rings.map((ring) => {
          const pts = axes
            .map((_, idx) => {
              const p = pointAt(idx, ring.frac * maxR);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={ring.val}
              points={pts}
              fill="none"
              className={
                ring.isZero
                  ? 'stroke-graphite/25 dark:stroke-[#F2EFE9]/25'
                  : 'stroke-ivory-border dark:stroke-charcoal-border'
              }
              strokeWidth={ring.isZero ? 1.25 : 0.85}
              strokeDasharray={ring.isZero ? '4 3' : undefined}
            />
          );
        })}

        {axes.map((axis, idx) => {
          const outer = pointAt(idx, maxR);
          const labelPoint = pointAt(idx, maxR + 30);
          const score = userVector[axis.id] ?? 0;
          const angle = angleForIndex(idx);
          const cos = Math.cos(angle);
          const anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';

          return (
            <g key={axis.id}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                className="stroke-ivory-border dark:stroke-charcoal-border"
                strokeWidth="0.9"
              />
              <text
                x={labelPoint.x}
                y={labelPoint.y}
                textAnchor={anchor}
                dominantBaseline="middle"
                className="fill-graphite text-[11px] font-medium dark:fill-[#F2EFE9]"
              >
                {axis.shortName}
              </text>
              <text
                x={labelPoint.x}
                y={labelPoint.y + 13}
                textAnchor={anchor}
                dominantBaseline="middle"
                className={`font-mono text-[10px] font-medium ${
                  pillarId === 'philosophy'
                    ? 'fill-bronze dark:fill-bronze-light'
                    : pillarId === 'religion'
                      ? 'fill-burgundy dark:fill-burgundy-light'
                      : pillarId === 'art'
                        ? 'fill-sage dark:fill-sage-light'
                        : 'fill-slateaccent dark:fill-slateaccent-light'
                }`}
              >
                {score > 0 ? `+${score}` : score}
              </text>
            </g>
          );
        })}

        {compPoints && (
          <polygon
            points={compPoints}
            className="fill-graphite/10 stroke-graphite/70 dark:fill-[#F2EFE9]/10 dark:stroke-[#F2EFE9]/70"
            strokeWidth="1.6"
            strokeDasharray="5 3"
          />
        )}

        <polygon
          points={userPoints}
          className={`${accent.fillSvg} ${accent.strokeSvg}`}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {axes.map((axis, idx) => {
          const p = pointAt(idx, valueToRadius(userVector[axis.id] ?? 0));
          return (
            <circle
              key={axis.id}
              cx={p.x}
              cy={p.y}
              r="3.6"
              className={`stroke-ivory dark:stroke-charcoal ${
                pillarId === 'philosophy'
                  ? 'fill-bronze dark:fill-bronze-light'
                  : pillarId === 'religion'
                    ? 'fill-burgundy dark:fill-burgundy-light'
                    : pillarId === 'art'
                      ? 'fill-sage dark:fill-sage-light'
                      : 'fill-slateaccent dark:fill-slateaccent-light'
              }`}
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-5 text-xs text-graphite-muted dark:text-[#A09D95]">
        <span className="inline-flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${accent.barPositive}`} />
          Tu perfil (anillo punteado = equilibrio 0)
        </span>
        {comparisonLabel && (
          <span className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 border-t-2 border-dashed border-graphite/70 dark:border-[#F2EFE9]/70" />
            Referencia:{' '}
            <strong className="font-medium text-graphite dark:text-[#F2EFE9]">
              {comparisonLabel}
            </strong>
          </span>
        )}
      </div>
    </div>
  );
}
