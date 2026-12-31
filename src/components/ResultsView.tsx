import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Compass,
  Image as ImageIcon,
  Share2,
} from 'lucide-react';
import { PILLAR_ACCENTS } from '../lib/accentTheme';
import { exportPillarResultAsPng } from '../lib/exportPng';
import { getDepthMeta } from '../lib/scoring';
import {
  PillarDataset,
  PillarEvaluationResult,
} from '../types/worldview';
import { FigurePortrait } from './FigurePortrait';

interface ResultsViewProps {
  pillar: PillarDataset;
  result: PillarEvaluationResult;
  theme: 'light' | 'dark';
  completedCount: number;
  onGoHome?: () => void;
  onOpenSynthesis: () => void;
  onRestart: () => void;
}

type ComparisonTab = 'traditions' | 'thinkers' | 'historical' | 'movements';

const ROMAN_NUMERALS: Record<1 | 2 | 3 | 4, string> = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };

const ARCH_STYLES = {
  philosophy: {
    surface: 'bg-[#6E5028] dark:bg-[#5E4320]',
    pillSolid:
      'bg-[#6E5028] text-white hover:bg-[#5a4120] dark:bg-[#C49B66] dark:text-[#121214] dark:hover:bg-[#d3ae7d]',
    pillOutline:
      'border-[#6E5028]/45 text-[#6E5028] hover:border-[#6E5028] hover:bg-[#6E5028]/5 dark:border-[#C49B66]/45 dark:text-[#C49B66] dark:hover:border-[#C49B66]',
    rule: 'border-[#6E5028] dark:border-[#C49B66]',
    bar: 'bg-[#6E5028] dark:bg-[#C49B66]',
    rank: 'text-[#6E5028] dark:text-[#C49B66]',
  },
  politics: {
    surface: 'bg-[#1F3B4D] dark:bg-[#19303F]',
    pillSolid:
      'bg-[#1F3B4D] text-white hover:bg-[#172c3a] dark:bg-[#7FA1B8] dark:text-[#121214] dark:hover:bg-[#93b2c6]',
    pillOutline:
      'border-[#1F3B4D]/45 text-[#1F3B4D] hover:border-[#1F3B4D] hover:bg-[#1F3B4D]/5 dark:border-[#7FA1B8]/45 dark:text-[#7FA1B8] dark:hover:border-[#7FA1B8]',
    rule: 'border-[#1F3B4D] dark:border-[#7FA1B8]',
    bar: 'bg-[#1F3B4D] dark:bg-[#7FA1B8]',
    rank: 'text-[#1F3B4D] dark:text-[#7FA1B8]',
  },
  religion: {
    surface: 'bg-[#61232C] dark:bg-[#521C24]',
    pillSolid:
      'bg-[#61232C] text-white hover:bg-[#4e1b23] dark:bg-[#C47D84] dark:text-[#121214] dark:hover:bg-[#d3939a]',
    pillOutline:
      'border-[#61232C]/45 text-[#61232C] hover:border-[#61232C] hover:bg-[#61232C]/5 dark:border-[#C47D84]/45 dark:text-[#C47D84] dark:hover:border-[#C47D84]',
    rule: 'border-[#61232C] dark:border-[#C47D84]',
    bar: 'bg-[#61232C] dark:bg-[#C47D84]',
    rank: 'text-[#61232C] dark:text-[#C47D84]',
  },
  art: {
    surface: 'bg-[#2D4A3E] dark:bg-[#233B31]',
    pillSolid:
      'bg-[#2D4A3E] text-white hover:bg-[#233b31] dark:bg-[#7DA392] dark:text-[#121214] dark:hover:bg-[#91b6a6]',
    pillOutline:
      'border-[#2D4A3E]/45 text-[#2D4A3E] hover:border-[#2D4A3E] hover:bg-[#2D4A3E]/5 dark:border-[#7DA392]/45 dark:text-[#7DA392] dark:hover:border-[#7DA392]',
    rule: 'border-[#2D4A3E] dark:border-[#7DA392]',
    bar: 'bg-[#2D4A3E] dark:bg-[#7DA392]',
    rank: 'text-[#2D4A3E] dark:text-[#7DA392]',
  },
} as const;

