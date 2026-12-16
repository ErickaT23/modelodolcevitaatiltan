/* Two Design · Datos propios de este modelo de invitación (La Dolce Vita · Atitlán).
   Cada modelo tiene su propio modelo.js: qué secciones se pueden apagar, los datos de ejemplo,
   los íconos del itinerario y las partes que no se editan como texto.
   El admin, el panel y contenido.js son iguales en todos los modelos. */
window.T2D_MODELO = {
  nombre: "La Dolce Vita · Atitlán",

  /* Partes que no se editan como texto (las llena el código o son de Two Design) */
  EXCL: "script,style,svg,noscript,#mdl,#wall,#dots,#tl,.cd,#gName,#gPass,#gWord,#gateName,#stTxt,#music,footer,[data-t2d-skip]",

  /* Nombre de cada sección para agruparlos en el admin (por id o clase de la sección) */
  SEC_NAMES: {
    gate: "Portada", inicio: "Inicio", bienvenida: "Bienvenida", historia: "Nuestra historia",
    cuenta: "Cuenta regresiva", lugar: "Ceremonia y recepción", itinerario: "Itinerario",
    dress: "Código de vestimenta", travel: "Recomendaciones", playlist: "Playlist",
    album: "Álbum digital", gifts: "Mesa de regalos", deseos: "Buenos deseos", rsvp: "Confirmación"
  },

  /* Secciones que se pueden encender o apagar */
  SECTIONS: [
    { k: "historia", sel: "#historia", name: "Nuestra historia" },
    { k: "cuenta", sel: "#cuenta", name: "Cuenta regresiva" },
    { k: "lugar", sel: "#lugar", name: "Ceremonia y recepción" },
    { k: "itinerario", sel: "#itinerario", name: "Itinerario" },
    { k: "vestimenta", sel: "section.dress", name: "Código de vestimenta" },
    { k: "recomendaciones", sel: "section.travel", name: "Recomendaciones" },
    { k: "playlist", sel: "#playlist", name: "Playlist" },
    { k: "album", sel: "#album", name: "Álbum digital" },
    { k: "regalos", sel: "section.gifts", name: "Mesa de regalos" },
    { k: "deseos", sel: "#deseos", name: "Buenos deseos" },
    { k: "rsvp", sel: "#rsvp", name: "Confirmación de asistencia" }
  ],

  /* Íconos disponibles para el itinerario (img/icon-NOMBRE.webp) */
  ICONS: ["iglesia", "anillos", "brindis", "cena", "marimba", "lancha"],

  /* Datos de ejemplo del modelo (se reemplazan desde el admin) */
  DEF_DATOS: {
    novios: "Daniela & Alessandro",
    iniciales: { a: "D", b: "A" },
    fecha: "2027-11-13T16:00",
    fechaLimite: "2027-10-15",
    lugar: "Villa Limonaia, Santa Catarina Palopó, Sololá",
    album: "https://drive.google.com/",
    banco: { banco: "Banco Industrial", tipo: "Monetaria", cuenta: "182-004527-6", nombre: "Daniela Sofía Rodas Mejía" },
    itinerario: [
      { hora: "4:00", ampm: "p.m.", titulo: "Ceremonia", detalle: "En la capilla junto al lago", icono: "iglesia" },
      { hora: "5:00", ampm: "p.m.", titulo: "Aperitivo", detalle: "Limonada, spritz y atardecer", icono: "brindis" },
      { hora: "6:15", ampm: "p.m.", titulo: "Entrada de los novios", detalle: "Y primer baile", icono: "anillos" },
      { hora: "7:00", ampm: "p.m.", titulo: "Cena", detalle: "En la terraza de los limoneros", icono: "cena" },
      { hora: "8:30", ampm: "p.m.", titulo: "Fiesta", detalle: "Marimba y DJ hasta la 1 a.m.", icono: "marimba" }
    ],
    frases: {
      nosVemos: "Nos vemos en el lago el 13 de noviembre.",
      graciasNo: "Recibimos tu respuesta. ¡Brindaremos por ti!",
      hoyTitulo: "¡Hoy es el gran día!",
      hoyTexto: "Te esperamos a las 4:00 p.m. en Villa Limonaia",
      despuesTitulo: "¡Grazie por celebrar con nosotros!",
      despuesTexto: "Comparte tus fotos y videos de la boda en nuestro álbum digital"
    }
  },

  /* Nombre de cada frase en el admin */
  FRASE_NAMES: {
    nosVemos: "Al confirmar que sí (después de “Confirmaste X lugares.”)",
    graciasNo: "Al responder que no",
    hoyTitulo: "El día de la boda · título de la cuenta regresiva",
    hoyTexto: "El día de la boda · texto",
    despuesTitulo: "Después de la boda · título",
    despuesTexto: "Después de la boda · texto"
  }
};
