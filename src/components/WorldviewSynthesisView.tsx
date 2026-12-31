import { ArrowLeft } from 'lucide-react';
import { PILLAR_MAP, PILLARS } from '../data/pillars';
import { analyzeWorldviewSynthesis } from '../lib/synthesis';
import { PillarEvaluationResult, PillarId } from '../types/worldview';
import { FigurePortrait } from './FigurePortrait';

interface WorldviewSynthesisViewProps {
  results: Partial<Record<PillarId, PillarEvaluationResult>>;
  onOpenPillarResult: (pillarId: PillarId) => void;
  onStartPillar: (pillarId: PillarId) => void;
  onGoHome: () => void;
}

const ROMAN_NUMERALS: Record<1 | 2 | 3 | 4, string> = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };

const ARCH_SURFACES: Record<
  PillarId,
  {
    surface: string;
    buttonText: string;
  }
> = {
  philosophy: {
    surface: 'bg-[#6E5028] dark:bg-[#5E4320]',
    buttonText: 'text-[#6E5028]',
  },
  politics: {
    surface: 'bg-[#1F3B4D] dark:bg-[#19303F]',
    buttonText: 'text-[#1F3B4D]',
  },
  religion: {
    surface: 'bg-[#61232C] dark:bg-[#521C24]',
    buttonText: 'text-[#61232C]',
  },
  art: {
    surface: 'bg-[#2D4A3E] dark:bg-[#233B31]',
    buttonText: 'text-[#2D4A3E]',
  },
};

function formatScorePct(value: number): string {
  return `${value.toFixed(1).replace('.', ',')} %`;
}

