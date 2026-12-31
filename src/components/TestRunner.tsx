import { useCallback, useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PILLAR_ACCENTS } from '../lib/accentTheme';
import { getDepthMeta } from '../lib/scoring';
import {
  ImportanceWeight,
  PillarDataset,
  Question,
  TestDepth,
  UserAnswer,
} from '../types/worldview';

interface TestRunnerProps {
  pillar: PillarDataset;
  depth: TestDepth;
  questions: Question[];
  currentIndex: number;
  answers: Record<number, UserAnswer>;
  onSelectAnswer: (questionId: number, value: number | 'A' | 'B' | 'C' | 'D' | null) => void;
  onChangeImportance: (questionId: number, importance: ImportanceWeight) => void;
  onNavigate: (newIndex: number) => void;
  onFinish: () => void;
}

const LIKERT_OPTIONS: {
  value: number;
  keyHint: string;
  alphaHint: string;
  label: string;
}[] = [
  { value: -2, keyHint: '1', alphaHint: 'A', label: 'Totalmente en desacuerdo' },
  { value: -1, keyHint: '2', alphaHint: 'B', label: 'En desacuerdo' },
  { value: 0, keyHint: '3', alphaHint: 'C', label: 'Neutral / Depende' },
  { value: 1, keyHint: '4', alphaHint: 'D', label: 'De acuerdo' },
  { value: 2, keyHint: '5', alphaHint: 'E', label: 'Totalmente de acuerdo' },
];

const IMPORTANCE_LEVELS: { id: ImportanceWeight; label: string }[] = [
  { id: 'low', label: 'Baja' },
  { id: 'normal', label: 'Normal' },
  { id: 'high', label: 'Alta' },
  { id: 'fundamental', label: 'Fundamental' },
];

