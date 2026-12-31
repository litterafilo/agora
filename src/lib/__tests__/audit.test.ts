import { describe, expect, it } from 'vitest';
import { PILLAR_MAP, PILLARS } from '../../data/pillars';
import {
  computeAffinity,
  computeProfileFromAnswers,
  evaluatePillar,
  getDepthMeta,
  getQuestionsForDepth,
  IMPORTANCE_MULTIPLIER,
} from '../scoring';
import { analyzeWorldviewSynthesis } from '../synthesis';
import { isCompatibleProgress, isCompatibleResult } from '../../utils/storage';
import { PillarId, UserAnswer } from '../../types/worldview';

describe('Full Audit across all 4 pillars & all 32 axes', () => {
  it('verifies 60 questions, 20/40/60 depths, 3 shuffled options (-1,0,+1) on all 4 pillars', () => {
    for (const pillar of PILLARS) {
      expect(pillar.questions).toHaveLength(60);
      expect(getDepthMeta('essential', pillar.id).count).toBe(20);
      expect(getDepthMeta('deep', pillar.id).count).toBe(40);
      expect(getDepthMeta('exhaustive', pillar.id).count).toBe(60);

      expect(getQuestionsForDepth(pillar.questions, 'essential')).toHaveLength(20);
      expect(getQuestionsForDepth(pillar.questions, 'deep')).toHaveLength(40);
      expect(getQuestionsForDepth(pillar.questions, 'exhaustive')).toHaveLength(60);

      for (const q of pillar.questions) {
        expect(q.format).toBe('dilemma');
        if (q.format === 'dilemma') {
          expect(q.options).toHaveLength(3);
          expect(q.shuffleOptions).toBe(true);
          expect(q.options.find((o) => o.key === 'A')?.effects[q.primaryAxis]).toBe(-1);
          expect(q.options.find((o) => o.key === 'B')?.effects[q.primaryAxis]).toBe(0);
          expect(q.options.find((o) => o.key === 'C')?.effects[q.primaryAxis]).toBe(1);
        }
      }
    }
  });

  it('verifies expected per-axis question totals for Politics, Religion, and Art', () => {
    const countByAxis = (pillarId: PillarId) => {
      const counts: Record<string, number> = {};
      for (const q of PILLAR_MAP[pillarId].questions) {
        counts[q.primaryAxis] = (counts[q.primaryAxis] ?? 0) + 1;
      }
      return counts;
    };

    expect(countByAxis('politics')).toEqual({
      economy: 9,
      property: 6,
      authority: 10,
      territory: 5,
      culture: 7,
      sovereignty: 7,
      community: 5,
      legitimacy: 6,
      ecology: 5,
    });

    expect(countByAxis('religion')).toEqual({
      transcendence: 9,
      faithReason: 9,
      traditionMediation: 8,
      sacredCosmos: 9,
      salvationDestiny: 9,
      worldRelation: 8,
      religiousTruth: 8,
    });

    expect(countByAxis('art')).toEqual({
      form: 9,
      beauty: 9,
      purpose: 9,
      craft: 9,
      authorship: 8,
      temporality: 8,
      medium: 8,
    });
  });

  it('verifies -100, 0, +100, importance weighting, and axis independence for EVERY ONE of the 32 axes', () => {
    for (const pillar of PILLARS) {
      for (const axis of pillar.axes) {
        const axisQuestions = pillar.questions.filter((q) => q.primaryAxis === axis.id);
        expect(axisQuestions.length).toBeGreaterThanOrEqual(2);

        for (const [choice, expected] of [
          ['A', -100],
          ['B', 0],
          ['C', 100],
        ] as const) {
          const answers: Record<number, UserAnswer> = {};
          for (const q of pillar.questions) {
            if (q.primaryAxis === axis.id) {
              answers[q.id] = { questionId: q.id, value: choice, importance: 'normal' };
            } else {
              answers[q.id] = { questionId: q.id, value: 'B', importance: 'normal' };
            }
          }
          const { vector } = computeProfileFromAnswers(pillar.axes, pillar.questions, answers);
          expect(vector[axis.id]).toBe(expected);
          for (const other of pillar.axes) {
            if (other.id !== axis.id) {
              expect(vector[other.id]).toBe(0);
            }
          }
        }

        // Importance weighting check on this axis
        const q0 = axisQuestions[0];
        const q1 = axisQuestions[1];
        const weightedAnswers: Record<number, UserAnswer> = {
          [q0.id]: { questionId: q0.id, value: 'A', importance: 'fundamental' },
          [q1.id]: { questionId: q1.id, value: 'C', importance: 'low' },
        };
        const expectedScore = Math.round(
          ((-100 * IMPORTANCE_MULTIPLIER.fundamental + 100 * IMPORTANCE_MULTIPLIER.low) /
            (IMPORTANCE_MULTIPLIER.fundamental + IMPORTANCE_MULTIPLIER.low))
        );
        const { vector: wVec } = computeProfileFromAnswers(
          pillar.axes,
          pillar.questions,
          weightedAnswers
        );
        expect(wVec[axis.id]).toBe(expectedScore);
      }
    }
  });

  it('verifies no NaN on all-unanswered, single-axis-unanswered, and partial responses across all 4 pillars', () => {
    for (const pillar of PILLARS) {
      // All unanswered
      const emptyRes = evaluatePillar(pillar, 'exhaustive', pillar.questions, {});
      for (const a of emptyRes.axisAnalyses) {
        expect(Number.isNaN(a.score)).toBe(false);
        expect(Number.isNaN(a.salience)).toBe(false);
        expect(a.answeredCount).toBe(0);
      }
      for (const m of emptyRes.traditions) {
        expect(Number.isNaN(m.compositeScore)).toBe(false);
      }

      // Single axis unanswered, others answered A
      for (const targetAxis of pillar.axes) {
        const answers: Record<number, UserAnswer> = {};
        for (const q of pillar.questions) {
          if (q.primaryAxis !== targetAxis.id) {
            answers[q.id] = { questionId: q.id, value: 'A', importance: 'normal' };
          }
        }
        const partialRes = evaluatePillar(pillar, 'exhaustive', pillar.questions, answers);
        const missing = partialRes.axisAnalyses.find((a) => a.axis.id === targetAxis.id)!;
        expect(missing.answeredCount).toBe(0);
        expect(Number.isNaN(missing.score)).toBe(false);
        for (const m of partialRes.traditions) {
          expect(Number.isNaN(m.compositeScore)).toBe(false);
        }
      }
    }
  });

  it('verifies pure weighted Euclidean distance without cosine on all 4 pillars', () => {
    for (const pillar of PILLARS) {
      const target = pillar.traditions[0];
      const unitSalience = Object.fromEntries(pillar.axes.map((a) => [a.id, 1]));
      const match = computeAffinity(pillar.axes, target.vector, target, unitSalience);
      expect(match.compositeScore).toBe(100);
      expect(match.cosineSimilarity).toBe(0);
      expect(match.rawCosine).toBe(0);
    }
  });

  it('verifies cross-pillar synthesis across all 6 pairs, 4 triples, and the quadruple', () => {
    const sampleResults = Object.fromEntries(
      PILLARS.map((p) => {
        const answers: Record<number, UserAnswer> = {};
        for (const q of p.questions) {
          answers[q.id] = { questionId: q.id, value: 'A', importance: 'normal' };
        }
        return [p.id, evaluatePillar(p, 'exhaustive', p.questions, answers)];
      })
    ) as Record<PillarId, ReturnType<typeof evaluatePillar>>;

    const ids: PillarId[] = ['philosophy', 'politics', 'religion', 'art'];
    // 6 pairs
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const syn = analyzeWorldviewSynthesis({
          [ids[i]]: sampleResults[ids[i]],
          [ids[j]]: sampleResults[ids[j]],
        });
        expect(syn.completedPillars).toEqual([ids[i], ids[j]]);
        expect(syn.findings.length).toBeGreaterThanOrEqual(1);
        expect(syn.archetypeTitle.length).toBeGreaterThan(0);
      }
    }
    // 4 triples
    for (let omit = 0; omit < ids.length; omit++) {
      const sub: Partial<typeof sampleResults> = {};
      for (let i = 0; i < ids.length; i++) {
        if (i !== omit) sub[ids[i]] = sampleResults[ids[i]];
      }
      const syn = analyzeWorldviewSynthesis(sub);
      expect(syn.completedPillars).toHaveLength(3);
      expect(syn.findings.length).toBeGreaterThanOrEqual(1);
    }
    // 1 quadruple
    const fullSyn = analyzeWorldviewSynthesis(sampleResults);
    expect(fullSyn.completedPillars).toEqual(ids);
    expect(fullSyn.findings.length).toBeGreaterThanOrEqual(1);
  });

  it('requires >= 4 axes with data and excludes unanswered axes across ALL 4 pillars', () => {
    for (const pillar of PILLARS) {
      const twoAxes = new Set([pillar.axes[0].id, pillar.axes[1].id]);
      const partialAnswers: Record<number, UserAnswer> = {};
      for (const q of pillar.questions) {
        partialAnswers[q.id] = {
          questionId: q.id,
          value: twoAxes.has(q.primaryAxis) ? 'A' : null,
          importance: 'normal',
        };
      }
      const res = evaluatePillar(pillar, 'exhaustive', pillar.questions, partialAnswers);
      expect(res.traditions).toHaveLength(0);
      expect(res.thinkers).toHaveLength(0);
      expect(res.historicalFigures).toHaveLength(0);
      expect(res.syncreticInsights[0]).toContain('Datos insuficientes');

      // Single axis unanswered must be excluded from distance and synthesis
      const oneMissingAnswers: Record<number, UserAnswer> = {};
      const skippedAxis = pillar.axes[0].id;
      for (const q of pillar.questions) {
        oneMissingAnswers[q.id] = {
          questionId: q.id,
          value: q.primaryAxis === skippedAxis ? null : 'A',
          importance: 'normal',
        };
      }
      const partialOk = evaluatePillar(pillar, 'exhaustive', pillar.questions, oneMissingAnswers);
      const { vector, salienceMap, answeredByAxis } = computeProfileFromAnswers(
        pillar.axes,
        pillar.questions,
        oneMissingAnswers
      );
      const expected = computeAffinity(pillar.axes, vector, partialOk.traditions[0].item, salienceMap, {
        answeredByAxis,
      });
      expect(partialOk.traditions[0].compositeScore).toBe(expected.compositeScore);
    }
  });

  it('validates storage compatibility checks for Philosophy and Politics', () => {
    const validPhil = evaluatePillar(
      PILLAR_MAP.philosophy,
      'essential',
      getQuestionsForDepth(PILLAR_MAP.philosophy.questions, 'essential'),
      {}
    );
    expect(isCompatibleResult('philosophy', validPhil)).toBe(true);

    const old7AxisPhil = {
      ...validPhil,
      axisAnalyses: validPhil.axisAnalyses.slice(0, 7),
    };
    expect(isCompatibleResult('philosophy', old7AxisPhil)).toBe(false);

    expect(
      isCompatibleProgress('politics', {
        pillarId: 'politics',
        depth: 'essential',
        currentIndex: 1,
        answers: {},
        questionIds: Array.from({ length: 20 }, (_, i) => i + 1),
        updatedAt: new Date().toISOString(),
      })
    ).toBe(false);

    expect(
      isCompatibleProgress('philosophy', {
        pillarId: 'philosophy',
        depth: 'essential',
        currentIndex: 1,
        answers: { 1: { questionId: 1, value: 'A', importance: 'normal' } },
        questionIds: Array.from({ length: 20 }, (_, i) => i + 1),
        updatedAt: new Date().toISOString(),
      })
    ).toBe(true);

    expect(
      isCompatibleProgress('philosophy', {
        pillarId: 'philosophy',
        depth: 'essential',
        currentIndex: 1,
        answers: { 1: { questionId: 1, value: 2, importance: 'normal' } },
        questionIds: Array.from({ length: 30 }, (_, i) => i + 1),
        updatedAt: new Date().toISOString(),
      })
    ).toBe(false);
  });
});
