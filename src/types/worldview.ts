export type PillarId = 'philosophy' | 'politics' | 'religion' | 'art';

export type Vector7D = Record<string, number>;

export interface AxisDefinition {
  id: string;
  order: number;
  name: string;
  shortName: string;
  negativePole: {
    label: string;
    shortLabel: string;
    summary: string;
  };
  /** Optional intermediate anchor for tripolar conceptual axes (e.g. pantheism, perennial wisdom) */
  middlePole?: {
    label: string;
    shortLabel: string;
  };
  positivePole: {
    label: string;
    shortLabel: string;
    summary: string;
  };
  academicDescription: string;
}

export type TestDepth = 'essential' | 'deep' | 'exhaustive';

export type ImportanceWeight = 'low' | 'normal' | 'high' | 'fundamental';

export type QuestionFormat = 'likert' | 'dilemma';

export type QuestionBranch =
  | 'universal'
  | 'theist'
  | 'non_theist'
  | 'branch_neg'
  | 'branch_pos';

export interface LikertQuestion {
  id: number;
  format: 'likert';
  primaryAxis: string;
  weights: Vector7D;
  depths: TestDepth[];
  branch?: QuestionBranch;
  theme: string;
  prompt: string;
  contextNote?: string;
}

export interface DilemmaOption {
  key: 'A' | 'B' | 'C' | 'D';
  label: string;
  effects: Vector7D;
}

export interface DilemmaQuestion {
  id: number;
  format: 'dilemma';
  primaryAxis: string;
  depths: TestDepth[];
  branch?: QuestionBranch;
  theme: string;
  prompt: string;
  shuffleOptions?: boolean;
  options: DilemmaOption[];
}

export type Question = LikertQuestion | DilemmaQuestion;

export interface UserAnswer {
  questionId: number;
  value: number | 'A' | 'B' | 'C' | 'D' | null;
  importance: ImportanceWeight;
}

export interface TraditionEntry {
  id: string;
  name: string;
  family: string;
  vector: Vector7D;
  axisWeights?: Record<string, number>;
  summary: string;
  corePremises: string[];
  distinguishingNote: string;
}

export interface ThinkerEntry {
  id: string;
  name: string;
  era: string;
  tradition: string;
  vector: Vector7D;
  keyWork: string;
  thesis: string;
}

export interface HistoricalFigureEntry {
  id: string;
  name: string;
  period: string;
  role: string;
  vector: Vector7D;
  profile: string;
}

export interface MovementEntry {
  id: string;
  name: string;
  regionOrContext: string;
  era: string;
  tradition: string;
  vector: Vector7D;
  programmaticSummary: string;
}

export interface AffinityMatch<T> {
  item: T;
  compositeScore: number;
  cosineSimilarity: number;
  euclideanProximity: number;
  rawCosine: number;
}

export interface AxisAnalysis {
  axis: AxisDefinition;
  score: number;
  salience: number;
  answeredCount: number;
  interpretation: string;
}

export interface PillarEvaluationResult {
  pillarId: PillarId;
  depth: TestDepth;
  completedAt: string;
  vector: Vector7D;
  axisAnalyses: AxisAnalysis[];
  traditions: AffinityMatch<TraditionEntry>[];
  thinkers: AffinityMatch<ThinkerEntry>[];
  historicalFigures: AffinityMatch<HistoricalFigureEntry>[];
  movements?: AffinityMatch<MovementEntry>[];
  syncreticInsights: string[];
}

export interface PillarDataset {
  id: PillarId;
  order: 1 | 2 | 3 | 4;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  accentName: 'bronze' | 'slate' | 'burgundy' | 'sage';
  labels: {
    traditionsTab: string;
    traditionSingular: string;
    thinkersTab: string;
    thinkerSingular: string;
    historicalTab: string;
    historicalSingular: string;
    movementsTab?: string;
    movementSingular?: string;
  };
  axes: AxisDefinition[];
  questions: Question[];
  traditions: TraditionEntry[];
  thinkers: ThinkerEntry[];
  historicalFigures: HistoricalFigureEntry[];
  movements?: MovementEntry[];
  generateInsights: (
    vector: Vector7D,
    answeredByAxis?: Record<string, number>
  ) => string[];
}
