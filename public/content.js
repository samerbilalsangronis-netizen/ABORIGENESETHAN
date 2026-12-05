export const peoples = {
  warao: {
    name: "Warao",
    area: "Delta del Orinoco",
    color: "river",
    intro: "Sigue el río y descubre una casa sobre postes.",
    scenes: [
      ["¿Dónde estamos?", "El delta", "Cerca del mar, el río Orinoco se divide en muchos brazos. Varias comunidades Warao viven junto a esos canales.", "🌊"],
      ["¿Dónde vivían?", "Una casa en alto", "Junto a algunos canales, familias Warao construyeron casas sobre postes. Se llaman palafitos. Los postes ayudan a elevar el piso cuando sube el agua.", "🏠"],
      ["¿Qué comían?", "Peces del delta", "La pesca ha sido importante en comunidades Warao del delta. El pescado es uno de los alimentos que las familias han obtenido del río.", "🐟"],
      ["¿Cómo se vestían?", "El guayuco", "En el pasado, algunos hombres Warao usaban un guayuco. Era una prenda corta que se sujetaba a la cintura.", "🧵"],
      ["¿Y hoy?", "El río y la canoa", "En comunidades del delta, la canoa sirve para moverse entre los canales. También hay familias Warao que viven en otros lugares.", "🛶"],
      ["La palma del delta", "Un hilo que viene de una hoja", "En el delta crece una palma llamada moriche. Algunas familias warao sacan fibras de sus hojas. Mira las tiras claras que sostiene la niña. ¿A qué se parecen?", "🌴", "moriche", "Dos personas observan fibras largas junto a una palma de moriche."],
      ["El tejido", "Una cesta toma forma", "Sigue una tira con el dedo sobre la pantalla. Pasa por encima de otra y luego por debajo. Así, al cruzar muchas fibras, las manos de quien teje van formando una cesta. ¿Encuentras una que ya está terminada?", "🧺", "cesteria", "Unas manos tejen junto a una cesta terminada con un dibujo oscuro."],
    ],
    sequence: [["🛶","Salir en canoa"],["🐟","Pescar en el río"],["🏠","Llevar el pescado a casa"]],
    food: ["🐟","Pescado"],
    place: ["🏠","Palafito"],
  },
  wayuu: {
    name: "Wayúu",
    area: "La Guajira",
    color: "sand",
    intro: "Busca la sombra y descubre el trabajo de las tejedoras.",
    scenes: [
      ["¿Dónde estamos?", "La Guajira", "En el noroeste de Venezuela está La Guajira. Allí está Paraguaipoa, una comunidad en territorio del pueblo Wayúu.", "🌵"],
      ["¿Dónde vivían?", "A la sombra", "En algunas rancherías Wayúu hay una enramada cerca de la vivienda. Su techo da sombra para descansar, conversar o tejer.", "🌤️"],
      ["¿Qué comían?", "Maíz y frijoles", "En partes de La Guajira se cultivan alimentos como el maíz y los frijoles. Lo que se siembra depende del lugar y de las lluvias.", "🌽"],
      ["¿Cómo se vestían?", "La manta wayúu", "La manta wayúu es una prenda larga que usan algunas mujeres Wayúu. Puede tener colores y diseños distintos.", "👗"],
      ["¿Y hoy?", "Manos que tejen", "En Paraguaipoa hay tejedoras Wayúu que trabajan con hilos de colores y enseñan sus saberes a otras personas.", "🧶"],
      ["La palabra", "El oficio de escuchar", "Cuando dos familias wayúu tienen un desacuerdo, pueden pedir ayuda a un palabrero. Él lleva la palabra de una familia a la otra. Mira las caras de quienes escuchan. ¿Qué haces tú para escuchar con atención?", "💬", "palabrero", "Un palabrero conversa con una familia bajo una enramada."],
      ["El acuerdo", "Volver a saludarse", "El palabrero ayuda a las familias a buscar un acuerdo. Si alguien causó un daño, conversan sobre cómo repararlo. Imagina que rompiste sin querer el dibujo de un amigo. ¿Qué podrías ofrecerle para ayudar?", "🤝", "acuerdo", "Dos personas se saludan mientras sus familias las acompañan."],
    ],
    sequence: [["🧶","Escoger los hilos"],["🪡","Tejer"],["👜","Ver la pieza terminada"]],
    food: ["🌽","Maíz"],
    place: ["🌤️","Enramada"],
  },
  pemon: {
    name: "Pemón",
    area: "Gran Sabana",
    color: "hill",
    intro: "Viaja a la Gran Sabana y descubre cómo se hace el casabe.",
    scenes: [
      ["¿Dónde estamos?", "La Gran Sabana", "En el estado Bolívar está la Gran Sabana. Allí viven comunidades del pueblo Pemón. En el paisaje se ven montañas con cimas planas llamadas tepuyes.", "⛰️"],
      ["¿Dónde se reúnen?", "Un espacio comunitario", "En algunas comunidades Pemón de la Gran Sabana hay espacios con techo, de tipo churuata, donde varias personas pueden preparar casabe.", "🛖"],
      ["¿Qué comían?", "Yuca y casabe", "El casabe es una torta delgada que se hace con yuca. Preparar alimentos de yuca es una tradición que se sigue practicando en comunidades Pemón.", "🫓"],
      ["¿Cómo se vestían?", "Una mirada al presente", "Las personas Pemón viven en distintas comunidades y su ropa puede variar según el lugar, la actividad y la ocasión.", "👕"],
      ["¿Y hoy?", "Compartir lo aprendido", "En comunidades como Kumarakapay, mujeres Pemón preparan casabe para sus familias y también para venderlo.", "🤝"],
      ["El conuco", "Un tesoro bajo la tierra", "Un conuco es un terreno donde se cultivan alimentos. En esta escena, una familia pemón observa una planta de yuca. Arriba están las hojas. Abajo crecen las raíces que se usan para hacer casabe. ¿Puedes señalar ambas partes?", "🌱", "conuco", "Una persona adulta y un niño observan una planta de yuca y sus raíces."],
      ["La mesa", "De una raíz a una torta", "En Kumarakapay, algunas familias pemón preparan casabe para compartir y vender. Mira el pedacito que sostiene el niño. Antes fue parte de una raíz. Si contaras su viaje, ¿qué dibujarías primero: la planta o el casabe?", "🫓", "mesa", "Una familia comparte trozos de casabe frente a un tepuy."],
    ],
    sequence: [["🌱","Conseguir la yuca"],["🫓","Preparar el casabe con ayuda adulta"],["🍽️","Compartir el casabe"]],
    food: ["🫓","Casabe"],
    place: ["🛖","Churuata comunitaria"],
  },
  humogrias: {
    name: "Humogrías", area: "La Grita", color: "hill",
    intro: "En el valle donde hoy está La Grita vivían los humogrías. Su historia comenzó mucho antes de que se levantaran las calles de la ciudad.",
    scenes: [
      ["El territorio", "Antes de La Grita", "En los Andes de Venezuela, las montañas del Táchira rodean un valle. Allí vivían los humogrías antes de la llegada de los españoles. Humogría es uno de los nombres que se recuerdan para ese valle.", "⛰️", "valle-humogrias", "Montañas verdes a ambos lados de un valle andino."],
      ["La vida en el valle", "El trabajo de la piedra", "Los humogrías daban forma a la piedra para hacer herramientas. Según una crónica de La Grita, hacían hachas y cuñas. Una cuña es una pieza estrecha en un extremo. Servía para abrir la madera y separarla en trozos de leña.", "🪨", "valle-humogrias", "Paisaje ilustrado del valle andino donde vivían los humogrías."],
      ["Una herramienta cotidiana", "La piedra de moler", "Otra herramienta era la piedra de moler. La piedra grande servía de base. Al mover una piedra más pequeña por encima, se trituraba lo que había entre las dos. El peso de la piedra ayudaba a hacer el trabajo.", "🪨", "piedra-humogrias", "Representación de una piedra pequeña sobre una base de piedra más ancha."],
      ["La llegada de los españoles", "Una ciudad en un valle habitado", "En 1576, el capitán español Francisco de Cáceres fundó en este valle la ciudad del Espíritu Santo de La Grita. El pueblo humogría ya tenía una historia allí. Dos años después, las autoridades españolas repartieron terrenos y trazaron calles para la ciudad.", "🏘️", "escena-humogrias", "Vista ilustrada de La Grita actual entre las montañas."],
      ["La memoria del pueblo", "La historia que conservó Fanny", "Muchos años después, Fanny Zulay Rojas Moreno, investigadora de La Grita, estudió documentos antiguos y escribió sobre los humogrías. Gracias a ese trabajo, hoy los niños pueden conocer a las personas que habitaron el valle antes de que existiera su ciudad.", "📖", "cuaderno-humogrias", "Una niña de hoy aprende sobre las herramientas del pasado."],
    ],
    sequence: [["👀","Observar las piedras"],["✏️","Dibujar sus formas"],["💬","Explicar su uso"]],
  },
};

