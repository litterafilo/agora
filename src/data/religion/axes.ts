import { AxisDefinition } from '../../types/worldview';

export const RELIGION_AXES: AxisDefinition[] = [
  {
    id: 'transcendence',
    order: 1,
    name: 'Trascendencia',
    shortName: 'Trascendencia',
    negativePole: {
      label: 'Teísmo personal trascendente',
      shortLabel: 'Teísmo Personal',
      summary:
        'Existe un Dios creador personal, consciente y libre, distinto del mundo pero presente en él por su providencia y amor.',
    },
    middlePole: {
      label: 'Panenteísmo / Panteísmo / No-dualidad',
      shortLabel: 'Panenteísmo / Panteísmo',
    },
    positivePole: {
      label: 'Naturalismo ateo / Inmanentismo',
      shortLabel: 'Inmanentismo / Ateísmo',
      summary:
        'La naturaleza física y la historia humana constituyen la totalidad de lo real sin divinidad creadora ni orden sobrenatural.',
    },
    academicDescription:
      'Explora la concepción de lo Último: desde un Creador personal trascendente hasta la inmanencia panteísta/no-dual o el naturalismo sin Dios.',
  },
  {
    id: 'faithReason',
    order: 2,
    name: 'Fe',
    shortName: 'Fe',
    negativePole: {
      label: 'Armonía fe–razón / Teología natural',
      shortLabel: 'Armonía Fe–Razón',
      summary:
        'La razón filosófica puede conocer la existencia del fundamento divino y armonizarse sin contradicción con la revelación.',
    },
    middlePole: {
      label: 'Misticismo apofático / Fideísmo',
      shortLabel: 'Misticismo / Fideísmo',
    },
    positivePole: {
      label: 'Racionalismo secular / Empirismo',
      shortLabel: 'Racionalismo Secular',
      summary:
        'Solo la evidencia empírica y la razón crítica autónoma son legítimas; las afirmaciones religiosas carecen de respaldo epistémico objetivo.',
    },
    academicDescription:
      'Mide la relación entre el asentimiento espiritual, la vía negativa mística y las exigencias de la demostración racional o empírica.',
  },
  {
    id: 'traditionMediation',
    order: 3,
    name: 'Mediación',
    shortName: 'Mediación',
    negativePole: {
      label: 'Sacramentalismo / Autoridad litúrgica e institucional',
      shortLabel: 'Liturgia e Institución',
      summary:
        'Lo sagrado se transmite fielmente a través de ritos, sacramentos, escritura interpretada en comunidad y sucesión institucional.',
    },
    positivePole: {
      label: 'Espiritualidad personal / Libre examen / No institucional',
      shortLabel: 'Interioridad / Libre Examen',
      summary:
        'La relación con lo último o el sentido vital ocurre directamente en la conciencia libre del individuo sin mediación eclesial vinculante.',
    },
    academicDescription:
      'Contrasta la mediación sacramental, litúrgica y comunitaria frente a la espiritualidad interior autónoma o la conciencia secular libre.',
  },
  {
    id: 'sacredCosmos',
    order: 4,
    name: 'Cosmos',
    shortName: 'Cosmos',
    negativePole: {
      label: 'Universo sacramentado / Orden providencial',
      shortLabel: 'Cosmos Sacramentado',
      summary:
        'El mundo material es creación cargada de signos simbólicos, sacralidad, tiempo litúrgico y cuidado providencial.',
    },
    positivePole: {
      label: 'Mundo desencantado / Mecánico / Profano',
      shortLabel: 'Cosmos Profano',
      summary:
        'El universo opera según leyes naturales impersonales sin aura sagrada intrínseca; los significados espirituales son proyecciones humanas.',
    },
    academicDescription:
      'Indaga si el mundo físico participa de una dimensión simbólica y sagrada o constituye un orden estrictamente profano y mecánico.',
  },
  {
    id: 'salvationDestiny',
    order: 5,
    name: 'Salvación',
    shortName: 'Salvación',
    negativePole: {
      label: 'Gracia / Redención / Inmortalidad personal',
      shortLabel: 'Gracia e Inmortalidad',
      summary:
        'La plenitud humana trasciende la muerte como salvación gratuita e inmortalidad personal en comunión con Dios.',
    },
    middlePole: {
      label: 'Liberación cíclica / Autoperfeccionamiento',
      shortLabel: 'Despertar / Liberación',
    },
    positivePole: {
      label: 'Finitud terrenal',
      shortLabel: 'Finitud Terrenal',
      summary:
        'La existencia consciente concluye definitivamente con la muerte biológica; toda realización humana se juega en este mundo finito.',
    },
    academicDescription:
      'Compara la escatología de gracia e inmortalidad personal, las vías orientales de despertar o liberación y la asunción lúcida de la finitud.',
  },
  {
    id: 'worldRelation',
    order: 6,
    name: 'Mundo',
    shortName: 'Mundo',
    negativePole: {
      label: 'Encarnación y transformación cultural del orden temporal',
      shortLabel: 'Encarnación Cultural',
      summary:
        'La convicción espiritual o ética exige comprometerse activamente con la cultura, el trabajo, la justicia y la vida pública temporal.',
    },
    positivePole: {
      label: 'Ascetismo / Separación estricta entre sagrado y profano',
      shortLabel: 'Ascetismo y Separación',
      summary:
        'La autenticidad espiritual o contemplativa exige desapego radical, silencio monástico o separación neta respecto de los afanes seculares.',
    },
    academicDescription:
      'Evalúa si la vida espiritual debe encarnarse transformando la historia y la cultura o mantenerse separada mediante renuncia ascética y retiro.',
  },
  {
    id: 'religiousTruth',
    order: 7,
    name: 'Pluralismo',
    shortName: 'Pluralismo',
    negativePole: {
      label: 'Verdad revelada única y objetiva',
      shortLabel: 'Revelación Objetiva',
      summary:
        'Existe una verdad religiosa o metafísica objetivamente normativa que no puede equipararse indistintamente a cualquier doctrina rival.',
    },
    middlePole: {
      label: 'Sabiduría perenne compartida entre tradiciones',
      shortLabel: 'Sabiduría Perenne',
    },
    positivePole: {
      label: 'Sincretismo / Agnosticismo / Relativismo espiritual',
      shortLabel: 'Pluralismo / Agnosticismo',
      summary:
        'Ninguna confesión posee la verdad definitiva; cada persona puede combinar libremente símbolos espirituales o suspender toda afirmación última.',
    },
    academicDescription:
      'Examina el estatuto veritativo de las tradiciones religiosas frente al perenialismo, el pluralismo sincrético y el agnosticismo.',
  },
];

export const RELIGION_AXIS_IDS = RELIGION_AXES.map((a) => a.id);
