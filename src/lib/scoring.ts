import {
  AffinityMatch,
  AxisAnalysis,
  AxisDefinition,
  ImportanceWeight,
  PillarDataset,
  PillarEvaluationResult,
  Question,
  TestDepth,
  UserAnswer,
  Vector7D,
} from '../types/worldview';

export const IMPORTANCE_MULTIPLIER: Record<ImportanceWeight, number> = {
  low: 0.5,
  normal: 1.0,
  high: 1.5,
  fundamental: 2.2,
};

export function createZeroVector(axes: AxisDefinition[]): Vector7D {
  const vec: Vector7D = {};
  for (const axis of axes) {
    vec[axis.id] = 0;
  }
  return vec;
}

export function getQuestionsForDepth(
  allQuestions: Question[],
  depth: TestDepth
): Question[] {
  const filtered = allQuestions.filter((q) => q.depths.includes(depth));
  const byAxis = new Map<string, Question[]>();
  for (const q of filtered) {
    const arr = byAxis.get(q.primaryAxis) ?? [];
    arr.push(q);
    byAxis.set(q.primaryAxis, arr);
  }
  const axes = Array.from(byAxis.keys());
  const interleaved: Question[] = [];
  let added = true;
  let round = 0;
  while (added) {
    added = false;
    for (const axis of axes) {
      const list = byAxis.get(axis)!;
      if (round < list.length) {
        interleaved.push(list[round]);
        added = true;
      }
    }
    round++;
  }
  return interleaved;
}

function interleaveByAxis(list: Question[]): Question[] {
  const byAxis = new Map<string, Question[]>();
  for (const q of list) {
    const arr = byAxis.get(q.primaryAxis) ?? [];
    arr.push(q);
    byAxis.set(q.primaryAxis, arr);
  }
  const axes = Array.from(byAxis.keys());
  const out: Question[] = [];
  let added = true;
  let round = 0;
  while (added) {
    added = false;
    for (const axis of axes) {
      const bucket = byAxis.get(axis)!;
      if (round < bucket.length) {
        out.push(bucket[round]);
        added = true;
      }
    }
    round++;
  }
  return out;
}

/**
 * Builds the initial ordered question list for a test session.
 * When a pillar defines branched questions (e.g. Religion), universal routing
 * questions on the primary orientation axis are placed first.
 */
export function getInitialQuestionsForTest(
  pillar: PillarDataset,
  depth: TestDepth
): Question[] {
  const base = getQuestionsForDepth(pillar.questions, depth);
  const hasBranches = pillar.questions.some(
    (q) => q.branch && q.branch !== 'universal'
  );
  if (!hasBranches) return base;

  const firstAxisId = pillar.axes[0]?.id;
  const routing = base.filter(
    (q) => q.primaryAxis === firstAxisId && (q.branch ?? 'universal') === 'universal'
  );
  const routingIds = new Set(routing.map((q) => q.id));
  const rest = base.filter((q) => !routingIds.has(q.id));
  return [...routing, ...rest];
}

/**
 * Dynamically adapts upcoming unanswered questions based on the user's
 * emerging orientation (e.g. theist vs. non_theist in Religion), while keeping
 * all answered questions up to `currentIndex` locked in place.
 */
