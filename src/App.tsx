import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { AgoraLogo } from './components/AgoraLogo';
import { LandingView } from './components/LandingView';
import { type LegalTab } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { TestRunner } from './components/TestRunner';
import { PILLAR_MAP, PILLARS } from './data/pillars';
import {
  adaptQuestionQueue,
  evaluatePillar,
  getInitialQuestionsForTest,
} from './lib/scoring';
import {
  ImportanceWeight,
  PillarEvaluationResult,
  PillarId,
  Question,
  TestDepth,
  UserAnswer,
} from './types/worldview';
import {
  clearAllPillarData,
  clearPillarData,
  clearPillarProgress,
  getSavedTheme,
  loadAllProgress,
  loadAllResults,
  loadAllResultsByDepth,
  loadPillarResultByDepth,
  persistTheme,
  SavedProgress,
  savePillarProgress,
  savePillarResult,
} from './utils/storage';

const ResultsView = lazy(() =>
  import('./components/ResultsView').then((m) => ({ default: m.ResultsView }))
);
const WorldviewSynthesisView = lazy(() =>
  import('./components/WorldviewSynthesisView').then((m) => ({
    default: m.WorldviewSynthesisView,
  }))
);
const MethodologyModal = lazy(() =>
  import('./components/MethodologyModal').then((m) => ({
    default: m.MethodologyModal,
  }))
);
const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal }))
);
const DonateModal = lazy(() =>
  import('./components/DonateModal').then((m) => ({ default: m.DonateModal }))
);