const options = (...choices) => choices.map(([icon, label, image]) => ({ icon, label, image }));
const question = (title, choices, answer, hint, feedback, people, scene, image, description) =>
  ({ title, choices, answer, hint, feedback, people, scene, image, description });

export const games = {
  identificar: {
    name: "¿Qué ves?", icon: "🔎", art: "piedra-humogrias", color: "sand", type: "quiz",
    description: "Mira la imagen y toca su nombre.",
    rounds: [
      question("¿Qué ves en la imagen?", options(["🧺","Cesta"],["🪨","Piedra de moler"],["🛶","Canoa"]), 1, "Sirve para triturar.", "¡Una piedra de moler!", "humogrias", 2, "piedra-humogrias", "Dos piedras lisas, una pequeña sobre una base ancha."),
      question("¿Qué ves en la imagen?", options(["🛶","Canoa"],["🧺","Cesta"],["🪵","Remo"]), 0, "En ella puedes viajar por el río.", "¡Una canoa! Sirve para navegar.", "warao", 4, "canoa", "Embarcación larga y estrecha de madera."),
      question("¿Qué ves en la imagen?", options(["🌱","Yuca"],["🌽","Maíz"],["🫓","Casabe"]), 1, "Sus granos crecen en una mazorca.", "¡Es maíz! Reconociste sus granos.", "wayuu", 2, "maiz", "Mazorca cubierta de pequeños granos amarillos."),
      question("¿Qué ves en la imagen?", options(["👒","Sombrero"],["🧤","Guantes"],["👗","Manta wayúu"]), 2, "Es una prenda que cubre el cuerpo.", "¡Es una manta wayúu!", "wayuu", 3, "manta", "Prenda larga, ancha y de colores."),
      question("¿Qué ves en la imagen?", options(["🐟","Pescado"],["🐢","Tortuga"],["🦜","Guacamaya"]), 0, "Nada con sus aletas.", "¡Es un pescado!", "warao", 2, "pescado", "Animal con aletas, escamas y cola."),
      question("¿Qué ves en la imagen?", options(["🌽","Maíz"],["🫓","Casabe"],["🍌","Plátano"]), 1, "Se prepara con yuca.", "¡Es casabe!", "pemon", 2, "casabe", "Torta redonda, delgada y plana."),
      question("¿Qué ves en la imagen?", options(["🛶","Remo"],["🪓","Hacha de piedra"],["🧺","Cesta"]), 1, "Los humogrías hacían herramientas de piedra.", "¡Un hacha de piedra! Los humogrías la hacían.", "humogrias", 1, "hacha-piedra", "Herramienta con una cabeza de piedra atada a un mango de madera."),
      question("¿Qué ves en la imagen?", options(["🎒","Mochila wayúu"],["🧺","Cesta"],["🛏️","Hamaca"]), 0, "Las tejedoras wayúu la tejen con hilos de colores.", "¡Una mochila wayúu!", "wayuu", 4, "mochila-wayuu", "Bolso tejido de muchos colores con dibujos geométricos."),
    ],
  },
  atrapa: {
    name: "Atrapa los alimentos", icon: "🧺", art: "pescado", color: "river", type: "catch",
    description: "Mueve la cesta y atrapa pescado, maíz, casabe y yuca.",
  },
  clasifica: {
    name: "¿De qué pueblo es?", icon: "🏡", art: "guajira", color: "hill", type: "sort",
    description: "Lleva cada objeto a la casa de su pueblo.",
  },
  memoria: {
    name: "Memoria de imágenes", icon: "🃏", art: "manta", color: "rose", type: "memory",
    description: "Voltea las cartas y encuentra las parejas.",
  },
  pesca: {
    name: "Pesca de letras", icon: "🎣", art: "canoa", color: "river", type: "fishing",
    description: "Pesca la letra con la que empieza cada palabra.",
  },
  patron: {
    name: "Teje el patrón", icon: "🧶", art: "relato-mantas", color: "sand", type: "pattern",
    description: "Completa los dibujos de la manta wayúu.",
  },
  ordenar: {
    name: "Ordena la historia", icon: "🛶", art: "relato-pesca", color: "hill", type: "order",
    description: "¿Qué pasó primero, después y al final?",
  },
  reto: {
    name: "Reto del explorador", icon: "🏅", art: "sabana", color: "rose", type: "quiz",
    description: "Pon a prueba todo lo que descubriste.",
    rounds: [
      question("¿En qué estado está el valle de los humogrías?", options(["⛰️","Táchira","valle-humogrias"],["🌵","Zulia","guajira"],["🌄","Bolívar","sabana"]), 0, "Recuerda la parada de La Grita.", "¡Táchira! Allí está La Grita.", "humogrias", 0),
      question("¿Qué lugar tiene muchos brazos de río?", options(["🌊","El delta","delta"],["⛰️","La Gran Sabana","sabana"],["🌵","La Guajira","guajira"]), 0, "Lo viste en la lección Warao.", "¡El delta del Orinoco!", "warao", 0),
      question("¿Qué casa tiene el piso en alto, sobre postes?", options(["🛖","Churuata","sabana"],["🏠","Palafito","delta"],["🌤️","Enramada","guajira"]), 1, "Está junto al agua del delta.", "¡El palafito! Los postes mantienen el piso en alto.", "warao", 1),
      question("¿Con qué trabajan las tejedoras de Paraguaipoa?", options(["🪨","Piedras"],["🍂","Hojas"],["🧶","Hilos"]), 2, "Pueden ser de muchos colores.", "¡Con hilos de colores!", "wayuu", 4),
      question("¿Quién ayuda a dos familias wayúu a ponerse de acuerdo?", options(["💬","El palabrero","palabrero"],["🎣","El pescador","relato-pesca"],["🧺","La tejedora","cesteria"]), 0, "Lleva la palabra de una familia a la otra.", "¡El palabrero! Ayuda a escuchar y a buscar un acuerdo.", "wayuu", 5),
      question("¿Con qué se prepara el casabe?", options(["🌽","Maíz","maiz"],["🌱","Yuca","conuco"],["🐟","Pescado","pescado"]), 1, "Es una raíz que aparece en la lección Pemón.", "¡Con yuca!", "pemon", 2),
      question("¿Qué herramienta usaban los humogrías para triturar?", options(["🪨","Piedra de moler","piedra-humogrias"],["🛶","Canoa","canoa"],["🧺","Cesta","cesteria"]), 0, "Una piedra pequeña se mueve sobre otra grande.", "¡La piedra de moler!", "humogrias", 2),
      question("¿Cuándo viven las comunidades indígenas que conociste?", options(["📜","Solo en el pasado"],["🗓️","También hoy"],["🌙","Solo en los cuentos"]), 1, "Recuerda a las familias que viven hoy en estas comunidades.", "¡También hoy! Sus comunidades siguen formando parte de Venezuela.", "pemon", 4),
    ],
  },
};