export function adaptQuestionQueue(
  pillar: PillarDataset,
  currentQueue: Question[],
  currentIndex: number,
  answers: Record<number, UserAnswer>,
  depth: TestDepth
): Question[] {
  const hasBranches = pillar.questions.some(
    (q) => q.branch && q.branch !== 'universal'
  );
  if (!hasBranches) return currentQueue;

  const locked = currentQueue.slice(0, currentIndex + 1);
  const remainingNeeded = currentQueue.length - locked.length;
  if (remainingNeeded <= 0) return currentQueue;

  const lockedIds = new Set(locked.map((q) => q.id));
  const firstAxisId = pillar.axes[0]?.id ?? 'transcendence';
  const { vector } = computeProfileFromAnswers(pillar.axes, locked, answers);
  const primaryScore = vector[firstAxisId] ?? 0;

  const preferredPolarity: 'neg' | 'pos' | null =
    primaryScore <= -15 ? 'neg' : primaryScore >= 15 ? 'pos' : null;

  const isNeg = (q: Question) => q.branch === 'theist' || q.branch === 'branch_neg';
  const isPos = (q: Question) => q.branch === 'non_theist' || q.branch === 'branch_pos';
  const isUniversal = (q: Question) => !q.branch || q.branch === 'universal';

  const pool = pillar.questions.filter((q) => !lockedIds.has(q.id));

  if (!preferredPolarity) {
    const inDepth = interleaveByAxis(pool.filter((q) => q.depths.includes(depth)));
    const fallback = interleaveByAxis(pool.filter((q) => !q.depths.includes(depth)));
    return [...locked, ...[...inDepth, ...fallback].slice(0, remainingNeeded)];
  }

  const matchesPreferred = preferredPolarity === 'neg' ? isNeg : isPos;
  const matchesOpposite = preferredPolarity === 'neg' ? isPos : isNeg;

  const branchInDepth = interleaveByAxis(
    pool.filter((q) => matchesPreferred(q) && q.depths.includes(depth))
  );
  const universalInDepth = interleaveByAxis(
    pool.filter((q) => isUniversal(q) && q.depths.includes(depth))
  );
  const branchOtherDepth = interleaveByAxis(
    pool.filter((q) => matchesPreferred(q) && !q.depths.includes(depth))
  );
  const universalOtherDepth = interleaveByAxis(
    pool.filter((q) => isUniversal(q) && !q.depths.includes(depth))
  );
  const oppositeBranch = interleaveByAxis(pool.filter((q) => matchesOpposite(q)));

  const prioritized = [
    ...interleaveByAxis([...branchInDepth, ...universalInDepth]),
    ...interleaveByAxis([...branchOtherDepth, ...universalOtherDepth]),
    ...oppositeBranch,
  ];

  return [...locked, ...prioritized.slice(0, remainingNeeded)];
}

export function getDepthMeta(depth: TestDepth, pillarId?: string) {
  const isNineAxis = pillarId === 'philosophy' || pillarId === 'politics';
  switch (depth) {
    case 'essential':
      return {
        id: 'essential' as const,
        title: 'Nivel Esencial',
        count: 20,
        duration: '4–6 min',
        subtitle: isNineAxis
          ? 'Orientación sintética sobre los nueve ejes fundamentales'
          : 'Diagnóstico sintético sobre los siete ejes fundamentales',
        description:
          'Cubre proporcionalmente los ejes mediante enunciados conceptuales clave y preguntas de alta discriminación.',
      };
    case 'deep':
      return {
        id: 'deep' as const,
        title: 'Nivel Profundo',
        count: 40,
        duration: '8–12 min',
        subtitle: 'Análisis detallado con dilemas éticos, conceptuales e institucionales',
        description:
          'Amplía el escrutinio hacia distinciones sutiles, corrientes intermedias y tensiones clásicas de cada tradición.',
      };
    case 'exhaustive':
      return {
        id: 'exhaustive' as const,
        title: 'Nivel Exhaustivo',
        count: 60,
        duration: '12–18 min',
        subtitle: 'Radiografía completa de sesenta preguntas y dilemas',
        description:
          'Evalúa el repertorio íntegro para captar matices sincréticos, terceras vías y afinidades históricas de alta precisión.',
      };
  }
}