function formatPct(value: number): string {
  const formatted = Number.isInteger(value)
    ? String(value)
    : value.toFixed(1).replace('.', ',');
  return `${formatted} %`;
}

export function ResultsView({
  pillar,
  result,
  theme,
  completedCount,
  onGoHome,
  onOpenSynthesis,
  onRestart,
}: ResultsViewProps) {
  const archStyle = ARCH_STYLES[pillar.id];
  const accent = PILLAR_ACCENTS[pillar.id];
  const [activeTab, setActiveTab] = useState<ComparisonTab>('traditions');
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);

  const primary = result.traditions[0];
  const topThinker = result.thinkers[0];
  const topHist = result.historicalFigures[0];
  const traditionAntithesis = result.traditions[result.traditions.length - 1];

  const depthMeta = getDepthMeta(result.depth, pillar.id);
  const axisCountWord = result.axisAnalyses.length === 9 ? 'nueve' : 'siete';
  const isPhilEssential = result.depth === 'essential';
  const dateFormatted = new Date(result.completedAt).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleCopySummary = async () => {
    const axesLines = result.axisAnalyses
      .map((a) =>
        a.answeredCount === 0
          ? `- ${a.axis.shortName}: Sin datos`
          : `- ${a.axis.shortName}: ${a.score > 0 ? `+${a.score}` : a.score} (${a.interpretation})`
      )
      .join('\n');

    const text = [
      `ÁGORA · ${pillar.title} (${depthMeta.title}, ${dateFormatted})`,
      primary ? `Afinidad principal: ${primary.item.name} (${formatPct(primary.compositeScore)})` : 'Datos insuficientes para calcular afinidades.',
      '',
      primary
        ? `Top 3 ${pillar.labels.traditionsTab}: ${result.traditions
            .slice(0, 3)
            .map((m) => `${m.item.name} (${formatPct(m.compositeScore)})`)
            .join(' | ')}`
        : '',
      primary
        ? `Top 3 ${pillar.labels.thinkersTab}: ${result.thinkers
            .slice(0, 3)
            .map((m) => `${m.item.name} (${formatPct(m.compositeScore)})`)
            .join(' | ')}`
        : '',
      primary
        ? `Top 3 ${pillar.labels.historicalTab}: ${result.historicalFigures
            .slice(0, 3)
            .map((m) => `${m.item.name} (${formatPct(m.compositeScore)})`)
            .join(' | ')}`
        : '',
      primary && traditionAntithesis
        ? `Lo más lejano a ti: ${traditionAntithesis.item.name} (${formatPct(traditionAntithesis.compositeScore)})`
        : '',
      '',
      `Tus ${axisCountWord} ejes [-100, +100]:`,
      axesLines,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const tabItems: Array<{ id: ComparisonTab; label: string; count: number }> = [
    { id: 'traditions', label: pillar.labels.traditionsTab, count: result.traditions.length },
    { id: 'thinkers', label: pillar.labels.thinkersTab, count: result.thinkers.length },
    { id: 'historical', label: pillar.labels.historicalTab, count: result.historicalFigures.length },
  ];
  if (result.movements && result.movements.length > 0 && pillar.labels.movementsTab) {
    tabItems.push({
      id: 'movements',
      label: pillar.labels.movementsTab,
      count: result.movements.length,
    });
  }

  const activeList = (() => {
    if (activeTab === 'traditions') {
      return result.traditions.map((m) => ({
        id: m.item.id,
        name: m.item.name,
        subtitle: m.item.summary,
        score: m.compositeScore,
        isPerson: false,
      }));
    }
    if (activeTab === 'thinkers') {
      return result.thinkers.map((m) => ({
        id: m.item.id,
        name: m.item.name,
        subtitle: `${m.item.era} · ${m.item.thesis}`,
        score: m.compositeScore,
        isPerson: true,
      }));
    }
    if (activeTab === 'historical') {
      return result.historicalFigures.map((m) => ({
        id: m.item.id,
        name: m.item.name,
        subtitle: `${m.item.period} · ${m.item.profile}`,
        score: m.compositeScore,
        isPerson: true,
      }));
    }
    return (result.movements ?? []).map((m) => ({
      id: m.item.id,
      name: m.item.name,
      subtitle: `${m.item.regionOrContext} · ${m.item.programmaticSummary}`,
      score: m.compositeScore,
      isPerson: false,
    }));
  })();

  const defaultLimit = isPhilEssential && activeTab === 'traditions' ? 3 : 5;
  const displayedList = showAll ? activeList : activeList.slice(0, defaultLimit);
  const activeTabMeta = tabItems.find((t) => t.id === activeTab) ?? tabItems[0];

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

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-16 pt-8 sm:px-8 sm:pt-10">
        {/* Top Navigation Strip */}
        <div className="no-print mb-7 flex flex-wrap items-center justify-between gap-3">
          {onGoHome ? (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 rounded-full border border-graphite/20 bg-ivory/90 px-4 py-1.5 text-xs font-medium text-graphite transition-colors hover:border-graphite/40 hover:bg-white dark:border-white/20 dark:bg-charcoal-surface/90 dark:text-[#F2EFE9] dark:hover:border-white/40 dark:hover:bg-charcoal"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver a la página principal</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-graphite-muted dark:text-[#B5B2AA]">
              {depthMeta.title} ({depthMeta.count} preguntas) · {dateFormatted}
            </span>
            {completedCount >= 2 && (
              <button
                type="button"
                onClick={onOpenSynthesis}
                className="inline-flex items-center gap-1.5 rounded-full border border-graphite/20 bg-ivory/90 px-3.5 py-1.5 text-xs font-medium text-graphite transition-colors hover:border-graphite/40 hover:bg-white dark:border-white/20 dark:bg-charcoal-surface/90 dark:text-[#F2EFE9]"
              >
                <Compass className="h-3.5 w-3.5 text-bronze dark:text-bronze-light" />
                <span>Síntesis ({completedCount}/4)</span>
              </button>
            )}
          </div>
        </div>

        {!primary && (
          <section
            aria-label="Aviso de datos insuficientes"
            className="mb-10 rounded-2xl border border-graphite/15 bg-ivory/90 p-7 dark:border-white/15 dark:bg-charcoal-surface/85"
          >
            <h1 className="font-serif text-2xl font-normal text-graphite dark:text-[#F2EFE9]">
              Datos insuficientes para calcular afinidades
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-graphite-muted dark:text-[#B5B2AA]">
              Has dejado demasiadas preguntas en «No lo sé». Para comparar tu perfil con las corrientes y referentes de {pillar.title}, responde al menos 4 ejes con opciones distintas de «No lo sé».
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onRestart}
                className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-xs font-medium transition-colors ${archStyle.pillOutline}`}
              >
                <span>Repetir test</span>
              </button>
            </div>
          </section>
        )}

        {/* PARTE 1: Arco Principal + Premisas + Top 3 + Referentes con Retrato */}
        {primary && (
          <section
            aria-label="Resumen principal del resultado"
            className="grid items-start gap-8 border-b border-graphite/15 pb-14 dark:border-white/15 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left Roman Arch Card */}
            <div className="lg:col-span-5">
              <article
                className={`${archStyle.surface} flex flex-col items-center justify-between rounded-tl-[48px] rounded-tr-2xl rounded-b-2xl px-7 pb-8 pt-10 text-center text-white shadow-[0_14px_34px_-16px_rgba(20,20,24,0.35)] lg:min-h-[500px] lg:rounded-t-[9999px] lg:rounded-b-2xl lg:px-8 lg:pb-9 lg:pt-14`}
              >
                <div className="w-full">
                  <div className="font-serif text-[2.75rem] font-normal leading-none tracking-tight text-white">
                    {ROMAN_NUMERALS[pillar.order]}
                  </div>
                  <p className="mt-2.5 text-xs font-medium tracking-wide text-white/85">
                    {pillar.title}
                  </p>
                  <h1 className="mt-4 font-serif text-[1.9rem] font-normal leading-[1.15] text-white sm:text-[2.1rem]">
                    {primary.item.name}
                  </h1>
                </div>

                <div className="my-7">
                  <div className="font-serif text-[3.35rem] font-normal leading-none tracking-tight text-white tabular-nums sm:text-[3.75rem]">
                    {formatPct(primary.compositeScore)}
                  </div>
                  <p className="mt-1.5 text-xs text-white/85">de afinidad</p>
                </div>

                <p className="mx-auto max-w-[30ch] text-[13px] leading-relaxed text-white/90">
                  {primary.item.summary}
                </p>
              </article>
            </div>

            {/* Right Column: Action Pills (top on desktop) + Portraits (above 3 sentences) + Premises + Top 3 */}
            <div className="flex flex-col gap-7 lg:col-span-7">
              {/* Action Pills */}
              <div className="no-print order-4 flex flex-wrap items-center gap-2.5 lg:order-1">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-medium transition-colors ${archStyle.pillSolid}`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span>Compartir</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-xs font-medium transition-colors ${archStyle.pillOutline}`}
                >
                  <span>Descargar PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => exportPillarResultAsPng(pillar, result, theme)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${archStyle.pillOutline}`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>PNG</span>
                </button>

                <button
                  type="button"
                  onClick={onRestart}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-xs font-medium transition-colors ${archStyle.pillOutline}`}
                >
                  <span>Repetir test</span>
                </button>
              </div>

              {/* Paired Portraits of Top 2 Most Affine Figures (immediately below arch on mobile, above 3 sentences on both) */}
              {(topThinker || topHist) && (
                <div className="order-1 grid gap-3.5 sm:grid-cols-2 lg:order-2">
                  {topThinker && (
                    <article className="flex items-center gap-3.5 rounded-2xl border border-graphite/15 bg-ivory/85 p-3.5 dark:border-white/15 dark:bg-charcoal-surface/80">
                      <FigurePortrait
                        id={topThinker.item.id}
                        name={topThinker.item.name}
                        pillarId={pillar.id}
                        size="md"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className={`text-[10px] font-semibold uppercase tracking-wider ${accent.text}`}>
                            {pillar.labels.thinkerSingular} más afín
                          </span>
                          <span className={`text-xs font-semibold tabular-nums whitespace-nowrap ${accent.text}`}>
                            {formatPct(topThinker.compositeScore)}
                          </span>
                        </div>
                        <h3 className="mt-0.5 font-serif text-base font-medium leading-tight text-graphite dark:text-[#F2EFE9]">
                          {topThinker.item.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-graphite-muted dark:text-[#B5B2AA]">
                          {topThinker.item.era}
                        </p>
                      </div>
                    </article>
                  )}

                  {topHist && (
                    <article className="flex items-center gap-3.5 rounded-2xl border border-graphite/15 bg-ivory/85 p-3.5 dark:border-white/15 dark:bg-charcoal-surface/80">
                      <FigurePortrait
                        id={topHist.item.id}
                        name={topHist.item.name}
                        pillarId={pillar.id}
                        size="md"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className={`text-[10px] font-semibold uppercase tracking-wider ${accent.text}`}>
                            {pillar.labels.historicalSingular} más afín
                          </span>
                          <span className={`text-xs font-semibold tabular-nums whitespace-nowrap ${accent.text}`}>
                            {formatPct(topHist.compositeScore)}
                          </span>
                        </div>
                        <h3 className="mt-0.5 font-serif text-base font-medium leading-tight text-graphite dark:text-[#F2EFE9]">
                          {topHist.item.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-graphite-muted dark:text-[#B5B2AA]">
                          {topHist.item.period}
                        </p>
                      </div>
                    </article>
                  )}
                </div>
              )}

              {/* Core Premises */}
              <ul className="order-2 space-y-2.5 font-serif text-[17px] leading-snug text-graphite dark:text-[#F2EFE9] sm:text-[18px] lg:order-3">
                {primary.item.corePremises.slice(0, 3).map((premise) => (
                  <li key={premise} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-graphite dark:bg-[#F2EFE9]"
                    />
                    <span>{premise}</span>
                  </li>
                ))}
              </ul>

              {/* Top 3 Columns */}
              <div className="order-3 lg:order-4">
                <div className="grid gap-6 sm:grid-cols-3">
                  {/* Column 1: Traditions */}
                  <div className={`border-t-2 pt-3 ${archStyle.rule}`}>
                    <h2 className="font-serif text-lg font-normal text-graphite dark:text-[#F2EFE9]">
                      {pillar.labels.traditionsTab}
                    </h2>
                    <ol className="mt-2.5 space-y-1.5 text-xs">
                      {result.traditions.slice(0, 3).map((m, idx) => (
                        <li
                          key={m.item.id}
                          className={`flex items-baseline justify-between gap-2 ${
                            idx === 0
                              ? 'font-semibold text-graphite dark:text-[#F2EFE9]'
                              : 'text-graphite-muted dark:text-[#B5B2AA]'
                          }`}
                        >
                          <span>{m.item.name}</span>
                          <span className="shrink-0 tabular-nums whitespace-nowrap">
                            {formatPct(m.compositeScore)}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Column 2: Thinkers */}
                  <div className={`border-t-2 pt-3 ${archStyle.rule}`}>
                    <h2 className="font-serif text-lg font-normal text-graphite dark:text-[#F2EFE9]">
                      {pillar.labels.thinkersTab}
                    </h2>
                    <ol className="mt-2.5 space-y-1.5 text-xs">
                      {result.thinkers.slice(0, 3).map((m, idx) => (
                        <li
                          key={m.item.id}
                          className={`flex items-baseline justify-between gap-2 ${
                            idx === 0
                              ? 'font-semibold text-graphite dark:text-[#F2EFE9]'
                              : 'text-graphite-muted dark:text-[#B5B2AA]'
                          }`}
                        >
                          <span>{m.item.name}</span>
                          <span className="shrink-0 tabular-nums whitespace-nowrap">
                            {formatPct(m.compositeScore)}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Column 3: Historical Figures */}
                  <div className={`border-t-2 pt-3 ${archStyle.rule}`}>
                    <h2 className="font-serif text-lg font-normal text-graphite dark:text-[#F2EFE9]">
                      {pillar.labels.historicalTab}
                    </h2>
                    <ol className="mt-2.5 space-y-1.5 text-xs">
                      {result.historicalFigures.slice(0, 3).map((m, idx) => (
                        <li
                          key={m.item.id}
                          className={`flex items-baseline justify-between gap-2 ${
                            idx === 0
                              ? 'font-semibold text-graphite dark:text-[#F2EFE9]'
                              : 'text-graphite-muted dark:text-[#B5B2AA]'
                          }`}
                        >
                          <span>{m.item.name}</span>
                          <span className="shrink-0 tabular-nums whitespace-nowrap">
                            {formatPct(m.compositeScore)}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {traditionAntithesis && (
                  <p className="mt-4 text-xs text-graphite-muted dark:text-[#B5B2AA]">
                    Lo más lejano a ti:{' '}
                    <span className="font-medium text-graphite dark:text-[#F2EFE9]">
                      {traditionAntithesis.item.name}
                    </span>{' '}
                    ({formatPct(traditionAntithesis.compositeScore)}).
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* PARTE 2: Tus siete ejes */}
        <section className="py-14" aria-labelledby="axes-section-heading">
          <h2
            id="axes-section-heading"
            className="font-serif text-3xl font-normal tracking-tight text-graphite dark:text-[#F2EFE9] sm:text-4xl"
          >
            Tus {axisCountWord} ejes
          </h2>
          <p className="mt-2 text-xs text-graphite-muted dark:text-[#B5B2AA] sm:text-sm">
            Cuanto más larga la barra desde el centro, más marcada tu inclinación hacia ese polo (de 0 a 100).
          </p>

          <div className="mt-7 divide-y divide-graphite/10 border-t border-b border-graphite/15 dark:divide-white/10 dark:border-white/15">
            {result.axisAnalyses.map(({ axis, score, answeredCount }) => {
              const noData = answeredCount === 0;
              const absScore = Math.abs(score);
              const pctWidth = Math.min(50, absScore / 2);
              const isNeg = !noData && score < 0;
              const isPos = !noData && score > 0;

              return (
                <div
                  key={axis.id}
                  className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:gap-8"
                >
                  <div className="md:w-52 md:shrink-0">
                    <span className="font-serif text-xl font-normal text-graphite dark:text-[#F2EFE9]">
                      {axis.name}
                    </span>
                  </div>

                  {noData ? (
                    <div className="flex flex-1 items-center justify-between text-xs text-graphite-muted dark:text-[#A09D95]">
                      <span>{axis.negativePole.shortLabel}</span>
                      <span className="rounded border border-ivory-border px-2.5 py-0.5 font-medium dark:border-charcoal-border">
                        Sin datos
                      </span>
                      <span>{axis.positivePole.shortLabel}</span>
                    </div>
                  ) : (
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-4 text-xs">
                        <span
                          className={
                            isNeg
                              ? 'font-semibold text-graphite dark:text-[#F2EFE9]'
                              : 'text-graphite-muted dark:text-[#B5B2AA]'
                          }
                        >
                          {axis.negativePole.shortLabel}
                          {isNeg && (
                            <span className="tabular-nums"> · {absScore}</span>
                          )}
                        </span>

                        <span
                          className={
                            isPos
                              ? 'text-right font-semibold text-graphite dark:text-[#F2EFE9]'
                              : 'text-right text-graphite-muted dark:text-[#B5B2AA]'
                          }
                        >
                          {axis.positivePole.shortLabel}
                          {isPos && (
                            <span className="tabular-nums"> · {absScore}</span>
                          )}
                        </span>
                      </div>

                      <div className="relative h-2.5 w-full rounded-full bg-graphite/10 dark:bg-white/10">
                        {absScore > 0 && (
                          <div
                            className={`absolute top-0 h-2.5 rounded-full ${archStyle.bar}`}
                            style={
                              isNeg
                                ? { right: '50%', width: `${pctWidth}%` }
                                : { left: '50%', width: `${pctWidth}%` }
                            }
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 h-4 w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-graphite dark:bg-white"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* PARTE 3: Tus afinidades */}
        {primary && (
        <section
          className="border-t border-graphite/15 pt-14 dark:border-white/15"
          aria-labelledby="affinities-section-heading"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2
              id="affinities-section-heading"
              className="font-serif text-3xl font-normal tracking-tight text-graphite dark:text-[#F2EFE9] sm:text-4xl"
            >
              Tus afinidades
            </h2>

            <div className="no-print flex flex-wrap gap-2" role="tablist" aria-label="Categorías de afinidad">
              {tabItems.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setShowAll(false);
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? archStyle.pillSolid
                        : `border ${archStyle.pillOutline}`
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ol className="mt-7 divide-y divide-graphite/10 border-t border-b border-graphite/15 dark:divide-white/10 dark:border-white/15">
            {displayedList.map((entry, idx) => (
              <li
                key={entry.id}
                className="flex items-center justify-between gap-4 py-4 sm:gap-6"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-6">
                  <span
                    className={`w-6 shrink-0 font-serif text-lg font-normal tabular-nums ${archStyle.rank}`}
                  >
                    {idx + 1}
                  </span>

                  {entry.isPerson && (
                    <FigurePortrait
                      id={entry.id}
                      name={entry.name}
                      pillarId={pillar.id}
                      size="sm"
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg font-normal leading-snug text-graphite dark:text-[#F2EFE9] sm:text-xl">
                      {entry.name}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-graphite-muted dark:text-[#B5B2AA]">
                      {entry.subtitle}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 font-serif text-xl font-normal tabular-nums whitespace-nowrap text-graphite dark:text-[#F2EFE9] sm:text-2xl">
                  {formatPct(entry.score)}
                </span>
              </li>
            ))}
          </ol>

          {activeList.length > defaultLimit && (
            <div className="no-print mt-7 flex flex-col items-center gap-2">
              {isPhilEssential && activeTab === 'traditions' && !showAll && (
                <p className="text-xs text-graphite-muted dark:text-[#B5B2AA]">
                  Orientación inicial (20 preguntas): se muestran las 3 {pillar.labels.traditionsTab.toLowerCase()} más cercanas.
                </p>
              )}
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className={`rounded-full border px-6 py-2 text-xs font-medium transition-colors ${archStyle.pillOutline}`}
              >
                {showAll
                  ? `Mostrar solo las ${defaultLimit} principales`
                  : `Ver las ${activeList.length} ${activeTabMeta.label.toLowerCase()}`}
              </button>
            </div>
          )}
        </section>
        )}
      </main>
    </div>
  );
}
