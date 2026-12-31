import { PillarDataset, PillarId } from '../types/worldview';
import { ART_PILLAR } from './art';
import { PHILOSOPHY_PILLAR } from './philosophy';
import { POLITICS_PILLAR } from './politics';
import { RELIGION_PILLAR } from './religion';

/**
 * Display order across the platform:
 * 1. Pensamiento Filosófico
 * 2. Pensamiento Político
 * 3. Pensamiento Religioso
 * 4. Pensamiento Artístico
 */
export const PILLARS: PillarDataset[] = [
  PHILOSOPHY_PILLAR,
  POLITICS_PILLAR,
  RELIGION_PILLAR,
  ART_PILLAR,
];

export const PILLAR_MAP: Record<PillarId, PillarDataset> = {
  philosophy: PHILOSOPHY_PILLAR,
  politics: POLITICS_PILLAR,
  religion: RELIGION_PILLAR,
  art: ART_PILLAR,
};
