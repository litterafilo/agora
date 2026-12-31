import { PillarDataset, Vector7D } from '../../types/worldview';
import { ART_AXES, ART_AXIS_IDS } from './axes';
import { ART_HISTORICAL_FIGURES } from './historicalFigures';
import { ART_QUESTIONS } from './questions';
import { ART_THINKERS } from './thinkers';
import { ART_TRADITIONS } from './traditions';

export function generateArtInsights(
  vector: Vector7D,
  answeredByAxis?: Record<string, number>
): string[] {
  const has = (id: string) => !answeredByAxis || (answeredByAxis[id] ?? 0) > 0;
  const axesWithData = ART_AXIS_IDS.filter((id) => has(id));

  if (axesWithData.length < 4) {
    return [
      'Datos insuficientes para calcular afinidades: responde al menos 4 ejes con opciones distintas de «No lo sé».',
    ];
  }

  const insights: string[] = [];

  if (
    has('form') &&
    has('beauty') &&
    has('craft') &&
    vector.form <= -35 &&
    vector.beauty <= -35 &&
    vector.craft <= -35
  ) {
    insights.push(
      'Clasicismo integral: entiendes el arte como disciplina exigente del oficio al servicio de la proporción, la armonía y la belleza perdurable.'
    );
  }
  if (has('form') && has('craft') && vector.form >= 35 && vector.craft >= 35) {
    insights.push(
      'Giro conceptual vanguardista: priorizas la idea, el gesto crítico y la ruptura formal por encima de la destreza artesanal tradicional.'
    );
  }
  if (has('form') && has('purpose') && vector.form <= -25 && vector.purpose <= -45) {
    insights.push(
      'Autonomía de la forma bella: defiendes la perfección formal y figurativa libre de propaganda política o moralizante.'
    );
  }
  if (has('form') && has('purpose') && vector.form <= -25 && vector.purpose >= 45) {
    insights.push(
      'Arte cívico o sacro comprensible: combinas lenguaje figurativo y oficio sólido con una clara vocación comunitaria, moral o espiritual.'
    );
  }
  if (has('form') && has('beauty') && vector.form >= 35 && vector.beauty <= -30) {
    insights.push(
      'Abstracción contemplativa: rechazas copiar figuras visibles, pero buscas orden, silencio y belleza pura en el color o el espacio.'
    );
  }
  if (has('medium') && has('temporality') && vector.medium >= 40 && vector.temporality >= 40) {
    insights.push(
      'Horizonte tecnocreativo: abrazas los medios digitales, audiovisuales y generativos como el lenguaje propio de nuestro tiempo.'
    );
  }

  if (insights.length === 0) {
    const ranked = axesWithData
      .map((id) => ({
        id,
        val: vector[id] ?? 0,
        abs: Math.abs(vector[id] ?? 0),
      }))
      .sort((a, b) => b.abs - a.abs);
    const top1 = ranked[0];
    const top2 = ranked[1];
    const axis1 = ART_AXES.find((a) => a.id === top1.id);
    const axis2 = ART_AXES.find((a) => a.id === top2.id);
    insights.push(
      `Sensibilidad artística personal: tus polos más definidos son ${axis1?.shortName ?? top1.id} (${top1.val > 0 ? `+${top1.val}` : top1.val}) y ${axis2?.shortName ?? top2.id} (${top2.val > 0 ? `+${top2.val}` : top2.val}), combinando criterios propios entre tradición y modernidad.`
    );
  }

  return insights;
}

export const ART_PILLAR: PillarDataset = {
  id: 'art',
  order: 4,
  title: 'Pensamiento Artístico',
  shortTitle: 'Artístico',
  subtitle: 'Estética, Forma y Creación',
  description:
    'Explora qué define una obra de arte: mímesis o vanguardia, belleza o provocación, autonomía o compromiso, oficio manual o concepto, materia o medio digital.',
  accentName: 'sage',
  labels: {
    traditionsTab: 'Corrientes',
    traditionSingular: 'Corriente artística',
    thinkersTab: 'Artistas y Teóricos',
    thinkerSingular: 'Artista o teórico',
    historicalTab: 'Mecenas y Referentes',
    historicalSingular: 'Figura histórica',
  },
  axes: ART_AXES,
  questions: ART_QUESTIONS,
  traditions: ART_TRADITIONS,
  thinkers: ART_THINKERS,
  historicalFigures: ART_HISTORICAL_FIGURES,
  generateInsights: generateArtInsights,
};
