import { Question, TestDepth } from '../../types/worldview';

const ESSENTIAL_DEPTHS: TestDepth[] = ['essential', 'deep', 'exhaustive'];
const DEEP_DEPTHS: TestDepth[] = ['deep', 'exhaustive'];
const EXHAUSTIVE_DEPTHS: TestDepth[] = ['exhaustive'];

function makeReligionQuestion(
  id: number,
  primaryAxis: string,
  depths: TestDepth[],
  prompt: string,
  aLabel: string,
  bLabel: string,
  cLabel: string
): Question {
  return {
    id,
    format: 'dilemma',
    primaryAxis,
    depths,
    theme: primaryAxis,
    prompt,
    shuffleOptions: true,
    options: [
      { key: 'A', label: aLabel, effects: { [primaryAxis]: -1 } },
      { key: 'B', label: bLabel, effects: { [primaryAxis]: 0 } },
      { key: 'C', label: cLabel, effects: { [primaryAxis]: 1 } },
    ],
  };
}

export const RELIGION_QUESTIONS: Question[] = [
  // ============================================================================
  // NIVEL ESENCIAL (1–20)
  // ============================================================================
  makeReligionQuestion(
    1,
    'transcendence',
    ESSENTIAL_DEPTHS,
    '¿Qué hay en el origen de todo?',
    'Un Dios que quiso crear.',
    'Algo divino presente en todo.',
    'Solo la naturaleza.'
  ),
  makeReligionQuestion(
    2,
    'faithReason',
    ESSENTIAL_DEPTHS,
    '¿Puede la razón acercarnos a lo divino?',
    'Sí, y apoya la fe.',
    'Solo hasta cierto punto; lo demás se vive.',
    'La razón no encuentra nada divino.'
  ),
  makeReligionQuestion(
    3,
    'traditionMediation',
    ESSENTIAL_DEPTHS,
    'Para vivir la espiritualidad, una institución religiosa es...',
    'Necesaria.',
    'Útil, pero no imprescindible.',
    'Prescindible o un estorbo.'
  ),
  makeReligionQuestion(
    4,
    'sacredCosmos',
    ESSENTIAL_DEPTHS,
    'El mundo es...',
    'Una obra sagrada.',
    'Un lugar con cierto misterio.',
    'Materia que sigue leyes físicas.'
  ),
  makeReligionQuestion(
    5,
    'salvationDestiny',
    ESSENTIAL_DEPTHS,
    'Tras la muerte...',
    'Seguimos siendo nosotros, ante Dios.',
    'Continúa el camino, de otra forma.',
    'Todo termina.'
  ),
  makeReligionQuestion(
    6,
    'worldRelation',
    ESSENTIAL_DEPTHS,
    'Una vida plena consiste sobre todo en...',
    'Implicarse para mejorar el mundo.',
    'Alternar acción y retiro.',
    'Desprenderse del mundo.'
  ),
  makeReligionQuestion(
    7,
    'religiousTruth',
    ESSENTIAL_DEPTHS,
    'Sobre las religiones...',
    'Una es la verdadera.',
    'Varias apuntan a una misma verdad.',
    'Nadie posee la verdad.'
  ),
  makeReligionQuestion(
    8,
    'transcendence',
    ESSENTIAL_DEPTHS,
    'Cuando hablas de lo último o absoluto, piensas en...',
    'Alguien.',
    'Una realidad que lo une todo.',
    'Nada más allá del universo.'
  ),
  makeReligionQuestion(
    9,
    'faithReason',
    ESSENTIAL_DEPTHS,
    '¿En qué confías para las grandes preguntas?',
    'En la revelación y la razón juntas.',
    'En la experiencia interior.',
    'En la evidencia.'
  ),
  makeReligionQuestion(
    10,
    'traditionMediation',
    ESSENTIAL_DEPTHS,
    'Los ritos...',
    'Transmiten algo real y sagrado.',
    'Ayudan a quien los vive.',
    'Son solo costumbre o sobran.'
  ),
  makeReligionQuestion(
    11,
    'sacredCosmos',
    ESSENTIAL_DEPTHS,
    'Lo que te ocurre en la vida...',
    'Forma parte de un plan.',
    'Puede tener un sentido oculto.',
    'Responde a causas y azar.'
  ),
  makeReligionQuestion(
    12,
    'salvationDestiny',
    ESSENTIAL_DEPTHS,
    '¿Qué puede salvar o liberar al ser humano?',
    'La gracia de Dios.',
    'Su propia práctica y comprensión.',
    'No hay salvación que buscar.'
  ),
  makeReligionQuestion(
    13,
    'worldRelation',
    ESSENTIAL_DEPTHS,
    'Ante la injusticia, lo primero es...',
    'Actuar para cambiarla.',
    'Actuar sin perder la paz interior.',
    'Purificarse uno mismo.'
  ),
  makeReligionQuestion(
    14,
    'religiousTruth',
    ESSENTIAL_DEPTHS,
    'Quien cree algo distinto a ti en religión...',
    'Está equivocado en lo esencial.',
    'Puede llegar al mismo fondo.',
    'Tiene una opinión tan válida como la tuya.'
  ),
  makeReligionQuestion(
    15,
    'transcendence',
    ESSENTIAL_DEPTHS,
    'Rezar es...',
    'Hablar con Alguien que escucha.',
    'Unirse a una realidad mayor.',
    'Hablar con uno mismo.'
  ),
  makeReligionQuestion(
    16,
    'faithReason',
    ESSENTIAL_DEPTHS,
    'Los milagros...',
    'Son posibles y razonables de creer.',
    'Son signos que se captan desde la fe.',
    'Tienen explicación natural.'
  ),
  makeReligionQuestion(
    17,
    'traditionMediation',
    ESSENTIAL_DEPTHS,
    '¿Quién debe interpretar los textos sagrados?',
    'Una autoridad o tradición reconocida.',
    'La tradición junto con cada persona.',
    'Cada persona por sí misma.'
  ),
  makeReligionQuestion(
    18,
    'sacredCosmos',
    ESSENTIAL_DEPTHS,
    'La belleza de la naturaleza...',
    'Refleja algo sagrado.',
    'Despierta un asombro difícil de explicar.',
    'Es una respuesta de nuestro cerebro.'
  ),
  makeReligionQuestion(
    19,
    'salvationDestiny',
    ESSENTIAL_DEPTHS,
    'El sentido de la vida se cumple...',
    'Plenamente después de la muerte.',
    'Al liberarse del apego y del ego.',
    'Solo en esta vida.'
  ),
  makeReligionQuestion(
    20,
    'worldRelation',
    ESSENTIAL_DEPTHS,
    'El cuerpo y los placeres sencillos...',
    'Son buenos y pueden santificarse.',
    'Son buenos con moderación.',
    'Conviene renunciar a ellos para elevarse.'
  ),

  // ============================================================================
  // NIVEL PROFUNDO (21–40)
  // ============================================================================
  makeReligionQuestion(
    21,
    'transcendence',
    DEEP_DEPTHS,
    '¿Puede lo divino amar?',
    'Sí, ama a cada persona.',
    'Es amor, más que alguien que ama.',
    'No existe nada divino que ame.'
  ),
  makeReligionQuestion(
    22,
    'faithReason',
    DEEP_DEPTHS,
    'Si la ciencia y tu convicción espiritual chocan...',
    'Hay un error: bien entendidas concuerdan.',
    'Hablan de planos distintos.',
    'Manda la ciencia.'
  ),
  makeReligionQuestion(
    23,
    'traditionMediation',
    DEEP_DEPTHS,
    'La comunidad de creyentes es...',
    'El lugar donde se recibe la salvación.',
    'Un buen apoyo para el camino.',
    'Algo opcional y ajeno a lo esencial.'
  ),
  makeReligionQuestion(
    24,
    'sacredCosmos',
    DEEP_DEPTHS,
    'Los lugares y tiempos sagrados...',
    'Lo son de verdad.',
    'Ayudan a percibir lo sagrado.',
    'Son como cualquier otro.'
  ),
  makeReligionQuestion(
    25,
    'salvationDestiny',
    DEEP_DEPTHS,
    'El mal que hacemos...',
    'Necesita el perdón de Dios.',
    'Se supera transformando la conciencia.',
    'Se repara solo entre personas.'
  ),
  makeReligionQuestion(
    26,
    'worldRelation',
    DEEP_DEPTHS,
    'El trabajo diario...',
    'Es una vocación que transforma el mundo.',
    'Es un deber que conviene equilibrar.',
    'Distrae de lo importante.'
  ),
  makeReligionQuestion(
    27,
    'religiousTruth',
    DEEP_DEPTHS,
    'Las doctrinas religiosas...',
    'Dicen verdades objetivas.',
    'Son símbolos de una verdad más honda.',
    'Son creaciones culturales.'
  ),
  makeReligionQuestion(
    28,
    'transcendence',
    DEEP_DEPTHS,
    'Entre tú y lo absoluto hay...',
    'Distinción: criatura y Creador.',
    'Unidad profunda.',
    'Nada: no hay absoluto.'
  ),
  makeReligionQuestion(
    29,
    'faithReason',
    DEEP_DEPTHS,
    'Las pruebas racionales de la existencia de Dios...',
    'Tienen fuerza.',
    'Importan poco: a Dios se le vive.',
    'No convencen: falta evidencia.'
  ),
  makeReligionQuestion(
    30,
    'traditionMediation',
    DEEP_DEPTHS,
    'Para llegar a lo sagrado hacen falta mediadores (sacerdotes, maestros, santos)...',
    'Sí.',
    'Pueden ayudar.',
    'No.'
  ),
  makeReligionQuestion(
    31,
    'sacredCosmos',
    DEEP_DEPTHS,
    'La historia humana...',
    'Está guiada hacia un fin.',
    'Tiene ritmos o sentido parcial.',
    'No va a ninguna parte por sí sola.'
  ),
  makeReligionQuestion(
    32,
    'salvationDestiny',
    DEEP_DEPTHS,
    'La inmortalidad...',
    'Es personal: yo viviré.',
    'Es volver a la fuente o renacer.',
    'No existe.'
  ),
  makeReligionQuestion(
    33,
    'worldRelation',
    DEEP_DEPTHS,
    'El ayuno y la renuncia...',
    'Sirven si ayudan a servir a otros.',
    'Son buenos en su justa medida.',
    'Son el camino para liberarse.'
  ),
  makeReligionQuestion(
    34,
    'religiousTruth',
    DEEP_DEPTHS,
    'La verdad religiosa...',
    'Es una y puede conocerse.',
    'Tiene un núcleo común con muchas formas.',
    'Es incierta o depende de cada uno.'
  ),
  makeReligionQuestion(
    35,
    'transcendence',
    DEEP_DEPTHS,
    'Lo divino está...',
    'Más allá del mundo, aunque actúe en él.',
    'Dentro de todo cuanto existe.',
    'Solo en la imaginación humana.'
  ),
  makeReligionQuestion(
    36,
    'faithReason',
    DEEP_DEPTHS,
    'Creer sin pruebas...',
    'No hace falta: hay buenas razones para creer.',
    'Es parte del salto de la fe.',
    'Es un error.'
  ),
  makeReligionQuestion(
    37,
    'traditionMediation',
    DEEP_DEPTHS,
    'Si tu conciencia choca con tu tradición...',
    'Sigo la tradición y reviso mi conciencia.',
    'Dialogo entre ambas.',
    'Sigo mi conciencia.'
  ),
  makeReligionQuestion(
    38,
    'sacredCosmos',
    DEEP_DEPTHS,
    'La materia...',
    'Puede transmitir lo sagrado.',
    'Es expresión de una energía o espíritu.',
    'Es solo materia.'
  ),
  makeReligionQuestion(
    39,
    'salvationDestiny',
    DEEP_DEPTHS,
    'El sufrimiento...',
    'Puede ser redimido por Dios.',
    'Se extingue al despertar.',
    'Se alivia en lo posible; no tiene redención.'
  ),
  makeReligionQuestion(
    40,
    'religiousTruth',
    DEEP_DEPTHS,
    '¿Debe compartirse la propia visión espiritual?',
    'Sí: es verdad para todos.',
    'Se comparte dialogando y aprendiendo.',
    'Es asunto privado, válido para cada cual.'
  ),

  // ============================================================================
  // NIVEL EXHAUSTIVO (41–60)
  // ============================================================================
  makeReligionQuestion(
    41,
    'transcendence',
    EXHAUSTIVE_DEPTHS,
    'Que Dios se haga presente en la historia...',
    'Ha ocurrido en hechos concretos.',
    'Ocurre en todo y siempre.',
    'No tiene sentido.'
  ),
  makeReligionQuestion(
    42,
    'faithReason',
    EXHAUSTIVE_DEPTHS,
    'La teología o reflexión sobre lo sagrado...',
    'Es un saber riguroso.',
    'Se queda corta ante el misterio.',
    'Estudia algo sin base real.'
  ),
  makeReligionQuestion(
    43,
    'traditionMediation',
    EXHAUSTIVE_DEPTHS,
    'Los sacramentos o ritos de iniciación...',
    'Producen un cambio real.',
    'Expresan un cambio interior.',
    'Son ceremonias sociales.'
  ),
  makeReligionQuestion(
    44,
    'sacredCosmos',
    EXHAUSTIVE_DEPTHS,
    'Las leyes morales...',
    'Están inscritas en el orden creado.',
    'Reflejan una armonía que se descubre.',
    'Las construimos los humanos.'
  ),
  makeReligionQuestion(
    45,
    'salvationDestiny',
    EXHAUSTIVE_DEPTHS,
    'El esfuerzo propio para salvarse o liberarse...',
    'No basta sin la gracia.',
    'Es el camino principal.',
    'No tiene sentido hablar de salvación.'
  ),
  makeReligionQuestion(
    46,
    'worldRelation',
    EXHAUSTIVE_DEPTHS,
    'La cultura, el arte y la ciencia...',
    'Deben cultivarse y elevarse.',
    'Valen si no nos absorben.',
    'Importan poco frente a la vida interior.'
  ),
  makeReligionQuestion(
    47,
    'religiousTruth',
    EXHAUSTIVE_DEPTHS,
    'Cambiar doctrinas según la época...',
    'No: la verdad no cambia.',
    'Cambian las formas, no el fondo.',
    'Sí: cada época crea las suyas.'
  ),
  makeReligionQuestion(
    48,
    'transcendence',
    EXHAUSTIVE_DEPTHS,
    'Al final, lo absoluto es...',
    'Un Tú.',
    'Un fondo sin forma, más allá del yo y el tú.',
    'Una palabra vacía.'
  ),
  makeReligionQuestion(
    49,
    'faithReason',
    EXHAUSTIVE_DEPTHS,
    'Las experiencias místicas...',
    'Deben concordar con la razón y la doctrina.',
    'Superan todo concepto.',
    'Son estados del cerebro.'
  ),
  makeReligionQuestion(
    50,
    'traditionMediation',
    EXHAUSTIVE_DEPTHS,
    'La tradición recibida de siglos...',
    'Obliga.',
    'Orienta.',
    'No tiene autoridad sobre mí.'
  ),
  makeReligionQuestion(
    51,
    'sacredCosmos',
    EXHAUSTIVE_DEPTHS,
    'Ángeles, espíritus o planos invisibles...',
    'Son reales.',
    'Pueden ser símbolos de algo real.',
    'No existen.'
  ),
  makeReligionQuestion(
    52,
    'salvationDestiny',
    EXHAUSTIVE_DEPTHS,
    '¿Habrá una justicia más allá de esta vida?',
    'Sí, habrá un juicio.',
    'Cada acto trae sus frutos.',
    'Solo la que hagamos aquí.'
  ),
  makeReligionQuestion(
    53,
    'worldRelation',
    EXHAUSTIVE_DEPTHS,
    'El ideal más alto es...',
    'Quien sirve en medio del mundo.',
    'Quien une contemplación y acción.',
    'El monje o ermitaño.'
  ),
  makeReligionQuestion(
    54,
    'religiousTruth',
    EXHAUSTIVE_DEPTHS,
    'Mezclar prácticas de varias tradiciones...',
    'Desvía de la verdad.',
    'Vale con respeto y un camino principal.',
    'Cada cual puede combinar lo que le sirva.'
  ),
  makeReligionQuestion(
    55,
    'transcendence',
    EXHAUSTIVE_DEPTHS,
    'Sin Dios, el universo...',
    'No existiría.',
    'La pregunta separa lo que en el fondo es uno.',
    'Se explica igual o mejor.'
  ),
  makeReligionQuestion(
    56,
    'faithReason',
    EXHAUSTIVE_DEPTHS,
    'La moral necesita un fundamento sagrado...',
    'Sí, y la razón puede reconocerlo.',
    'Nace de una vivencia interior.',
    'No: basta la razón humana.'
  ),
  makeReligionQuestion(
    57,
    'sacredCosmos',
    EXHAUSTIVE_DEPTHS,
    'La ciencia ha mostrado un universo...',
    'Cuyo orden apunta a una inteligencia.',
    'Más misterioso y conectado de lo que parece.',
    'Sin propósito.'
  ),
  makeReligionQuestion(
    58,
    'salvationDestiny',
    EXHAUSTIVE_DEPTHS,
    'Ante tu propia muerte, te sostiene...',
    'La esperanza en la vida eterna.',
    'Saber que el yo no es lo último.',
    'Haber vivido bien esta vida.'
  ),
  makeReligionQuestion(
    59,
    'worldRelation',
    EXHAUSTIVE_DEPTHS,
    'Ante un mundo que se aleja de lo espiritual...',
    'Hay que entrar en él y transformarlo.',
    'Participar con distancia crítica.',
    'Conviene apartarse y preservar lo sagrado.'
  ),
  makeReligionQuestion(
    60,
    'religiousTruth',
    EXHAUSTIVE_DEPTHS,
    'Dentro de cien años, sobre Dios y el sentido...',
    'Seguirá siendo verdad lo mismo que hoy.',
    'Las tradiciones se entenderán mejor entre sí.',
    'Seguirá sin haber una respuesta única.'
  ),
];