/* Atrapa los alimentos: comida de las lecciones y cosas que no se comen. */
export const catchItems = {
  good: [["pescado", "Pescado"], ["maiz", "Maíz"], ["casabe", "Casabe"], ["yuca", "Yuca"]],
  bad: [["bota", "Bota"], ["piedra", "Piedra"], ["remo", "Remo"], ["hilos", "Hilos"]],
};

/* ¿De qué pueblo es? */
export const sortBins = [
  { id: "warao", label: "Warao", art: "delta" },
  { id: "wayuu", label: "Wayúu", art: "guajira" },
  { id: "pemon", label: "Pemón", art: "sabana" },
  { id: "humogrias", label: "Humogrías", art: "valle-humogrias" },
];
export const sortItems = [
  { label: "Canoa", art: "canoa", bin: "warao", hint: "Navega por los canales del delta." },
  { label: "Pescado", art: "pescado", bin: "warao", hint: "Viene del río Orinoco." },
  { label: "Chinchorro de moriche", art: "chinchorro-moriche", bin: "warao", hint: "Se teje con fibras de la palma del delta." },
  { label: "Manta wayúu", art: "manta", bin: "wayuu", hint: "Su nombre te da la pista." },
  { label: "Maíz", art: "maiz", bin: "wayuu", hint: "Se cultiva en La Guajira." },
  { label: "Mochila wayúu", art: "mochila-wayuu", bin: "wayuu", hint: "La tejen las tejedoras de Paraguaipoa." },
  { label: "Casabe", art: "casabe", bin: "pemon", hint: "Se prepara en la Gran Sabana." },
  { label: "Yuca", art: "yuca", bin: "pemon", hint: "Crece en el conuco, cerca de los tepuyes." },
  { label: "Budare con casabe", art: "budare", bin: "pemon", hint: "Sirve para cocinar el casabe." },
  { label: "Piedra de moler", art: "piedra-humogrias", bin: "humogrias", hint: "Herramienta de piedra del valle de La Grita." },
  { label: "Hacha de piedra", art: "hacha-piedra", bin: "humogrias", hint: "Los humogrías daban forma a la piedra." },
  { label: "Cuña de piedra", art: "cuna-piedra", bin: "humogrias", hint: "Servía para abrir la madera en el valle andino." },
];

