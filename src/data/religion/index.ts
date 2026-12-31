import { PillarDataset, Vector7D } from '../../types/worldview';
import { RELIGION_AXES, RELIGION_AXIS_IDS } from './axes';
import { RELIGION_HISTORICAL } from './historicalFigures';
import { RELIGION_QUESTIONS } from './questions';
import { RELIGION_THINKERS } from './thinkers';
import { RELIGION_TRADITIONS } from './traditions';

export function generateReligionInsights(
  vector: Vector7D,
  answeredByAxis?: Record<string, number>
): string[] {
  const has = (id: string) => !answeredByAxis || (answeredByAxis[id] ?? 0) > 0;
  const axesWithData = RELIGION_AXIS_IDS.filter((id) => has(id));

  if (axesWithData.length < 4) {
    return [
      'Datos insuficientes para calcular afinidades: responde al menos 4 ejes con opciones distintas de «No lo sé».',
    ];
  }

  const insights: string[] = [];
  const t = vector.transcendence ?? 0;
  const fr = vector.faithReason ?? 0;
  const tm = vector.traditionMediation ?? 0;
  const sc = vector.sacredCosmos ?? 0;
  const sd = vector.salvationDestiny ?? 0;
  const wr = vector.worldRelation ?? 0;
  const rt = vector.religiousTruth ?? 0;

  if (has('transcendence') && has('faithReason') && has('traditionMediation') && t <= -40 && fr <= -40 && tm <= -40) {
    insights.push(
      'Teísmo sacramental e intelectualmente articulado: unes fe en un Dios personal trascendente con confianza en la armonía entre fe y razón y mediación litúrgica.'
    );
  }
  if (has('transcendence') && has('traditionMediation') && t <= -40 && tm >= 35) {
    insights.push(
      'Teísmo de conciencia libre: sostienes una relación personal viva con Dios pero rechazas mediaciones clericales o institucionales vinculantes.'
    );
  }
  if (has('transcendence') && has('sacredCosmos') && Math.abs(t) <= 35 && sc <= -40) {
    insights.push(
      'Sacralidad no-dual o panteísta: percibes el universo entero atravesado por presencia sagrada o unidad divina sin ceñirlo a un teísmo personal clásico.'
    );
  }
  if (has('traditionMediation') && has('religiousTruth') && tm <= -35 && Math.abs(rt) <= 25) {
    insights.push(
      'Perfil perenialista ortodoxo: valoras el rigor del rito tradicional y la doctrina firme, reconociendo a la vez una sabiduría metafísica convergente entre tradiciones.'
    );
  }
  if (has('transcendence') && has('worldRelation') && t <= -35 && wr <= -40) {
    insights.push(
      'Espiritualidad encarnada en el mundo: concibes la fidelidad espiritual como motor de transformación cultural, servicio y justicia en la historia.'
    );
  }
  if (has('worldRelation') && has('sacredCosmos') && wr >= 40 && sc <= -30) {
    insights.push(
      'Vocación contemplativa y ascética: priorizas el silencio, el desapego y la custodia de lo sagrado frente a la dispersión mundana.'
    );
  }
  if (has('transcendence') && has('salvationDestiny') && has('worldRelation') && t >= 45 && sd >= 45 && wr <= -35) {
    insights.push(
      'Humanismo secular comprometido: asumes un cosmos desencantado y la finitud mortal como llamada directa a la ética y responsabilidad en esta vida.'
    );
  }

  if (insights.length === 0) {
    const sorted = [...axesWithData].sort(
      (a, b) => Math.abs(vector[b] ?? 0) - Math.abs(vector[a] ?? 0)
    );
    const top1 = RELIGION_AXES.find((a) => a.id === sorted[0])!;
    const top2 = RELIGION_AXES.find((a) => a.id === sorted[1])!;
    const v1 = vector[top1.id] ?? 0;
    const v2 = vector[top2.id] ?? 0;
    insights.push(
      `Tus vectores religiosos más marcados son ${top1.shortName} (${v1 > 0 ? '+' : ''}${v1}) y ${top2.shortName} (${v2 > 0 ? '+' : ''}${v2}), combinados con posturas de síntesis en los ejes restantes.`
    );
  }

  return insights.slice(0, 4);
}

export const RELIGION_PILLAR: PillarDataset = {
  id: 'religion',
  order: 3,
  title: 'Pensamiento Religioso',
  shortTitle: 'Religioso',
  subtitle: 'Trascendencia, fe, liturgia, cosmos y salvación',
  description:
    'Indaga tu visión sobre lo Divino o Absoluto, la relación entre fe y razón, la mediación sacramental, el cosmos sagrado, la salvación, el ascetismo y el pluralismo religioso.',
  accentName: 'burgundy',
  labels: {
    traditionsTab: 'Tradiciones',
    traditionSingular: 'Tradición o postura',
    thinkersTab: 'Teólogos y Místicos',
    thinkerSingular: 'Teólogo o escritor espiritual',
    historicalTab: 'Figuras Históricas',
    historicalSingular: 'Figura histórica',
  },
  axes: RELIGION_AXES,
  questions: RELIGION_QUESTIONS,
  traditions: RELIGION_TRADITIONS,
  thinkers: RELIGION_THINKERS,
  historicalFigures: RELIGION_HISTORICAL,
  generateInsights: generateReligionInsights,
};