export function computeProfileFromAnswers(
  axes: AxisDefinition[],
  questions: Question[],
  answersMap: Record<number, UserAnswer>
): {
  vector: Vector7D;
  salienceMap: Record<string, number>;
  answeredByAxis: Record<string, number>;
} {
  const axisIds = axes.map((a) => a.id);
  const rawSum = createZeroVector(axes);
  const maxPossible = createZeroVector(axes);
  const salienceSum = createZeroVector(axes);
  const salienceCount = createZeroVector(axes);

  for (const q of questions) {
    const ans = answersMap[q.id];
    if (!ans || ans.value === null || ans.value === undefined) continue;

    const wImp = IMPORTANCE_MULTIPLIER[ans.importance ?? 'normal'];
    salienceSum[q.primaryAxis] = (salienceSum[q.primaryAxis] ?? 0) + wImp;
    salienceCount[q.primaryAxis] = (salienceCount[q.primaryAxis] ?? 0) + 1;

    if (q.format === 'likert') {
      const numericVal = typeof ans.value === 'number' ? ans.value : 0;
      const factor = Math.max(-2, Math.min(2, numericVal)) / 2;

      for (const axisId of axisIds) {
        const w = q.weights[axisId];
        if (w !== undefined && w !== 0) {
          rawSum[axisId] += factor * w * wImp;
          maxPossible[axisId] += Math.abs(w) * wImp;
        }
      }
    } else {
      const selected = q.options.find((o) => o.key === ans.value);
      if (!selected) continue;

      for (const axisId of axisIds) {
        let maxPos = 0;
        let maxNeg = 0;
        for (const opt of q.options) {
          const eff = opt.effects[axisId] ?? 0;
          if (eff > maxPos) maxPos = eff;
          if (-eff > maxNeg) maxNeg = -eff;
        }
        const maxOptAbs = Math.max(maxPos, maxNeg);
        if (maxOptAbs === 0) continue;

        const chosenEff = selected.effects[axisId] ?? 0;
        rawSum[axisId] += chosenEff * wImp;

        if (chosenEff > 0) {
          maxPossible[axisId] += maxPos * wImp;
        } else if (chosenEff < 0) {
          maxPossible[axisId] += maxNeg * wImp;
        } else if (axisId === q.primaryAxis) {
          maxPossible[axisId] += maxOptAbs * wImp;
        } else {
          maxPossible[axisId] += 0.25 * maxOptAbs * wImp;
        }
      }
    }
  }

  const vector = createZeroVector(axes);
  const rawSalience = createZeroVector(axes);
  let salienceTotal = 0;

  for (const axisId of axisIds) {
    if (maxPossible[axisId] > 0) {
      const normalized = (rawSum[axisId] / maxPossible[axisId]) * 100;
      vector[axisId] = Math.round(Math.max(-100, Math.min(100, normalized)));
    } else {
      vector[axisId] = 0;
    }

    const avgSalience =
      salienceCount[axisId] > 0 ? salienceSum[axisId] / salienceCount[axisId] : 1.0;
    rawSalience[axisId] = avgSalience;
    salienceTotal += avgSalience;
  }

  const meanSalience = salienceTotal / axisIds.length || 1;
  const salienceMap: Record<string, number> = {};
  for (const axisId of axisIds) {
    salienceMap[axisId] = rawSalience[axisId] / meanSalience;
  }

  return {
    vector,
    salienceMap,
    answeredByAxis: salienceCount,
  };
}

export interface AffinityOptions {
  pureEuclidean?: boolean;
  useLegacyCosine?: boolean;
  answeredByAxis?: Record<string, number>;
}

export function computeAffinity<
  T extends { vector: Vector7D; axisWeights?: Record<string, number> }
>(
  axes: AxisDefinition[],
  userVector: Vector7D,
  target: T,
  salienceMap: Record<string, number>,
  options?: AffinityOptions
): AffinityMatch<T> {
  // Pure weighted Euclidean distance by default across all 4 pillars (no cosine).
  if (!options?.useLegacyCosine) {
    let weightedSqDiffSum = 0;
    let weightDenom = 0;

    for (const axis of axes) {
      if (options?.answeredByAxis && (options.answeredByAxis[axis.id] ?? 0) === 0) {
        continue;
      }
      const pe =
        target.axisWeights?.[axis.id] ??
        (axes.length === 9 && axis.id === 'aesthetics' ? 0.5 : 1);
      const pu = salienceMap[axis.id] ?? 1;
      const w = pe * pu;
      const u = userVector[axis.id] ?? 0;
      const v = target.vector[axis.id] ?? 0;

      weightedSqDiffSum += w * (u - v) * (u - v);
      weightDenom += w;
    }

    const distancia = weightDenom > 0 ? Math.sqrt(weightedSqDiffSum / weightDenom) : 200;
    const afinidad = weightDenom > 0 ? Math.max(0, 100 * (1 - distancia / 200)) : 0;
    const score = Number(afinidad.toFixed(1));

    return {
      item: target,
      compositeScore: score,
      cosineSimilarity: 0,
      euclideanProximity: score,
      rawCosine: 0,
    };
  }

  let dot = 0;
  let normU2 = 0;
  let normV2 = 0;
  let sqDiffSum = 0;
  let weightSum = 0;

  for (const axis of axes) {
    const w = salienceMap[axis.id] ?? 1;
    const u = userVector[axis.id] ?? 0;
    const v = target.vector[axis.id] ?? 0;

    dot += w * u * v;
    normU2 += w * u * u;
    normV2 += w * v * v;
    sqDiffSum += w * (u - v) * (u - v);
    weightSum += w;
  }

  const normU = Math.sqrt(normU2);
  const normV = Math.sqrt(normV2);
  const rawCosine = normU > 1e-6 && normV > 1e-6 ? dot / (normU * normV) : 0;
  const cosineSimilarity = ((rawCosine + 1) / 2) * 100;

  const weightedRmsDist = Math.sqrt(sqDiffSum / (weightSum || 1));
  const euclideanProximity = Math.max(0, (1 - weightedRmsDist / 200) * 100);

  const effectiveNorm = Math.sqrt(normU2 / (weightSum || 1));
  const cosWeight = Math.min(0.55, (effectiveNorm / 32) * 0.55);
  const eucWeight = 1 - cosWeight;

  const compositeScore = cosWeight * cosineSimilarity + eucWeight * euclideanProximity;

  return {
    item: target,
    compositeScore: Number(compositeScore.toFixed(1)),
    cosineSimilarity: Number(cosineSimilarity.toFixed(1)),
    euclideanProximity: Number(euclideanProximity.toFixed(1)),
    rawCosine: Number(rawCosine.toFixed(3)),
  };
}

