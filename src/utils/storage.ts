import {
  PillarEvaluationResult,
  PillarId,
  TestDepth,
  UserAnswer,
} from '../types/worldview';

const PROGRESS_PREFIX = 'agora_progress_v2_';
const RESULT_PREFIX = 'agora_result_v2_';
const LEGACY_PROGRESS_KEY = 'agora_test_progress_v1';
const LEGACY_RESULT_KEY = 'agora_last_result_v1';
const THEME_KEY = 'agora_theme';

const EXPECTED_AXIS_IDS: Record<PillarId, string[]> = {
  philosophy: [
    'metaphysics',
    'epistemology',
    'moralObjectivity',
    'moralCriterion',
    'mind',
    'freedom',
    'cosmos',
    'aesthetics',
    'tradition',
  ],
  politics: [
    'economy',
    'property',
    'authority',
    'territory',
    'culture',
    'sovereignty',
    'community',
    'legitimacy',
    'ecology',
  ],
  religion: [
    'transcendence',
    'faithReason',
    'traditionMediation',
    'sacredCosmos',
    'salvationDestiny',
    'worldRelation',
    'religiousTruth',
  ],
  art: ['form', 'beauty', 'purpose', 'craft', 'authorship', 'temporality', 'medium'],
};

const EXPECTED_TRADITION_COUNT: Record<PillarId, number> = {
  philosophy: 23,
  politics: 27,
  religion: 21,
  art: 22,
};

function expectedCountForDepth(depth: TestDepth): number {
  if (depth === 'essential') return 20;
  if (depth === 'deep') return 40;
  return 60;
}

export function isCompatibleProgress(
  pillarId: PillarId,
  parsed: unknown
): parsed is SavedProgress {
  if (pillarId === 'politics') return false;
  if (!parsed || typeof parsed !== 'object') return false;
  const p = parsed as Partial<SavedProgress>;
  if (!p.depth || typeof p.currentIndex !== 'number' || !p.answers) return false;

  // Discard old 30/60/90 progress or non-triad answers (Likert numbers / 'D')
  if (!Array.isArray(p.questionIds) || p.questionIds.length !== expectedCountForDepth(p.depth)) {
    return false;
  }
  for (const ans of Object.values(p.answers)) {
    if (!ans) continue;
    const v = ans.value;
    if (v !== null && v !== undefined && v !== 'A' && v !== 'B' && v !== 'C') {
      return false;
    }
  }
  return true;
}

export function isCompatibleResult(
  pillarId: PillarId,
  parsed: unknown
): parsed is PillarEvaluationResult {
  if (!parsed || typeof parsed !== 'object') return false;
  const r = parsed as Partial<PillarEvaluationResult>;
  if (r.pillarId !== pillarId || !Array.isArray(r.axisAnalyses) || !Array.isArray(r.traditions)) {
    return false;
  }
  const expectedAxes = EXPECTED_AXIS_IDS[pillarId];
  if (r.axisAnalyses.length !== expectedAxes.length) return false;
  const actualAxes = r.axisAnalyses.map((a) => a.axis?.id);
  if (expectedAxes.some((id, idx) => actualAxes[idx] !== id)) return false;

  // Discard results whose tradition count doesn't match the current canon (allow 0 for <4 axes)
  if (r.traditions.length > 0 && r.traditions.length !== EXPECTED_TRADITION_COUNT[pillarId]) {
    return false;
  }
  // Discard results computed under the legacy cosine engine
  if (r.traditions.length > 0 && (r.traditions[0].cosineSimilarity !== 0 || r.traditions[0].rawCosine !== 0)) {
    return false;
  }
  return true;
}

function storagePillarKey(pillarId: PillarId): string {
  if (pillarId === 'religion') return 'religion_v3';
  if (pillarId === 'art') return 'art_v3';
  return pillarId;
}

export interface SavedProgress {
  pillarId: PillarId;
  depth: TestDepth;
  currentIndex: number;
  answers: Record<number, UserAnswer>;
  questionIds?: number[];
  updatedAt: string;
}