/* Memoria de imágenes: cada partida usa 6 parejas al azar. */
export const pairs = [
  { art: "canoa", label: "Canoa", fact: "La canoa sirve para navegar por los canales del delta." },
  { art: "manta", label: "Manta wayúu", fact: "La manta wayúu puede tener muchos colores." },
  { art: "casabe", label: "Casabe", fact: "El casabe es una torta de yuca." },
  { art: "maiz", label: "Maíz", fact: "En La Guajira se cultiva maíz." },
  { art: "pescado", label: "Pescado", fact: "Las familias Warao pescan en el río." },
  { art: "guayuco", label: "Guayuco", fact: "El guayuco era una prenda corta del delta." },
  { art: "yuca", label: "Yuca", fact: "Con la raíz de yuca se prepara el casabe." },
  { art: "mochila-wayuu", label: "Mochila", fact: "Las tejedoras wayúu tejen mochilas de colores." },
  { art: "hacha-piedra", label: "Hacha", fact: "Los humogrías hacían hachas de piedra." },
  { art: "chinchorro-moriche", label: "Chinchorro", fact: "El chinchorro de moriche se teje con fibras de palma." },
  { art: "budare", label: "Budare", fact: "En el budare se cocina el casabe." },
  { art: "cesta-tejida", label: "Cesta", fact: "Las cestas se tejen cruzando fibras." },
];

