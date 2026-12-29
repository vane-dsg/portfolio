export default {
  card: {
    name: "Cabina de fotos",
    meta: ["Eventos", "Proyecto voluntario"],
    title: "Cabina de fotos con IA: del diseño a la implementación",
    teaser: "Cómo creé una cabina de fotos con IA para un evento, de la idea a la versión funcional.",
  },
  lede: "Creé una cabina de fotos para el evento de la comunidad UXFor: el participante se toma tres fotos en la laptop y recibe en el celular una plantilla de stories lista para publicar. Era un proyecto voluntario y sin presupuesto. Diseñé la experiencia y dirigí la implementación con IA, de la concepción visual a la versión funcional en un día, sin escribir una línea de código.",
  facts: [
    ["Mi rol", "Idea, flujo, UX/UI y dirección del desarrollo con IA"],
    ["Para", "Comunidad UXFor"],
    ["Tipo", "Trabajo voluntario"],
    ["Herramientas", "Figma, Claude, VS Code, Supabase y GitHub Pages"],
  ],
  cover: "Laptop con la pantalla Tus fotos están listas y el código QR, junto a un celular con las plantillas de stories.",
  scale: [
    ["1", "Día de la concepción visual a la versión funcional"],
    ["50+", "Sesiones de fotos en el evento"],
  ],
  why: {
    title: "Una cabina de estudio que podía ser cabina de fotos",
    text: [
      "Fui a un evento en el mismo espacio donde, una semana después, sería el de nuestra comunidad. Allí había una cabina de estudio individual, y pensamos: ¿por qué no usar ese espacio para hacer una cabina de fotos?",
      "La idea era dar a los participantes una forma diferente y divertida de registrar el evento. Cada story publicada llevaría la identidad visual del evento y el [@uxfor.br](https://www.instagram.com/uxfor.br/).",
    ],
    issues: [
      "Lo que la cabina tenía que resolver",
      [
        ["Uso rápido y sin instrucciones", "La persona llega, se toma las fotos y se va. La aplicación tenía que ser fácil e intuitiva."],
        ["Envío al celular", "Las fotos tenían que salir de la laptop y llegar al celular de cada persona, listas para publicar."],
        ["Sin presupuesto", "Era un proyecto voluntario, sin dinero para herramientas pagas de hosting."],
      ],
    ],
  },
  brief: {
    title: "El flujo resuelto antes de la primera pantalla",
    text: [
      "Antes de cualquier pantalla, le escribí a la IA como si fuera un briefing: el escenario, quién la iba a usar, qué ocurría paso a paso y qué se llevaba la persona al final.",
      "Con ese contexto, tuvo que adivinar menos y preguntó lo que faltaba.",
    ],
    me: "Lo que dije",
    ai: "Lo que respondió Claude",
    prompt: [
      ["p", "quiero hacer una aplicación que va a servir para el siguiente escenario:"],
      [
        "ul",
        [
          "voy a dejar mi laptop disponible en una cabina durante un evento para que las personas entren a tomarse fotos",
          "al entrar en la cabina van a hacer clic en tomar foto",
          "el comportamiento de la pantalla debe parecerse al de una cabina de fotos real",
        ],
      ],
      [
        "ol",
        [
          "Aparecerá un contador de 3 segundos para que la persona se prepare para la foto",
          "eso se repetirá 3 veces (3 fotos)",
          "el sistema, al tomar las 3 fotos, mostrará un código qr en la pantalla, que se podrá leer con el celular",
          "al abrir el código qr en el celular, las fotos aparecen dentro de la plantilla que voy a hacer (plantilla ya lista para subir a la story de instagram) y también las fotos separadas (fotos individuales)",
        ],
      ],
      ["p", "mis preguntas antes de empezar este proyecto:"],
      [
        "ol",
        [
          "cómo hacer esa integración entre el sistema que va a funcionar en la web y en el celular",
          "¿puedo dejar la aplicación solo local? ¿o sería interesante alojarla en algún lugar? (pensé en github)",
        ],
      ],
    ],
    reply: [
      "A partir de mi prompt, me orientó sobre toda la arquitectura de la solución: flujo inicial, cómo integrar la cabina web al celular mediante un código QR, alojar la aplicación y guardar las fotos en la nube.",
      "También anticipó limitaciones técnicas, riesgos y estados de error, todo antes de escribir cualquier código.",
    ],
  },
  flow: {
    title: "De la laptop al celular, sin necesidad de instrucciones",
    tag: "Frames en Figma",
    text: [
      "Con base en el flujo, diseñé la pantalla de espera, la cámara, la pantalla del código QR y la página del celular, con la identidad visual del evento.",
      "Después le envié los enlaces de los frames a la IA y le pedí que construyera siguiendo ese layout.",
    ],
    alt: "Pantallas diseñadas en Figma: pantalla de espera, cámara, cuenta regresiva, fotos listas con el código QR y las pantallas del celular.",
    notes: [
      ["Espera", "Una invitación y un único botón para empezar."],
      ["Cámara y cuenta regresiva", "El contador prepara a la persona antes de cada una de las tres fotos."],
      ["Fotos listas", "El código QR lleva las fotos de la laptop al celular."],
      ["En el celular", "La plantilla de stories completa y las fotos individuales para guardar."],
    ],
  },
  tools: {
    title: "Cómo decidí entre herramientas que no conocía",
    text: [
      "En cada decisión, le pedí a la IA que me mostrara las opciones y qué cambiaba en cada una. La elección final fue mía.",
      "Conecté la carpeta del proyecto a Claude, que creó y editó los archivos allí dentro. Mi trabajo fue un ciclo: pedir, probar en VS Code y volver diciendo qué estaba bien y qué había que cambiar.",
      "En Supabase, enviaba una captura de cada etapa cuando me trababa. Aprendí qué es un bucket, para qué sirve una regla de acceso y qué clave puede quedar en el código.",
    ],
    heads: ["Decisión", "Elección", "Por qué"],
    rows: [
      [
        "Dónde hacer el código",
        "Carpeta en VS Code, con HTML, CSS y JavaScript, sin framework",
        "Un sitio pequeño, que yo podía abrir y probar sola.",
      ],
      ["Dónde guardar las fotos", "Supabase", "Gratuito y con almacenamiento suficiente para el evento."],
      ["Dónde publicar", "GitHub Pages", "Gratis y con https, que la cámara exige."],
    ],
  },
  tests: {
    title: "Qué se rompió en las pruebas y cómo lo resolví",
    text: "Nada salió perfecto a la primera. Para cada bug, le decía a la IA qué pasó, dónde pasó y le enviaba una captura.",
    heads: ["Bug", "Qué pasaba", "Cómo se resolvió"],
    rows: [
      [
        "Filtro en Safari",
        "Las fotos en blanco y negro se guardaban en color.",
        "El filtro pasó a aplicarse en la propia imagen, píxel por píxel.",
      ],
      [
        "Granulado en el celular",
        "En la vista previa de la cámara, el filtro se movía y quedaba demasiado fuerte.",
        "El efecto se rehízo para quedar quieto y más suave.",
      ],
      ["Imágenes rotas", "Algunos dibujos de la plantilla no aparecían.", "Se simplificaron los archivos SVG."],
    ],
  },
  event: {
    title: "Qué cambió después de que las personas la usaron",
    text: "Con la cabina en uso, la aplicación cambió dos veces: una durante el evento y otra después.",
    sides: [
      [
        "Durante el evento: fotos desde el celular",
        "Noté que algunas personas quizá no irían hasta la cabina, pero iban a querer la plantilla. El sitio pasó a funcionar también en el celular, y distribuí su código QR por el lugar.",
        ["iteracao-camera", "Cámara de la cabina abierta en el celular, con los filtros y el botón de tomar foto."],
      ],
      [
        "Después del evento: fotos de la galería",
        "La gente quiso seguir usando la plantilla con fotos que ya había tomado. Antes de la cámara, se agregó una pantalla con dos opciones: tomar foto o seleccionar de la galería.",
        ["iteracao-escolha", "Pantalla del celular con las opciones Tomar foto y Seleccionar de la galería."],
      ],
    ],
  },
  end: {
    title: "Más de 50 sesiones de fotos en el evento",
    text: "Cada sesión es alguien que tomó o seleccionó fotos y recibió la plantilla de stories lista, con la identidad de UXFor.",
    cap: "Stories hechas en la cabina, con los rostros difuminados.",
    alt: "Mosaico de stories hechas en la cabina, con los rostros difuminados.",
    ask: [
      "Lo que hizo la IA y lo que siguió siendo mío",
      [
        [
          "Decisiones de diseño",
          "La IA escribió el código. Fui yo quien observó qué construir, cómo debía ser cada pantalla, cuándo algo estaba mal y qué cambiar después de que las personas la usaron.",
        ],
        [
          "Contexto en el prompt",
          "Escenario, quién lo usa, qué ocurre y el resultado esperado. Cuanto más contexto, menos tuvo que adivinar la IA.",
        ],
        [
          "Límites",
          "Funcionó por ser un sitio pequeño, sin login y sin pagos. Con datos sensibles, alguien que entienda de código tendría que revisar lo que escribió la IA, sobre todo por seguridad.",
        ],
      ],
    ],
  },
};