export function savePillarProgress(progress: SavedProgress): void {
  if (progress.pillarId === 'politics') return;
  try {
    localStorage.setItem(
      `${PROGRESS_PREFIX}${storagePillarKey(progress.pillarId)}`,
      JSON.stringify(progress)
    );
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadPillarProgress(pillarId: PillarId): SavedProgress | null {
  if (pillarId === 'politics') {
    clearPillarProgress('politics');
    return null;
  }
  try {
    if (pillarId === 'religion' || pillarId === 'art') {
      localStorage.removeItem(`${PROGRESS_PREFIX}${pillarId}`);
    }
    const key = `${PROGRESS_PREFIX}${storagePillarKey(pillarId)}`;
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (isCompatibleProgress(pillarId, parsed)) {
        return { ...parsed, pillarId };
      }
      localStorage.removeItem(key);
    }
  } catch {
    // Ignore
  }
  return null;
}

export function clearPillarProgress(pillarId: PillarId): void {
  try {
    localStorage.removeItem(`${PROGRESS_PREFIX}${storagePillarKey(pillarId)}`);
    if (pillarId === 'religion' || pillarId === 'art') {
      localStorage.removeItem(`${PROGRESS_PREFIX}${pillarId}`);
    }
    if (pillarId === 'politics') {
      localStorage.removeItem(`${PROGRESS_PREFIX}politics`);
      localStorage.removeItem(LEGACY_PROGRESS_KEY);
    }
  } catch {
    // Ignore
  }
}

export function savePillarResult(result: PillarEvaluationResult): void {
  try {
    const key = storagePillarKey(result.pillarId);
    localStorage.setItem(
      `${RESULT_PREFIX}${key}`,
      JSON.stringify(result)
    );
    localStorage.setItem(
      `${RESULT_PREFIX}${key}_${result.depth}`,
      JSON.stringify(result)
    );
  } catch {
    // Ignore
  }
}

export function loadPillarResultByDepth(
  pillarId: PillarId,
  depth: TestDepth
): PillarEvaluationResult | null {
  try {
    if (pillarId === 'religion' || pillarId === 'art') {
      localStorage.removeItem(`${RESULT_PREFIX}${pillarId}_${depth}`);
    }
    const key = `${RESULT_PREFIX}${storagePillarKey(pillarId)}_${depth}`;
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (isCompatibleResult(pillarId, parsed)) {
        return parsed;
      }
      localStorage.removeItem(key);
    }
    // Fallback: if latest result matches requested depth, return it
    const latest = loadPillarResult(pillarId);
    if (latest && latest.depth === depth) {
      return latest;
    }
  } catch {
    // Ignore
  }
  return null;
}

export function loadAllResultsByDepth(): Partial<
  Record<PillarId, Partial<Record<TestDepth, PillarEvaluationResult>>>
> {
  const out: Partial<
    Record<PillarId, Partial<Record<TestDepth, PillarEvaluationResult>>>
  > = {};
  const pillars: PillarId[] = ['philosophy', 'politics', 'religion', 'art'];
  const depths: TestDepth[] = ['essential', 'deep', 'exhaustive'];
  for (const p of pillars) {
    const map: Partial<Record<TestDepth, PillarEvaluationResult>> = {};
    for (const d of depths) {
      const r = loadPillarResultByDepth(p, d);
      if (r) map[d] = r;
    }
    if (Object.keys(map).length > 0) {
      out[p] = map;
    }
  }
  return out;
}

export function loadPillarResult(pillarId: PillarId): PillarEvaluationResult | null {
  try {
    if (pillarId === 'religion' || pillarId === 'art') {
      localStorage.removeItem(`${RESULT_PREFIX}${pillarId}`);
    }
    if (pillarId === 'politics') {
      // Legacy v1 politics result (7 axes, cosine) is incompatible with the 9-axis test
      localStorage.removeItem(LEGACY_RESULT_KEY);
    }
    const key = `${RESULT_PREFIX}${storagePillarKey(pillarId)}`;
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (isCompatibleResult(pillarId, parsed)) {
        return parsed;
      }
      localStorage.removeItem(key);
    }
  } catch {
    // Ignore
  }
  return null;
}

export function loadAllResults(): Partial<Record<PillarId, PillarEvaluationResult>> {
  const out: Partial<Record<PillarId, PillarEvaluationResult>> = {};
  const pillars: PillarId[] = ['philosophy', 'politics', 'religion', 'art'];
  for (const p of pillars) {
    const r = loadPillarResult(p);
    if (r) out[p] = r;
  }
  return out;
}

export function loadAllProgress(): Partial<Record<PillarId, SavedProgress>> {
  const out: Partial<Record<PillarId, SavedProgress>> = {};
  const pillars: PillarId[] = ['philosophy', 'politics', 'religion', 'art'];
  for (const p of pillars) {
    const prog = loadPillarProgress(p);
    if (prog) out[p] = prog;
  }
  return out;
}

export function clearPillarData(pillarId: PillarId): void {
  const depths: TestDepth[] = ['essential', 'deep', 'exhaustive'];
  clearPillarProgress(pillarId);
  try {
    const key = storagePillarKey(pillarId);
    localStorage.removeItem(`${RESULT_PREFIX}${key}`);
    localStorage.removeItem(`${RESULT_PREFIX}${pillarId}`);
    for (const d of depths) {
      localStorage.removeItem(`${RESULT_PREFIX}${key}_${d}`);
      localStorage.removeItem(`${RESULT_PREFIX}${pillarId}_${d}`);
    }
    if (pillarId === 'politics') {
      localStorage.removeItem(LEGACY_RESULT_KEY);
    }
  } catch {
    // Ignore
  }
}

export function clearAllPillarData(): void {
  const pillars: PillarId[] = ['philosophy', 'politics', 'religion', 'art'];
  for (const p of pillars) {
    clearPillarData(p);
  }
}

export function getSavedTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // Ignore
  }
  return 'light';
}

export function persistTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}