type AppView = 'landing' | 'test' | 'results' | 'synthesis';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getSavedTheme());
  const [view, setView] = useState<AppView>('landing');
  const [methodologyOpen, setMethodologyOpen] = useState(false);
  const [methodologyPillar, setMethodologyPillar] = useState<PillarId>('philosophy');
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab>('privacy');
  const [donateOpen, setDonateOpen] = useState(false);

  const [savedProgressByPillar, setSavedProgressByPillar] = useState<
    Partial<Record<PillarId, SavedProgress>>
  >(() => {
    clearPillarProgress('politics');
    const loaded = loadAllProgress();
    delete loaded.politics;
    return loaded;
  });
  const [resultsByPillar, setResultsByPillar] = useState<
    Partial<Record<PillarId, PillarEvaluationResult>>
  >(() => loadAllResults());
  const [resultsByPillarAndDepth, setResultsByPillarAndDepth] = useState<
    Partial<Record<PillarId, Partial<Record<TestDepth, PillarEvaluationResult>>>>
  >(() => loadAllResultsByDepth());

  const [activePillarId, setActivePillarId] = useState<PillarId>('philosophy');
  const [depth, setDepth] = useState<TestDepth>('essential');
  const [questions, setQuestions] = useState<Question[]>(() =>
    getInitialQuestionsForTest(PILLAR_MAP['philosophy'], 'essential')
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, UserAnswer>>({});
  const [activeResult, setActiveResult] = useState<PillarEvaluationResult | null>(null);

  const activePillar = PILLAR_MAP[activePillarId];

  const completedCount = useMemo(
    () =>
      (['philosophy', 'politics', 'religion', 'art'] as PillarId[]).filter((id) =>
        Boolean(resultsByPillar[id])
      ).length,
    [resultsByPillar]
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    persistTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (view !== 'test') return;
    if (activePillarId === 'politics') return;
    const progress: SavedProgress = {
      pillarId: activePillarId,
      depth,
      currentIndex,
      answers,
      questionIds: questions.map((q) => q.id),
      updatedAt: new Date().toISOString(),
    };
    savePillarProgress(progress);
    setSavedProgressByPillar((prev) => ({ ...prev, [activePillarId]: progress }));
  }, [view, activePillarId, depth, currentIndex, answers, questions]);

  const handleClearPillarData = (pillarId: PillarId) => {
    clearPillarData(pillarId);
    setSavedProgressByPillar((prev) => {
      const next = { ...prev };
      delete next[pillarId];
      return next;
    });
    setResultsByPillar((prev) => {
      const next = { ...prev };
      delete next[pillarId];
      return next;
    });
    setResultsByPillarAndDepth((prev) => {
      const next = { ...prev };
      delete next[pillarId];
      return next;
    });
    if (activePillarId === pillarId) {
      setAnswers({});
      setActiveResult(null);
    }
  };

  const handleClearAllData = () => {
    clearAllPillarData();
    setSavedProgressByPillar({});
    setResultsByPillar({});
    setResultsByPillarAndDepth({});
    setAnswers({});
    setActiveResult(null);
  };

  const handleStartTest = (pillarId: PillarId, selectedDepth: TestDepth) => {
    clearPillarProgress(pillarId);
    setSavedProgressByPillar((prev) => {
      const next = { ...prev };
      delete next[pillarId];
      return next;
    });
    const targetPillar = PILLAR_MAP[pillarId];
    setActivePillarId(pillarId);
    setDepth(selectedDepth);
    setQuestions(getInitialQuestionsForTest(targetPillar, selectedDepth));
    setCurrentIndex(0);
    setAnswers({});
    setView('test');
    window.scrollTo(0, 0);
  };

  const handleResumeProgress = (pillarId: PillarId) => {
    const prog = savedProgressByPillar[pillarId];
    if (!prog) return;
    const pillar = PILLAR_MAP[pillarId];
    let restoredQuestions: Question[];
    if (prog.questionIds && prog.questionIds.length > 0) {
      const byId = new Map(pillar.questions.map((q) => [q.id, q]));
      const mapped = prog.questionIds
        .map((id) => byId.get(id))
        .filter((q): q is Question => Boolean(q));
      restoredQuestions =
        mapped.length > 0 ? mapped : getInitialQuestionsForTest(pillar, prog.depth);
    } else {
      restoredQuestions = getInitialQuestionsForTest(pillar, prog.depth);
    }
    const boundedIndex = Math.max(
      0,
      Math.min(prog.currentIndex, restoredQuestions.length - 1)
    );
    setActivePillarId(pillarId);
    setDepth(prog.depth);
    setQuestions(restoredQuestions);
    setCurrentIndex(boundedIndex);
    setAnswers(prog.answers);
    setView('test');
    window.scrollTo(0, 0);
  };

  const handleDiscardProgress = (pillarId: PillarId) => {
    clearPillarProgress(pillarId);
    setSavedProgressByPillar((prev) => {
      const next = { ...prev };
      delete next[pillarId];
      return next;
    });
  };

  const handleSelectAnswer = (
    questionId: number,
    value: number | 'A' | 'B' | 'C' | 'D' | null
  ) => {
    const existingImportance = answers[questionId]?.importance ?? 'normal';
    const nextAnswers: Record<number, UserAnswer> = {
      ...answers,
      [questionId]: {
        questionId,
        value,
        importance: existingImportance,
      },
    };
    setAnswers(nextAnswers);
    setQuestions((prevQueue) =>
      adaptQuestionQueue(activePillar, prevQueue, currentIndex, nextAnswers, depth)
    );
  };

  const handleChangeImportance = (questionId: number, importance: ImportanceWeight) => {
    setAnswers((prev) => {
      const existing = prev[questionId];
      if (!existing) {
        return {
          ...prev,
          [questionId]: {
            questionId,
            value: null,
            importance,
          },
        };
      }
      return {
        ...prev,
        [questionId]: {
          ...existing,
          importance,
        },
      };
    });
  };

  const handleFinishTest = () => {
    const computed = evaluatePillar(activePillar, depth, questions, answers);
    setActiveResult(computed);
    setResultsByPillar((prev) => ({ ...prev, [activePillarId]: computed }));
    setResultsByPillarAndDepth((prev) => ({
      ...prev,
      [activePillarId]: {
        ...(prev[activePillarId] ?? {}),
        [depth]: computed,
      },
    }));
    savePillarResult(computed);
    clearPillarProgress(activePillarId);
    setSavedProgressByPillar((prev) => {
      const next = { ...prev };
      delete next[activePillarId];
      return next;
    });
    setView('results');
    window.scrollTo(0, 0);
  };

  const handleViewResult = (pillarId: PillarId, targetDepth?: TestDepth) => {
    const res = targetDepth
      ? resultsByPillarAndDepth[pillarId]?.[targetDepth] ??
        loadPillarResultByDepth(pillarId, targetDepth)
      : resultsByPillar[pillarId];
    if (!res) return;
    setActivePillarId(pillarId);
    setActiveResult(res);
    setView('results');
    window.scrollTo(0, 0);
  };

  const handleToggleTheme = () => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        root.classList.remove('theme-switching');
      });
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-graphite dark:bg-charcoal dark:text-[#F2EFE9]">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenDonate={() => setDonateOpen(true)}
        onGoHome={() => setView('landing')}
        onOpenSynthesis={() => {
          setView('synthesis');
          window.scrollTo(0, 0);
        }}
        completedCount={completedCount}
        activePillar={activePillarId}
        showHomeAction={view !== 'landing'}
      />

      <div className="flex flex-1 flex-col">
        {view === 'landing' && (
          <LandingView
            pillars={PILLARS}
            savedProgressByPillar={savedProgressByPillar}
            resultsByPillar={resultsByPillar}
            resultsByPillarAndDepth={resultsByPillarAndDepth}
            onStartTest={handleStartTest}
            onResumeProgress={handleResumeProgress}
            onDiscardProgress={handleDiscardProgress}
            onClearPillarData={handleClearPillarData}
            onClearAllData={handleClearAllData}
            onViewResult={handleViewResult}
            onOpenSynthesis={() => {
              setView('synthesis');
              window.scrollTo(0, 0);
            }}
          />
        )}

        {view === 'test' && (
          <TestRunner
            pillar={activePillar}
            depth={depth}
            questions={questions}
            currentIndex={currentIndex}
            answers={answers}
            onSelectAnswer={handleSelectAnswer}
            onChangeImportance={handleChangeImportance}
            onNavigate={setCurrentIndex}
            onFinish={handleFinishTest}
          />
        )}

        {view === 'results' && activeResult && (
          <Suspense fallback={null}>
            <ResultsView
              pillar={PILLAR_MAP[activeResult.pillarId]}
              result={activeResult}
              theme={theme}
              completedCount={completedCount}
              onGoHome={() => {
                setView('landing');
                window.scrollTo(0, 0);
              }}
              onOpenSynthesis={() => {
                setView('synthesis');
                window.scrollTo(0, 0);
              }}
              onRestart={() => handleStartTest(activeResult.pillarId, activeResult.depth)}
            />
          </Suspense>
        )}

        {view === 'synthesis' && (
          <Suspense fallback={null}>
            <WorldviewSynthesisView
              results={resultsByPillar}
              onOpenPillarResult={handleViewResult}
              onStartPillar={(pillarId) => handleStartTest(pillarId, 'essential')}
              onGoHome={() => {
                setView('landing');
                window.scrollTo(0, 0);
              }}
            />
          </Suspense>
        )}
      </div>

      {view !== 'test' && (
        <footer className="no-print border-t border-ivory-border/70 bg-ivory py-5 dark:border-charcoal-border/70 dark:bg-charcoal">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 text-xs text-graphite-muted sm:px-8 dark:text-[#A09D95]">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => {
                  setMethodologyPillar(activePillarId);
                  setMethodologyOpen(true);
                }}
                className="underline decoration-graphite/30 underline-offset-4 transition-colors hover:text-graphite dark:decoration-white/30 dark:hover:text-[#F2EFE9]"
              >
                Metodología
              </button>
              <button
                type="button"
                onClick={() => {
                  setLegalTab('privacy');
                  setLegalOpen(true);
                }}
                className="underline decoration-graphite/30 underline-offset-4 transition-colors hover:text-graphite dark:decoration-white/30 dark:hover:text-[#F2EFE9]"
              >
                Privacidad
              </button>
              <button
                type="button"
                onClick={() => {
                  setLegalTab('terms');
                  setLegalOpen(true);
                }}
                className="underline decoration-graphite/30 underline-offset-4 transition-colors hover:text-graphite dark:decoration-white/30 dark:hover:text-[#F2EFE9]"
              >
                Términos
              </button>
              <button
                type="button"
                onClick={() => {
                  setLegalTab('legal');
                  setLegalOpen(true);
                }}
                className="underline decoration-graphite/30 underline-offset-4 transition-colors hover:text-graphite dark:decoration-white/30 dark:hover:text-[#F2EFE9]"
              >
                Aviso legal
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://www.instagram.com/litterafilo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Litteráfilo"
                title="Instagram de Litteráfilo"
                className="inline-flex items-center gap-2 text-graphite-muted transition-colors hover:text-graphite dark:text-[#A09D95] dark:hover:text-[#F2EFE9]"
              >
                <img
                  src="./logo-litterafilo-light.png"
                  alt=""
                  className="h-4 w-4 shrink-0 object-contain dark:hidden"
                />
                <img
                  src="./logo-litterafilo.webp"
                  alt=""
                  className="hidden h-4 w-4 shrink-0 object-contain dark:block"
                />
                <span>Creado por Litteráfilo</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <div className="flex items-center gap-2">
                <AgoraLogo className="h-5 w-5 shrink-0 text-graphite dark:text-[#F2EFE9]" />
                <span className="translate-y-[1px] font-serif text-sm font-normal leading-none text-graphite dark:text-[#F2EFE9]">
                  Ágora
                </span>
              </div>
            </div>
          </div>
        </footer>
      )}

      <Suspense fallback={null}>
        {methodologyOpen && (
          <MethodologyModal
            open={methodologyOpen}
            onClose={() => setMethodologyOpen(false)}
            pillars={PILLARS}
            initialPillar={methodologyPillar}
          />
        )}

        {legalOpen && (
          <LegalModal
            open={legalOpen}
            initialTab={legalTab}
            onClose={() => setLegalOpen(false)}
            onClearLocalData={() => {
              clearAllPillarData();
              setSavedProgressByPillar({});
              setResultsByPillar({});
              setResultsByPillarAndDepth({});
              setActiveResult(null);
              if (view === 'results' || view === 'synthesis') {
                setView('landing');
              }
            }}
          />
        )}

        {donateOpen && (
          <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} />
        )}
      </Suspense>
    </div>
  );
}

export default App;
