export default {
  card: {
    name: "Sala Braille",
    meta: ["EdTech", "Tecnología asistiva", "Accesibilidad"],
    title: "Sala Braille: enseñanza presencial y remota de braille",
    text: "Estructuré los flujos y layouts de la aplicación que permite al docente seguir en tiempo real la escritura en braille de los alumnos.",
    teaser:
      "Cómo diseñé la experiencia de una aplicación que conecta a docentes, alumnos y dispositivos braille en clases presenciales y remotas.",
  },
  lede: "¿Cómo permitir que un docente siga la escritura en braille de varios alumnos, incluso a distancia? Estructuré los flujos y layouts de la aplicación de la Sala Braille y trabajé con los equipos de software y firmware para conectar la experiencia digital con los equipos utilizados en las clases presenciales y remotas.",
  facts: [
    ["Mi rol", "UX/UI Designer · Becaria"],
    ["Institución", "Instituto Iracema"],
    ["Equipo", "2 diseñadores, equipos de software y firmware y coordinación del proyecto"],
    ["Duración", "Cerca de 1 año y 4 meses"],
  ],
  cover:
    "Tablet sobre una mesa, con la pantalla de seguimiento del grupo abierta, y, justo detrás, cuatro celdas braille físicas una al lado de la otra, que forman la palabra casa.",
  why: {
    title: "Enseñar braille exigía alternativas a los materiales disponibles",
    text: [
      "En el Instituto dos Cegos, en Fortaleza, las profesoras buscaban alternativas para que la alfabetización en braille fuera más interesante para los niños. Los recursos disponibles eran limitados y, para algunos alumnos, el traslado hasta la institución también dificultaba la participación en las clases.",
      "Desarrollada a partir de las investigaciones en tecnología asistiva del [Instituto Iracema ↗](https://institutoiracema.org.br/pt/tecnologia-assistiva), la Sala Braille reúne dispositivos físicos y una aplicación que permite a los docentes seguir la escritura de los alumnos durante las actividades.",
    ],
    alt: "Manos de un estudiante sobre una mesa: la derecha escribe en braille con un punzón y una regleta de metal sujeta a una tablilla, y la izquierda sigue una hoja impresa con letras.",
    cap: "Antes de la Sala Braille, los alumnos usaban recursos como la regleta y el punzón para escribir en braille sobre papel.",
  },
  remote: {
    title: "Cómo adapté la dinámica del aula a la enseñanza remota",
    text: [
      "Cuando me incorporé al proyecto, el alcance de las clases presenciales ya estaba definido en algunos bocetos de interfaz. Asumí la estructuración de los flujos y layouts, mientras otro diseñador se encargaba de la parte visual.",
      "El profesor que coordinaba el proyecto propuso ampliar la solución a la enseñanza remota. El desafío era permitir que los docentes siguieran gestionando los equipos aun estando lejos de los alumnos.",
      "Propuse que el docente pudiera ver los equipos conectados y elegir qué dispositivo utilizaría cada alumno durante la actividad. Trabajé con los equipos de software y firmware para definir cómo funcionaría esa interacción en las clases presenciales y remotas.",
    ],
    tags: ["Docente", "Alumno", "Bluetooth", "Sala en línea", "En la actividad", "Disponible"], // pessoas, conexões e situação de cada equipamento
    // [título, lugares, o que cada pessoa faz, legenda, descrição para leitor de tela]
    modes: [
      [
        "En la clase presencial",
        ["En la misma sala"],
        ["Ve los equipos en la tablet y asocia cada uno a un alumno."],
        "El Bluetooth conecta los equipos directamente a la tablet del docente, que está en la sala con el grupo.",
        "Diagrama de la clase presencial. Docente y alumnos están en la misma sala. Los equipos de los tres alumnos se conectan por Bluetooth a la tablet del docente, que asocia cada uno a un alumno.",
      ],
      [
        "En la clase remota",
        ["Lejos de los equipos", "Cerca de los equipos"],
        ["Ve los equipos del alumno y elige cuál usar en la actividad.", "Entra a la sala con un código."],
        "El Bluetooth conecta los equipos al dispositivo del propio alumno, que está cerca de ellos. El docente gestiona todo a distancia, desde la aplicación.",
        "Diagrama de la clase remota. Docente y alumno están en lugares diferentes, conectados por la sala en línea de la aplicación. El alumno entra con un código, y sus equipos se conectan por Bluetooth al dispositivo que está usando. El docente elige cuál se usará en la actividad.",
      ],
    ],
    both: "En los dos formatos, el docente sigue la escritura en tiempo real desde la aplicación.",
  },
  track: {
    title: "Seguimiento simultáneo de la escritura de los alumnos",
    tag: "Seguimiento del grupo",
    text: [
      "Algunos equipos permitían escribir frases completas. La interfaz necesitaba reservar espacio para mostrar esos textos sin reducir la cantidad de alumnos que el docente podía seguir al mismo tiempo.",
      "Organicé a los estudiantes en filas, con un área central dedicada a la escritura y a la traducción en tiempo real. En el lateral derecho, mantuve visibles los tipos de equipos asociados a cada alumno.",
    ],
    alt: "Pantalla del docente con seis alumnos en filas y la barra lateral minimizada: nombre a la izquierda, escritura en braille con la traducción en el centro y dispositivos a la derecha.",
    notes: [
      ["Identificación del alumno", "Nombre y acceso al registro de asistencia."],
      ["Escritura en tiempo real", "Espacio horizontal para seguir desde caracteres individuales hasta frases completas."],
      ["Dispositivos asociados", "Identificación de los tipos de equipo disponibles para cada estudiante."],
    ],
  },
  pair: {
    title: "Cómo identificar y probar los dispositivos antes de la clase",
    text: [
      "Un equipo podía aparecer como conectado y, aun así, no responder correctamente. Con varios dispositivos parecidos disponibles, el docente también necesitaba descubrir cuál estaba seleccionando.",
      "En la ventana de asociación, organicé los equipos de forma que fuera posible identificar cuáles ya estaban vinculados y probar la respuesta de cada uno antes de repartirlos.",
      "Al seleccionar un dispositivo en la aplicación, sus celdas braille se movían y producían una respuesta física y sonora que ayudaba al docente a identificarlo.",
    ],
    app: [
      "En la aplicación",
      "Selección y verificación de los dispositivos disponibles para la asociación.",
      "Ventana Asociar dispositivo, con los equipos agrupados por tipo: EdukaBraille, SlateBraille y NoteBraille.",
    ],
    device: [
      "En el dispositivo",
      "Las celdas se conectan, aparecen en la aplicación y responden a lo que el docente escribe.",
      "Video sin sonido. Cuatro celdas braille se unen una a una, y la aplicación muestra cada una de ellas hasta formar casa. Después se escribe la palabra bola en la aplicación, los pines de las celdas suben y dos manos leen la palabra.",
      "Reproducir video",
    ],
  },
  access: {
    title: "Qué cambió después de las pruebas con docentes y alumnos",
    text: [
      "Participé en cinco pruebas de usabilidad en el Instituto dos Cegos. Tres se hicieron con docentes, sobre todo para verificar la conectividad y el funcionamiento de los equipos. En las otras dos, seguimos la experiencia de acceso remoto de los alumnos.",
      "Las sesiones también revelaron necesidades de la rutina de las profesoras y oportunidades para mejorar la navegación con lector de pantalla.",
    ],
    roll: {
      title: "La asistencia en la propia pantalla de seguimiento",
      text: [
        "Durante las pruebas, las profesoras sugirieron incluir el registro de asistencia. Como la lista de alumnos ya formaba parte de la pantalla que usaban durante la clase, incorporé la asistencia a la misma interfaz.",
        "Separé las áreas de interacción para que fuera posible registrar la asistencia sin abrir la ventana de asociación de los equipos.",
      ],
      alt: "Fila de una alumna en la lista del grupo, con la casilla de selección a la izquierda del nombre.",
      notes: [
        ["Casilla de selección", "Registra la asistencia del alumno."],
        ["Área de la fila", "Abre la asociación de dispositivos."],
      ],
    },
    talk: {
      title: "Lo que TalkBack necesitaba comunicar",
      tag: "Acceso del alumno",
      cap: "Flujo de acceso a la clase remota, de la elección del perfil a la confirmación de entrada a la sala.",
      text: [
        "Aunque los niños solían contar con el apoyo de un responsable, también consideré la posibilidad de que accedieran a la clase por su cuenta. Para eso, estructuré un flujo guiado, con poca información y pocas acciones por etapa.",
        "Durante las pruebas de acceso remoto, identificamos que TalkBack anunciaba íconos y otros elementos que no ayudaban a los alumnos a comprender qué hacer en cada pantalla.",
        "Revisamos el contenido anunciado por el lector de pantalla para que los elementos decorativos se ignoraran y los alumnos escucharan solo las orientaciones y acciones relevantes para avanzar en el flujo.",
      ],
      steps: [
        ["Selección del perfil", "Pantalla de selección del perfil, con las opciones Soy docente y Soy alumno."],
        [
          "Entrada con código",
          "Pantalla en la que el alumno entra a la sala, con el texto Pide a tu profesor el código o enlace de la sala y escríbelo aquí y un código escrito en el campo.",
        ],
        ["Confirmación de acceso", "Pantalla de la sala con el aviso: ¡Esta sala está en línea, tu clase ya va a empezar!"],
      ],
    },
  },
  end: {
    title: "De la interfaz al aula",
    text: [
      "El 29 de noviembre de 2024 se inauguró la primera Sala Braille en la escuela primaria Instituto dos Cegos, en Fortaleza (Ceará). La aplicación que ayudé a desarrollar forma parte de la solución que los estudiantes ciegos usan a diario durante las actividades de alfabetización.",
    ],
    film: [
      "La aplicación y las celdas en uso en la Sala Braille de la escuela primaria Instituto dos Cegos, en Fortaleza. [Video del Instituto Iracema, en YouTube ↗](https://www.youtube.com/watch?v=zjfVbb5PSzE).",
      "Video vertical del Instituto Iracema que presenta la Sala Braille de la escuela primaria Instituto dos Cegos, con la aplicación en la tablet, los dispositivos braille y estudiantes usando las celdas durante una actividad. Lo que se dice tiene subtítulos en la imagen.",
    ],
    link: "[Conoce la Sala Braille en el sitio oficial ↗](https://salabraille.inovaeye.com.br/pt/)",
  },
};
