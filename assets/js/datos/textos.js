/* ============================================================
   TEXTOS — inglés de la interfaz y mensajes que arma la página
   ------------------------------------------------------------
   El español está escrito en cada página HTML. Aquí está:
   1. PBC.textos.en: la versión en inglés de esos mismos textos.
      La clave de cada texto coincide con su atributo data-i18n.
   2. PBC.textos.mensajes: avisos que la página arma al vuelo
      (estado Abierto/Cerrado, errores del formulario, fechas).
   3. PBC.textos.whatsapp: saludo con el que se abre WhatsApp.
   ============================================================ */
window.PBC = window.PBC || {};

PBC.textos = {
  en: {
    "__titulo": "Paradise Beach Club: restaurant and beach club in Salgar, Puerto Colombia",
    "__descripcion": "A place to enjoy the Caribbean and create memorable moments. Beach, food and relaxation by the sea in Salgar. Free entry and free booking on WhatsApp.",

    "marca": "Paradise Beach Club: go to home",
    "nav.etiqueta": "Page sections",
    "nav.experiencias": "Experiences",
    "nav.carta": "Menu",
    "nav.celebraciones": "Celebrations",
    "nav.preguntas": "FAQ",
    "nav.reservar": "Book",
    "modo.etiqueta": "Mode",
    "modo.dia": "Day",
    "modo.noche": "Night",
    "idioma.etiqueta": "Language",
    "menu.abrir": "Open menu",
    "menu.cerrar": "Close menu",

    "portada.dia.titulo": "Paradise Beach Club Salgar: food and sea in Puerto Colombia.",
    "portada.dia.texto": "A restaurant and beach club on the Caribbean coast of Colombia, in Salgar, Puerto Colombia. A place where the beach, food, music and relaxation come together by the sea. Free entry.",
    "portada.dia.cta": "Book my day pass",
    "portada.noche.titulo": "Paradise Beach Club Nightime: music and moonlight by the sea in Salgar.",
    "portada.noche.texto": "Paradise Beach Club at night, in Salgar, Puerto Colombia. A place by the sea where music and food continue into the night. Free entry and free booking.",
    "portada.noche.cta": "Book my night pass",
    "portada.carta": "See menu",

    "experiencias.titulo": "Choose your experience",

    "sabores.titulo": "Flavors of Paradise",
    "sabores.texto": "Seafood with a Caribbean soul, cocktails and plenty of flavor by the sea.",
    "sabores.promo": "3-for-2 on margaritas and mojitos, every day",
    "sabores.infantil": "Kids menu",
    "sabores.desayuno": "Breakfast",
    "sabores.mojarra": "Black mojarra",
    "sabores.sinAlcohol": "Non-alcoholic cocktails available",
    "sabores.carta": "See full menu",

    "reserva.titulo": "Book your spot",
    "reserva.subtitulo": "Booking is free.",
    "reserva.p1.titulo": "Experience",
    "reserva.err.experiencia": "Choose an experience to continue.",
    "reserva.p2.fecha": "Date of your visit",
    "reserva.p2.personas": "How many people?",
    "reserva.menos": "One person fewer",
    "reserva.mas": "One person more",
    "reserva.p3.titulo": "Location",
    "reserva.ubi.carpa": "Beach tent",
    "reserva.ubi.paragua": "Beach umbrella",
    "reserva.ubi.sofas": "VIP sofas",
    "reserva.ubi.sofasNota": "For groups of more than 5 people",
    "reserva.ubi.kiosko": "Kiosk",
    "reserva.err.ubicacion": "Choose a location to continue.",
    "reserva.p4.hora": "Arrival time",
    "reserva.p4.horaElige": "Choose a time",
    "reserva.err.hora": "Choose an arrival time.",
    "reserva.p4.nombre": "Name of the person booking",
    "reserva.err.nombre": "Enter your full name.",
    "reserva.p4.telefono": "Contact number (with country code)",
    "reserva.p4.telefonoEj": "E.g. +57 320 123 4567",
    "reserva.err.telefono": "Enter a valid contact number.",
    "reserva.acepto": "I accept the <a href='terminos.html'>Terms and policies</a> and authorize the processing of my data under the <a href='politica-datos.html'>Data policy</a>.",
    "reserva.err.acepto": "You must accept the Terms and the Data policy to continue.",
    "reserva.atras": "Back",
    "reserva.continuar": "Continue",
    "reserva.enviada.titulo": "Your request is ready in WhatsApp",
    "reserva.enviada.texto": "Send the message so the team receives it. Your booking is pending their confirmation.",
    "reserva.enviada.boton": "Open WhatsApp again",
    "reserva.enviada.nueva": "Make another request",
    "reserva.sinJs": "To book from this page, turn on JavaScript or write to us on WhatsApp.",
    "reserva.antes": "Before you book",
    "reserva.tolerancia.t": "Held for 30 minutes",
    "reserva.tolerancia": "Your booking is held for up to 30 minutes after the agreed time. After that, it depends on availability.",
    "reserva.anticipo.t": "Groups of 10 or more",
    "reserva.anticipo": "A 50 % deposit, deducted from your bill. Conditions are in the <a href='terminos.html'>Terms and policies</a>.",
    "reserva.lluvia.t": "If it rains",
    "reserva.lluvia": "We reschedule your booking with no penalty.",
    "reserva.pago.t": "How you pay",
    "reserva.pago": "At the venue, in cash, by transfer or card. There is no online payment.",
    "reserva.preguntar": "I'd rather ask first",
    "reserva.atencion": "The team answers WhatsApp from 7:00 am to 9:00 pm.",

    "celebra.titulo": "Celebrate at Paradise",
    "celebra.texto": "Birthdays, proposals, bachelorette parties and group gatherings, with decoration and a space designed for you. Birthday guests receive a complimentary dessert.",
    "celebra.boton": "Get a quote for my event",

    "ambiente.titulo": "The vibe",
    "ambiente.texto": "Sunsets, music and the sea steps away.",
    "ambiente.ayuda": "Tap a photo or video to see it larger.",
    "ambiente.etiqueta": "Photos and videos of Paradise Beach Club",
    "ambiente.ampliar": "Enlarge",

    "planea.titulo": "Plan your visit",
    "planea.horarios": "Opening hours",
    "planea.h.dia": "Day service",
    "planea.h.diaCuando": "Every day",
    "planea.h.nocheVS": "Night pass, Friday and Saturday",
    "planea.h.nocheDF": "Night pass, Sundays and holidays",
    "planea.h.sinNoche": "Monday to Thursday",
    "planea.h.sinNocheTxt": "No night service",
    "planea.h.cerrado": "Closed",
    "planea.donde": "Where we are",
    "planea.referencia": "On the main road of Salgar, about 200 meters from the Issa Abuchaibe rehabilitation center.",
    "planea.comoLlegar": "Directions",
    "planea.verMapa": "Show map",
    "planea.llegar": "Getting here",
    "planea.llegarBus": "By Salgar bus: it drops you at the entrance, on the main road.",
    "planea.llegarCarro": "By car: there is indoor and outdoor parking, with an attendant.",
    "planea.servicios": "Facilities",
    "planea.s1": "Restrooms, showers and changing room",
    "planea.s2": "WiFi",
    "planea.s3": "Pet friendly",
    "planea.s4": "Capacity for 400 people",
    "planea.s5": "Security",
    "planea.playa": "Beach",
    "planea.descorche": "Corkage: what you can bring and what it costs",
    "planea.cabanas": "Cabin lodging",

    "preguntas.titulo": "Frequently asked questions",
    "preguntas.buscar": "Search a question",
    "preguntas.placeholder": "Type a word, for example: parking",
    "preguntas.sinResultados": "No questions match your search. <a data-wa='modo' target='_blank' rel='noopener'>Ask us on WhatsApp</a>.",

    "pie.enlacesEtiqueta": "Site links",
    "pie.enlaces": "Links",
    "pie.inicio": "Home",
    "pie.celebraciones": "Celebrations and events",
    "pie.terminos": "Terms and policies",
    "pie.datos": "Data policy",
    "pie.contacto": "Contact",
    "pie.waDia": "Day WhatsApp",
    "pie.waNoche": "Night WhatsApp",
    "pie.horarios": "Opening hours",
    "pie.creditos": "Website by",

    "soleil.etiqueta": "Soleil options",
    "soleil.cerrar": "Close Soleil",
    "soleil.titulo": "Soleil, Paradise Guide",
    "soleil.una": "An experience in Paradise",
    "soleil.promociones": "Promotions",
    "soleil.reservas": "Bookings",
    "soleil.celebraciones": "Celebrations",
    "soleil.boton": "Soleil",

    "barra.whatsapp": "WhatsApp",
    "barra.llegar": "Directions",

    "luz.etiqueta": "Enlarged photo or video",
    "luz.cerrar": "Close",
    "luz.anterior": "Previous",
    "luz.siguiente": "Next"
  },

  /* Saludo con el que se abre WhatsApp. Va siempre en español: lo lee el equipo. */
  whatsapp: {
    es: {
      dia: "Hola, quiero información de Paradise Beach Club.",
      noche: "Hola, quiero información de Paradise Beach Club Nightime.",
      cabañas: "Hola, quiero información sobre el alojamiento en cabañas.",
      eventos: "Hola, quiero información para un evento en Paradise Beach Club."
    }
  },

  /* Mensajes que la página arma al vuelo. */
  mensajes: {
    es: {
      dias: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
      meses: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
      hora: function (hhmm) {
        var p = hhmm.split(":"), h = +p[0], m = +p[1];
        return (h % 12 || 12) + ":" + (m < 10 ? "0" : "") + m + "\u00a0" + (h < 12 ? "a.\u00a0m." : "p.\u00a0m.");
      },
      rango: "{de} a {hasta}",
      fechaLarga: "{dia} {numero} de {mes} de {anio}",
      cuandoManana: "mañana",
      cuandoDia: "el {dia} {numero} de {mes}",
      estado: {
        abierto: "Abierto ahora",
        hasta: "hasta las {hora}",
        noche: "Pasanoche hasta las {hora}",
        cerrado: "Cerrado",
        abreHoy: "abrimos hoy a las {hora}",
        abre: "abrimos {cuando} a las {hora}",
        sinNoche: "sin servicio nocturno. Abrimos {cuando} a las {hora}",
        especial: "Cerrado por fecha especial"
      },
      paso: "Paso {n} de 4",
      pasos: ["Experiencia", "Fecha y personas", "Ubicación", "Hora y nombre"],
      continuar: "Continuar",
      enviar: "Enviar por WhatsApp",
      eligeHora: "Elige una hora",
      ampliar: "Ampliar: {pie}",
      cambiarA: "Cambiar: {campo}",
      errSinHoras: "Para esa fecha ya no quedan horas de llegada. Elige otra fecha.",
      err: {
        fechaVacia: "Elige la fecha de tu visita.",
        fechaPasada: "Elige una fecha que aún no haya pasado.",
        fechaCerrada: "Ese día estamos cerrados.",
        fechaSinNoche: "Ese día no hay servicio de noche. Elige un viernes, sábado, domingo o festivo."
      },
      resumen: {
        titulo: "Tu solicitud",
        cambiar: "Cambiar",
        experiencia: "Experiencia",
        fecha: "Fecha",
        personas: "Personas",
        ubicacion: "Ubicación",
        hora: "Hora",
        nombre: "Nombre",
        sinElegir: "Sin elegir",
        personas: "Personas"
      },
      exp: {
        incluye: "Qué incluye",
        horario: "Horario",
        reservar: "Reservar {corto}",
        condiciones: "Condiciones",
        noIncluye: "No incluye",
        lista: "Experiencia {nombre}: precio, horario y qué incluye"
      },
      descorche: { producto: "Producto", precio: "Precio" },
      mapa: "Mapa de la ubicación de Paradise Beach Club en Google Maps",
      abrirWa: "Abriendo WhatsApp…",
      pieDerechos: "© Paradise Beach Club.",
      persona: "1 persona",
      personas: "{n} personas",
      /* Nombre corto de cada ubicación dentro del mensaje de WhatsApp. */
      ubiMensaje: { carpa: "carpa", paragua: "paragua", sofas: "sofás VIP", kiosko: "kiosko" },
      menu: { abrir: "Abrir menú", cerrar: "Cerrar menú" }
    },
    en: {
      dias: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      meses: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      hora: function (hhmm) {
        var p = hhmm.split(":"), h = +p[0], m = +p[1];
        return (h % 12 || 12) + ":" + (m < 10 ? "0" : "") + m + " " + (h < 12 ? "am" : "pm");
      },
      rango: "{de} to {hasta}",
      fechaLarga: "{dia}, {mes} {numero}, {anio}",
      cuandoManana: "tomorrow",
      cuandoDia: "on {dia}, {mes} {numero}",
      estado: {
        abierto: "Open now",
        hasta: "until {hora}",
        noche: "night service until {hora}",
        cerrado: "Closed",
        abreHoy: "we open today at {hora}",
        abre: "we open {cuando} at {hora}",
        sinNoche: "no night service today. We open {cuando} at {hora}",
        especial: "Closed for a special date"
      },
      paso: "Step {n} of 4",
      pasos: ["Experience", "Date and guests", "Location", "Time and name"],
      continuar: "Continue",
      enviar: "Send via WhatsApp",
      eligeHora: "Choose a time",
      ampliar: "Enlarge: {pie}",
      cambiarA: "Change: {campo}",
      errSinHoras: "No arrival times are left for that date. Choose another date.",
      err: {
        fechaVacia: "Choose the date of your visit.",
        fechaPasada: "Choose a date that has not passed yet.",
        fechaCerrada: "We are closed that day.",
        fechaSinNoche: "There is no night service that day. Choose a Friday, Saturday, Sunday or public holiday."
      },
      resumen: {
        titulo: "Your request",
        cambiar: "Change",
        experiencia: "Experience",
        fecha: "Date",
        personas: "Guests",
        ubicacion: "Location",
        hora: "Arrival time",
        nombre: "Name",
        sinElegir: "Not chosen yet",
        personas: "Guests"
      },
      exp: {
        incluye: "What's included",
        horario: "Opening hours",
        reservar: "Book {corto}",
        condiciones: "Conditions",
        noIncluye: "Not included",
        lista: "Experience {nombre}: price, opening hours and what is included"
      },
      descorche: { producto: "Item", precio: "Price" },
      mapa: "Map of the location of Paradise Beach Club on Google Maps",
      abrirWa: "Opening WhatsApp…",
      pieDerechos: "© Paradise Beach Club.",
      persona: "1 guest",
      personas: "{n} guests",
      ubiMensaje: { carpa: "carpa", paragua: "paragua", sofas: "sofás VIP", kiosko: "kiosko" },
      menu: { abrir: "Open menu", cerrar: "Close menu" }
    }
  }
};
