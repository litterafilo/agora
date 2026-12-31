import { PillarEvaluationResult, PillarId } from '../types/worldview';

export interface SynthesisFinding {
  kind: 'harmony' | 'tension';
  title: string;
  pillarsInvolved: PillarId[];
  detail: string;
}

export interface WorldviewSynthesisReport {
  completedPillars: PillarId[];
  archetypeTitle: string;
  archetypeSummary: string;
  findings: SynthesisFinding[];
}

export function analyzeWorldviewSynthesis(
  results: Partial<Record<PillarId, PillarEvaluationResult>>
): WorldviewSynthesisReport {
  const hasMinAxes = (res?: PillarEvaluationResult) =>
    Boolean(res) &&
    res!.traditions.length > 0 &&
    res!.axisAnalyses.filter((a) => a.answeredCount > 0).length >= 4;

  const completed: PillarId[] = (['philosophy', 'politics', 'religion', 'art'] as PillarId[]).filter(
    (id) => hasMinAxes(results[id])
  );

  const philResult = hasMinAxes(results.philosophy) ? results.philosophy : undefined;
  const polResult = hasMinAxes(results.politics) ? results.politics : undefined;
  const relResult = hasMinAxes(results.religion) ? results.religion : undefined;
  const artResult = hasMinAxes(results.art) ? results.art : undefined;

  const phil = philResult?.vector;
  const pol = polResult?.vector;
  const rel = relResult?.vector;
  const art = artResult?.vector;

  const hasAxis = (res: PillarEvaluationResult | undefined, axisId: string) =>
    !res || (res.axisAnalyses.find((a) => a.axis.id === axisId)?.answeredCount ?? 0) > 0;
  const philHas = (axisId: string) => hasAxis(philResult, axisId);
  const polHas = (axisId: string) => hasAxis(polResult, axisId);
  const relHas = (axisId: string) => hasAxis(relResult, axisId);
  const artHas = (axisId: string) => hasAxis(artResult, axisId);

  const findings: SynthesisFinding[] = [];

  // Philosophy <-> Politics
  if (phil && pol) {
    if (philHas('moralObjectivity') && polHas('community') && (phil.moralObjectivity ?? 0) <= -30 && (pol.community ?? 0) >= 25) {
      findings.push({
        kind: 'harmony',
        title: 'Continuidad entre ética de la virtud y bien común político',
        pillarsInvolved: ['philosophy', 'politics'],
        detail:
          'Tu filosofía moral teleológica respalda coherentemente una política orientada al bien común y a los deberes comunitarios por encima del mero contrato individual.',
      });
    }
    if (philHas('metaphysics') && polHas('culture') && (phil.metaphysics ?? 0) >= 30 && (pol.culture ?? 0) <= -30) {
      findings.push({
        kind: 'tension',
        title: 'Conservadurismo escéptico o nominalista',
        pillarsInvolved: ['philosophy', 'politics'],
        detail:
          'En metafísica desconfías de esencias universales fijas, pero en política valoras las costumbres históricas y el arraigo cultural como diques prudentes (afín a Hume u Oakeshott).',
      });
    }
    if (philHas('freedom') && polHas('authority') && polHas('community') && (phil.freedom ?? 0) >= 35 && (pol.authority ?? 0) <= -35 && (pol.community ?? 0) <= -35) {
      findings.push({
        kind: 'tension',
        title: 'Tensión entre determinismo ontológico y libertad política radical',
        pillarsInvolved: ['philosophy', 'politics'],
        detail:
          'Tiendes a explicar la mente humana desde el determinismo naturalista mientras defiendes una máxima autonomía jurídica del individuo frente al Estado.',
      });
    }
    if (philHas('epistemology') && polHas('legitimacy') && (phil.epistemology ?? 0) <= -35 && (pol.legitimacy ?? 0) <= -35) {
      findings.push({
        kind: 'harmony',
        title: 'Realismo epistémico y prudencia institucional',
        pillarsInvolved: ['philosophy', 'politics'],
        detail:
          'Tu confianza en verdades objetivas se traduce políticamente en aprecio por magistraturas competentes y contrapesos frente a la volatilidad mayoritaria.',
      });
    }
  }

  // Philosophy <-> Religion
  if (phil && rel) {
    if (philHas('metaphysics') && relHas('transcendence') && relHas('faithReason') && (phil.metaphysics ?? 0) <= -35 && (rel.transcendence ?? 0) <= -35 && (rel.faithReason ?? 0) <= -35) {
      findings.push({
        kind: 'harmony',
        title: 'Síntesis clásica de metafísica del ser y teología natural',
        pillarsInvolved: ['philosophy', 'religion'],
        detail:
          'Tu realismo ontológico y tu confianza en la armonía fe–razón convergen en una arquitectura intelectual unificada de raíz clásica o escolástica.',
      });
    }
    if (philHas('cosmos') && relHas('transcendence') && (phil.cosmos ?? 0) >= 40 && (rel.transcendence ?? 0) >= 40) {
      findings.push({
        kind: 'harmony',
        title: 'Coherencia inmanentista y asunción de la finitud',
        pillarsInvolved: ['philosophy', 'religion'],
        detail:
          'Asumes de manera consistente la contingencia del cosmos en filosofía y la ausencia de orden sobrenatural o inmortalidad personal en religión.',
      });
    }
    if (philHas('cosmos') && relHas('transcendence') && (phil.cosmos ?? 0) >= 35 && (rel.transcendence ?? 0) <= -35) {
      findings.push({
        kind: 'tension',
        title: 'Fe trágica o existencialista',
        pillarsInvolved: ['philosophy', 'religion'],
        detail:
          'Experimentas el mundo desde la finitud, la angustia o la falta de garantías racionales claras, pero mantienes una adhesión viva a Dios (resonancia con Pascal, Unamuno o Kierkegaard).',
      });
    }
    if (philHas('tradition') && relHas('religiousTruth') && (phil.tradition ?? 0) <= -40 && Math.abs(rel.religiousTruth ?? 100) <= 25) {
      findings.push({
        kind: 'harmony',
        title: 'Convergencia sapiencial perenne',
        pillarsInvolved: ['philosophy', 'religion'],
        detail:
          'Tu aprecio por la filosofía perenne armoniza con el reconocimiento de una sabiduría metafísica compartida en el núcleo de las tradiciones ortodoxas.',
      });
    }
  }

  // Politics <-> Religion
  if (pol && rel) {
    if (polHas('authority') && polHas('community') && relHas('sacredCosmos') && (pol.authority ?? 0) <= -35 && (pol.community ?? 0) >= 30 && (rel.sacredCosmos ?? 0) <= -35) {
      findings.push({
        kind: 'harmony',
        title: 'Subsidiariedad orgánica y cosmos sacramentado',
        pillarsInvolved: ['politics', 'religion'],
        detail:
          'Concibes las comunidades locales, familias y oficios como ordenaciones vivas dentro de una creación con sentido sagrado y medida humana.',
      });
    }
    if (polHas('culture') && relHas('transcendence') && (pol.culture ?? 0) <= -35 && (rel.transcendence ?? 0) >= 40) {
      findings.push({
        kind: 'tension',
        title: 'Tradicionalismo cultural secular',
        pillarsInvolved: ['politics', 'religion'],
        detail:
          'Defiendes la continuidad histórica, las instituciones heredadas y las costumbres nacionales en política sin sostener una metafísica religiosa teísta.',
      });
    }
    if (polHas('culture') && relHas('traditionMediation') && (pol.culture ?? 0) >= 35 && (rel.traditionMediation ?? 0) <= -35) {
      findings.push({
        kind: 'tension',
        title: 'Tensión entre sacramentalismo religioso y reformismo cultural',
        pillarsInvolved: ['politics', 'religion'],
        detail:
          'Valoras la liturgia y la mediación institucional en la esfera sagrada mientras favoreces la ruptura normativa o el pluralismo reformista en el orden cívico.',
      });
    }
    if (polHas('economy') && relHas('worldRelation') && (pol.economy ?? 0) >= 35 && (rel.worldRelation ?? 0) <= -40) {
      findings.push({
        kind: 'harmony',
        title: 'Compromiso temporal y justicia social',
        pillarsInvolved: ['politics', 'religion'],
        detail:
          'Tu visión espiritual o ética rechaza la evasión del mundo y converge con una preocupación activa por la equidad material y las estructuras sociales.',
      });
    }
  }

  // Cross-pillar Art insights
  if (phil && art) {
    if (
      philHas('aesthetics') &&
      artHas('form') &&
      artHas('beauty') &&
      (phil.aesthetics ?? 0) <= -30 &&
      (art.form ?? 0) <= -30 &&
      (art.beauty ?? 0) <= -30
    ) {
      findings.push({
        kind: 'harmony',
        title: 'Platonismo o clasicismo estético coherente',
        pillarsInvolved: ['philosophy', 'art'],
        detail:
          'Tu defensa filosófica de la belleza objetiva se refleja directamente en tu aprecio por la proporción, el oficio y el canon artístico.',
      });
    }
    if (philHas('tradition') && artHas('form') && (phil.tradition ?? 0) >= 35 && (art.form ?? 0) <= -35) {
      findings.push({
        kind: 'tension',
        title: 'Pensamiento crítico con gusto clásico',
        pillarsInvolved: ['philosophy', 'art'],
        detail:
          'Aunque en filosofía cuestionas las tradiciones heredadas, en arte sigues valorando la figuración, el oficio exigente y la armonía clásica.',
      });
    }
  }

  if (pol && art) {
    if (polHas('economy') && artHas('purpose') && (pol.economy ?? 0) >= 30 && (art.purpose ?? 0) >= 35) {
      findings.push({
        kind: 'harmony',
        title: 'Arte cívico y compromiso social',
        pillarsInvolved: ['politics', 'art'],
        detail:
          'Tu preocupación política por la justicia material converge con una visión del arte comprometido y cercano al espacio público.',
      });
    }
    if (polHas('community') && artHas('purpose') && (pol.community ?? 0) <= -35 && (art.purpose ?? 0) <= -40) {
      findings.push({
        kind: 'harmony',
        title: 'Autonomía individual y libertad estética',
        pillarsInvolved: ['politics', 'art'],
        detail:
          'Defiendes tanto la libertad privada frente al Estado como la autonomía absoluta del artista frente a cualquier agenda moral o política.',
      });
    }
  }

  if (findings.length === 0) {
    findings.push({
      kind: 'harmony',
      title: 'Cosmovisión equilibrada y no dogmática',
      pillarsInvolved: completed,
      detail:
        'Tus respuestas en los pilares evaluados muestran matices propios que evitan alineamientos automáticos de bloque, articulando criterios independientes en cada esfera.',
    });
  }

  // Synthesize overall archetype headline
  const philName = philResult?.traditions[0]?.item.name;
  const polName = polResult?.traditions[0]?.item.name;
  const relName = relResult?.traditions[0]?.item.name;
  const artName = artResult?.traditions[0]?.item.name;

  const activeNames = [philName, polName, relName, artName].filter(Boolean) as string[];
  const archetypeTitle = activeNames.join(' · ');

  const tensionCount = findings.filter((f) => f.kind === 'tension').length;
  const harmonyCount = findings.filter((f) => f.kind === 'harmony').length;

  const archetypeSummary =
    tensionCount > harmonyCount
      ? 'Tu cosmovisión destaca por su independencia sincrética: combina convicciones que raramente conviven en los paquetes doctrinales convencionales, revelando síntesis personales originales.'
      : 'Tu cosmovisión presenta una arquitectura interna altamente coherente: las premisas de fondo que sostienes en un ámbito encuentran eco estructural en los demás.';

  return {
    completedPillars: completed,
    archetypeTitle,
    archetypeSummary,
    findings,
  };
}