export function rankMatches<T extends { vector: Vector7D }>(
  axes: AxisDefinition[],
  userVector: Vector7D,
  items: T[],
  salienceMap: Record<string, number>,
  options?: AffinityOptions
): AffinityMatch<T>[] {
  return items
    .map((item) => computeAffinity(axes, userVector, item, salienceMap, options))
    .sort((a, b) => b.compositeScore - a.compositeScore);
}

export function interpretAxisScore(axis: AxisDefinition, score: number): string {
  const abs = Math.abs(score);

  if (abs < 15) {
    if (axis.middlePole) {
      return `Posición intermedia o de síntesis próxima a ${axis.middlePole.label.toLowerCase()}.`;
    }
    return `Posición de equilibrio o síntesis pragmática entre ${axis.negativePole.shortLabel.toLowerCase()} y ${axis.positivePole.shortLabel.toLowerCase()}.`;
  }

  const intensity = abs >= 60 ? 'marcada' : abs >= 35 ? 'definida' : 'moderada';
  if (score < 0) {
    return `Inclinación ${intensity} hacia ${axis.negativePole.label.toLowerCase()}.`;
  }
  return `Inclinación ${intensity} hacia ${axis.positivePole.label.toLowerCase()}.`;
}

export function evaluatePillar(
  pillar: PillarDataset,
  depth: TestDepth,
  questions: Question[],
  answersMap: Record<number, UserAnswer>
): PillarEvaluationResult {
  const { vector, salienceMap, answeredByAxis } = computeProfileFromAnswers(
    pillar.axes,
    questions,
    answersMap
  );

  const axisAnalyses: AxisAnalysis[] = pillar.axes.map((axis) => {
    const answeredCount = answeredByAxis[axis.id] ?? 0;
    const score = vector[axis.id] ?? 0;
    return {
      axis,
      score,
      salience: Number((salienceMap[axis.id] ?? 1).toFixed(2)),
      answeredCount,
      interpretation:
        answeredCount === 0
          ? 'Sin datos suficientes en este eje.'
          : interpretAxisScore(axis, score),
    };
  });

  const axesWithDataCount = pillar.axes.filter(
    (axis) => (answeredByAxis[axis.id] ?? 0) > 0
  ).length;
  const insufficientData = axesWithDataCount < 4;

  const affinityOptions: AffinityOptions = {
    pureEuclidean: true,
    answeredByAxis,
  };

  return {
    pillarId: pillar.id,
    depth,
    completedAt: new Date().toISOString(),
    vector,
    axisAnalyses,
    traditions: insufficientData
      ? []
      : rankMatches(pillar.axes, vector, pillar.traditions, salienceMap, affinityOptions),
    thinkers: insufficientData
      ? []
      : rankMatches(pillar.axes, vector, pillar.thinkers, salienceMap, affinityOptions),
    historicalFigures: insufficientData
      ? []
      : rankMatches(
          pillar.axes,
          vector,
          pillar.historicalFigures,
          salienceMap,
          affinityOptions
        ),
    movements:
      pillar.movements && !insufficientData
        ? rankMatches(pillar.axes, vector, pillar.movements, salienceMap, affinityOptions)
        : undefined,
    syncreticInsights: pillar.generateInsights(vector, answeredByAxis),
  };
}
