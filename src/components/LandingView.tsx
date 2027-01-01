import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getDepthMeta } from '../lib/scoring';
import {
  PillarDataset,
  PillarEvaluationResult,
  PillarId,
  TestDepth,
} from '../types/worldview';
import { SavedProgress } from '../utils/storage';

interface LandingViewProps {
  pillars: PillarDataset[];
  savedProgressByPillar: Partial<Record<PillarId, SavedProgress>>;
  resultsByPillar: Partial<Record<PillarId, PillarEvaluationResult>>;
  resultsByPillarAndDepth: Partial<
    Record<PillarId, Partial<Record<TestDepth, PillarEvaluationResult>>>
  >;
  onStartTest: (pillarId: PillarId, depth: TestDepth) => void;
  onResumeProgress: (pillarId: PillarId) => void;
  onDiscardProgress: (pillarId: PillarId) => void;
  onClearPillarData?: (pillarId: PillarId) => void;
  onClearAllData?: () => void;
  onViewResult: (pillarId: PillarId, depth?: TestDepth) => void;
  onOpenSynthesis: () => void;
}

const DEPTHS: TestDepth[] = ['essential', 'deep', 'exhaustive'];
const ROMAN_NUMERALS: Record<1 | 2 | 3 | 4, string> = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };

const CONCISE_SUMMARIES: Record<PillarId, string> = {
  philosophy: 'Realidad, verdad, ética, conciencia libre, cosmos y belleza.',
  politics: 'Economía, autoridad del Estado, cultura, fronteras, comunidad y voto.',
  religion: 'Dios y lo sagrado, fe y razón, ritos, destino final y pluralismo.',
  art: 'Forma o ruptura, belleza o provocación, oficio, autoría y medios.',
};

const ARCH_STYLES: Record<
  PillarId,
  {
    surface: string;
    buttonText: string;
    segmentActive: string;
  }
> = {
  philosophy: {
    surface: 'bg-[#6E5028] dark:bg-[#5E4320]',
    buttonText: 'text-[#6E5028]',
    segmentActive: 'bg-[#C49B66]',
  },
  politics: {
    surface: 'bg-[#1F3B4D] dark:bg-[#19303F]',
    buttonText: 'text-[#1F3B4D]',
    segmentActive: 'bg-[#7FA1B8]',
  },
  religion: {
    surface: 'bg-[#61232C] dark:bg-[#521C24]',
    buttonText: 'text-[#61232C]',
    segmentActive: 'bg-[#C47D84]',
  },
  art: {
    surface: 'bg-[#2D4A3E] dark:bg-[#233B31]',
    buttonText: 'text-[#2D4A3E]',
    segmentActive: 'bg-[#7DA392]',
  },
};

const DURATION_SHORT: Record<TestDepth, string> = {
  essential: 'unos 5 min',
  deep: 'unos 10 min',
  exhaustive: 'unos 15 min',
};

const DEPTH_SHORT_NAME: Record<TestDepth, string> = {
  essential: 'Esencial (20)',
  deep: 'Profundo (40)',
  exhaustive: 'Exhaustivo (60)',
};