/* Pesca de letras: cada partida usa 6 palabras al azar. */
export const fishingWords = [
  { word: "CANOA", art: "canoa" },
  { word: "MAÍZ", art: "maiz" },
  { word: "PESCADO", art: "pescado" },
  { word: "GUAYUCO", art: "guayuco" },
  { word: "MANTA", art: "manta" },
  { word: "CASABE", art: "casabe" },
  { word: "YUCA", art: "yuca" },
  { word: "HAMACA", art: "hamaca" },
  { word: "CESTA", art: "cesta-tejida" },
  { word: "REMO", art: "remo" },
  { word: "HACHA", art: "hacha-piedra" },
  { word: "MOCHILA", art: "mochila-wayuu" },
  { word: "BUDARE", art: "budare" },
  { word: "HILOS", art: "hilos" },
];

/* Teje el patrón: cada número es una figura de la manta. */
export const patternShapes = [
  { id: "rombo", label: "rombo rojo", color: "#d6372e" },
  { id: "triangulo", label: "triángulo amarillo", color: "#f2b632" },
  { id: "cuadro", label: "cuadrado verde", color: "#2f8f5b" },
  { id: "circulo", label: "círculo azul", color: "#2f6fb5" },
];
export const patternRounds = [
  { row: [0, 1, 0, 1, 0, 1, 0], missing: [6] },
  { row: [2, 2, 3, 2, 2, 3, 2], missing: [5] },
  { row: [0, 1, 2, 0, 1, 2, 0], missing: [4] },
  { row: [3, 0, 0, 3, 0, 0, 3], missing: [5, 6] },
  { row: [1, 2, 3, 1, 2, 3, 1], missing: [3, 5] },
  { row: [0, 0, 1, 1, 0, 0, 1], missing: [2, 6] },
];