export function TestRunner({
  pillar,
  depth,
  questions,
  currentIndex,
  answers,
  onSelectAnswer,
  onChangeImportance,
  onNavigate,
  onFinish,
}: TestRunnerProps) {
  const prefersReducedMotion = useReducedMotion();
  const advanceTimerRef = useRef<number | null>(null);
  const accent = PILLAR_ACCENTS[pillar.id];

  const question = questions[currentIndex];
  const total = questions.length;
  const currentAnswer = question ? answers[question.id] : undefined;
  const hasSelectedValue = currentAnswer !== undefined;
  const currentImportance: ImportanceWeight = currentAnswer?.importance ?? 'normal';
  const axisDef = question
    ? pillar.axes.find((a) => a.id === question.primaryAxis)
    : undefined;
  const depthMeta = getDepthMeta(depth, pillar.id);

  const displayedOptions = useMemo(() => {
    if (!question || question.format !== 'dilemma') return [];
    const opts = [...question.options];
    if (!question.shuffleOptions) return opts;
    // Deterministic Fisher-Yates shuffle per question ID so options are mixed on screen
    let seed = (question.id * 2654435761) >>> 0;
    for (let i = opts.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return opts;
  }, [question]);

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const progressPct = total > 0 ? Math.round(((currentIndex + 1) / total) * 100) : 0;

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const triggerAdvance = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
    }
    advanceTimerRef.current = window.setTimeout(() => {
      if (currentIndex < total - 1) {
        onNavigate(currentIndex + 1);
      } else {
        onFinish();
      }
    }, 230);
  }, [currentIndex, total, onNavigate, onFinish]);

  const handleAnswer = useCallback(
    (value: number | 'A' | 'B' | 'C' | 'D' | null) => {
      if (!question) return;
      onSelectAnswer(question.id, value);
      triggerAdvance();
    },
    [question, onSelectAnswer, triggerAdvance]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!question) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.closest('dialog[open]'))
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toUpperCase();

      if (question.format === 'likert') {
        const match = LIKERT_OPTIONS.find((o) => o.keyHint === key || o.alphaHint === key);
        if (match) {
          e.preventDefault();
          handleAnswer(match.value);
          return;
        }
      } else {
        const idxMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          A: 0,
          B: 1,
          C: 2,
          D: 3,
        };
        const optIdx = idxMap[key];
        const targetOpt = optIdx !== undefined ? displayedOptions[optIdx] : undefined;
        if (targetOpt) {
          e.preventDefault();
          handleAnswer(targetOpt.key);
          return;
        }
      }

      if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        if (currentIndex > 0) {
          e.preventDefault();
          if (advanceTimerRef.current !== null) window.clearTimeout(advanceTimerRef.current);
          onNavigate(currentIndex - 1);
        }
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (hasSelectedValue) {
          e.preventDefault();
          if (advanceTimerRef.current !== null) window.clearTimeout(advanceTimerRef.current);
          if (currentIndex < total - 1) {
            onNavigate(currentIndex + 1);
          } else {
            onFinish();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, displayedOptions, currentIndex, total, hasSelectedValue, handleAnswer, onNavigate, onFinish]);

  if (!question || !axisDef) return null;

  const isLast = currentIndex === total - 1;
  const allAnswered = answeredCount === total;

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col px-5 pb-14 pt-6 sm:px-8 sm:pt-10">
      <div className="mb-8">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-graphite-muted dark:text-[#A09D95]">
          <div className="flex items-center gap-2.5">
            <span className={`font-medium ${accent.text}`}>{pillar.title}</span>
            <span className="text-ivory-border dark:text-charcoal-border">·</span>
            <span className="font-mono font-medium text-graphite tabular-nums dark:text-[#F2EFE9]">
              {currentIndex + 1} / {total}
            </span>
            <span className="hidden text-ivory-border dark:text-charcoal-border sm:inline">|</span>
            <span className="hidden sm:inline">{depthMeta.title}</span>
          </div>
          <span className="font-mono tabular-nums">
            {answeredCount} respondidas ({progressPct}%)
          </span>
        </div>

        <div className="h-[2px] w-full overflow-hidden rounded-full bg-ivory-border dark:bg-charcoal-border">
          <div
            className={`h-full transition-all duration-300 ease-out ${accent.barPositive}`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.article
            key={`${pillar.id}-${question.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-7"
          >
            <h1 className="font-serif text-[1.4rem] font-normal leading-[1.4] tracking-[-0.01em] text-graphite dark:text-[#F2EFE9] sm:text-[1.72rem]">
              {question.prompt}
            </h1>

            {question.format === 'likert' ? (
              <div className="space-y-2.5" role="radiogroup" aria-label="Grado de acuerdo">
                {LIKERT_OPTIONS.map((opt) => {
                  const selected = currentAnswer?.value === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleAnswer(opt.value)}
                      className={`group flex w-full items-center justify-between gap-4 rounded-lg border px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 ${accent.ring} ${
                        selected
                          ? `${accent.border} ${accent.bgSoft} text-graphite dark:text-[#F2EFE9]`
                          : 'border-ivory-border bg-ivory hover:bg-ivory-soft dark:border-charcoal-border dark:bg-charcoal-surface/50 dark:hover:bg-charcoal-surface'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-xs transition-colors ${
                            selected
                              ? `${accent.border} ${accent.barPositive} text-ivory dark:text-charcoal`
                              : 'border-ivory-border bg-ivory-soft text-graphite-muted dark:border-charcoal-border dark:bg-charcoal dark:text-[#A09D95]'
                          }`}
                        >
                          {opt.keyHint}
                        </span>
                        <span className="text-sm font-medium sm:text-[0.95rem]">{opt.label}</span>
                      </div>
                      {selected && <Check className={`h-4 w-4 shrink-0 ${accent.text}`} />}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3" role="radiogroup" aria-label="Opciones del dilema">
                {displayedOptions.map((opt, idx) => {
                  const selected = currentAnswer?.value === opt.key;
                  const displayKey = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleAnswer(opt.key)}
                      className={`group flex w-full items-start justify-between gap-4 rounded-lg border px-4 py-4 text-left transition-all focus:outline-none focus-visible:ring-2 ${accent.ring} ${
                        selected
                          ? `${accent.border} ${accent.bgSoft} text-graphite dark:text-[#F2EFE9]`
                          : 'border-ivory-border bg-ivory hover:bg-ivory-soft dark:border-charcoal-border dark:bg-charcoal-surface/50 dark:hover:bg-charcoal-surface'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-xs transition-colors ${
                            selected
                              ? `${accent.border} ${accent.barPositive} text-ivory dark:text-charcoal`
                              : 'border-ivory-border bg-ivory-soft text-graphite-muted dark:border-charcoal-border dark:bg-charcoal dark:text-[#A09D95]'
                          }`}
                        >
                          {displayKey}
                        </span>
                        <span className="text-sm leading-relaxed sm:text-[0.95rem]">
                          {opt.label}
                        </span>
                      </div>
                      {selected && <Check className={`mt-1 h-4 w-4 shrink-0 ${accent.text}`} />}
                    </button>
                  );
                })}

                <button
                  type="button"
                  role="radio"
                  aria-checked={currentAnswer !== undefined && currentAnswer.value === null}
                  onClick={() => handleAnswer(null)}
                  className={`flex w-full items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left text-sm transition-all focus:outline-none focus-visible:ring-2 ${accent.ring} ${
                    currentAnswer !== undefined && currentAnswer.value === null
                      ? `${accent.border} ${accent.bgSoft} font-medium text-graphite dark:text-[#F2EFE9]`
                      : 'border-dashed border-ivory-border bg-ivory/60 text-graphite-muted hover:bg-ivory-soft hover:text-graphite dark:border-charcoal-border dark:bg-charcoal-surface/30 dark:text-[#A09D95] dark:hover:bg-charcoal-surface dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  <span>No lo sé</span>
                  {currentAnswer !== undefined && currentAnswer.value === null && (
                    <Check className={`h-4 w-4 shrink-0 ${accent.text}`} />
                  )}
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory-border/80 pt-5 dark:border-charcoal-border/80">
              <span className="text-xs text-graphite-muted dark:text-[#A09D95]">
                Peso o importancia de este tema para ti:
              </span>
              <div className="inline-flex rounded-md border border-ivory-border bg-ivory-soft p-0.5 dark:border-charcoal-border dark:bg-charcoal-surface">
                {IMPORTANCE_LEVELS.map((lvl) => {
                  const active = currentImportance === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => onChangeImportance(question.id, lvl.id)}
                      className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-ivory text-graphite shadow-sm dark:bg-charcoal dark:text-[#F2EFE9]'
                          : 'text-graphite-muted hover:text-graphite dark:text-[#A09D95] dark:hover:text-[#F2EFE9]'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ivory-border pt-5 dark:border-charcoal-border">
        <button
          type="button"
          onClick={() => {
            if (advanceTimerRef.current !== null) window.clearTimeout(advanceTimerRef.current);
            if (currentIndex > 0) onNavigate(currentIndex - 1);
          }}
          disabled={currentIndex === 0}
          className="inline-flex items-center gap-1.5 rounded-md border border-ivory-border px-3.5 py-2 text-xs font-medium text-graphite transition-colors hover:bg-ivory-soft disabled:cursor-not-allowed disabled:opacity-40 dark:border-charcoal-border dark:text-[#F2EFE9] dark:hover:bg-charcoal-surface"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Retroceder</span>
        </button>

        <span className="hidden text-[11px] text-graphite-muted dark:text-[#A09D95] sm:inline">
          Atajos:{' '}
          <kbd className="rounded border border-ivory-border px-1 py-0.5 font-mono text-[10px] dark:border-charcoal-border">
            {question.format === 'likert' ? '1–5 / A–E' : 'A–D / 1–4'}
          </kbd>{' '}
          responder ·{' '}
          <kbd className="rounded border border-ivory-border px-1 py-0.5 font-mono text-[10px] dark:border-charcoal-border">
            ←
          </kbd>{' '}
          retroceder
        </span>

        <div className="flex items-center gap-2">
          {!isLast && hasSelectedValue && (
            <button
              type="button"
              onClick={() => {
                if (advanceTimerRef.current !== null) window.clearTimeout(advanceTimerRef.current);
                onNavigate(currentIndex + 1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium transition-colors ${accent.bgSolid}`}
            >
              <span>Siguiente</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}

          {(isLast || allAnswered) && answeredCount > 0 && (
            <button
              type="button"
              onClick={onFinish}
              disabled={!allAnswered}
              title={
                allAnswered
                  ? 'Calcular perfil'
                  : `Responde las ${total - answeredCount} preguntas pendientes para finalizar`
              }
              className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${accent.bgSolid}`}
            >
              <span>{allAnswered ? 'Ver resultados' : `Faltan ${total - answeredCount}`}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </footer>
    </main>
  );
}
