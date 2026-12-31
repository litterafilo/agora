import { TraditionEntry } from '../../types/worldview';

export const RELIGION_TRADITIONS: TraditionEntry[] = [
  {
    id: 'traditional-catholicism',
    name: 'Catolicismo Tradicional',
    family: 'Cristianismo Sacramental Clásico',
    vector: {
      transcendence: -95,
      faithReason: -90,
      traditionMediation: -98,
      sacredCosmos: -95,
      salvationDestiny: -95,
      worldRelation: -55,
      religiousTruth: -95,
    },
    summary:
      'Profesa la revelación trinitaria custodiada por la Escritura, la Tradición apostólica y el Magisterio, la presencia real sacramental y la armonía tomista entre fe y razón.',
    corePremises: [
      'Mediación sacramental visible y continuidad litúrgica e institucional',
      'Gracia que no destruye la naturaleza humana sino que la perfecciona',
      'Verdad revelada objetiva y orden moral universal de ley natural',
    ],
    distinguishingNote:
      'Combina máximo sacramentalismo institucional con confianza escolástica en la razón natural.',
  },
  {
    id: 'conciliar-personalist-catholicism',
    name: 'Catolicismo Personalista y Conciliar',
    family: 'Cristianismo Sacramental Dialogante',
    vector: {
      transcendence: -92,
      faithReason: -80,
      traditionMediation: -82,
      sacredCosmos: -80,
      salvationDestiny: -92,
      worldRelation: -85,
      religiousTruth: -55,
    },
    summary:
      'Mantiene el núcleo dogmático y sacramental católico acentuando la libertad de conciencia, el diálogo con las culturas y el compromiso encarnado en la historia humana.',
    corePremises: [
      'Dignidad inviolable de la persona y primado de la caridad social',
      'Reconocimiento de semillas del Verbo en otras tradiciones sapienciales',
      'Liturgia participativa y vocación laical en el orden temporal',
    ],
    distinguishingNote:
      'Más abierto al diálogo pluralista y a la transformación cultural del mundo que el integrismo o la separación ascética.',
  },
  {
    id: 'eastern-orthodoxy',
    name: 'Ortodoxia Oriental',
    family: 'Cristianismo Patrístico y Litúrgico',
    vector: {
      transcendence: -95,
      faithReason: -45,
      traditionMediation: -95,
      sacredCosmos: -98,
      salvationDestiny: -95,
      worldRelation: 25,
      religiousTruth: -90,
    },
    summary:
      'Concibe la salvación como divinización (theosis) por la gracia, vivida en la liturgia celeste de los iconos, la tradición patrística indivisible y la oración hesicasta del corazón.',
    corePremises: [
      'Teología apofática: Dios excede todo concepto racional discursivo',
      'Cosmos transfigurado en icono de las energías divinas increadas',
      'Centralidad monástica y conciliaridad eclesial sin racionalismo escolástico',
    ],
    distinguishingNote:
      'Acentúa la teología apofática y la transfiguración mística del cosmos por encima de las demostraciones escolásticas.',
  },
  {
    id: 'classical-lutheranism',
    name: 'Luteranismo Clásico',
    family: 'Reforma Protestante Magisterial',
    vector: {
      transcendence: -95,
      faithReason: 5,
      traditionMediation: 35,
      sacredCosmos: -60,
      salvationDestiny: -95,
      worldRelation: -65,
      religiousTruth: -85,
    },
    summary:
      'Sostiene la justificación únicamente por la gracia mediante la fe (sola fide), la autoridad suprema de la Escritura y la santificación de toda vocación secular ordinaria.',
    corePremises: [
      'Salvación enteramente gratuita ante la radical fragilidad humana',
      'Sacerdocio común de todos los creyentes y libre examen bíblico responsable',
      'Dignidad sagrada del trabajo cotidiano y la familia en el mundo',
    ],
    distinguishingNote:
      'Desconfía de la razón especulativa como vía hacia Dios (teología de la cruz) y revaloriza las vocaciones temporales.',
  },
  {
    id: 'reformed-calvinism',
    name: 'Calvinismo / Tradición Reformada',
    family: 'Reforma Protestante',
    vector: {
      transcendence: -100,
      faithReason: -50,
      traditionMediation: 25,
      sacredCosmos: -45,
      salvationDestiny: -95,
      worldRelation: -90,
      religiousTruth: -95,
    },
    summary:
      'Subraya la soberanía absoluta de Dios sobre toda la creación y la historia, la autoridad bíblica íntegra y el mandato cultural de ordenar toda esfera temporal para gloria divina.',
    corePremises: [
      'Soberanía absoluta del Creador y providencia detallada (Soli Deo Gloria)',
      'Desacralización de imágenes y mediaciones humanas entre Dios y el creyente',
      'Vocación transformadora activa sobre ciencia, economía y ciudad',
    ],
    distinguishingNote:
      'Combina crítica severa a mediaciones litúrgicas materiales con un dinamismo transformador intenso sobre el mundo secular.',
  },
  {
    id: 'classical-anglicanism',
    name: 'Anglicanismo Clásico (Via Media)',
    family: 'Cristianismo Reformado y Sacramental',
    vector: {
      transcendence: -90,
      faithReason: -75,
      traditionMediation: -60,
      sacredCosmos: -75,
      salvationDestiny: -88,
      worldRelation: -75,
      religiousTruth: -55,
    },
    summary:
      'Articula la famosa tríada de Escritura, Tradición y Razón en equilibrio entre la continuidad sacramental patrística y la libertad de conciencia reformada.',
    corePremises: [
      'Oración común litúrgica unida a amplitud teológica comprensiva',
      'Valoración de la razón prudencial y el estudio histórico',
      'Compromiso cívico y cultural encarnado en la vida nacional y local',
    ],
    distinguishingNote:
      'Busca deliberadamente una síntesis equilibrada entre sacramentalismo católico y libertad de conciencia protestante.',
  },
  {
    id: 'traditional-judaism',
    name: 'Judaísmo Tradicional',
    family: 'Tradición Bíblico–Rabínica',
    vector: {
      transcendence: -95,
      faithReason: -65,
      traditionMediation: -75,
      sacredCosmos: -80,
      salvationDestiny: -55,
      worldRelation: -85,
      religiousTruth: -70,
    },
    summary:
      'Centrado en la Alianza del Dios único con su pueblo, el estudio incesante de la Torá y el Talmud, y la santificación concreta del tiempo y la vida cotidiana mediante los preceptos (Mitzvot).',
    corePremises: [
      'Unicidad absoluta e incorpórea de Dios y centralidad de la Alianza ética',
      'Tradición oral rabínica viva mediante debate interpretativo continuo',
      'Responsabilidad histórica de reparar el mundo concreto (Tikkun Olam)',
    ],
    distinguishingNote:
      'Privilegia la ortopraxis ética y comunitaria en este mundo por encima de especulaciones dogmáticas sobre el más allá.',
  },
  {
    id: 'classical-sunni-islam',
    name: 'Islam Clásico (Kalam y Tradición Suní)',
    family: 'Monoteísmo Islámico',
    vector: {
      transcendence: -100,
      faithReason: -75,
      traditionMediation: -65,
      sacredCosmos: -85,
      salvationDestiny: -95,
      worldRelation: -80,
      religiousTruth: -95,
    },
    summary:
      'Proclama el Tawhid —unicidad absoluta y trascendente de Dios—, la revelación coránica definitiva y el orden integral de adoración, justicia y vida comunitaria (Umma).',
    corePremises: [
      'Acceso directo ante Dios en la oración sin sacerdocio sacramental mediador',
      'Naturaleza repleta de signos (ayat) de la sabiduría del Creador',
      'Integración de piedad personal, jurisprudencia ética y vida social',
    ],
    distinguishingNote:
      'Une monoteísmo trascendente absoluto y ausencia de clero sacramental con firme normatividad tradicional.',
  },
  {
    id: 'islamic-sufism',
    name: 'Sufismo Islámico (Tasawwuf)',
    family: 'Mística Islámica',
    vector: {
      transcendence: -45,
      faithReason: -20,
      traditionMediation: -35,
      sacredCosmos: -95,
      salvationDestiny: -65,
      worldRelation: 30,
      religiousTruth: -15,
    },
    summary:
      'Vía interior de purificación del corazón y amor unitivo hacia la Realidad divina (Al-Haqq), donde toda criatura es espejo teofánico de los Nombres divinos.',
    corePremises: [
      'Conocimiento experiencial del corazón (ma’rifa) por encima del mero legalismo',
      'Presencia divina íntima que ilumina cada forma del cosmos',
      'Extinción del ego (fana) y permanencia en Dios',
    ],
    distinguishingNote:
      'Se sitúa hacia el polo panenteísta y místico-apofático dentro de la fidelidad espiritual islámica.',
  },
  {
    id: 'advaita-vedanta',
    name: 'Vedanta Advaita (No-dualismo)',
    family: 'Tradición Dharmica Hindú',
    vector: {
      transcendence: 5,
      faithReason: -35,
      traditionMediation: 10,
      sacredCosmos: -65,
      salvationDestiny: 0,
      worldRelation: 70,
      religiousTruth: -15,
    },
    summary:
      'Enseña que la única realidad última es Brahman sin dualidad; el núcleo profundo de la conciencia (Atman) es idéntico a lo Absoluto, y la liberación (Moksha) consiste en disipar la ignorancia ilusoria.',
    corePremises: [
      'No-dualidad radical entre el Absoluto y el sí mismo verdadero',
      'El mundo múltiple posee realidad empírica provisional, no absoluta',
      'Conocimiento contemplativo discriminativo (Jnana) y desapego interior',
    ],
    distinguishingNote:
      'Modelo paradigmático de no-dualidad espiritual y liberación por conocimiento más allá del teísmo personal dual.',
  },
  {
    id: 'bhakti-vishishtadvaita',
    name: 'Vedanta Teísta / Tradición Bhakti',
    family: 'Tradición Dharmica Devocional',
    vector: {
      transcendence: -65,
      faithReason: -50,
      traditionMediation: -45,
      sacredCosmos: -90,
      salvationDestiny: -45,
      worldRelation: -20,
      religiousTruth: -25,
    },
    summary:
      'Rechaza la disolución absoluta de la persona en lo indiferenciado: concibe el cosmos como cuerpo vivo de lo Divino personal y la devoción amorosa (Bhakti) como vía suprema de unión.',
    corePremises: [
      'Relación personal y amorosa real entre el alma y el Señor supremo',
      'El mundo es real y sagrado como manifestación dependiente de Dios',
      'Gracia devocional accesible más allá de jerarquías eruditas',
    ],
    distinguishingNote:
      'Contrasta con el Advaita estricto al preservar la alteridad amorosa entre devoto y Divinidad.',
  },
  {
    id: 'theravada-buddhism',
    name: 'Budismo Theravada',
    family: 'Tradición Contemplativa Dharmica',
    vector: {
      transcendence: 45,
      faithReason: 25,
      traditionMediation: 15,
      sacredCosmos: 15,
      salvationDestiny: 10,
      worldRelation: 85,
      religiousTruth: -35,
    },
    summary:
      'Prescinde de un Dios creador personal y se centra en la verificación experiencial de las Cuatro Nobles Verdades, la impermanencia y la extinción del apego (Nirvana) mediante ética, atención y sabiduría.',
    corePremises: [
      'No-yo (Anatta): el sufrimiento nace del aferramiento a un ego ilusorio',
      'Comprobación práctica personal mediante disciplina monástica y meditación',
      'Desapego lúcido de las pasiones mundanas hacia la cesación definitiva',
    ],
    distinguishingNote:
      'Vía espiritual rigurosa de liberación interior sin teísmo personal creador.',
  },
  {
    id: 'mahayana-buddhism',
    name: 'Budismo Mahayana / Vía del Bodhisattva',
    family: 'Tradición Contemplativa Compasiva',
    vector: {
      transcendence: 20,
      faithReason: 5,
      traditionMediation: -25,
      sacredCosmos: -55,
      salvationDestiny: -10,
      worldRelation: -35,
      religiousTruth: -15,
    },
    summary:
      'Profundiza la vacuidad interdependiente (Sunyata) de todos los fenómenos y propone el ideal compasivo del Bodhisattva, que renuncia al aislamiento para despertar junto a todos los seres.',
    corePremises: [
      'Interdependencia radical: vacuidad y forma son inseparables',
      'Compasión universal activa en medio del mundo fenoménico',
      'Medios hábiles diversos para guiar hacia la iluminación',
    ],
    distinguishingNote:
      'A diferencia del ascetismo estrictamente separado, vuelve al mundo por compasión universal.',
  },
  {
    id: 'philosophical-taoism',
    name: 'Taoísmo Filosófico–Espiritual',
    family: 'Sabiduría del Tao',
    vector: {
      transcendence: 10,
      faithReason: 5,
      traditionMediation: 55,
      sacredCosmos: -92,
      salvationDestiny: 20,
      worldRelation: 65,
      religiousTruth: 5,
    },
    summary:
      'Contempla el Tao innombrable como fuente espontánea y ritmo armónico de la naturaleza; propone el actuar sin violencia ni esfuerzo artificial (Wu Wei) en sintonía con el cosmos.',
    corePremises: [
      'El Tao que puede nombrarse no es el Tao eterno: primacía apofática del silencio',
      'Cosmos vivo y orgánico que se autorregula sin imposición antropocéntrica',
      'Retiro sobrio frente a la ambición social y la artificiosidad institucional',
    ],
    distinguishingNote:
      'Combina misticismo naturalista y cosmos profundamente sagrado con desconfianza hacia las instituciones rígidas.',
  },
  {
    id: 'confucianism',
    name: 'Confucianismo Clásico',
    family: 'Humanismo Sagrado y Ritual',
    vector: {
      transcendence: -15,
      faithReason: -55,
      traditionMediation: -70,
      sacredCosmos: -70,
      salvationDestiny: 30,
      worldRelation: -95,
      religiousTruth: -25,
    },
    summary:
      'Venera el Mandato del Cielo (Tian), la piedad filial y los ritos (Li) como pedagogía moral que armoniza la persona, la familia y el orden político concreto sin especulaciones ultramundanas.',
    corePremises: [
      'Sacralidad del ritual cotidiano, la familia y la continuidad ancestral',
      'Cultivo moral de la benevolencia (Ren) dentro de la vida cívica',
      'Realización espiritual en la rectitud terrenal más que en promesas del más allá',
    ],
    distinguishingNote:
      'Ejemplifica una religiosidad altamente ritualizada y encarnada en el mundo sin escatología personal ultramundana.',
  },
  {
    id: 'perennial-sophia',
    name: 'Tradicionalismo Perenne (Sophia Perennis)',
    family: 'Esoterismo Comparado',
    vector: {
      transcendence: -35,
      faithReason: -45,
      traditionMediation: -75,
      sacredCosmos: -95,
      salvationDestiny: -45,
      worldRelation: 25,
      religiousTruth: 0,
    },
    summary:
      'Sostiene la unidad trascendente de las grandes religiones ortodoxas: sus formas simbólicas y ritos difieren exteriormente, pero convergen en una misma verdad metafísica primordial.',
    corePremises: [
      'Necesidad de adherirse a una tradición ortodoxa y ritual auténtica, rechazando el sincretismo libre',
      'Verdad metafísica una reflejada en múltiples revelaciones históricas',
      'Crítica espiritual radical a la secularización profana moderna',
    ],
    distinguishingNote:
      'Ocupa el centro exacto en verdad religiosa compartida siendo al mismo tiempo severamente tradicionalista en rito y sacralidad.',
  },
  {
    id: 'classical-deism',
    name: 'Deísmo Clásico',
    family: 'Religión Natural Ilustrada',
    vector: {
      transcendence: -55,
      faithReason: -85,
      traditionMediation: 85,
      sacredCosmos: -15,
      salvationDestiny: -35,
      worldRelation: -65,
      religiousTruth: 30,
    },
    summary:
      'Afirma mediante la sola razón la existencia de un Arquitecto supremo del orden natural, pero rechaza revelaciones particulares, milagros, dogmas eclesiales y mediaciones sacerdotales.',
    corePremises: [
      'Dios racional cognoscible por la armonía y leyes de la naturaleza',
      'Rechazo de toda revelación histórica exclusiva y autoridad clerical',
      'La verdadera piedad consiste en la virtud moral y la tolerancia cívica',
    ],
    distinguishingNote:
      'Mantiene teísmo racional y teología natural mientras rechaza íntegramente las mediaciones institucionales y reveladas.',
  },
  {
    id: 'spinozist-pantheism',
    name: 'Panteísmo Racionalista / Naturalismo Sagrado',
    family: 'Inmanentismo Metafísico',
    vector: {
      transcendence: 10,
      faithReason: -35,
      traditionMediation: 90,
      sacredCosmos: -55,
      salvationDestiny: 65,
      worldRelation: -45,
      religiousTruth: 45,
    },
    summary:
      'Identifica a Dios con la totalidad infinita e inteligible de la Naturaleza (Deus sive Natura), despertando reverencia intelectual y asombro cósmico sin Dios personal ni inmortalidad individual.',
    corePremises: [
      'Inmanencia absoluta: nada existe fuera de la sustancia única de la realidad',
      'Reverencia racional ante las leyes universales sin súplicas ni antropomorfismos',
      'Amor intelectual a la naturaleza asumiendo la finitud del individuo',
    ],
    distinguishingNote:
      'Une el rechazo de la trascendencia personal y de la inmortalidad individual con un profundo sentido reverencial del cosmos.',
  },
  {
    id: 'philosophical-agnosticism',
    name: 'Agnosticismo Filosófico',
    family: 'Humildad Epistémica Secular',
    vector: {
      transcendence: 50,
      faithReason: 70,
      traditionMediation: 85,
      sacredCosmos: 50,
      salvationDestiny: 70,
      worldRelation: -50,
      religiousTruth: 85,
    },
    summary:
      'Sostiene que las cuestiones últimas sobre Dios, el origen absoluto y el destino tras la muerte exceden el alcance comprobable de la razón humana, manteniendo apertura respetuosa sin adhesión dogmática.',
    corePremises: [
      'Suspensión honesta del asentimiento ante lo empíricamente inverificable',
      'Respeto por la dimensión simbólica o ética de la búsqueda religiosa',
      'Responsabilidad moral plenamente humana dentro de los límites de la finitud',
    ],
    distinguishingNote:
      'Evita tanto la certeza confesional como el dogmatismo materialista cerrado.',
  },
  {
    id: 'humanist-atheism',
    name: 'Ateísmo Humanista / Racionalismo Secular',
    family: 'Naturalismo Secular',
    vector: {
      transcendence: 95,
      faithReason: 95,
      traditionMediation: 95,
      sacredCosmos: 90,
      salvationDestiny: 95,
      worldRelation: -85,
      religiousTruth: 85,
    },
    summary:
      'Afirma que el universo es enteramente natural y desacralizado, pero deposita una confianza luminosa en la razón científica, la solidaridad humana y la construcción ética en esta vida finita.',
    corePremises: [
      'Ausencia de divinidad, revelación y supervivencia tras la muerte',
      'La ciencia y el examen racional libre son guías suficientes del conocimiento',
      'Compromiso ético pleno con la justicia, la ciencia y el bienestar terrestre',
    ],
    distinguishingNote:
      'Ateísmo sereno y constructivo enfocado en el mejoramiento humano dentro del orden temporal.',
  },
  {
    id: 'tragic-existential-atheism',
    name: 'Ateísmo Trágico / Existencial',
    family: 'Inmanentismo Trágico',
    vector: {
      transcendence: 98,
      faithReason: 80,
      traditionMediation: 95,
      sacredCosmos: 95,
      salvationDestiny: 98,
      worldRelation: 15,
      religiousTruth: 90,
    },
    summary:
      'Asume la ausencia de Dios no como progreso optimista sino como herida y desafío abismal: privado de garantías divinas y de cielo, el ser humano queda solo frente a su libertad finita.',
    corePremises: [
      'El fin de lo sagrado no resuelve la sed existencial ni la angustia humana',
      'Rechazo tanto de la religión consoladora como del optimismo cientificista ingenuo',
      'Lucidez solitaria, creación de sentido y entereza ante la muerte',
    ],
    distinguishingNote:
      'Comparte el naturalismo ateo pero conserva viva la conciencia dramática de la pérdida de Dios.',
  },
];
