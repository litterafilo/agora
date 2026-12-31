import { AxisDefinition } from '../../types/worldview';

export const ART_AXES: AxisDefinition[] = [
  {
    id: 'form',
    order: 1,
    name: 'Forma',
    shortName: 'Forma',
    negativePole: {
      label: 'Mímesis / Canon clásico / Armonía figurativa',
      shortLabel: 'Mímesis y Canon',
      summary:
        'El arte se funda en la proporción, la figuración reconocible y la armonía formal inspirada en la naturaleza o en ideales clásicos.',
    },
    positivePole: {
      label: 'Abstracción / Ruptura formal / Vanguardia',
      shortLabel: 'Abstracción y Ruptura',
      summary:
        'El arte se libera de copiar el mundo visible para explorar formas puras, distorsión expresiva o gestos de ruptura.',
    },
    academicDescription:
      'Explora si la obra de arte exige orden figurativo y proporción clásica o si su esencia reside en la abstracción y la ruptura de normas.',
  },
  {
    id: 'beauty',
    order: 2,
    name: 'Sentido',
    shortName: 'Sentido',
    negativePole: {
      label: 'Belleza objetiva / Esplendor y elevación',
      shortLabel: 'Belleza Objetiva',
      summary:
        'La vocación última del arte es crear belleza duradera que eleve el espíritu y ponga orden frente al caos.',
    },
    positivePole: {
      label: 'Expresión / Provocación / Subversión',
      shortLabel: 'Expresión y Provocación',
      summary:
        'El arte debe conmocionar, incomodar o revelar la crudeza de lo real aunque renuncie deliberadamente a lo bello.',
    },
    academicDescription:
      'Contrasta la búsqueda de belleza armoniosa y objetiva frente al expresionismo, lo grotesco o la provocación crítica.',
  },
  {
    id: 'purpose',
    order: 3,
    name: 'Finalidad',
    shortName: 'Finalidad',
    negativePole: {
      label: 'Arte por el arte / Autonomía estética',
      shortLabel: 'Autonomía Estética',
      summary:
        'La obra se justifica por su propia perfección formal y contemplación desinteresada, sin deber obediencia a fines morales o políticos.',
    },
    positivePole: {
      label: 'Arte comprometido / Función social o moral',
      shortLabel: 'Función Social y Moral',
      summary:
        'El arte cumple un servicio público, espiritual o político: educa, denuncia injusticias o cohesiona a la comunidad.',
    },
    academicDescription:
      'Mide si el valor artístico es autónomo («el arte por el arte») o si debe servir a un fin ético, cívico, sagrado o transformador.',
  },
  {
    id: 'craft',
    order: 4,
    name: 'Oficio',
    shortName: 'Oficio',
    negativePole: {
      label: 'Maestría técnica / Disciplina artesanal',
      shortLabel: 'Maestría y Oficio',
      summary:
        'No hay gran arte sin dominio exigente de la técnica, el dibujo, la composición o el instrumento tras años de aprendizaje.',
    },
    positivePole: {
      label: 'Idea pura / Concepto / Azar',
      shortLabel: 'Concepto e Idea',
      summary:
        'Lo decisivo en una obra es la idea, el hallazgo conceptual o el gesto que hace pensar, por encima de la destreza manual.',
    },
    academicDescription:
      'Opone la primacía de la ejecución artesanal virtuosa a la primacía conceptual heredada de las vanguardias y el ready-made.',
  },
  {
    id: 'authorship',
    order: 5,
    name: 'Autoría',
    shortName: 'Autoría',
    negativePole: {
      label: 'Genio creador / Visión individual',
      shortLabel: 'Genio Individual',
      summary:
        'Las obras cumbres brotan de la mirada irrepetible de un autor singular que imprime su sello propio e intransferible.',
    },
    positivePole: {
      label: 'Arte colectivo / Participativo / Abierto',
      shortLabel: 'Creación Colectiva',
      summary:
        'El arte florece en talleres compartidos, tradiciones populares anónimas o intervenciones abiertas donde el público completa la obra.',
    },
    academicDescription:
      'Indaga entre la figura romántica del genio solitario y la creación coral, artesanal o participativa.',
  },
  {
    id: 'temporality',
    order: 6,
    name: 'Tiempo',
    shortName: 'Tiempo',
    negativePole: {
      label: 'Tradición viva / Permanencia',
      shortLabel: 'Tradición y Permanencia',
      summary:
        'El gran arte dialoga con los maestros del pasado y aspira a perdurar más allá de su época.',
    },
    positivePole: {
      label: 'Originalidad radical / Efímero',
      shortLabel: 'Originalidad y Efímero',
      summary:
        'Cada tiempo exige un lenguaje inédito; el arte vivo ocurre en la ruptura presente o en el acontecimiento irrepetible.',
    },
    academicDescription:
      'Evalúa la tensión entre continuidad estilística con el canon histórico y la exigencia de innovación perpetua o arte efímero.',
  },
  {
    id: 'medium',
    order: 7,
    name: 'Raíz',
    shortName: 'Raíz',
    negativePole: {
      label: 'Materia orgánica / Presencia física',
      shortLabel: 'Materia y Presencia',
      summary:
        'La experiencia artística auténtica necesita materia real —piedra, óleo, papel, acústica— y encuentro presencial.',
    },
    positivePole: {
      label: 'Tecnología / Arte digital e IA',
      shortLabel: 'Tecnología y Digital',
      summary:
        'Las herramientas digitales, el cine, la programación generativa y la inteligencia artificial abren horizontes legítimos e inéditos.',
    },
    academicDescription:
      'Mide la preferencia por la materialidad física tradicional frente a la mediación tecnológica, digital y algorítmica.',
  },
];

export const ART_AXIS_IDS = ART_AXES.map((a) => a.id);
