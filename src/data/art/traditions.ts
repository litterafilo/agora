import { TraditionEntry } from '../../types/worldview';

export const ART_TRADITIONS: TraditionEntry[] = [
  {
    id: 'classical-greco-roman',
    name: 'Clasicismo Grecorromano',
    family: 'Tradición Clásica',
    vector: { form: -95, beauty: -95, purpose: 15, craft: -90, authorship: -20, temporality: -95, medium: -90 },
    summary:
      'Concibe el arte como búsqueda de proporción, simetría, mesura y belleza ideal inspirada en el orden del cosmos.',
    corePremises: [
      'La belleza nace de la armonía matemática y el equilibrio entre las partes.',
      'La imitación noble de la naturaleza exige disciplina y estudio de los antiguos.',
      'La obra maestra aspira a ser un monumento atemporal para la ciudad.',
    ],
    distinguishingNote: 'Rechaza por igual la deformación expresionista y la ocurrencia sin oficio.',
  },
  {
    id: 'renaissance-humanism',
    name: 'Humanismo Renacentista',
    family: 'Tradición Clásica',
    vector: { form: -85, beauty: -90, purpose: -10, craft: -95, authorship: -75, temporality: -70, medium: -85 },
    summary:
      'Une el dominio técnico de la perspectiva y la anatomía con la dignidad intelectual del artista creador.',
    corePremises: [
      'El artista no es un mero ejecutor mecánico, sino un humanista que estudia ciencia y proporción.',
      'El dibujo y el diseño (disegno) son la base de toda gran obra visual.',
      'La belleza sensible refleja la armonía racional del mundo.',
    ],
    distinguishingNote: 'Combina veneración por la Antigüedad con una fuerte afirmación del genio individual.',
  },
  {
    id: 'baroque-theatrical',
    name: 'Barroco Teatral y Emotivo',
    family: 'Tradición Clásica',
    vector: { form: -60, beauty: -55, purpose: 70, craft: -85, authorship: -50, temporality: -55, medium: -80 },
    summary:
      'Emplea el claroscuro, el movimiento dramático y la persuasión sensorial para conmover profundamente al espectador.',
    corePremises: [
      'El arte no debe ser frío: ha de asombrar y mover el ánimo mediante el contraste y el drama.',
      'Arquitectura, pintura, escultura y música colaboran en una obra total.',
      'La maestría técnica sirve para hacer visible lo invisible o sagrado.',
    ],
    distinguishingNote: 'A diferencia del neoclasicismo sereno, abraza la intensidad emocional y la exageración expresiva.',
  },
  {
    id: 'enlightened-neoclassicism',
    name: 'Neoclasicismo Ilustrado',
    family: 'Tradición Clásica',
    vector: { form: -90, beauty: -80, purpose: 65, craft: -85, authorship: -40, temporality: -75, medium: -75 },
    summary:
      'Defiende la claridad racional, la sobriedad moral y el ejemplo cívico frente al exceso ornamental.',
    corePremises: [
      'El arte debe educar el carácter cívico con noble sencillez y serena grandeza.',
      'La línea clara y la composición ordenada priman sobre el capricho emocional.',
      'Las academias garantizan el rigor y la continuidad del buen gusto.',
    ],
    distinguishingNote: 'Subordina el lujo sensorial a la virtud pública y la claridad de la razón.',
  },
  {
    id: 'romantic-sublime',
    name: 'Romanticismo Sublime',
    family: 'Tradición Expresiva',
    vector: { form: -35, beauty: -45, purpose: -35, craft: -45, authorship: -95, temporality: 20, medium: -80 },
    summary:
      'Exalta al genio solitario, la fuerza indómita de la naturaleza y lo sublime que desborda toda regla académica.',
    corePremises: [
      'El genio auténtico crea sus propias reglas desde la pasión y la imaginación.',
      'Lo sublime conmueve más que lo meramente bonito o simétrico.',
      'La música y la poesía revelan profundidades del espíritu inaccesibles a la lógica.',
    ],
    distinguishingNote: 'Puente histórico entre el canon clásico y la libertad individual moderna.',
  },
  {
    id: 'social-realism',
    name: 'Realismo Social y Crítico',
    family: 'Arte Figurativo Comprometido',
    vector: { form: -75, beauty: 15, purpose: 95, craft: -75, authorship: -20, temporality: -20, medium: -55 },
    summary:
      'Retrata sin idealizaciones el trabajo, la pobreza y la vida cotidiana para despertar conciencia moral y justicia.',
    corePremises: [
      'El arte debe mirar a la gente común y a las heridas reales de su tiempo sin maquillarlas.',
      'La verdad humana vale más que la elegancia decorativa de salón.',
      'La figuración comprensible permite que la obra hable a todo el pueblo.',
    ],
    distinguishingNote: 'Conserva la figuración y el oficio tradicional, pero al servicio de la denuncia social.',
  },
  {
    id: 'luminous-impressionism',
    name: 'Impresionismo Luminoso',
    family: 'Modernidad Pictórica',
    vector: { form: 20, beauty: -70, purpose: -75, craft: -30, authorship: -65, temporality: 45, medium: -75 },
    summary:
      'Captura la vibración fugaz de la luz y del instante cotidiano con pincelada libre, al margen de mensajes morales.',
    corePremises: [
      'Importa más la impresión viva de la luz y el color que el contorno dibujado en taller.',
      'La pintura es puro goce visual libre de sermones políticos o históricos.',
      'Salir del estudio al aire libre renueva la mirada sobre lo cotidiano.',
    ],
    distinguishingNote: 'Rompe con el academicismo sin renunciar a la belleza ni al placer sensorial.',
  },
  {
    id: 'poetic-symbolism',
    name: 'Simbolismo Poético',
    family: 'Esteticismo y Misterio',
    vector: { form: -15, beauty: -65, purpose: -70, craft: -50, authorship: -80, temporality: -35, medium: -75 },
    summary:
      'Usa metáforas visuales, sueños y correspondencias ocultas para sugerir un misterio espiritual más allá de lo literal.',
    corePremises: [
      'El arte no copia objetos ni da discursos: sugiere estados del alma mediante símbolos.',
      'La belleza misteriosa tiene valor sagrado en sí misma frente al materialismo vulgar.',
      'La imaginación poética ve analogías secretas en la naturaleza.',
    ],
    distinguishingNote: 'Comparte con el esteticismo el rechazo al utilitarismo, pero busca profundidad mística.',
  },
  {
    id: 'emotional-expressionism',
    name: 'Expresionismo Emocional',
    family: 'Vanguardia Expresiva',
    vector: { form: 55, beauty: 75, purpose: 35, craft: 5, authorship: -85, temporality: 50, medium: -65 },
    summary:
      'Deforma el color y la línea para proyectar la angustia, el grito interior y la verdad psicológica sin filtros.',
    corePremises: [
      'La intensidad emocional del trazo importa más que la proporción anatómica.',
      'El arte debe atreverse a mostrar el miedo, la soledad y la desgarramiento moderno.',
      'Cada trazo es huella directa de la subjetividad del creador.',
    ],
    distinguishingNote: 'Prioriza la autenticidad visceral sobre cualquier ideal de armonía clásica.',
  },
  {
    id: 'structural-cubism',
    name: 'Cubismo Estructural',
    family: 'Vanguardia Formal',
    vector: { form: 75, beauty: 10, purpose: -40, craft: -45, authorship: -70, temporality: 70, medium: -55 },
    summary:
      'Descompone los objetos en planos geométricos simultáneos para repensar cómo el ojo y la mente construyen el espacio.',
    corePremises: [
      'Un cuadro no es una ventana ilusionista, sino una superficie plana con leyes propias.',
      'Mostrar varios puntos de vista a la vez revela más verdad estructural que la perspectiva única.',
      'La ruptura formal exige rigor constructivo, no mera improvisación.',
    ],
    distinguishingNote: 'Revoluciona la forma manteniendo el estudio disciplinado de la composición.',
  },
  {
    id: 'geometric-abstraction',
    name: 'Abstracción Geométrica',
    family: 'Vanguardia Formal',
    vector: { form: 95, beauty: -50, purpose: -20, craft: -20, authorship: -50, temporality: 60, medium: -20 },
    summary:
      'Busca una armonía universal y espiritual mediante líneas puras, color plano y geometría esencial sin figuras.',
    corePremises: [
      'La forma pura y el color hablan un lenguaje universal libre de anécdotas figurativas.',
      'Abstraer no es destruir el orden, sino depurarlo hasta su esencia matemática o espiritual.',
      'Pintura y arquitectura pueden fundirse en un entorno equilibrado.',
    ],
    distinguishingNote: 'Une vanguardia no figurativa con búsqueda de orden y armonía.',
  },
  {
    id: 'oneiric-surrealism',
    name: 'Surrealismo Onírico',
    family: 'Vanguardia Poética',
    vector: { form: 25, beauty: 20, purpose: 25, craft: -25, authorship: -75, temporality: 65, medium: -35 },
    summary:
      'Libera el inconsciente, el sueño y el encuentro insólito de imágenes para desbordar la lógica burguesa cotidiana.',
    corePremises: [
      'La imaginación onírica y el azar revelan deseos y verdades que la razón censura.',
      'El choque poético entre objetos dispares abre nuevas dimensiones de realidad.',
      'El arte es una vía de liberación psíquica y vital, no simple decoración.',
    ],
    distinguishingNote: 'Usa a menudo técnica figurativa precisa para subvertir por completo la realidad.',
  },
  {
    id: 'bauhaus-functionalism',
    name: 'Bauhaus y Funcionalismo',
    family: 'Modernismo Constructivo',
    vector: { form: 65, beauty: -25, purpose: 75, craft: -60, authorship: 45, temporality: 60, medium: 55 },
    summary:
      'Integra arte, diseño industrial y arquitectura para crear objetos y espacios bellos, honestos y útiles para la mayoría.',
    corePremises: [
      'La forma debe seguir limpiamente a la función, sin ornamentos postizos.',
      'El buen diseño democratiza la calidad estética en viviendas, muebles y tipografía.',
      'Arte, artesanía e industria moderna deben colaborar en taller.',
    ],
    distinguishingNote: 'Rechaza la torre de marfil del esteticismo apostando por utilidad y rigor formal.',
  },
  {
    id: 'sacred-iconography',
    name: 'Arte Sacro e Iconográfico',
    family: 'Tradición Sagrada',
    vector: { form: -70, beauty: -85, purpose: 90, craft: -85, authorship: 75, temporality: -95, medium: -85 },
    summary:
      'Concibe la obra —catedral, icono, canto litúrgico— como ventana hacia lo sagrado regida por un canon comunitario.',
    corePremises: [
      'El artista desaparece humildemente detrás de una tradición sagrada recibida.',
      'La belleza material sirve como puente simbólico hacia lo trascendente.',
      'La fidelidad al canon protege el sentido espiritual frente al capricho individual.',
    ],
    distinguishingNote: 'Combina canon estricto y maestría técnica con anonimato o autoría subordinada a la comunidad.',
  },
  {
    id: 'art-for-arts-sake',
    name: 'Esteticismo (Arte por el Arte)',
    family: 'Autonomía Estética',
    vector: { form: -15, beauty: -85, purpose: -98, craft: -55, authorship: -90, temporality: -15, medium: -65 },
    summary:
      'Proclama la independencia soberana de la belleza frente a cualquier sermón moral, utilidad económica o agenda política.',
    corePremises: [
      'No hay libros morales o inmorales: solo están bien o mal escritos.',
      'Convertir el arte en propaganda o pedagogía empobrece su libertad.',
      'El estilo exquisito y la sensibilidad personal son fines en sí mismos.',
    ],
    distinguishingNote: 'Defiende la belleza y la forma, pero se opone frontalmente al arte comprometido.',
  },
  {
    id: 'duchampian-conceptualism',
    name: 'Conceptualismo Duchampiano',
    family: 'Vanguardia Conceptual',
    vector: { form: 95, beauty: 80, purpose: 15, craft: 98, authorship: -25, temporality: 90, medium: 40 },
    summary:
      'Sostiene que una idea o gesto crítico elegido por el artista basta para constituir arte, por encima del trabajo manual.',
    corePremises: [
      'El arte es cosa mental: importa la pregunta que abre, no si está bien pintado.',
      'El contexto institucional y la mirada del espectador transforman un objeto cotidiano en obra.',
      'Desafiar la definición misma de arte es la tarea viva del creador.',
    ],
    distinguishingNote: 'Ruptura radical con la primacía histórica del oficio artesanal y la belleza sensible.',
  },
  {
    id: 'essential-minimalism',
    name: 'Minimalismo Esencial',
    family: 'Vanguardia Formal',
    vector: { form: 85, beauty: -35, purpose: -30, craft: -10, authorship: -20, temporality: 40, medium: 10 },
    summary:
      'Reduce la obra al mínimo imprescindible de volumen, silencio y espacio para intensificar la presencia pura.',
    corePremises: [
      'Menos es más: eliminar todo adorno libera la fuerza del espacio y la luz.',
      'La obra no representa nada ajeno; se ofrece en su presencia directa e inmediata.',
      'El silencio y el vacío forman parte activa de la composición.',
    ],
    distinguishingNote: 'Evita la provocación ruidosa y busca serenidad contemplativa desde formas abstractas.',
  },
  {
    id: 'pop-urban-irony',
    name: 'Pop Art e Ironía Urbana',
    family: 'Cultura Contemporánea',
    vector: { form: 35, beauty: 45, purpose: 30, craft: 45, authorship: 25, temporality: 80, medium: 70 },
    summary:
      'Toma imágenes de la publicidad, el cómic, el cine y la calle para borrar la frontera entre alta cultura y consumo masivo.',
    corePremises: [
      'El arte contemporáneo debe dialogar con los mitos visuales populares de su tiempo.',
      'La ironía, la serialidad y el humor critican y reflejan la sociedad de consumo.',
      'Distinguir tajantemente entre cultura culta y popular resulta artificial.',
    ],
    distinguishingNote: 'Abraza la reproducción técnica, el medio urbano y el guiño irónico.',
  },
  {
    id: 'muralism-engaged-art',
    name: 'Arte Comprometido y Muralismo',
    family: 'Arte Figurativo Comprometido',
    vector: { form: -30, beauty: 25, purpose: 98, craft: -55, authorship: 55, temporality: 10, medium: -30 },
    summary:
      'Lleva el arte a muros públicos, plazas y cine colectivo para narrar luchas populares y transformar la sociedad.',
    corePremises: [
      'El arte debe salir del museo privado para interpelar al ciudadano en el espacio público.',
      'Una obra potente toma partido frente a la opresión y construye memoria colectiva.',
      'La fuerza comunicativa exige claridad visual al alcance de todos.',
    ],
    distinguishingNote: 'Une clara función política y escala comunitaria con lenguaje comprensible.',
  },
  {
    id: 'arts-and-crafts',
    name: 'Artesanía y Tradición Viva (Arts & Crafts)',
    family: 'Tradición Artesanal',
    vector: { form: -65, beauty: -80, purpose: 45, craft: -95, authorship: 60, temporality: -80, medium: -95 },
    summary:
      'Reivindica el trabajo manual noble, los materiales naturales y el taller comunitario frente a la producción industrial fría.',
    corePremises: [
      'No hay separación artificial entre «bellas artes» y artesanía bien hecha.',
      'El contacto directo con madera, piedra, barro o tela dignifica tanto al creador como a quien usa la obra.',
      'La calidad duradera vence a la obsolescencia industrial y digital.',
    ],
    distinguishingNote: 'Defensa radical del oficio manual, lo orgánico y la transmisión de taller.',
  },
  {
    id: 'eclectic-postmodernism',
    name: 'Postmodernismo Ecléctico',
    family: 'Cultura Contemporánea',
    vector: { form: 65, beauty: 55, purpose: 20, craft: 60, authorship: 45, temporality: 85, medium: 65 },
    summary:
      'Mezcla estilos clásicos, citas históricas, cultura pop y medios híbridos sin creer en un único canon verdadero.',
    corePremises: [
      'Todos los estilos del pasado y presente son un archivo libre para remezclar con ironía.',
      'No existe una sola narrativa progresiva ni un canon objetivo universal.',
      'La obra abierta invita al espectador a construir múltiples lecturas.',
    ],
    distinguishingNote: 'Acepta el fragmento, la cita y la hibridación frente a la pureza de estilo.',
  },
  {
    id: 'digital-generative-art',
    name: 'Arte Digital y Generativo',
    family: 'Vanguardia Tecnológica',
    vector: { form: 80, beauty: 10, purpose: -10, craft: 30, authorship: 65, temporality: 95, medium: 98 },
    summary:
      'Utiliza código, algoritmos, entornos interactivos e inteligencia artificial como nuevos pinceles e instrumentos creativos.',
    corePremises: [
      'Cada gran revolución técnica —imprenta, fotografía, cine, software— engendra artes propias.',
      'Los sistemas generativos permiten explorar formas y experiencias imposibles a mano.',
      'El autor diseña reglas, procesos y curaduría en diálogo con máquinas y público.',
    ],
    distinguishingNote: 'Apuesta decidida por lo digital, lo interactivo y la experimentación algorítmica.',
  },
];
