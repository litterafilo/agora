import { describe, expect, it } from 'vitest';
import { PILLAR_MAP, PILLARS } from '../../data/pillars';
import {
  computeAffinity,
  computeProfileFromAnswers,
  evaluatePillar,
  getInitialQuestionsForTest,
  getQuestionsForDepth,
} from '../scoring';
import { analyzeWorldviewSynthesis } from '../synthesis';
import { PillarId, UserAnswer, Vector7D } from '../../types/worldview';

describe('Four-pillar architecture & strict ordering', () => {
  it('orders pillars strictly as 1. Filosófico, 2. Político, 3. Religioso, 4. Artístico with concise axis names (up to 2 words)', () => {
    expect(PILLARS.map((p) => p.id)).toEqual(['philosophy', 'politics', 'religion', 'art']);
    expect(PILLARS.map((p) => p.order)).toEqual([1, 2, 3, 4]);
    for (const pillar of PILLARS) {
      for (const axis of pillar.axes) {
        const wordCount = axis.name.trim().split(/\s+/).length;
        const shortWordCount = axis.shortName.trim().split(/\s+/).length;
        expect(wordCount).toBeLessThanOrEqual(2);
        expect(shortWordCount).toBeLessThanOrEqual(2);
      }
    }
  });

  it('has 60 questions (20/40/60) across all four pillars (9 axes for Philosophy/Politics, 7 for Religion/Art)', () => {
    for (const pillar of PILLARS) {
      const isNineAxis = pillar.id === 'philosophy' || pillar.id === 'politics';
      expect(pillar.axes).toHaveLength(isNineAxis ? 9 : 7);
      expect(pillar.questions).toHaveLength(60);

      const ids = new Set(pillar.questions.map((q) => q.id));
      expect(ids.size).toBe(60);

      const ess = getQuestionsForDepth(pillar.questions, 'essential');
      const deep = getQuestionsForDepth(pillar.questions, 'deep');
      const exh = getQuestionsForDepth(pillar.questions, 'exhaustive');

      expect(ess).toHaveLength(20);
      expect(deep).toHaveLength(40);
      expect(exh).toHaveLength(60);
    }
  });

  it('meets minimum database sizes for Philosophy and Religion canons', () => {
    const phil = PILLAR_MAP.philosophy;
    expect(phil.traditions.length).toBeGreaterThanOrEqual(20);
    expect(phil.thinkers.length).toBeGreaterThanOrEqual(40);
    expect(phil.historicalFigures.length).toBeGreaterThanOrEqual(25);

    const pol = PILLAR_MAP.politics;
    expect(pol.traditions.length).toBeGreaterThanOrEqual(20);
    expect(pol.thinkers.length).toBeGreaterThanOrEqual(30);
    expect(pol.historicalFigures.length).toBeGreaterThanOrEqual(20);
    expect((pol.movements ?? []).length).toBeGreaterThanOrEqual(20);

    const rel = PILLAR_MAP.religion;
    expect(rel.traditions.length).toBeGreaterThanOrEqual(20);
    expect(rel.thinkers.length).toBeGreaterThanOrEqual(40);
    expect(rel.historicalFigures.length).toBeGreaterThanOrEqual(25);

    const art = PILLAR_MAP.art;
    expect(art.traditions.length).toBeGreaterThanOrEqual(20);
    expect(art.thinkers.length).toBeGreaterThanOrEqual(40);
    expect(art.historicalFigures.length).toBeGreaterThanOrEqual(25);
  });
});

