import { AxisDefinition } from '../../types/worldview';

export const AXES: AxisDefinition[] = [
  {
    id: 'economy',
    order: 1,
    name: 'Economía',
    shortName: 'Economía',
    negativePole: {
      label: 'Mercado libre',
      shortLabel: 'Mercado libre',
      summary:
        'Primacía de la libre formación de precios, bajos impuestos y mínima intervención estatal en la economía.',
    },
    positivePole: {
      label: 'Regulación y redistribución',
      shortLabel: 'Regulación y redistribución',
      summary:
        'Intervención pública para regular mercados, redistribuir renta mediante fiscalidad progresiva y garantizar servicios públicos.',
    },
    academicDescription:
      'Mide el grado de intervención estatal en precios, impuestos, mercado laboral y provisión de servicios frente al mercado libre.',
  },
  {
    id: 'property',
    order: 2,
    name: 'Propiedad',
    shortName: 'Propiedad',
    negativePole: {
      label: 'Propiedad privada',
      shortLabel: 'Privada',
      summary:
        'Defensa plena de la propiedad privada de empresas, tierras, herencias y capital como base de la autonomía.',
    },
    positivePole: {
      label: 'Propiedad colectiva',
      shortLabel: 'Colectiva',
      summary:
        'Subordinación o transferencia de grandes empresas, sectores estratégicos y tierras a manos públicas, cooperativas o comunales.',
    },
    academicDescription:
      'Distingue quién debe poseer los medios de producción, los sectores estratégicos, la tierra y el capital.',
  },
  {
    id: 'authority',
    order: 3,
    name: 'Estado',
    shortName: 'Estado',
    negativePole: {
      label: 'Máxima libertad individual',
      shortLabel: 'Libertad individual',
      summary:
        'Límites estrictos al poder coercitivo del Estado, amplia autonomía personal y protección frente a la vigilancia.',
    },
    positivePole: {
      label: 'Máxima autoridad',
      shortLabel: 'Autoridad',
      summary:
        'Estado fuerte con amplia capacidad normativa, de seguridad, orden público y dirección estratégica.',
    },
    academicDescription:
      'Evalúa la extensión legítima de la autoridad estatal frente a las libertades individuales y los límites al poder.',
  },
  {
    id: 'territory',
    order: 4,
    name: 'Territorio',
    shortName: 'Territorio',
    negativePole: {
      label: 'Descentralización',
      shortLabel: 'Descentralización',
      summary:
        'Amplio autogobierno de regiones, municipios y fueros históricos en educación, sanidad, fiscalidad y lengua.',
    },
    positivePole: {
      label: 'Centralización',
      shortLabel: 'Centralización',
      summary:
        'Leyes, impuestos y servicios comunes decididos desde el gobierno central para garantizar unidad e igualdad territorial.',
    },
    academicDescription:
      'Mide la distribución territorial del poder político y fiscal entre el centro y las regiones o municipios.',
  },
  {
    id: 'culture',
    order: 5,
    name: 'Cultura',
    shortName: 'Cultura',
    negativePole: {
      label: 'Tradición',
      shortLabel: 'Tradición',
      summary:
        'Protección de las costumbres heredadas, la familia tradicional, el patrimonio histórico y el lugar público de la tradición moral.',
    },
    positivePole: {
      label: 'Cambio',
      shortLabel: 'Cambio',
      summary:
        'Revisión crítica de normas heredadas, secularización de lo público y ampliación activa de nuevos modelos de vida y derechos.',
    },
    academicDescription:
      'Examina la relación entre la continuidad de las costumbres e instituciones heredadas y la transformación cultural.',
  },
  {
    id: 'sovereignty',
    order: 6,
    name: 'Soberanía',
    shortName: 'Soberanía',
    negativePole: {
      label: 'Nacional',
      shortLabel: 'Nacional',
      summary:
        'Primacía de la ley, las fronteras, la moneda y la defensa propias frente a instancias supranacionales.',
    },
    positivePole: {
      label: 'Supranacional',
      shortLabel: 'Supranacional',
      summary:
        'Integración jurídica, monetaria y política en instituciones supranacionales y reglas globales vinculantes.',
    },
    academicDescription:
      'Indaga si la última palabra política reside en el Estado-nación soberano o en instituciones supranacionales.',
  },
  {
    id: 'community',
    order: 7,
    name: 'Comunidad',
    shortName: 'Comunidad',
    negativePole: {
      label: 'Individuo',
      shortLabel: 'Individuo',
      summary:
        'El individuo es la unidad moral primordial; deberes y asociaciones deben ser voluntarios y limitados al no daño.',
    },
    positivePole: {
      label: 'Bien común',
      shortLabel: 'Bien común',
      summary:
        'Primacía de los vínculos comunitarios, los deberes recíprocos y el bien común por encima del interés individual aislado.',
    },
    academicDescription:
      'Contrasta la primacía moral del individuo autónomo frente a los deberes hacia la familia, los cuerpos intermedios y la comunidad.',
  },
  {
    id: 'legitimacy',
    order: 8,
    name: 'Legitimidad',
    shortName: 'Legitimidad',
    negativePole: {
      label: 'Gobierno de expertos o élites',
      shortLabel: 'Expertos / Élites',
      summary:
        'Confianza en organismos técnicos independientes, tribunales y élites competentes frente a la volatilidad electoral.',
    },
    middlePole: {
      label: 'Democracia representativa',
      shortLabel: 'Democracia representativa',
    },
    positivePole: {
      label: 'Decisión popular directa',
      shortLabel: 'Decisión directa',
      summary:
        'Soberanía inmediata del demos mediante referéndums frecuentes, asambleas ciudadanas y mandatos revocables.',
    },
    academicDescription:
      'Contrasta el gobierno técnico o de élites (polo negativo), la democracia representativa (centro 0) y la democracia directa (polo positivo).',
  },
  {
    id: 'ecology',
    order: 9,
    name: 'Ecología',
    shortName: 'Ecología',
    negativePole: {
      label: 'Desarrollo',
      shortLabel: 'Desarrollo',
      summary:
        'Prioridad al crecimiento productivo, la energía abundante, la gran escala y el avance tecnológico rápido.',
    },
    positivePole: {
      label: 'Conservación',
      shortLabel: 'Conservación',
      summary:
        'Prioridad a los límites biofísicos, la pequeña escala, la cautela tecnológica y la preservación ambiental.',
    },
    academicDescription:
      'Explora el equilibrio entre crecimiento económico-tecnológico y protección ambiental o límites ecológicos.',
  },
];

export const AXIS_MAP: Record<string, AxisDefinition> = AXES.reduce(
  (acc, axis) => {
    acc[axis.id] = axis;
    return acc;
  },
  {} as Record<string, AxisDefinition>
);

export const AXIS_IDS: string[] = AXES.map((a) => a.id);
