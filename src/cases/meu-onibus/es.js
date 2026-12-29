export default {
  card: {
    name: "Meu Ônibus",
    meta: ["Movilidad urbana", "Rediseño conceptual"],
    title: "Meu Ônibus: rediseño de la aplicación de transporte público de Fortaleza",
  },
  lede: "Meu Ônibus es una aplicación de transporte público de Fortaleza. Con la consulta de horarios y la recarga de la tarjeta divididas entre dos aplicaciones, las tareas frecuentes exigían varias etapas. En este proyecto personal, investigué esas dificultades con cinco usuarios, rediseñé los principales flujos y volví a los mismos participantes para evaluar la nueva experiencia.",
  facts: [
    ["Mi rol", "UX/UI Designer"],
    ["Tipo", "Proyecto personal, sin relación con la app oficial"],
    ["Duración", "3 meses"],
  ],
  cover:
    "Dos celulares con la app rediseñada: la pantalla de inicio con el mapa y la parada más cercana, y la billetera con las tarjetas de transporte.",
  why: {
    title: "Dos tareas del día a día, divididas en dos aplicaciones",
    text: [
      "Meu Ônibus se hizo para reunir lo que más necesita quien viaja en autobús: ver los horarios en las paradas en tiempo real y recargar la tarjeta de transporte sin ir a un punto de atención.",
      "Con el tiempo, las funciones se separaron. Una app quedó con la consulta y la recarga de las tarjetas, y la otra, solo con los horarios. Los flujos se volvieron confusos y la información quedó mal organizada.",
    ],
  },
  study: {
    title: "Lo que mostraron las reseñas y las sesiones presenciales",
    text: [
      "Uso la app en mi día a día, así que empecé por mi propia experiencia. Después fui a ver si a otras personas les pasaba lo mismo.",
      "En las tiendas, analicé los comentarios destacados de las dos apps. Me quedé con los que explicaban dónde se trababa el usuario y descarté los vagos, como “la app es mala” o “se cuelga demasiado”.",
      "En esa primera ronda, también observé a cinco personas usando la aplicación original para ver el horario del autobús, ver el saldo y recargar la tarjeta.",
    ],
    board: [
      "Tablero de las sesiones presenciales. En morado, las respuestas. En verde, las ideas que surgieron.",
      "Tablero de la investigación presencial: cada pregunta del guion con las respuestas de los participantes y las ideas de solución que surgieron.",
    ],
    persona: {
      title: "Quién orientó las prioridades",
      name: "Ana Carolina, 20 años",
      sub: "Persona. Estudia Publicidad, vive lejos del centro y toma el autobús todos los días para ir a la universidad.",
      alt: "Foto de la persona Ana Carolina.",
      text: "Creé la persona a partir de la investigación, principalmente de las sesiones presenciales, para decidir qué problemas iban primero.",
      items: [
        [
          "Objetivos",
          "Ir y volver de la universidad rápido, planificar el trayecto con horarios confiables y recargar la tarjeta sin ir a un punto de atención.",
        ],
        [
          "Frustraciones",
          "Necesita varios clics para ver el saldo y otra app para recargar. Ya confió en la previsión, y el autobús no apareció o tardó mucho.",
        ],
        ["Comportamientos", "Usa la app todos los días para ver la previsión y prefiere apps que ahorran tiempo."],
      ],
    },
    map: {
      title: "De la apertura de la app a la recarga, dónde aparecía la frustración",
      text: "Organicé lo que la persona hace, piensa y siente en cinco etapas del uso. La frustración empezaba en la apertura, sin las paradas cercanas, y volvía con el saldo y la recarga.",
      cap: "Mapa de viaje, con las mejoras posibles en cada etapa.",
      alt: "Mapa de viaje en cinco etapas (apertura de la app, ubicación de la parada, consulta de horarios, visualización del saldo y recarga), con lo que el usuario hace, piensa, siente y las mejoras.",
    },
    issues: [
      "Los problemas que prioricé",
      [
        ["Saldo y recarga", "Ver el saldo exigía varios clics, y el flujo de recarga era lento y confuso."],
        ["Dos aplicaciones", "Para recargar, la persona salía de Meu Ônibus y abría otra app."],
        ["Búsqueda y navegación", "Recorridos difíciles de encontrar, interfaz confusa y muchos clics."],
        ["Contraste", "Textos de color parecido al del fondo, difíciles de leer para personas mayores y personas con baja visión."],
      ],
    ],
  },
  before: "Antes",
  after: "Después",
  draft: {
    title: "Menos clics, empezando por el saldo y la recarga",
    text: [
      "Dibujé los nuevos flujos a mano antes de pasar a Figma. Revisé el flujo antiguo para acortarlo y hacer las tareas más simples.",
      "Prioricé la consulta del saldo y la recarga, las dos tareas que exigían varios clics y otra app.",
    ],
    cap: "Bocetos de los tres flujos: inicio, búsqueda y recarga.",
    caps: ["Inicio, con el saldo y la búsqueda arriba.", "Búsqueda y resultado de la línea.", "Recarga, con valores y formas de pago."],
    alt: "Wireframes a mano de los nuevos flujos: pantalla de inicio con saldo y búsqueda, búsqueda y resultado de la línea, y recarga con valores y formas de pago.",
  },
  home: {
    title: "La parada más cercana desde la apertura",
    text: [
      "Quien abría la app esperaba ver enseguida las paradas cercanas. El mapa, en cambio, aparecía lejos de la ciudad, y había que hacer zoom hasta encontrarlas.",
      "Rediseñé la apertura para empezar por la parada más cercana, ya con los próximos autobuses y cuánto falta para cada uno. El saldo de la tarjeta principal queda arriba.",
      "Con un clic en la parada, la persona ve todas las líneas que pasan por ella y la previsión de llegada de cada una. Antes, esa consulta llevaba 3 clics.",
    ],
    quote:
      "“Al abrir, podría mostrar las paradas de autobús y sus horarios de forma rápida, pero exige varios clics para ver la información.”",
    by: "Reseña marcada como útil por 317 personas",
    old: [
      [
        ["inicio-antes-1", "App antigua al abrir: mapa de América del Sur, muy alejado de la ciudad."],
        "El mapa se abría lejos de la ciudad.",
      ],
      [
        ["inicio-antes-2", "App antigua con zoom en el mapa: decenas de marcadores de autobús superpuestos."],
        "Con el zoom, los marcadores se superponían.",
      ],
    ],
    now: [
      [
        [
          "inicio-depois",
          "Nueva pantalla de inicio: saldo de la tarjeta arriba, búsqueda y mapa con la parada más cercana, las líneas y el tiempo hasta que llegue cada autobús.",
        ],
        "La app se abre en la parada más cercana, con el tiempo de cada autobús.",
      ],
    ],
  },
  search: {
    title: "Una sola búsqueda, con sugerencias antes de escribir",
    text: [
      "La búsqueda fallaba si no se elegía antes el filtro correcto. Busqué el número de mi línea con el filtro “Local” marcado y recibí resultados de otros lugares del mundo.",
      "En las sesiones, las personas también tenían que tocar algunas veces los filtros hasta ver el autobús.",
      "Convertí líneas, paradas y viaje en pestañas de la misma búsqueda. Cada una ya muestra sugerencias antes de que la persona escriba.",
    ],
    old: [
      [
        ["pesquisa-antes-1", "Búsqueda antigua por el número 029 con resultados de otros lugares del mundo."],
        "Con el filtro equivocado, la línea no aparecía.",
      ],
      [
        ["pesquisa-antes-2", "Búsqueda antigua en la que el campo desaparece al escribir."],
        "El campo de búsqueda desaparecía al escribir.",
      ],
    ],
    now: [
      [["pesquisa-linhas", "Nueva búsqueda en la pestaña Líneas, con líneas sugeridas."], "Líneas sugeridas apenas se abre la búsqueda."],
      [
        ["pesquisa-paradas", "Nueva búsqueda en la pestaña Paradas, con paradas sugeridas y las líneas de cada una."],
        "Paradas, con las líneas que pasan por cada una.",
      ],
      [
        ["pesquisa-viagem", "Nueva búsqueda en la pestaña Viaje, con origen, destino y las combinaciones de líneas."],
        "Viaje, con las combinaciones de líneas y el tiempo total.",
      ],
    ],
  },
  line: {
    title: "Cambiar el sentido sin rehacer la búsqueda",
    text: [
      "Después de elegir un sentido, había que buscar todo de nuevo para cambiarlo. El bajo contraste dificultaba la lectura, y los marcadores del mapa abrían la misma pantalla con cualquier filtro.",
      "Cada resultado ganó su propia pantalla: la línea con el recorrido completo, la parada con los próximos autobuses y el viaje con el punto donde bajar.",
    ],
    old: [
      [
        ["pesquisa-antes-3", "Modal Elige el trayecto, para elegir el sentido de la línea."],
        "Había que elegir el sentido antes de ver la línea.",
      ],
      [
        ["pesquisa-antes-4", "Línea en el mapa con poco contraste y la lista de autobuses debajo."],
        "El nombre de la parada casi desaparecía sobre el mapa.",
      ],
    ],
    now: [
      [
        ["linha", "Recorrido de la línea Náutico con todas las paradas y el botón Cambiar sentido."],
        "Recorrido completo y cambio de sentido en la misma pantalla.",
      ],
      [
        ["parada", "Parada Avenida 13 de Maio con todas las líneas y el tiempo de cada una."],
        "Todas las líneas de la parada y cuánto falta para cada una.",
      ],
      [
        ["viagem", "Trayecto del viaje en el mapa, con hora de llegada y dónde bajar."],
        "Trayecto en el mapa, hora de llegada y dónde bajar.",
      ],
    ],
  },
  balance: {
    title: "El saldo pasó del final de la pantalla a la parte superior de la app",
    text: [
      "Antes, ver el saldo llevaba 4 clics. Había que abrir la app de recarga, elegir la tarjeta y llegar al final de la pantalla para encontrar la información más buscada.",
      "Reuní las tarjetas en una billetera, cada una con su saldo y el botón de recargar. La persona elige la que más consulta, y su saldo pasa a aparecer en la pantalla de inicio, sin ningún clic.",
    ],
    quote: "“Ver el saldo es complicado, exige varios clics, y el color de la fuente no contrasta bien con el fondo.”",
    by: "Reseña marcada como útil por 159 personas",
    old: [
      [
        ["recarga-antes-3", "Lista de tarjetas en la que hay que elegir una antes de ver el saldo. Nombres y números difuminados."],
        "Antes del saldo, la elección de la tarjeta.",
      ],
      [
        ["recarga-antes-4", "Pantalla de la tarjeta con el saldo al final, después de los botones. Número difuminado."],
        "El saldo quedaba al final de la pantalla.",
      ],
    ],
    now: [
      [
        ["carteira", "Nueva billetera con la tarjeta de estudiante y el vale de transporte, el saldo de cada uno y el botón Recargar."],
        "Saldo y recarga de cada tarjeta en la billetera.",
      ],
    ],
  },
  topup: {
    title: "Recarga completa sin salir de la aplicación",
    text: [
      "Para recargar, la persona salía de Meu Ônibus y tenía que usar otra app. En las sesiones, la mayoría lo describió como “inconveniente”.",
      "Puse valor, forma de pago y confirmación en un solo flujo, dentro de la app, y la recarga pasó de 6 a 3 clics.",
      "También propuse la recarga automática: cuando el saldo es menor que un pasaje, la recarga se cobra en la tarjeta de crédito registrada.",
    ],
    old: [
      [
        ["recarga-antes-1", "Aviso de la app antigua que dice que el usuario será llevado a otro entorno para recargar."],
        "La app avisaba que llevaría a la persona a otro entorno.",
      ],
      [
        ["recarga-antes-2", "Pantalla de inicio de la app de recarga, con varios botones de tarjeta y de código QR."],
        "En la otra app, la recarga quedaba entre varios botones.",
      ],
    ],
    now: [
      [
        ["recarga-completa", "Nueva recarga en una pantalla: valores sugeridos, otro valor, formas de pago y recarga automática."],
        "Valor y forma de pago en la misma pantalla.",
      ],
      [
        ["recarga-auto", "Recarga automática activada, con las tarjetas de crédito registradas."],
        "Recarga automática con una tarjeta de crédito registrada.",
      ],
      [["recarga-ok", "Pantalla de pago confirmado."], "Confirmación, con el plazo para que aparezca el saldo."],
    ],
  },
  end: {
    title: "Qué cambió en las principales tareas",
    text: "Después de rediseñar los flujos, volví a los cinco participantes de la investigación inicial para evaluar la nueva experiencia. Retomé tres tareas del día a día que habían presentado dificultades en la primera ronda: consultar la previsión de llegada, ver el saldo y recargar la tarjeta.",
    numbers: [
      ["67%", "menos clics para consultar la previsión de llegada", "De 3 clics a 1"],
      ["0 clics", "para ver el saldo de la tarjeta", "Antes se necesitaban 4 clics"],
      ["50%", "menos clics para recargar la tarjeta", "De 6 a 3 clics"],
    ],
    note: "Los datos comparan los clics necesarios en los flujos analizados de la aplicación original y del prototipo. El estudio se realizó de forma independiente, sin vínculo con la aplicación oficial. Todavía quiero evaluar cómo usan las nuevas pantallas las personas mayores y con baja visión.",
    auto: {
      title: "El riesgo de quedarse sin saldo a la hora de subir al autobús",
      text: [
        "Cuatro de los cinco participantes consideraron útil la recarga automática. Según ellos, el saldo puede tardar cerca de 30 minutos en estar disponible después del pago. Para quien se da cuenta de que está sin crédito poco antes de subir, hacer una recarga en ese momento puede ser demasiado tarde.",
        "En la propuesta inicial, la recarga automática se activaría cuando el saldo quedara por debajo del valor de un pasaje. Considerando el tiempo de procesamiento relatado, una posibilidad por investigar es permitir que cada persona defina el saldo mínimo para activar la recarga.",
      ],
      rule: [
        "Detalle de la pantalla de recarga, en portugués: la opción de recargar la tarjeta automáticamente, que dice que recarga cuando el saldo disponible es menor que el valor de un pasaje.",
        "La regla de la propuesta inicial, en la pantalla de recarga.",
      ],
    },
  },
};