function simulateAnswers(
  pillarId: PillarId,
  targetVector: Vector7D,
  depth: 'essential' | 'deep' | 'exhaustive'
) {
  const pillar = PILLAR_MAP[pillarId];
  const questions = getQuestionsForDepth(pillar.questions, depth);
  const answers: Record<number, UserAnswer> = {};

  for (const q of questions) {
    if (q.format === 'likert') {
      let dot = 0;
      for (const axis of pillar.axes) {
        dot += (q.weights[axis.id] ?? 0) * (targetVector[axis.id] ?? 0);
      }
      const val = dot > 65 ? 2 : dot > 25 ? 1 : dot < -65 ? -2 : dot < -25 ? -1 : 0;
      answers[q.id] = { questionId: q.id, value: val, importance: 'normal' };
    } else {
      let bestKey: 'A' | 'B' | 'C' | 'D' = 'A';
      let bestScore = Infinity;
      for (const opt of q.options) {
        // Pick the option whose target direction minimizes distance on touched axes
        let err = 0;
        for (const axis of pillar.axes) {
          const eff = opt.effects[axis.id] ?? 0;
          const targetNorm = (targetVector[axis.id] ?? 0) / 100;
          const weight = axis.id === q.primaryAxis ? 2.0 : 0.6;
          err += weight * (eff - targetNorm) * (eff - targetNorm);
        }
        if (err < bestScore) {
          bestScore = err;
          bestKey = opt.key;
        }
      }
      answers[q.id] = { questionId: q.id, value: bestKey, importance: 'normal' };
    }
  }

  return evaluatePillar(pillar, depth, questions, answers);
}

