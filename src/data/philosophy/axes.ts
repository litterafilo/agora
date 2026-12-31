import { AxisDefinition } from '../../types/worldview';

export const PHILOSOPHY_AXES: AxisDefinition[] = [
  {
    id: 'metaphysics',
    order: 1,
    name: 'Metafísica',
    shortName: 'Metafísica',
    negativePole: {
      label: 'Realismo ontológico / Esencialismo',
      shortLabel: 'Realismo',
      summary:
        'Existen naturalezas, esencias y estructuras reales en las cosas con independencia de la mente o del lenguaje humano.',
    },
    positivePole: {
      label: 'Antirrealismo / Nominalismo / Constructivismo',
      shortLabel: 'Antirrealismo',
      summary:
        'Los universales y categorías son nombres o marcos construidos por la mente, el lenguaje o la convención práctica.',
    },
    academicDescription:
      'Examina si existen naturalezas, esencias y realidades objetivas independientes de nuestra mente y lenguaje.',
  },
  {
    id: 'epistemology',
    order: 2,
    name: 'Conocimiento',
    shortName: 'Conocimiento',
    negativePole: {
      label: 'Verdad objetiva / Realismo cognitivo',
      shortLabel: 'Verdad objetiva',
      summary:
        'La razón y la experiencia humana pueden alcanzar un conocimiento verdadero y objetivo de la realidad.',
    },
    positivePole: {
      label: 'Escepticismo / Perspectivismo',
      shortLabel: 'Escepticismo',
      summary:
        'Todo saber está mediado por perspectivas históricas, límites cognitivos o acuerdos pragmáticos sin certeza absoluta.',
    },
    academicDescription:
      'Indaga el alcance del conocimiento humano, la posibilidad de certezas objetivas y el peso del escepticismo.',
  },
  {
    id: 'moralObjectivity',
    order: 3,
    name: 'Moral objetiva',
    shortName: 'Moral objetiva',
    negativePole: {
      label: 'Sí · Objetivismo moral',
      shortLabel: 'Sí (Objetiva)',
      summary:
        'Existen actos intrínsecamente justos o injustos con validez objetiva, aunque una sociedad entera los apruebe o rechace.',
    },
    positivePole: {
      label: 'No · Relativismo o expresivismo moral',
      shortLabel: 'No (Subjetiva)',
      summary:
        'Los juicios morales dependen de costumbres, acuerdos sociales o sentimientos sin verdad moral objetiva previa.',
    },
    academicDescription:
      'Determina si el bien y el mal poseen fundamento objetivo independiente de la opinión o convención.',
  },
  {
    id: 'moralCriterion',
    order: 4,
    name: 'Criterio moral',
    shortName: 'Criterio moral',
    negativePole: {
      label: 'Virtud y deber',
      shortLabel: 'Virtud y deber',
      summary:
        'La rectitud moral se mide por el carácter virtuoso, los vínculos y los deberes intrínsecos de cada acto.',
    },
    positivePole: {
      label: 'Consecuencias y bienestar',
      shortLabel: 'Consecuencias',
      summary:
        'La acción correcta se juzga por sus resultados observables: reducir el daño y maximizar el bienestar o deseo.',
    },
    academicDescription:
      'Contrasta una ética centrada en la virtud y el deber frente a una ética orientada a las consecuencias.',
  },
  {
    id: 'mind',
    order: 5,
    name: 'Mente',
    shortName: 'Mente',
    negativePole: {
      label: 'Conciencia irreductible',
      shortLabel: 'Irreductible',
      summary:
        'La mente, la experiencia subjetiva y la conciencia no se reducen íntegramente a materia física ni a procesos cerebrales.',
    },
    positivePole: {
      label: 'Materialismo mental / Fisicalismo',
      shortLabel: 'Material',
      summary:
        'La mente y la vida consciente coinciden con el funcionamiento físico del cerebro o procesos replicables en sistemas materiales.',
    },
    academicDescription:
      'Aborda la naturaleza de la conciencia, la relación mente-cerebro y la posibilidad de permanencia más allá del cuerpo.',
  },
  {
    id: 'freedom',
    order: 6,
    name: 'Libertad',
    shortName: 'Libertad',
    negativePole: {
      label: 'Libre albedrío',
      shortLabel: 'Libre albedrío',
      summary:
        'El ser humano posee capacidad real de autodeterminación y pudo haber elegido de otro modo ante las mismas circunstancias.',
    },
    positivePole: {
      label: 'Determinismo',
      shortLabel: 'Determinismo',
      summary:
        'Todas nuestras elecciones responden a causas previas —biológicas, psicológicas o sociales— que las determinan.',
    },
    academicDescription:
      'Explora si existe elección genuina y responsabilidad moral personal o si todo obedece a cadenas causales previas.',
  },
  {
    id: 'cosmos',
    order: 7,
    name: 'Sentido',
    shortName: 'Sentido',
    negativePole: {
      label: 'Propósito y orden objetivo',
      shortLabel: 'Con propósito',
      summary:
        'El universo, el sufrimiento y la vida humana se inscriben en un orden con finalidad y sentido que se descubre.',
    },
    positivePole: {
      label: 'Sin propósito dado',
      shortLabel: 'Sin propósito',
      summary:
        'El universo carece de meta o finalidad intrínseca; todo sentido es una invención humana frente al absurdo o la finitud.',
    },
    academicDescription:
      'Explora si existe finalidad cósmica y sentido objetivo o si el ser humano crea su propio propósito en un mundo contingente.',
  },
  {
    id: 'aesthetics',
    order: 8,
    name: 'Estética',
    shortName: 'Estética',
    negativePole: {
      label: 'Belleza objetiva / Canon',
      shortLabel: 'Objetiva',
      summary:
        'La belleza reside en la armonía, la maestría y la proporción objetiva de las obras, con independencia del gusto pasajero.',
    },
    positivePole: {
      label: 'Estética subjetiva / Ruptura',
      shortLabel: 'Subjetiva',
      summary:
        'El valor estético nace de quien mira, de la emoción subjetiva o de la ruptura de las normas establecidas.',
    },
    academicDescription:
      'Mide si la belleza y el gusto responden a criterios objetivos o a la sensibilidad subjetiva y la transgresión.',
  },
  {
    id: 'tradition',
    order: 9,
    name: 'Tradición',
    shortName: 'Tradición',
    negativePole: {
      label: 'Continuidad sapiencial',
      shortLabel: 'Continuidad',
      summary:
        'Las costumbres duraderas, los clásicos y el legado histórico custodian sabiduría acumulada que conviene profundizar.',
    },
    positivePole: {
      label: 'Ruptura crítica',
      shortLabel: 'Ruptura',
      summary:
        'Avanzar exige sospechar de lo heredado, desmontar supuestos antiguos y reconstruir desde la crítica autónoma.',
    },
    academicDescription:
      'Evalúa la actitud ante la herencia cultural, los clásicos y las instituciones históricas frente a la ruptura crítica.',
  },
];

export const PHILOSOPHY_AXIS_IDS = PHILOSOPHY_AXES.map((a) => a.id);
