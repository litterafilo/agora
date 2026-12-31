import { useState } from 'react';
import { PORTRAITS } from '../data/portraits';
import { PillarId } from '../types/worldview';

interface FigurePortraitProps {
  id: string;
  name: string;
  pillarId?: PillarId;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'on-arch' | 'surface';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<FigurePortraitProps['size']>, string> = {
  xs: 'h-9 w-9 text-[11px]',
  sm: 'h-12 w-12 text-xs',
  md: 'h-16 w-16 text-sm',
  lg: 'h-20 w-20 text-base',
};

const PILLAR_RING: Record<PillarId, string> = {
  philosophy: 'ring-bronze/35 dark:ring-bronze-light/35',
  politics: 'ring-slate/35 dark:ring-slate-light/35',
  religion: 'ring-burgundy/35 dark:ring-burgundy-light/35',
  art: 'ring-sage/35 dark:ring-sage-light/35',
};

function getInitials(name: string): string {
  const skip = new Set(['de', 'del', 'la', 'el', 'y', 'van', 'von', 'san', 'santa', 'santo', 'al', 'ibn', 'ad']);
  const parts = name
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter((p) => p.length > 0 && !skip.has(p.toLowerCase()));
  const selected = parts.length > 0 ? parts : name.split(/\s+/).filter(Boolean);
  if (selected.length === 1) return selected[0].slice(0, 2).toUpperCase();
  return `${selected[0][0] ?? ''}${selected[selected.length - 1][0] ?? ''}`.toUpperCase();
}

export function FigurePortrait({
  id,
  name,
  pillarId = 'philosophy',
  size = 'md',
  tone = 'surface',
  className = '',
}: FigurePortraitProps) {
  const [failed, setFailed] = useState(false);
  const src = PORTRAITS[id];
  const sizeClass = SIZE_CLASSES[size];

  const frameClass =
    tone === 'on-arch'
      ? 'bg-black/25 text-white ring-2 ring-white/30'
      : `bg-ivory-soft dark:bg-charcoal-surface text-graphite dark:text-[#F2EFE9] ring-1 ${PILLAR_RING[pillarId]}`;

  if (!src || failed) {
    return (
      <div
        aria-label={name}
        title={name}
        className={`inline-flex shrink-0 items-center justify-center rounded-full font-serif font-medium tracking-wide select-none ${sizeClass} ${frameClass} ${className}`}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full ${sizeClass} ${frameClass} ${className}`}
    >
      <img
        src={src}
        alt={`Retrato de ${name}`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top grayscale-[15%] contrast-[1.03]"
      />
    </div>
  );
}
