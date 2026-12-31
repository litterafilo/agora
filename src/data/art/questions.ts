import { Question, TestDepth } from '../../types/worldview';

const ESSENTIAL_DEPTHS: TestDepth[] = ['essential', 'deep', 'exhaustive'];
const DEEP_DEPTHS: TestDepth[] = ['deep', 'exhaustive'];
const EXHAUSTIVE_DEPTHS: TestDepth[] = ['exhaustive'];

function makeArtQuestion(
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

export const ART_QUESTIONS: Question[] = [
  // ============================================================================
  // NIVEL ESENCIAL (1–20)
  // ============================================================================
  makeArtQuestion(
    1,
    'form',
    ESSENTIAL_DEPTHS,
    'Un cuadro te atrae más si...',
    'Representa bien la realidad.',
    'La transforma, pero se reconoce.',
    'No representa nada concreto.'
  ),
  makeArtQuestion(
    2,
    'beauty',
    ESSENTIAL_DEPTHS,
    'El arte debe sobre todo...',
    'Mostrar belleza.',
    'Emocionar, bello o no.',
    'Sacudir y cuestionar.'
  ),
  makeArtQuestion(
    3,
    'purpose',
    ESSENTIAL_DEPTHS,
    '¿Para qué sirve el arte?',
    'Para sí mismo.',
    'Puede tener mensaje, sin estar obligado.',
    'Para mejorar la sociedad.'
  ),
  makeArtQuestion(
    4,
    'craft',
    ESSENTIAL_DEPTHS,
    'Lo que más valoras en una obra es...',
    'La destreza.',
    'La destreza y la idea por igual.',
    'La idea.'
  ),
  makeArtQuestion(
    5,
    'authorship',
    ESSENTIAL_DEPTHS,
    'Las mejores obras nacen de...',
    'Un gran creador.',
    'Un maestro con su equipo.',
    'La participación de muchos.'
  ),
  makeArtQuestion(
    6,
    'temporality',
    ESSENTIAL_DEPTHS,
    'Un artista actual debería...',
    'Continuar la tradición.',
    'Renovarla.',
    'Romper con ella.'
  ),
  makeArtQuestion(
    7,
    'medium',
    ESSENTIAL_DEPTHS,
    'Prefieres una obra...',
    'Hecha con materiales físicos.',
    'Que mezcle lo físico y lo digital.',
    'Creada con medios digitales.'
  ),
  makeArtQuestion(
    8,
    'form',
    ESSENTIAL_DEPTHS,
    'La proporción y la armonía son...',
    'Esenciales.',
    'Un recurso entre otros.',
    'Un límite que conviene romper.'
  ),
  makeArtQuestion(
    9,
    'beauty',
    ESSENTIAL_DEPTHS,
    'La belleza...',
    'Está en la obra.',
    'Está en la obra y en quien mira.',
    'Importa menos que lo que la obra remueve.'
  ),
  makeArtQuestion(
    10,
    'purpose',
    ESSENTIAL_DEPTHS,
    'Un artista ante una injusticia...',
    'Se debe solo a su obra.',
    'Decide según el caso.',
    'Debe denunciarla con su arte.'
  ),
  makeArtQuestion(
    11,
    'craft',
    ESSENTIAL_DEPTHS,
    'Una obra que cualquiera podría hacer...',
    'Vale poco.',
    'Depende de lo que aporte.',
    'Puede ser genial por su idea.'
  ),
  makeArtQuestion(
    12,
    'authorship',
    ESSENTIAL_DEPTHS,
    'La firma del autor...',
    'Es fundamental.',
    'Ayuda a entender la obra.',
    'Da igual.'
  ),
  makeArtQuestion(
    13,
    'temporality',
    ESSENTIAL_DEPTHS,
    'Una gran obra es la que...',
    'Perdura siglos.',
    'Habla a su época y puede durar.',
    'Vive intensamente su momento, aunque desaparezca.'
  ),
  makeArtQuestion(
    14,
    'medium',
    ESSENTIAL_DEPTHS,
    'La tecnología en el arte...',
    'Aleja de lo esencial.',
    'Es una herramienta más.',
    'Abre el arte del futuro.'
  ),
  makeArtQuestion(
    15,
    'form',
    ESSENTIAL_DEPTHS,
    'Ante un cuadro abstracto sueles...',
    'Echar en falta la figura.',
    'Juzgarlo caso por caso.',
    'Disfrutar de su libertad.'
  ),
  makeArtQuestion(
    16,
    'beauty',
    ESSENTIAL_DEPTHS,
    'Una obra desagradable...',
    'Falla como arte.',
    'Vale si tiene hondura.',
    'Puede ser la más valiosa.'
  ),
  makeArtQuestion(
    17,
    'purpose',
    ESSENTIAL_DEPTHS,
    'El arte con mensaje político...',
    'Suele perder valor.',
    'Vale si además es buen arte.',
    'Es el más necesario.'
  ),
  makeArtQuestion(
    18,
    'craft',
    ESSENTIAL_DEPTHS,
    'Para ser artista hace falta sobre todo...',
    'Años de oficio.',
    'Oficio e ingenio.',
    'Una mirada o idea propia.'
  ),
  makeArtQuestion(
    19,
    'authorship',
    ESSENTIAL_DEPTHS,
    'Un mural hecho por todo un barrio...',
    'Rara vez iguala a un maestro.',
    'Puede ser bueno si alguien lo dirige.',
    'Es arte en su mejor sentido.'
  ),
  makeArtQuestion(
    20,
    'temporality',
    ESSENTIAL_DEPTHS,
    'Lo más importante en una obra es que sea...',
    'Fiel a una herencia.',
    'Personal dentro de una herencia.',
    'Nunca vista.'
  ),

  // ============================================================================
  // NIVEL PROFUNDO (21–40)
  // ============================================================================
  makeArtQuestion(
    21,
    'form',
    DEEP_DEPTHS,
    'El cuerpo humano en el arte debe verse...',
    'Proporcionado y reconocible.',
    'Estilizado o deformado con medida.',
    'Libre de cualquier parecido.'
  ),
  makeArtQuestion(
    22,
    'beauty',
    DEEP_DEPTHS,
    'En un museo buscas...',
    'Admiración.',
    'Emoción.',
    'Sorpresa o incomodidad.'
  ),
  makeArtQuestion(
    23,
    'purpose',
    DEEP_DEPTHS,
    'El dinero público para el arte debe priorizar...',
    'La calidad estética.',
    'Calidad y utilidad social.',
    'El beneficio social.'
  ),
  makeArtQuestion(
    24,
    'craft',
    DEEP_DEPTHS,
    'El azar en la creación...',
    'Es un error que corregir.',
    'Puede aprovecharse.',
    'Puede ser la obra misma.'
  ),
  makeArtQuestion(
    25,
    'authorship',
    DEEP_DEPTHS,
    'El público...',
    'Contempla.',
    'Completa la obra al interpretarla.',
    'Debe poder intervenir en ella.'
  ),
  makeArtQuestion(
    26,
    'temporality',
    DEEP_DEPTHS,
    'Copiar a los maestros...',
    'Es la mejor escuela.',
    'Sirve al principio.',
    'Frena la voz propia.'
  ),
  makeArtQuestion(
    27,
    'medium',
    DEEP_DEPTHS,
    'Ver la obra original en persona...',
    'Es insustituible.',
    'Es mejor, pero no siempre necesario.',
    'Importa poco: en pantalla también vive.'
  ),
  makeArtQuestion(
    28,
    'form',
    DEEP_DEPTHS,
    'Los colores de un paisaje deberían...',
    'Ser fieles.',
    'Intensificar lo que se ve.',
    'Ser totalmente libres.'
  ),
  makeArtQuestion(
    29,
    'beauty',
    DEEP_DEPTHS,
    'El mal gusto y lo feo...',
    'Deben quedar fuera.',
    'Sirven como contraste.',
    'Son armas legítimas.'
  ),
  makeArtQuestion(
    30,
    'purpose',
    DEEP_DEPTHS,
    'Un edificio debe ante todo...',
    'Ser una obra bella en sí.',
    'Unir belleza y uso.',
    'Servir a la vida de la gente.'
  ),
  makeArtQuestion(
    31,
    'craft',
    DEEP_DEPTHS,
    'Un objeto corriente expuesto en un museo...',
    'No es arte.',
    'Puede serlo, excepcionalmente.',
    'Es arte si plantea una idea.'
  ),
  makeArtQuestion(
    32,
    'authorship',
    DEEP_DEPTHS,
    'Una catedral levantada por artesanos anónimos...',
    'Debe mucho a sus grandes maestros.',
    'Une genio y trabajo común.',
    'Muestra el valor de crear entre todos.'
  ),
  makeArtQuestion(
    33,
    'temporality',
    DEEP_DEPTHS,
    'Las reglas clásicas...',
    'Siguen vigentes.',
    'Orientan sin obligar.',
    'Pertenecen al pasado.'
  ),
  makeArtQuestion(
    34,
    'medium',
    DEEP_DEPTHS,
    'Una obra creada con inteligencia artificial...',
    'No es arte.',
    'Lo es si hay dirección humana.',
    'Es un arte nuevo de pleno derecho.'
  ),
  makeArtQuestion(
    35,
    'form',
    DEEP_DEPTHS,
    'La música o la pintura mejoran cuando...',
    'Respetan una estructura clara.',
    'La flexibilizan.',
    'La hacen saltar.'
  ),
  makeArtQuestion(
    36,
    'beauty',
    DEEP_DEPTHS,
    'El arte elevado...',
    'Acerca a algo superior.',
    'Ayuda a conocerse.',
    'Es una idea que conviene discutir.'
  ),
  makeArtQuestion(
    37,
    'purpose',
    DEEP_DEPTHS,
    'Una obra hermosa pero sin mensaje...',
    'Está completa.',
    'Está bien, aunque puede dar más.',
    'Se queda vacía.'
  ),
  makeArtQuestion(
    38,
    'craft',
    DEEP_DEPTHS,
    'Delegar la ejecución en ayudantes o máquinas...',
    'Resta valor.',
    'Vale si el artista controla el resultado.',
    'No importa: la idea es la obra.'
  ),
  makeArtQuestion(
    39,
    'temporality',
    DEEP_DEPTHS,
    'Una escultura de hielo que se derrite...',
    'Desperdicia el esfuerzo.',
    'Es un juego interesante.',
    'Gana fuerza por ser fugaz.'
  ),
  makeArtQuestion(
    40,
    'medium',
    DEEP_DEPTHS,
    'La textura y el peso de los materiales...',
    'Son parte del alma de la obra.',
    'Importan según el caso.',
    'Pueden sustituirse por lo virtual.'
  ),

  // ============================================================================
  // NIVEL EXHAUSTIVO (41–60)
  // ============================================================================
  makeArtQuestion(
    41,
    'form',
    EXHAUSTIVE_DEPTHS,
    'La perspectiva y la anatomía...',
    'Son la base.',
    'Conviene dominarlas y luego decidir.',
    'Atan la imaginación.'
  ),
  makeArtQuestion(
    42,
    'beauty',
    EXHAUSTIVE_DEPTHS,
    'Una obra provoca escándalo. Eso...',
    'Suele delatar pobreza artística.',
    'No dice nada sobre su valor.',
    'Indica que está viva.'
  ),
  makeArtQuestion(
    43,
    'purpose',
    EXHAUSTIVE_DEPTHS,
    'Juzgar una obra por la moral de su mensaje...',
    'Es un error.',
    'Es un criterio secundario.',
    'Es necesario.'
  ),
  makeArtQuestion(
    44,
    'craft',
    EXHAUSTIVE_DEPTHS,
    'En una escuela de arte se debe enseñar sobre todo...',
    'Técnica.',
    'Técnica y pensamiento.',
    'A pensar y experimentar.'
  ),
  makeArtQuestion(
    45,
    'authorship',
    EXHAUSTIVE_DEPTHS,
    'El artista es ante todo...',
    'Un ser con un don singular.',
    'Un profesional formado por otros.',
    'Un facilitador de la creatividad común.'
  ),
  makeArtQuestion(
    46,
    'temporality',
    EXHAUSTIVE_DEPTHS,
    'Restaurar y conservar obras antiguas...',
    'Es un deber prioritario.',
    'Debe equilibrarse con crear lo nuevo.',
    'No debe frenar lo que nace hoy.'
  ),
  makeArtQuestion(
    47,
    'medium',
    EXHAUSTIVE_DEPTHS,
    'Un concierto o una obra de teatro...',
    'Requiere presencia real.',
    'Se disfruta también grabado.',
    'Puede superarse en entornos virtuales.'
  ),
  makeArtQuestion(
    48,
    'form',
    EXHAUSTIVE_DEPTHS,
    'El ornamento y las formas de la naturaleza...',
    'Deben imitarse con cuidado.',
    'Pueden estilizarse.',
    'Deben reducirse o reinventarse.'
  ),
  makeArtQuestion(
    49,
    'beauty',
    EXHAUSTIVE_DEPTHS,
    'Cuando dices que algo es bello...',
    'Reconoces una cualidad real.',
    'Compartes un juicio que puede discutirse.',
    'Expresas lo que sientes o te interpela.'
  ),
  makeArtQuestion(
    50,
    'purpose',
    EXHAUSTIVE_DEPTHS,
    'El arte religioso o cívico...',
    'Vale por su forma, no por su función.',
    'Vale por ambas.',
    'Cumple su sentido al unir y educar.'
  ),
  makeArtQuestion(
    51,
    'craft',
    EXHAUSTIVE_DEPTHS,
    'Una instrucción escrita para que otro haga la obra...',
    'No es una obra.',
    'Es un proyecto.',
    'Puede ser la obra.'
  ),
  makeArtQuestion(
    52,
    'authorship',
    EXHAUSTIVE_DEPTHS,
    'Modificar libremente la obra de otro (remezclar)...',
    'Atenta contra el autor.',
    'Vale citando y con límites.',
    'Es parte natural de crear.'
  ),
  makeArtQuestion(
    53,
    'temporality',
    EXHAUSTIVE_DEPTHS,
    'Las modas y vanguardias...',
    'Pasan; lo clásico queda.',
    'Algunas acaban siendo clásicas.',
    'Son el motor del arte.'
  ),
  makeArtQuestion(
    54,
    'medium',
    EXHAUSTIVE_DEPTHS,
    'El trabajo de la mano sobre la materia...',
    'Es irremplazable.',
    'Convive con las nuevas herramientas.',
    'Puede dejar paso al código.'
  ),
  makeArtQuestion(
    55,
    'form',
    EXHAUSTIVE_DEPTHS,
    'Un retrato logrado es el que...',
    'Se parece al modelo.',
    'Capta su carácter alterando rasgos.',
    'Se libera del parecido.'
  ),
  makeArtQuestion(
    56,
    'beauty',
    EXHAUSTIVE_DEPTHS,
    'El arte que solo busca agradar...',
    'Hace bien si eleva.',
    'Es válido, pero limitado.',
    'Es decoración sin riesgo.'
  ),
  makeArtQuestion(
    57,
    'purpose',
    EXHAUSTIVE_DEPTHS,
    'Si una obra bella defiende ideas que rechazas...',
    'La valoras igual.',
    'La valoras con reservas.',
    'Su mensaje pesa más que su belleza.'
  ),
  makeArtQuestion(
    58,
    'craft',
    EXHAUSTIVE_DEPTHS,
    'Un trazo imperfecto...',
    'Revela falta de dominio.',
    'Puede tener encanto.',
    'Puede valer más que la perfección.'
  ),
  makeArtQuestion(
    59,
    'authorship',
    EXHAUSTIVE_DEPTHS,
    'Una obra abierta que nunca se termina y cambia con cada participante...',
    'Carece de autor y de unidad.',
    'Es un experimento interesante.',
    'Es un ideal artístico.'
  ),
  makeArtQuestion(
    60,
    'medium',
    EXHAUSTIVE_DEPTHS,
    'Los museos del futuro deberían ser sobre todo...',
    'Salas con obras originales.',
    'Salas con apoyo digital.',
    'Experiencias digitales e inmersivas.'
  ),
];