describe('Shared scoring engine across all 3 pillars', () => {
  it('ranks each of the 23 Philosophy schools #1 with 100% affinity when given its exact vector', () => {
    const phil = PILLAR_MAP.philosophy;
    expect(phil.traditions).toHaveLength(23);
    const unitSalience = Object.fromEntries(phil.axes.map((a) => [a.id, 1]));

    for (const school of phil.traditions) {
      const ranked = phil.traditions
        .map((t) => computeAffinity(phil.axes, school.vector, t, unitSalience))
        .sort((a, b) => b.compositeScore - a.compositeScore);
      expect(ranked[0].item.id).toBe(school.id);
      expect(ranked[0].compositeScore).toBe(100);
    }

    const thomism = phil.traditions.find((t) => t.id === 'aristotelian-thomism')!;
    const nihilism = phil.traditions.find((t) => t.id === 'active-nihilism')!;
    const opposite = computeAffinity(phil.axes, thomism.vector, nihilism, unitSalience);
    expect(opposite.compositeScore).toBeLessThan(20);
  });

  it('accurately identifies Philosophy Stoicism profile and produces antithesis', () => {
    const stoic = PILLAR_MAP.philosophy.traditions.find((t) => t.id === 'stoicism')!;
    const result = simulateAnswers('philosophy', stoic.vector, 'exhaustive');

    expect(result.traditions.slice(0, 3).map((m) => m.item.id)).toContain('stoicism');
    const last = result.traditions[result.traditions.length - 1];
    expect(last.compositeScore).toBeLessThan(result.traditions[0].compositeScore);
  });

  it('ranks each of the 27 Politics ideologies #1 with 100% affinity when given its exact vector', () => {
    const pol = PILLAR_MAP.politics;
    expect(pol.traditions).toHaveLength(27);
    const unitSalience = Object.fromEntries(pol.axes.map((a) => [a.id, 1]));

    for (const ideology of pol.traditions) {
      const ranked = pol.traditions
        .map((t) => computeAffinity(pol.axes, ideology.vector, t, unitSalience))
        .sort((a, b) => b.compositeScore - a.compositeScore);
      expect(ranked[0].item.id).toBe(ideology.id);
      expect(ranked[0].compositeScore).toBe(100);
    }
  });

  it('accurately identifies Politics Distributism profile', () => {
    const dist = PILLAR_MAP.politics.traditions.find((t) => t.id === 'distributism')!;
    const result = simulateAnswers('politics', dist.vector, 'exhaustive');
    expect(result.traditions.slice(0, 2).map((m) => m.item.id)).toContain('distributism');
  });

  it('accurately identifies Religion Perennial Sophia / Advaita / Traditional Catholicism profiles', () => {
    const cath = PILLAR_MAP.religion.traditions.find(
      (t) => t.id === 'traditional-catholicism'
    )!;
    const cathResult = simulateAnswers('religion', cath.vector, 'exhaustive');
    expect(cathResult.traditions.slice(0, 2).map((m) => m.item.id)).toContain(
      'traditional-catholicism'
    );

    const sophia = PILLAR_MAP.religion.traditions.find((t) => t.id === 'perennial-sophia')!;
    const sophiaResult = simulateAnswers('religion', sophia.vector, 'exhaustive');
    expect(sophiaResult.traditions.slice(0, 2).map((m) => m.item.id)).toContain(
      'perennial-sophia'
    );
  });

  it('accurately identifies Art Classical Greco-Roman and Conceptualism profiles', () => {
    const classic = PILLAR_MAP.art.traditions.find((t) => t.id === 'classical-greco-roman')!;
    const classicRes = simulateAnswers('art', classic.vector, 'exhaustive');
    expect(classicRes.traditions.slice(0, 2).map((m) => m.item.id)).toContain(
      'classical-greco-roman'
    );

    const conceptual = PILLAR_MAP.art.traditions.find((t) => t.id === 'duchampian-conceptualism')!;
    const conceptualRes = simulateAnswers('art', conceptual.vector, 'exhaustive');
    expect(conceptualRes.traditions.slice(0, 2).map((m) => m.item.id)).toContain(
      'duchampian-conceptualism'
    );
  });

  it('ignores null-value answers and generates cross-pillar Worldview Synthesis', () => {
    const rel = PILLAR_MAP.religion;
    const questions = getQuestionsForDepth(rel.questions, 'essential');
    const { vector } = computeProfileFromAnswers(rel.axes, questions, {
      [questions[0].id]: {
        questionId: questions[0].id,
        value: null,
        importance: 'fundamental',
      },
    });
    for (const axis of rel.axes) {
      expect(vector[axis.id]).toBe(0);
    }

    const philRes = simulateAnswers(
      'philosophy',
      PILLAR_MAP.philosophy.traditions.find((t) => t.id === 'aristotelian-thomism')!.vector,
      'essential'
    );
    const polRes = simulateAnswers(
      'politics',
      PILLAR_MAP.politics.traditions.find((t) => t.id === 'distributism')!.vector,
      'essential'
    );
    const relRes = simulateAnswers(
      'religion',
      PILLAR_MAP.religion.traditions.find((t) => t.id === 'traditional-catholicism')!.vector,
      'essential'
    );

    const synthesis = analyzeWorldviewSynthesis({
      philosophy: philRes,
      politics: polRes,
      religion: relRes,
    });
    expect(synthesis.completedPillars).toEqual(['philosophy', 'politics', 'religion']);
    expect(synthesis.findings.length).toBeGreaterThanOrEqual(2);
    expect(synthesis.findings.some((f) => f.kind === 'harmony')).toBe(true);
  });

  it('does not branch Religion questions and excludes unanswered axes from Religion scoring', () => {
    const rel = PILLAR_MAP.religion;
    const relInit = getInitialQuestionsForTest(rel, 'essential');
    expect(relInit).toHaveLength(20);
    expect(rel.questions.some((q) => Boolean(q.branch))).toBe(false);

    // Answer only transcendence with 'A' (-100), leave remaining axes as "No lo sé" (null)
    const answers: Record<number, UserAnswer> = {};
    for (const q of relInit) {
      answers[q.id] = {
        questionId: q.id,
        value: q.primaryAxis === 'transcendence' ? 'A' : null,
        importance: 'normal',
      };
    }
    const result = evaluatePillar(rel, 'essential', relInit, answers);
    const transAnalysis = result.axisAnalyses.find((a) => a.axis.id === 'transcendence')!;
    const faithAnalysis = result.axisAnalyses.find((a) => a.axis.id === 'faithReason')!;
    expect(transAnalysis.score).toBe(-100);
    expect(transAnalysis.answeredCount).toBeGreaterThan(0);
    expect(faithAnalysis.answeredCount).toBe(0);
    expect(faithAnalysis.interpretation).toContain('Sin datos');
  });

  it('returns no affinities in Art when fewer than 4 axes have answers', () => {
    const art = PILLAR_MAP.art;
    const answers: Record<number, UserAnswer> = {};
    for (const q of art.questions) {
      answers[q.id] = { questionId: q.id, value: null, importance: 'normal' };
    }
    const emptyResult = evaluatePillar(art, 'exhaustive', art.questions, answers);
    expect(emptyResult.traditions).toHaveLength(0);
    expect(emptyResult.thinkers).toHaveLength(0);
    expect(emptyResult.historicalFigures).toHaveLength(0);
    expect(emptyResult.axisAnalyses.every((a) => a.answeredCount === 0)).toBe(true);
  });
});
