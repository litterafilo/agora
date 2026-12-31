import { PillarDataset, Vector7D } from '../../types/worldview';
import { PHILOSOPHY_AXES, PHILOSOPHY_AXIS_IDS } from './axes';
import { PHILOSOPHY_HISTORICAL } from './historicalFigures';
import { PHILOSOPHY_QUESTIONS } from './questions';
import { PHILOSOPHY_SCHOOLS } from './schools';
import { PHILOSOPHY_THINKERS } from './thinkers';

export function generatePhilosophyInsights(
  vector: Vector7D,
  answeredByAxis?: Record<string, number>
): string[] {
  const has = (id: string) => !answeredByAxis || (answeredByAxis[id] ?? 0) > 0;
  const axesWithData = PHILOSOPHY_AXIS_IDS.filter((id) => has(id));

  if (axesWithData.length < 4) {
    return [
      'Datos insuficientes para calcular afinidades: responde al menos 4 ejes con opciones distintas de «No lo sé».',
    ];
  }

  const insights: string[] = [];

  if (
    has('metaphysics') &&
    has('epistemology') &&
    has('moralObjectivity') &&
    (vector.metaphysics ?? 0) <= -35 &&
    (vector.epistemology ?? 0) <= -35 &&
    (vector.moralObjectivity ?? 0) <= -35
  ) {
    insights.push(
      'Realismo metafísico y moral integrado: vinculas la existencia de naturalezas reales con la capacidad cognitiva de alcanzar verdades objetivas y bienes éticos intrínsecos.'
    );
  }
  if (
    has('metaphysics') &&
    has('freedom') &&
    (vector.metaphysics ?? 0) >= 35 &&
    (vector.freedom ?? 0) <= -35
  ) {
    insights.push(
      'Existencialismo de la libertad sin esencias: rechazas naturalezas fijas o esencias previas, pero defiendes con firmeza la irreductibilidad y autonomía de la conciencia libre frente al determinismo.'
    );
  }
  if (
    has('epistemology') &&
    has('mind') &&
    (vector.epistemology ?? 0) <= -35 &&
    (vector.mind ?? 0) >= 40
  ) {
    insights.push(
      'Naturalismo científico realista: combinas confianza objetiva en el conocimiento empírico con una explicación materialista o fisicalista de la mente.'
    );
  }
  if (
    has('cosmos') &&
    has('aesthetics') &&
    (vector.cosmos ?? 0) <= -35 &&
    (vector.aesthetics ?? 0) <= -35
  ) {
    insights.push(
      'Cosmovisión armónica clásica: percibes una continuidad profunda entre inteligibilidad del cosmos y canon objetivo de belleza y proporción.'
    );
  }
  if (
    has('tradition') &&
    has('epistemology') &&
    (vector.tradition ?? 0) <= -40 &&
    (vector.epistemology ?? 0) >= 20
  ) {
    insights.push(
      'Hermenéutica o fideísmo sapiencial: desconfías de la razón desencarnada absoluta, pero confías en la sabiduría acumulada de las tradiciones vivas.'
    );
  }
  if (
    has('cosmos') &&
    has('moralObjectivity') &&
    (vector.cosmos ?? 0) >= 45 &&
    (vector.moralObjectivity ?? 0) <= -25
  ) {
    insights.push(
      'Humanismo trágico de la dignidad: aunque no percibes finalidad cósmica escrita en el universo, sostienes la objetividad moral y la responsabilidad personal sin reducirlas a mera convención.'
    );
  }
  if (
    has('metaphysics') &&
    has('tradition') &&
    (vector.metaphysics ?? 0) >= 45 &&
    (vector.tradition ?? 0) >= 45
  ) {
    insights.push(
      'Crítica constructivista y genealógica: interpretas esencias, cánones y tradiciones como producciones históricas abiertas a revisión y deconstrucción.'
    );
  }

  if (insights.length === 0) {
    const sorted = [...axesWithData].sort(
      (a, b) => Math.abs(vector[b] ?? 0) - Math.abs(vector[a] ?? 0)
    );
    const top1 = PHILOSOPHY_AXES.find((a) => a.id === sorted[0])!;
    const top2 = PHILOSOPHY_AXES.find((a) => a.id === sorted[1])!;
    const v1 = vector[top1.id] ?? 0;
    const v2 = vector[top2.id] ?? 0;
    insights.push(
      `Tus ejes filosóficos más definidos son ${top1.shortName} (${v1 > 0 ? '+' : ''}${v1}) y ${top2.shortName} (${v2 > 0 ? '+' : ''}${v2}), manteniendo síntesis equilibradas en las dimensiones restantes.`
    );
  }

  return insights.slice(0, 4);
}

export const PHILOSOPHY_PILLAR: PillarDataset = {
  id: 'philosophy',
  order: 1,
  title: 'Pensamiento Filosófico',
  shortTitle: 'Filosófico',
  subtitle: 'Ser, conocimiento, moral, mente, libertad, sentido, estética y tradición',
  description:
    'Explora tu posición en nueve ejes: metafísica, conocimiento, moral objetiva, criterio moral, mente, libertad, sentido, estética y tradición.',
  accentName: 'bronze',
  labels: {
    traditionsTab: 'Escuelas',
    traditionSingular: 'Escuela filosófica',
    thinkersTab: 'Pensadores',
    thinkerSingular: 'Filósofo o escritor',
    historicalTab: 'Figuras Históricas',
    historicalSingular: 'Figura histórica',
  },
  axes: PHILOSOPHY_AXES,
  questions: PHILOSOPHY_QUESTIONS,
  traditions: PHILOSOPHY_SCHOOLS,
  thinkers: PHILOSOPHY_THINKERS,
  historicalFigures: PHILOSOPHY_HISTORICAL,
  generateInsights: generatePhilosophyInsights,
};