/* Ordena la historia. */
export const stories = [
  { people: "warao", steps: [["relato-canal", "Salir en canoa"], ["relato-pesca", "Pescar en el río"], ["relato-vestido", "Volver a casa"]] },
  { people: "wayuu", steps: [["wayuu-hilos", "Escoger los hilos de colores"], ["wayuu-tejer", "Tejer la mochila"], ["wayuu-terminada", "Mostrar la mochila terminada"]] },
  { people: "pemon", steps: [["conuco", "Sacar la yuca del conuco"], ["relato-budare", "Preparar el casabe"], ["mesa", "Compartir el casabe"]] },
  { people: "humogrias", steps: [["valle-humogrias", "Los humogrías viven en el valle"], ["piedra-humogrias", "Hacen herramientas de piedra"], ["escena-humogrias", "Se funda la ciudad de La Grita"], ["cuaderno-humogrias", "Hoy una niña aprende su historia"]] },
];

export const sources = [
  ["Fundación Cultural Bordes · Fanny Zulay Rojas Moreno y sus investigaciones","https://www.bordes.com.ve/2017/07/29/recuerdos-de-una-maestra-de-las-cosas-sencillas-fanny-zulay-rojas/"],
  ["Boletín de la Academia Nacional de la Historia · Fundación de La Grita","https://biblat.unam.mx/hevila/BoletindelaAcademiaNacionaldelaHistoriaCaracas/1984/vol67/no267/16.pdf"],
  ["Táchira Histórica · Documentos sobre el reparto de tierras de 1578","https://www.academia.edu/170687724/"],
  ["Pedro Pablo Paredes · Pueblos del Táchira, capítulo La Grita","https://pedropabloparedes.com/wp-content/uploads/2017/05/pueblos%20del%20tachira%20de%20pedro%20pablo%20paredes%20edicion%20de%201982.pdf"],
  ["Macario Sandoval · La Grita, Ciudad Primogénita (crónica local)","https://www.aporrea.org/regionales/a331540.html"],
  ["UNESCO · El palabrero wayúu","https://ich.unesco.org/es/RL/00435"],
  ["Fundación Empresas Polar · Vivienda y artesanía del delta","https://bibliofep.fundacionempresaspolar.org/media/16968/geo_u7_l181_delta_vivienda_artesania.pdf"],
  ["UNESCO · Reserva de Biosfera Delta del Orinoco","https://www.unesco.org/en/mab/delta-del-orinoco"],
  ["UNICEF y FUNPROEIB Andes · Atlas sociolingüístico, tomo 1","https://www.unicef.org/lac/sites/unicef.org.lac/files/2020-02/20100318_UNICEF_AtlasSociolinguistico_tomo1.pdf"],
  ["Universidade Estadual de Roraima · Warao Janoko Emo","https://edicoes.uerr.edu.br/index.php/inicio/en/catalog/download/125/114/1105?inline=1"],
  ["Naciones Unidas en Venezuela · Tejedoras Wayúu de Paraguaipoa","https://venezuela.un.org/es/288213-mujeres-ind%C3%ADgenas-way%C3%BAu-tejen-sue%C3%B1os-por-un-futuro-sostenible"],
  ["Banco de la República · Conjunto de edificaciones Wayúu en Media Luna","https://www.cervantesvirtual.com/obra/conjunto-de-edificaciones-wayuu-en-media-luna-1266313/"],
  ["Anas Wayuu EPSI · Seguridad alimentaria","https://epsianaswayuu.com/seguridad-alimentaria/"],
  ["Universidad de Guadalajara · Patrimonio textil wayúu","https://revistavivienda.cuaad.udg.mx/index.php/rv/article/download/306/813?inline=1"],
  ["FAO Venezuela · Producción de alimentos ancestrales en la Gran Sabana","https://www.fao.org/venezuela/noticias/detail-events/es/c/1733204/"],
];
