import { PillarDataset, Vector7D } from '../../types/worldview';
import { AXES, AXIS_IDS } from './axes';
import { HISTORICAL_FIGURES } from './historicalFigures';
import { IDEOLOGIES } from './ideologies';
import { PARTIES } from './parties';
import { QUESTIONS } from './questions';
import { THINKERS } from './thinkers';

export function generatePoliticalInsights(
  vector: Vector7D,
  answeredByAxis?: Record<string, number>
): string[] {
  const has = (id: string) => !answeredByAxis || (answeredByAxis[id] ?? 0) > 0;
  const axesWithData = AXIS_IDS.filter((id) => has(id));

  if (axesWithData.length < 4) {
    return [
      'Datos insuficientes para calcular afinidades: responde al menos 4 ejes con opciones distintas de «No lo sé».',
    ];
  }

  const insights: string[] = [];

  if (
    has('economy') &&
    has('property') &&
    has('territory') &&
    (vector.economy ?? 0) >= 20 &&
    (vector.property ?? 0) <= -30 &&
    (vector.territory ?? 0) <= -30
  ) {
    insights.push(
      'Tensión distributista y descentralizada: defiendes límites a la desigualdad económica pero protegiendo la propiedad privada difundida y el autogobierno territorial.'
    );
  }
  if (
    has('economy') &&
    has('culture') &&
    (vector.economy ?? 0) <= -25 &&
    (vector.culture ?? 0) <= -35
  ) {
    insights.push(
      'Síntesis liberal-conservadora o paleolibertaria: articulas libertad contractual y mercado abierto con respeto por normas morales e instituciones heredadas.'
    );
  }
  if (
    has('economy') &&
    has('sovereignty') &&
    (vector.economy ?? 0) >= 35 &&
    (vector.sovereignty ?? 0) <= -30
  ) {
    insights.push(
      'Perfil socio-soberanista: vinculas la protección del trabajo y la redistribución material a la existencia de una comunidad nacional delimitada.'
    );
  }
  if (
    has('authority') &&
    has('community') &&
    (vector.authority ?? 0) <= -45 &&
    (vector.community ?? 0) >= 35
  ) {
    insights.push(
      'Comunitarismo no estatal: distingues nítidamente entre sociedad y Estado, apostando por vínculos locales, familias y cuerpos intermedios autónomos antes que por la burocracia central.'
    );
  }
  if (
    has('authority') &&
    has('legitimacy') &&
    (vector.authority ?? 0) >= 40 &&
    (vector.legitimacy ?? 0) <= -40
  ) {
    insights.push(
      'Realismo institucional o técnico: priorizas la estabilidad del Estado, la autoridad ejecutiva competente y el criterio experto frente a la volatilidad asamblearia.'
    );
  }
  if (
    has('authority') &&
    has('legitimacy') &&
    (vector.authority ?? 0) <= -45 &&
    (vector.legitimacy ?? 0) >= 40
  ) {
    insights.push(
      'Autogobierno radical: combinas desconfianza hacia la centralización estatal con preferencia por la democracia directa, vecinal o confederal.'
    );
  }
  if (
    has('ecology') &&
    has('culture') &&
    (vector.ecology ?? 0) >= 40 &&
    (vector.culture ?? 0) <= -25
  ) {
    insights.push(
      'Ecologismo de arraigo (oikophilia): concibes la conservación natural y la escala humana como prolongación del cuidado intergeneracional del propio hogar y territorio.'
    );
  }
  if (
    has('ecology') &&
    has('authority') &&
    (vector.ecology ?? 0) <= -40 &&
    (vector.authority ?? 0) >= 30
  ) {
    insights.push(
      'Prometeísmo desarrollista: ves en la capacidad directiva estatal y la aceleración científica e industrial la vía principal de fortaleza y progreso.'
    );
  }
  if (
    has('economy') &&
    has('culture') &&
    has('sovereignty') &&
    (vector.economy ?? 0) <= -35 &&
    (vector.culture ?? 0) >= 35 &&
    (vector.sovereignty ?? 0) >= 30
  ) {
    insights.push(
      'Cosmopolitismo de mercado abierto: reúnes dinamismo económico privado, autonomía ética individual y apertura supranacional.'
    );
  }

  if (insights.length === 0) {
    const sorted = [...axesWithData].sort(
      (a, b) => Math.abs(vector[b] ?? 0) - Math.abs(vector[a] ?? 0)
    );
    const top1 = AXES.find((a) => a.id === sorted[0])!;
    const top2 = AXES.find((a) => a.id === sorted[1])!;
    const v1 = vector[top1.id] ?? 0;
    const v2 = vector[top2.id] ?? 0;
    insights.push(
      `Tus vectores con mayor definición son ${top1.shortName} (${v1 > 0 ? '+' : ''}${v1}) y ${top2.shortName} (${v2 > 0 ? '+' : ''}${v2}), manteniendo posiciones matizadas o de equilibrio en los ejes restantes.`
    );
  }

  return insights.slice(0, 4);
}

export const POLITICS_PILLAR: PillarDataset = {
  id: 'politics',
  order: 2,
  title: 'Pensamiento Político',
  shortTitle: 'Político',
  subtitle: 'Economía, propiedad, Estado, territorio, soberanía y orden cívico',
  description:
    'Analiza tu posición en nueve ejes: economía, propiedad, Estado, territorio, cultura, soberanía, comunidad, legitimidad y ecología.',
  accentName: 'slate',
  labels: {
    traditionsTab: 'Corrientes',
    traditionSingular: 'Corriente ideológica',
    thinkersTab: 'Pensadores',
    thinkerSingular: 'Pensador político',
    historicalTab: 'Figuras Históricas',
    historicalSingular: 'Estadista histórico',
    movementsTab: 'Partidos y Movimientos',
    movementSingular: 'Partido o movimiento',
  },
  axes: AXES,
  questions: QUESTIONS,
  traditions: IDEOLOGIES,
  thinkers: THINKERS,
  historicalFigures: HISTORICAL_FIGURES,
  movements: PARTIES,
  generateInsights: generatePoliticalInsights,
};