export function LandingView({
  pillars,
  savedProgressByPillar,
  resultsByPillar,
  resultsByPillarAndDepth,
  onStartTest,
  onResumeProgress,
  onDiscardProgress,
  onClearPillarData,
  onClearAllData,
  onViewResult,
  onOpenSynthesis,
}: LandingViewProps) {
  const [selectedDepth, setSelectedDepth] = useState<TestDepth>('essential');
  const depthMeta = getDepthMeta(selectedDepth);
  const completedCount = pillars.filter((p) => Boolean(resultsByPillar[p.id])).length;

  return (
    <div className="relative isolate flex-1 overflow-x-clip">
      {/* Classical travertine architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src="./bg-agora-classical.jpg"
          alt=""
          decoding="async"
          className="h-full w-full object-cover object-right opacity-55 dark:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/90 via-ivory/70 to-ivory/40 dark:from-charcoal/95 dark:via-charcoal/80 dark:to-charcoal/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/40 via-transparent to-ivory/90 dark:from-charcoal/50 dark:via-transparent dark:to-charcoal/95" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-10 pt-8 sm:px-8 sm:pt-11">
        {/* Hero Title + Unified Depth Selector */}
        <section className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <a
              href="https://www.instagram.com/litterafilo/"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-2.5 inline-flex items-center gap-2 text-xs font-medium text-graphite-muted transition-colors hover:text-graphite dark:text-[#A09D95] dark:hover:text-[#F2EFE9]"
            >
              <img
                src="./logo-litterafilo-light.png"
                alt="Litteráfilo"
                className="h-5 w-5 shrink-0 object-contain dark:hidden"
              />
              <img
                src="./logo-litterafilo.webp"
                alt="Litteráfilo"
                className="hidden h-5 w-5 shrink-0 object-contain dark:block"
              />
              <span>
                Creado por{' '}
                <strong className="font-semibold text-graphite dark:text-[#F2EFE9]">
                  Litteráfilo
                </strong>
              </span>
            </a>
            <h1 className="max-w-lg font-serif text-[2.25rem] font-normal leading-[1.08] tracking-[-0.02em] text-graphite dark:text-[#F2EFE9] sm:text-[3.1rem]">
              Descubre tu mapa del pensamiento
            </h1>
          </div>

          <div
            role="group"
            aria-label="Extensión del test"
            className="grid w-full grid-cols-3 rounded-full border border-graphite/20 bg-ivory/85 p-1 dark:border-white/20 dark:bg-charcoal-surface/90 lg:inline-grid lg:w-auto lg:auto-cols-auto lg:grid-flow-col lg:grid-cols-none"
          >
            {DEPTHS.map((d) => {
              const m = getDepthMeta(d);
              const active = selectedDepth === d;
              const label =
                d === 'essential'
                  ? `Esencial · ${m.count}`
                  : d === 'deep'
                    ? `Profundo · ${m.count}`
                    : `Exhaustivo · ${m.count}`;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDepth(d)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-center text-[11px] font-medium transition-colors sm:px-4 sm:text-xs ${
                    active
                      ? 'bg-graphite text-ivory dark:bg-[#F2EFE9] dark:text-charcoal'
                      : 'text-graphite/75 hover:text-graphite dark:text-[#B9B5AC] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Four Architectural Arch Cards: 1. Filosófico | 2. Político | 3. Religioso | 4. Artístico */}
        <section
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-4"
          aria-label="Los cuatro pilares de evaluación"
        >
          {pillars.map((pillar) => {
            const style = ARCH_STYLES[pillar.id];
            const progress = savedProgressByPillar[pillar.id];
            const depthMap = resultsByPillarAndDepth[pillar.id] ?? {};
            const resultForSelectedDepth = depthMap[selectedDepth];
            const latestSavedResult = resultsByPillar[pillar.id];

            const answeredCount = progress
              ? Object.values(progress.answers).filter(
                  (a) => a.value !== null && a.value !== undefined
                ).length
              : 0;
            const hasActiveProgress = Boolean(progress && answeredCount > 0);
            const isProgressForSelectedDepth =
              hasActiveProgress && progress?.depth === selectedDepth;

            // Find any other completed depth to highlight as saved when user switches depth
            const otherCompletedResult =
              !resultForSelectedDepth ? latestSavedResult : undefined;

            let statusLine: string;
            let primaryLabel: string;
            let handlePrimaryAction: () => void;

            if (isProgressForSelectedDepth) {
              const total = getDepthMeta(progress!.depth, pillar.id).count;
              statusLine = `Vas por la pregunta ${Math.min(progress!.currentIndex + 1, total)} de ${total}`;
              primaryLabel = 'Continuar el test →';
              handlePrimaryAction = () => onResumeProgress(pillar.id);
            } else if (resultForSelectedDepth) {
              statusLine = `Completado · ${DEPTH_SHORT_NAME[selectedDepth]}`;
              primaryLabel = 'Ver mi resultado →';
              handlePrimaryAction = () => onViewResult(pillar.id, selectedDepth);
            } else if (otherCompletedResult) {
              statusLine = `Guardado: ${DEPTH_SHORT_NAME[otherCompletedResult.depth]} · Nuevo nivel disponible`;
              primaryLabel = `Hacer ${DEPTH_SHORT_NAME[selectedDepth]} →`;
              handlePrimaryAction = () => onStartTest(pillar.id, selectedDepth);
            } else if (hasActiveProgress) {
              const progTotal = getDepthMeta(progress!.depth, pillar.id).count;
              statusLine = `En curso (${DEPTH_SHORT_NAME[progress!.depth]}: ${answeredCount}/${progTotal})`;
              primaryLabel = `Empezar ${DEPTH_SHORT_NAME[selectedDepth]} →`;
              handlePrimaryAction = () => onStartTest(pillar.id, selectedDepth);
            } else {
              statusLine = `Sin empezar · ${DURATION_SHORT[selectedDepth]}`;
              primaryLabel = 'Comenzar →';
              handlePrimaryAction = () => onStartTest(pillar.id, selectedDepth);
            }

            return (
              <article
                key={pillar.id}
                className={`${style.surface} flex min-w-0 flex-col justify-between rounded-tl-[48px] rounded-tr-2xl rounded-b-2xl px-6 pb-6 pt-7 text-white shadow-[0_14px_34px_-16px_rgba(20,20,24,0.35)] transition-transform duration-150 hover:-translate-y-0.5 lg:min-h-[430px] lg:items-center lg:rounded-t-[9999px] lg:rounded-b-2xl lg:px-7 lg:pb-7 lg:pt-14 lg:text-center`}
              >
                <div className="w-full">
                  <h2 className="font-serif text-[1.65rem] font-normal leading-tight text-white lg:hidden">
                    {ROMAN_NUMERALS[pillar.order]} · {pillar.shortTitle}
                  </h2>

                  <div className="hidden lg:block">
                    <div className="font-serif text-[3.1rem] font-normal leading-none tracking-tight text-white">
                      {ROMAN_NUMERALS[pillar.order]}
                    </div>
                    <h2 className="mt-4 font-serif text-[1.7rem] font-normal leading-tight text-white">
                      {pillar.shortTitle}
                    </h2>
                    <p className="mx-auto mt-3 max-w-[24ch] text-[13px] leading-relaxed text-white/85">
                      {CONCISE_SUMMARIES[pillar.id]}
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 w-full lg:mt-8 lg:border-t lg:border-white/20 lg:pt-5">
                  <p className="text-xs leading-snug text-white/90 lg:text-[13px]">
                    {statusLine}
                  </p>

                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className={`mt-3.5 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium ${style.buttonText} transition-colors hover:bg-white/90 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
                  >
                    {primaryLabel}
                  </button>

                  {/* Contextual secondary action */}
                  <div className="mt-3 min-h-[20px] text-xs text-white/85">
                    {isProgressForSelectedDepth && (
                      <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-center">
                        {latestSavedResult && (
                          <button
                            type="button"
                            onClick={() => onViewResult(pillar.id, latestSavedResult.depth)}
                            className="leading-snug underline decoration-white/40 underline-offset-2 hover:text-white"
                          >
                            Ver guardado ({DEPTH_SHORT_NAME[latestSavedResult.depth]})
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDiscardProgress(pillar.id)}
                          className="inline-flex items-center gap-1 underline decoration-white/40 underline-offset-2 hover:text-white"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Reiniciar</span>
                        </button>
                      </div>
                    )}

                    {!isProgressForSelectedDepth && resultForSelectedDepth && (
                      <button
                        type="button"
                        onClick={() => onStartTest(pillar.id, selectedDepth)}
                        className="underline decoration-white/40 underline-offset-2 hover:text-white"
                      >
                        Repetir nivel {DEPTH_SHORT_NAME[selectedDepth]}
                      </button>
                    )}

                    {!isProgressForSelectedDepth &&
                      !resultForSelectedDepth &&
                      otherCompletedResult && (
                        <button
                          type="button"
                          onClick={() => onViewResult(pillar.id, otherCompletedResult.depth)}
                          className="leading-snug underline decoration-white/40 underline-offset-2 hover:text-white"
                        >
                          Ver resultado guardado: {otherCompletedResult.traditions[0]?.item.name}
                        </button>
                      )}

                    {!isProgressForSelectedDepth &&
                      !resultForSelectedDepth &&
                      !otherCompletedResult &&
                      hasActiveProgress && (
                        <button
                          type="button"
                          onClick={() => onResumeProgress(pillar.id)}
                          className="underline decoration-white/40 underline-offset-2 hover:text-white"
                        >
                          Continuar {DEPTH_SHORT_NAME[progress!.depth]}
                        </button>
                      )}

                    {!hasActiveProgress &&
                      !resultForSelectedDepth &&
                      !otherCompletedResult && (
                        <span className="hidden lg:inline">
                          {pillar.axes.length} ejes · {depthMeta.count} preguntas
                        </span>
                      )}

                    {onClearPillarData &&
                      (hasActiveProgress ||
                        Boolean(resultForSelectedDepth) ||
                        Boolean(otherCompletedResult) ||
                        Boolean(latestSavedResult)) && (
                        <div className="mt-1.5">
                          <button
                            type="button"
                            onClick={() => onClearPillarData(pillar.id)}
                            className="text-[11px] text-white/55 underline-offset-2 transition-colors hover:text-white/90 hover:underline"
                          >
                            Borrar respuestas
                          </button>
                        </div>
                      )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Cross-Pillar Synthesis Dark Bar */}
        {completedCount >= 2 && (
          <section className="mt-6 flex flex-col justify-between gap-4 rounded-2xl bg-[#181715] px-6 py-5 text-[#F2EFE9] shadow-sm dark:border dark:border-white/10 sm:flex-row sm:items-center">
            <div className="space-y-2.5">
              <h2 className="font-serif text-xl font-normal tracking-tight sm:text-[1.35rem]">
                Tu síntesis: {completedCount} de {pillars.length} pilares
              </h2>
              <div className="flex items-center gap-2" aria-hidden="true">
                {pillars.map((p) => {
                  const done = Boolean(resultsByPillar[p.id]);
                  return (
                    <span
                      key={p.id}
                      className={`h-1.5 w-11 rounded-full ${
                        done ? ARCH_STYLES[p.id].segmentActive : 'bg-white/15'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSynthesis}
              className="inline-flex w-full shrink-0 items-center justify-center rounded-full bg-white px-6 py-2.5 text-xs font-medium text-[#181715] transition-colors hover:bg-white/90 active:scale-[0.99] sm:w-auto sm:text-sm"
            >
              {completedCount === pillars.length ? 'Ver síntesis completa →' : 'Ver síntesis parcial →'}
            </button>
          </section>
        )}

        {onClearAllData &&
          (Object.keys(resultsByPillar).length > 0 ||
            Object.keys(savedProgressByPillar).length > 0) && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClearAllData}
                className="inline-flex items-center gap-1.5 text-xs text-graphite-muted underline-offset-2 transition-colors hover:text-graphite hover:underline dark:text-[#A09D95] dark:hover:text-[#F2EFE9]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Borrar todas las respuestas
              </button>
            </div>
          )}
      </main>
    </div>
  );
}
