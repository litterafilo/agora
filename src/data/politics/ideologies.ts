import { TraditionEntry } from '../../types/worldview';

export const IDEOLOGIES: TraditionEntry[] = [
  {
    id: 'classical-liberalism',
    name: 'Liberalismo Clásico',
    family: 'Tradición Liberal',
    vector: {
      economy: -75,
      property: -80,
      authority: -60,
      territory: -35,
      culture: 15,
      sovereignty: 35,
      community: -65,
      legitimacy: -40,
      ecology: -45,
    },
    summary:
      'Defiende el gobierno limitado por el imperio de la ley, la división de poderes, la propiedad privada y la libertad de empresa y conciencia.',
    corePremises: [
      'Derechos individuales negativos previos al Estado',
      'Orden espontáneo del mercado y libre comercio internacional',
      'Constitucionalismo representativo con frenos a las mayorías',
    ],
    distinguishingNote:
      'A diferencia del libertarismo radical, acepta un Estado limitado para proveer justicia, defensa y ciertos bienes públicos básicos.',
  },
  {
    id: 'libertarianism',
    name: 'Libertarismo / Minarquismo',
    family: 'Tradición Liberal Radical',
    vector: {
      economy: -95,
      property: -98,
      authority: -92,
      territory: -75,
      culture: 30,
      sovereignty: 25,
      community: -90,
      legitimacy: -20,
      ecology: -65,
    },
    summary:
      'Sostiene la soberanía absoluta del individuo sobre su cuerpo y propiedad legítimamente adquirida, reduciendo el Estado al mínimo vigilante o eliminándolo.',
    corePremises: [
      'Principio de no agresión y justicia estrictamente conmutativa',
      'Desregulación total, moneda libre y privatización de servicios',
      'Primacía del contrato voluntario sobre toda obligación comunitaria',
    ],
    distinguishingNote:
      'Rechaza la función social de la propiedad y cualquier redistribución coactiva, aun por consenso democrático.',
  },
  {
    id: 'paleolibertarianism',
    name: 'Paleolibertarismo',
    family: 'Síntesis Liberal–Tradicional',
    vector: {
      economy: -90,
      property: -95,
      authority: -85,
      territory: -85,
      culture: -70,
      sovereignty: -55,
      community: 25,
      legitimacy: -45,
      ecology: -15,
    },
    summary:
      'Combina economía de libre mercado radical y antiestatismo con una moral cultural tradicionalista, arraigo familiar y oposición al intervencionismo exterior.',
    corePremises: [
      'Descentralización extrema y secesión política hasta la escala local',
      'Conservadurismo moral voluntario sostenido por familias e iglesias',
      'No intervencionismo geopolítico y rechazo del Estado administrativo',
    ],
    distinguishingNote:
      'Se distingue del libertarismo cosmopolita al valorar la continuidad cultural y las comunidades homogéneas voluntarias.',
  },
  {
    id: 'liberal-conservatism',
    name: 'Liberal-Conservadurismo',
    family: 'Fusión Liberal–Conservadora',
    vector: {
      economy: -75,
      property: -85,
      authority: 15,
      territory: -15,
      culture: -65,
      sovereignty: -45,
      community: -20,
      legitimacy: -40,
      ecology: -40,
    },
    summary:
      'Articula economía de libre mercado, propiedad privada y disciplina fiscal con defensa de la seguridad interior, las instituciones clásicas y los valores morales tradicionales.',
    corePremises: [
      'Libre iniciativa y baja fiscalidad sobre el capital y las herencias',
      'Autoridad firme para garantizar el orden público y las fronteras',
      'Preservación cultural de la familia y la tradición jurídica nacional',
    ],
    distinguishingNote:
      'Se diferencia del conservadurismo tradicionalista por su clara apuesta por el libre mercado y del libertarismo por su defensa de la autoridad estatal en orden y cultura.',
  },
  {
    id: 'burkean-conservatism',
    name: 'Conservadurismo Tradicionalista',
    family: 'Tradición Conservadora',
    vector: {
      economy: -20,
      property: -65,
      authority: 10,
      territory: -30,
      culture: -88,
      sovereignty: -65,
      community: 75,
      legitimacy: -70,
      ecology: 55,
    },
    summary:
      'Concibe la sociedad como un pacto intergeneracional entre vivos, muertos y no nacidos; prioriza la prudencia histórica, las costumbres y las instituciones heredadas.',
    corePremises: [
      'Reforma gradual frente a la ingeniería social abstracta',
      'Cuerpos intermedios, familia y deberes cívicos no elegidos',
      'Custodia del paisaje, el patrimonio y la continuidad constitucional',
    ],
    distinguishingNote:
      'Desconfía tanto del estatismo racionalista como del hiperindividualismo mercantil que disuelve los vínculos locales.',
  },
  {
    id: 'hispanic-traditionalism',
    name: 'Tradicionalismo Hispánico / Foralismo',
    family: 'Tradición Clásica Orgánica',
    vector: {
      economy: 20,
      property: -45,
      authority: -35,
      territory: -92,
      culture: -95,
      sovereignty: -60,
      community: 90,
      legitimacy: -65,
      ecology: 65,
    },
    summary:
      'Propone una autoridad limitada por los fueros locales, la subsidiariedad real, la ley natural y la representación orgánica de municipios y gremios.',
    corePremises: [
      'Soberanía social de familias, municipios y regiones forales',
      'Autoridad suprema limitada por el derecho natural y la costumbre',
      'Economía arraigada frente al centralismo burocrático y al capitalismo financiero',
    ],
    distinguishingNote:
      'Combina un profundo tradicionalismo cultural con una descentralización foral radical frente al Estado centralista.',
  },
  {
    id: 'distributism',
    name: 'Distributismo',
    family: 'Tercera Posición Social–Cristiana',
    vector: {
      economy: 40,
      property: -65,
      authority: -45,
      territory: -70,
      culture: -72,
      sovereignty: -45,
      community: 85,
      legitimacy: -15,
      ecology: 75,
    },
    summary:
      'Sostiene que ni la concentración capitalista ni el colectivismo estatal garantizan la libertad: la propiedad productiva debe estar difundida en el mayor número posible de familias.',
    corePremises: [
      'Subsidiariedad estricta y primacía de la economía local y familiar',
      'Propiedad privada ampliamente repartida, cooperativas y pequeños comercios',
      'Salario familiar justo y rechazo de los monopolios públicos o privados',
    ],
    distinguishingNote:
      'Rompe el eje clásico al defender la propiedad privada familiar frente a la concentración capitalista y al colectivismo socialista.',
  },
  {
    id: 'christian-democracy',
    name: 'Democracia Cristiana / Economía Social de Mercado',
    family: 'Tradición Personalista',
    vector: {
      economy: 25,
      property: -45,
      authority: 15,
      territory: -25,
      culture: -50,
      sovereignty: 25,
      community: 65,
      legitimacy: -35,
      ecology: 25,
    },
    summary:
      'Articula la iniciativa privada y la competencia con una red sólida de protección social, cogestión laboral, subsidiariedad y defensa de la dignidad de la familia.',
    corePremises: [
      'Economía social de mercado con responsabilidad social del capital',
      'Integración cooperativa entre naciones compatible con autonomías',
      'Personalismo comunitario: ni individualismo atomista ni colectivismo',
    ],
    distinguishingNote:
      'Equilibra apertura supranacional moderada e institucionalismo parlamentario con raíces éticas personalistas.',
  },
  {
    id: 'communitarianism',
    name: 'Comunitarismo Cívico',
    family: 'Filosofía Política Contemporánea',
    vector: {
      economy: 40,
      property: -10,
      authority: 10,
      territory: -50,
      culture: -30,
      sovereignty: -35,
      community: 90,
      legitimacy: 25,
      ecology: 50,
    },
    summary:
      'Critica al liberalismo procedimental por ignorar que los ciudadanos están constituidos por sus comunidades, tradiciones cívicas y concepciones compartidas del bien.',
    corePremises: [
      'Límites morales a la mercantilización de la vida cívica',
      'Primacía de la virtud cívica, la familia y la deliberación vecinal',
      'Economía moral subordinada a la cohesión y dignidad del trabajo',
    ],
    distinguishingNote:
      'Aúna sensibilidad económica redistributiva con apego a vínculos culturales, solidaridad territorial y vida asociativa.',
  },
  {
    id: 'national-conservatism',
    name: 'Nacional-Conservadurismo',
    family: 'Tradición Soberanista',
    vector: {
      economy: 10,
      property: -50,
      authority: 65,
      territory: 65,
      culture: -75,
      sovereignty: -92,
      community: 60,
      legitimacy: -20,
      ecology: 15,
    },
    summary:
      'Prioriza el Estado-nación soberano y cohesionado, la seguridad fronteriza, la tradición cultural histórica y una política industrial estratégica orientada al interés nacional.',
    corePremises: [
      'Primacía constitucional de la nación frente a instancias supranacionales',
      'Protección familiar, natalidad y defensa del tejido productivo propio',
      'Autoridad ejecutiva firme y cohesión territorial frente a la fragmentación',
    ],
    distinguishingNote:
      'A diferencia del foralismo descentralizador, defiende un Estado nacional unitario con autoridad ejecutiva firme.',
  },
  {
    id: 'organic-corporatism',
    name: 'Corporativismo Orgánico',
    family: 'Tercera Posición Institucional',
    vector: {
      economy: 50,
      property: 15,
      authority: 70,
      territory: 40,
      culture: -65,
      sovereignty: -75,
      community: 85,
      legitimacy: -75,
      ecology: 20,
    },
    summary:
      'Organiza la representación política y económica mediante cámaras de oficios, sindicatos verticales o corporaciones profesionales para sustituir el conflicto de clases por colaboración jerárquica.',
    corePremises: [
      'Representación funcional de productores, familias y municipios',
      'Arbitraje estatal sobre el capital y el trabajo en aras del interés nacional',
      'Rechazo tanto del parlamentarismo partidista como de la lucha de clases',
    ],
    distinguishingNote:
      'Sustituye la soberanía individual del voto partidista por un orden orgánico de cuerpos productivos bajo tutela estatal.',
  },
  {
    id: 'political-realism',
    name: 'Realismo Político',
    family: 'Tradición Maquiaveliana–Hobbesiana',
    vector: {
      economy: -10,
      property: -40,
      authority: 75,
      territory: 60,
      culture: -25,
      sovereignty: -80,
      community: 20,
      legitimacy: -75,
      ecology: -45,
    },
    summary:
      'Analiza el poder tal como es y no como debería ser; prioriza la razón de Estado, la seguridad nacional, el equilibrio geopolítico y la estabilidad ejecutiva.',
    corePremises: [
      'Primacía de la supervivencia estatal, la defensa y el interés nacional',
      'Desconfianza hacia el idealismo utópico y los tribunales supranacionales sin fuerza',
      'Pragmatismo económico orientado a la potencia estratégica del Estado',
    ],
    distinguishingNote:
      'A diferencia de la tecnocracia cosmopolita, concibe la soberanía nacional y la defensa propia como irrenunciables.',
  },
  {
    id: 'technocracy',
    name: 'Tecnocracia',
    family: 'Gobernanza Experta',
    vector: {
      economy: 15,
      property: -25,
      authority: 55,
      territory: 55,
      culture: 45,
      sovereignty: 65,
      community: 10,
      legitimacy: -95,
      ecology: -75,
    },
    summary:
      'Sostiene que las decisiones públicas complejas —política monetaria, transición industrial, regulación— deben recaer en organismos expertos independientes y marcos supranacionales eficientes.',
    corePremises: [
      'Primacía de la competencia técnica sobre el populismo y el ciclo electoral',
      'Integración en instituciones y regulaciones supranacionales basadas en evidencia',
      'Planificación racional y aceleración científica de infraestructuras y energía',
    ],
    distinguishingNote:
      'Se distingue del realismo político clásico por su apertura supranacional y su confianza en la gestión experta despolitizada.',
  },
  {
    id: 'civic-republicanism',
    name: 'Republicanismo Cívico',
    family: 'Tradición Clásica–Maquiaveliana',
    vector: {
      economy: 30,
      property: -25,
      authority: 5,
      territory: -45,
      culture: -15,
      sovereignty: -40,
      community: 70,
      legitimacy: 45,
      ecology: 30,
    },
    summary:
      'Entiende la libertad como ausencia de dominación arbitraria; exige participación ciudadana activa, virtud pública, dispersión de la riqueza y patriotismo cívico.',
    corePremises: [
      'Autogobierno ciudadano y contrapesos frente a oligarquías económicas',
      'Educación cívica, servicio público y desconfianza hacia la desigualdad extrema',
      'Patriotismo constitucional arraigado en una república concreta',
    ],
    distinguishingNote:
      'Exige deberes cívicos activos y control sobre el poder económico privado más allá de la mera no interferencia liberal.',
  },
  {
    id: 'classical-social-democracy',
    name: 'Socialdemocracia Clásica',
    family: 'Tradición Socialista Reformista',
    vector: {
      economy: 65,
      property: 20,
      authority: 45,
      territory: 25,
      culture: 45,
      sovereignty: 20,
      community: 50,
      legitimacy: 10,
      ecology: 20,
    },
    summary:
      'Busca domesticar la economía de mercado mediante negociación colectiva fuerte, fiscalidad progresiva y un Estado del bienestar universal desmercantilizador.',
    corePremises: [
      'Desmercantilización de sanidad, educación, pensiones y cuidados',
      'Sindicatos fuertes y concertación institucional trabajo-capital',
      'Igualdad de oportunidades y cohesión social bajo democracia parlamentaria',
    ],
    distinguishingNote:
      'Mantiene la propiedad privada productiva pero somete su excedente a redistribución universal y regulación democrática.',
  },
  {
    id: 'egalitarian-liberalism',
    name: 'Liberalismo Igualitario (Rawlsiano)',
    family: 'Tradición Liberal Progresista',
    vector: {
      economy: 45,
      property: -15,
      authority: 25,
      territory: 15,
      culture: 75,
      sovereignty: 75,
      community: -15,
      legitimacy: -20,
      ecology: 15,
    },
    summary:
      'Combina máxima autonomía moral e igualdad de derechos civiles con instituciones redistributivas que solo legitiman desigualdades cuando benefician a los más desfavorecidos.',
    corePremises: [
      'Neutralidad estatal frente a doctrinas morales comprehensivas',
      'Justicia distributiva orientada al principio de diferencia',
      'Multilateralismo jurídico y derechos humanos cosmopolitas',
    ],
    distinguishingNote:
      'Frente al comunitarismo, defiende el individualismo moral y el pluralismo normativo junto con un Estado social activo.',
  },
  {
    id: 'green-ecologism',
    name: 'Ecologismo Verde / Ecoprogresismo',
    family: 'Tradición Ecológica Contemporánea',
    vector: {
      economy: 60,
      property: 35,
      authority: 25,
      territory: -35,
      culture: 80,
      sovereignty: 75,
      community: 45,
      legitimacy: 45,
      ecology: 95,
    },
    summary:
      'Sitúa la transición ecológica, el abandono de combustibles fósiles y nucleares, los límites planetarios y los derechos culturales y globales en el centro de la acción política.',
    corePremises: [
      'Decrecimiento o desaceleración material para respetar la biosfera',
      'Gobernanza supranacional vinculante frente al cambio climático',
      'Innovación cultural progresista y participación ciudadana descentralizada',
    ],
    distinguishingNote:
      'A diferencia del agrarismo tradicionalista, une ecologismo radical con progresismo cultural y cosmopolitismo.',
  },
  {
    id: 'classical-marxism',
    name: 'Marxismo Clásico / Socialismo Científico',
    family: 'Tradición Socialista Revolucionaria',
    vector: {
      economy: 95,
      property: 95,
      authority: -15,
      territory: -10,
      culture: 65,
      sovereignty: 65,
      community: 75,
      legitimacy: 55,
      ecology: -45,
    },
    summary:
      'Analiza la historia a través de los modos de producción y la lucha de clases; propugna la socialización de los medios de producción y la eventual extinción del Estado.',
    corePremises: [
      'Abolición de la propiedad privada del gran capital y del trabajo asalariado',
      'Autogobierno asociado de productores libres tras superar el Estado burgués',
      'Desarrollo de las fuerzas productivas al servicio de necesidades sociales',
    ],
    distinguishingNote:
      'A diferencia del marxismo-leninismo estatista, concibe el Estado como aparato transitorio destinado a extinguirse.',
  },
  {
    id: 'marxism-leninism',
    name: 'Marxismo-Leninismo',
    family: 'Tradición Comunista Estatal',
    vector: {
      economy: 98,
      property: 98,
      authority: 90,
      territory: 85,
      culture: 60,
      sovereignty: -30,
      community: 85,
      legitimacy: -65,
      ecology: -55,
    },
    summary:
      'Propugna la toma del poder mediante un partido de vanguardia, la planificación económica centralizada integral y un Estado fuerte para defender la revolución.',
    corePremises: [
      'Propiedad estatal integral y planificación centralizada de la economía',
      'Centralismo democrático y dirección unitaria del Estado y territorio',
      'Industrialización acelerada y defensa soberana frente a potencias rivales',
    ],
    distinguishingNote:
      'Se diferencia del marxismo clásico por su fuerte centralismo estatal, territorial y de vanguardia.',
  },
  {
    id: 'national-syndicalism',
    name: 'Fascismo / Nacionalsindicalismo',
    family: 'Totalitarismo Nacional–Corporativo',
    vector: {
      economy: 65,
      property: 25,
      authority: 95,
      territory: 90,
      culture: -65,
      sovereignty: -95,
      community: 90,
      legitimacy: -95,
      ecology: -35,
    },
    summary:
      'Exalta la primacía absoluta de la nación y del Estado unitario sobre el individuo, integrando capital y trabajo en sindicatos nacionales bajo dirección autoritaria.',
    corePremises: [
      'Estado totalitario unitario: todo en el Estado, nada contra el Estado',
      'Soberanía nacional absoluta, autarquía económica y rechazo del parlamentarismo',
      'Subordinación total del individuo a la comunidad nacional y sus jerarquías',
    ],
    distinguishingNote:
      'Combina colectivismo comunitario, dirigismo económico y centralismo extremo con nacionalismo excluyente y rechazo del marxismo.',
  },
  {
    id: 'mutualist-anarchism',
    name: 'Anarquismo Mutualista / Federalista',
    family: 'Tradición Libertaria Social',
    vector: {
      economy: 55,
      property: 45,
      authority: -96,
      territory: -95,
      culture: 35,
      sovereignty: -15,
      community: 60,
      legitimacy: 90,
      ecology: 50,
    },
    summary:
      'Rechaza simultáneamente el monopolio coercitivo del Estado y la extracción de rentas del capitalismo; propone federaciones libres de cooperativas, posesión personal y crédito mutuo.',
    corePremises: [
      'Abolición del Estado central y pacto federativo ascendente desde la comuna',
      'Propiedad basada en la ocupación y el uso efectivo, sin renta parasitaria',
      'Democracia directa, asambleas y mandato imperativo revocable',
    ],
    distinguishingNote:
      'Distingue entre propiedad capitalista explotadora y posesión personal legítima del fruto del propio trabajo.',
  },
  {
    id: 'anarcho-syndicalism',
    name: 'Anarcosindicalismo / Comunismo Libertario',
    family: 'Tradición Libertaria Colectivista',
    vector: {
      economy: 90,
      property: 95,
      authority: -95,
      territory: -92,
      culture: 75,
      sovereignty: 60,
      community: 75,
      legitimacy: 95,
      ecology: 35,
    },
    summary:
      'Propugna la supresión inmediata del Estado y de la propiedad privada del capital mediante la acción directa obrera, organizando la sociedad en sindicatos y comunas autogestionadas.',
    corePremises: [
      'Autogestión integral sin burocracia ni vanguardias partidistas',
      'Asamblearismo horizontal y distribución según necesidad o contribución',
      'Antimilitarismo, internacionalismo y ruptura con normas jerárquicas',
    ],
    distinguishingNote:
      'Opone democracia directa absoluta y colectivismo económico al centralismo estatal marxista-leninista.',
  },
  {
    id: 'georgism',
    name: 'Georgismo / Geolibertarismo',
    family: 'Tercera Posición Económica',
    vector: {
      economy: -30,
      property: 10,
      authority: -40,
      territory: -45,
      culture: 15,
      sovereignty: 30,
      community: 10,
      legitimacy: -10,
      ecology: 40,
    },
    summary:
      'Distingue radicalmente entre los bienes creados por el esfuerzo humano —que pertenecen íntegramente al individuo— y el valor de la tierra y recursos naturales, que pertenece a todos.',
    corePremises: [
      'Impuesto único sobre el valor puro del suelo (LVT) y rentas naturales',
      'Eliminación de impuestos sobre el trabajo, el ahorro y la inversión productiva',
      'Libre comercio y mercados competitivos sin especulación inmobiliaria',
    ],
    distinguishingNote:
      'Concilia mercado libre en bienes producidos con propiedad común de la renta de la tierra.',
  },
  {
    id: 'agrarian-localism',
    name: 'Agrarismo / Localismo Ecológico',
    family: 'Tradición Biofísica y Territorial',
    vector: {
      economy: 35,
      property: -25,
      authority: -45,
      territory: -90,
      culture: -45,
      sovereignty: -55,
      community: 85,
      legitimacy: 35,
      ecology: 95,
    },
    summary:
      'Sitúa la escala humana, la agricultura regenerativa, la autosuficiencia comarcal y el arraigo cultural por encima de la expansión industrial y la globalización financiera.',
    corePremises: [
      'Límites biofísicos y preservación del campo y los oficios manuales',
      'Tecnologías intermedias comprensibles y reparables por la comunidad',
      'Descentralización política radical hacia municipios y bioregiones',
    ],
    distinguishingNote:
      'Reúne sensibilidad ecológica profunda con defensa de la tradición rural, la familia y la autonomía local.',
  },
  {
    id: 'developmental-technocracy',
    name: 'Desarrollismo Estatal',
    family: 'Tradición Prometeica Nacional',
    vector: {
      economy: 20,
      property: -10,
      authority: 70,
      territory: 70,
      culture: 25,
      sovereignty: -30,
      community: 25,
      legitimacy: -80,
      ecology: -92,
    },
    summary:
      'Subordina el diseño institucional a la movilización científica, energética e industrial rápida para superar la escasez material y consolidar capacidad estratégica nacional.',
    corePremises: [
      'Inversión estatal masiva en energía nuclear, infraestructura y I+D',
      'Mérito técnico y planificación estratégica por encima del ciclo electoral',
      'Dominio científico de la naturaleza como motor de prosperidad humana',
    ],
    distinguishingNote:
      'Combina alta capacidad rectora del Estado y pragmatismo de mercado con un fuerte impulso tecnológico anti-decrecentista.',
  },
  {
    id: 'left-nationalism',
    name: 'Socialismo Soberanista / Laborismo Comunitario',
    family: 'Síntesis Social–Nacional',
    vector: {
      economy: 75,
      property: 45,
      authority: 55,
      territory: 30,
      culture: -25,
      sovereignty: -75,
      community: 80,
      legitimacy: 45,
      ecology: 30,
    },
    summary:
      'Une redistribución económica firme, defensa de los trabajadores industriales y servicios públicos con apego a la nación, las fronteras laborales y las virtudes populares cotidianas.',
    corePremises: [
      'Estado protector del trabajo nacional frente a la deslocalización global',
      'Reconocimiento del arraigo cultural y familiar de las clases trabajadoras',
      'Democracia social con primacía de la soberanía popular nacional',
    ],
    distinguishingNote:
      'Se distancia del progresismo cosmopolita al vincular la justicia económica con la pertenencia nacional y cultural.',
  },
  {
    id: 'neoreactionary-authoritarian',
    name: 'Orden Jerárquico / Soberanismo Autocrático',
    family: 'Tradición Elitista–Autoritaria',
    vector: {
      economy: -30,
      property: -65,
      authority: 92,
      territory: 75,
      culture: -80,
      sovereignty: -80,
      community: 45,
      legitimacy: -95,
      ecology: -20,
    },
    summary:
      'Desconfía profundamente del sufragio de masas y de la fragmentación partidista; defiende una autoridad ejecutiva unificada, jerarquías claras y continuidad cultural estricta.',
    corePremises: [
      'Soberanía indivisible concentrada en un ejecutivo fuerte o magistratura superior',
      'Eliminación del conflicto partidista mediante orden administrativo estable',
      'Preservación rígida de jerarquías culturales y orden público',
    ],
    distinguishingNote:
      'Lleva al extremo el realismo elitista y el principio de autoridad frente a cualquier forma de democracia directa.',
  },
];