export function WorldviewSynthesisView({
  results,
  onOpenPillarResult,
  onStartPillar,
  onGoHome,
}: WorldviewSynthesisViewProps) {
  const report = analyzeWorldviewSynthesis(results);
  const completedCount = report.completedPillars.length;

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
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/90 via-ivory/75 to-ivory/45 dark:from-charcoal/95 dark:via-charcoal/85 dark:to-charcoal/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/45 via-transparent to-ivory/90 dark:from-charcoal/55 dark:via-transparent dark:to-charcoal/95" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-8 sm:pt-10">
        {/* Return to initial home view */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 rounded-full border border-graphite/20 bg-ivory/90 px-4 py-1.5 text-xs font-medium text-graphite transition-colors hover:border-graphite/40 hover:bg-white dark:border-white/20 dark:bg-charcoal-surface/90 dark:text-[#F2EFE9] dark:hover:border-white/40 dark:hover:bg-charcoal"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Volver a la página principal</span>
          </button>

          <span className="text-xs text-graphite-muted tabular-nums dark:text-[#B5B2AA]">
            {completedCount} de {PILLARS.length} pilares completados
          </span>
        </div>

        {/* Hero Heading & Archetype Summary */}
        <header className="max-w-2xl">
          <h1 className="font-serif text-[2.2rem] font-normal leading-[1.08] tracking-[-0.02em] text-graphite dark:text-[#F2EFE9] sm:text-[3.05rem]">
            Tu síntesis: {completedCount} de {PILLARS.length} pilares
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-graphite-muted dark:text-[#B5B2AA]">
            {report.archetypeSummary}
          </p>
        </header>

        {/* Four Symmetric Roman Arches */}
        <section
          className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
          aria-label="Comparativa de los cuatro pilares"
        >
          {PILLARS.map((pillar) => {
            const res = results[pillar.id];
            const style = ARCH_SURFACES[pillar.id];
            const topTrad = res?.traditions[0];
            const topThinker = res?.thinkers[0];
            const topHist = res?.historicalFigures[0];
            const antiTrad = res?.traditions[res.traditions.length - 1];

            return (
              <article
                key={pillar.id}
                className={`${style.surface} flex min-w-0 flex-col justify-between rounded-tl-[48px] rounded-tr-2xl rounded-b-2xl px-6 pb-6 pt-8 text-white shadow-[0_14px_34px_-16px_rgba(20,20,24,0.35)] lg:min-h-[545px] lg:rounded-t-[9999px] lg:rounded-b-2xl lg:px-6 lg:pb-7 lg:pt-14`}
              >
                {/* Arch Top Identity */}
                <div className="text-center">
                  <div className="font-serif text-[2.75rem] font-normal leading-none tracking-tight text-white">
                    {ROMAN_NUMERALS[pillar.order]}
                  </div>
                  <p className="mt-2.5 text-xs font-medium tracking-wide text-white/85">
                    {pillar.title}
                  </p>
                </div>

                {res && topTrad ? (
                  <>
                    {/* Primary Tradition + Score + Paired Portraits */}
                    <div className="mt-4 flex flex-col items-center text-center">
                      <h2 className="font-serif text-[1.45rem] font-normal leading-[1.18] text-white sm:text-[1.55rem]">
                        {topTrad.item.name}
                      </h2>

                      <div className="mt-3 font-serif text-[2.35rem] font-normal leading-none tracking-tight text-white tabular-nums">
                        {formatScorePct(topTrad.compositeScore)}
                      </div>
                      <span className="mt-1 text-[11px] text-white/80">
                        de afinidad
                      </span>

                      {/* Two highest-affinity people portraits */}
                      {(topThinker || topHist) && (
                        <div className="mt-4 grid w-full grid-cols-2 gap-3 border-t border-white/15 pt-4">
                          {topThinker && (
                            <div className="flex flex-col items-center text-center">
                              <FigurePortrait
                                id={topThinker.item.id}
                                name={topThinker.item.name}
                                pillarId={pillar.id}
                                size="md"
                                tone="on-arch"
                              />
                              <span className="mt-1.5 text-[10px] text-white/75">
                                {pillar.labels.thinkerSingular}
                              </span>
                              <span className="mt-0.5 text-[11px] font-medium leading-tight text-white">
                                {topThinker.item.name}
                              </span>
                            </div>
                          )}
                          {topHist && (
                            <div className="flex flex-col items-center text-center">
                              <FigurePortrait
                                id={topHist.item.id}
                                name={topHist.item.name}
                                pillarId={pillar.id}
                                size="md"
                                tone="on-arch"
                              />
                              <span className="mt-1.5 text-[10px] text-white/75">
                                {pillar.labels.historicalSingular}
                              </span>
                              <span className="mt-0.5 text-[11px] font-medium leading-tight text-white">
                                {topHist.item.name}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Crisp Affinity Summary Rows */}
                    <div className="mt-4 space-y-2 border-t border-white/20 pt-3.5 text-xs">
                      {topThinker && (
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="shrink-0 text-white/75">
                            {pillar.labels.thinkerSingular}
                          </span>
                          <span className="text-right font-medium leading-snug text-white">
                            {topThinker.item.name}{' '}
                            <span className="whitespace-nowrap text-white/90">
                              · {formatScorePct(topThinker.compositeScore)}
                            </span>
                          </span>
                        </div>
                      )}
                      {topHist && (
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="shrink-0 text-white/75">
                            {pillar.labels.historicalSingular}
                          </span>
                          <span className="text-right font-medium leading-snug text-white">
                            {topHist.item.name}{' '}
                            <span className="whitespace-nowrap text-white/90">
                              · {formatScorePct(topHist.compositeScore)}
                            </span>
                          </span>
                        </div>
                      )}
                      {antiTrad && (
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="shrink-0 text-white/75">Antítesis</span>
                          <span className="text-right font-medium leading-snug text-white">
                            {antiTrad.item.name}{' '}
                            <span className="whitespace-nowrap text-white/90">
                              · {formatScorePct(antiTrad.compositeScore)}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Bottom White Pill CTA */}
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onOpenPillarResult(pillar.id)}
                        className={`w-full rounded-full bg-white px-4 py-2.5 text-center text-[13px] font-semibold ${style.buttonText} transition-all duration-150 hover:bg-ivory active:scale-[0.98]`}
                      >
                        Ver informe detallado →
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Pending / Missing Arch Body */}
                    <div className="my-auto py-8 text-center">
                      <h2 className="font-serif text-[1.45rem] font-normal leading-tight text-white">
                        Falta este arco
                      </h2>
                      <p className="mx-auto mt-2.5 max-w-[24ch] text-[13px] leading-relaxed text-white/85">
                        Complétalo para cerrar tu síntesis con los cuatro pilares.
                      </p>
                    </div>

                    {/* Bottom White Pill CTA */}
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onStartPillar(pillar.id)}
                        className={`w-full rounded-full bg-white px-4 py-2.5 text-center text-[13px] font-semibold ${style.buttonText} transition-all duration-150 hover:bg-ivory active:scale-[0.98]`}
                      >
                        Comenzar →
                      </button>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </section>

        {/* Cross-pillar Harmonies & Tensions ("Lo que une tus pilares") */}
        <section className="mt-14" aria-labelledby="synthesis-findings-heading">
          <h2
            id="synthesis-findings-heading"
            className="font-serif text-2xl font-normal tracking-tight text-graphite dark:text-[#F2EFE9] sm:text-[1.85rem]"
          >
            Lo que une tus pilares
          </h2>

          {report.findings.length === 0 ? (
            <p className="mt-4 max-w-2xl border-t border-graphite/25 pt-4 text-sm leading-relaxed text-graphite-muted dark:border-white/20 dark:text-[#B5B2AA]">
              Completa al menos dos pilares para identificar las continuidades y tensiones
              filosóficas entre tus respuestas.
            </p>
          ) : (
            <div className="mt-5 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {report.findings.map((finding, idx) => (
                <article
                  key={`${finding.title}-${idx}`}
                  className="border-t-[1.5px] border-graphite/80 pt-4 dark:border-white/75"
                >
                  <p className="text-[11px] font-medium text-graphite-muted dark:text-[#B5B2AA]">
                    {finding.kind === 'harmony' ? 'Afinidad' : 'Tensión productiva'} ·{' '}
                    {finding.pillarsInvolved.map((id) => PILLAR_MAP[id].shortTitle).join(' × ')}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-normal leading-snug text-graphite dark:text-[#F2EFE9]">
                    {finding.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-muted dark:text-[#B5B2AA]">
                    {finding.detail}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
