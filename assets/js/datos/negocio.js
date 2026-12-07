/* ============================================================
   DATOS DEL NEGOCIO — Paradise Beach Club
   ------------------------------------------------------------
   La página toma de aquí precios, teléfonos, experiencias,
   ubicaciones, descorche y promociones. Cambia un dato una sola vez
   y se actualiza en todo el sitio.
   Fuentes: 01_Informacion_del_negocio.md,
            02_Decisiones_y_pendientes.md y 04_Textos_web_ES_EN.md
   Lo marcado como [PENDIENTE] falta por confirmar con el cliente.
   ============================================================ */
window.PBC = window.PBC || {};

PBC.config = {
  /* true  = versión de revisión: se ven los avisos [PENDIENTE].
     false = versión para publicar: los avisos se ocultan. */
  revision: true,

  /* Máximo de personas por solicitud de reserva en la web.
     [PENDIENTE: confirmar con el cliente] */
  maxPersonas: 20,

  /* Fotografías y videos del evento privado y de la pareja bajo el
     arco floral. El inventario los marca como "requiere permiso
     expreso". Pasar a true cuando el cliente confirme la autorización. */
  usarMaterialConPermisoPendiente: false
};

PBC.negocio = {
  nombre: "Paradise Beach Club",
  nombreNoche: "Paradise Beach Club Nightime",

  direccion: "Calle 6 #20-207, Salgar, Puerto Colombia, Atlántico",
  referencia: {
    es: "Vía principal de Salgar, a unos 200 metros del centro de rehabilitación Issa Abuchaibe.",
    en: "On the main road of Salgar, about 200 meters from the Issa Abuchaibe rehabilitation center."
  },

  mapa: "https://maps.app.goo.gl/gssyJJN6f6yvg2qn7?g_st=ic",
  /* Mapa que se carga solo cuando el visitante lo pide. */
  mapaEmbebido: "https://www.google.com/maps?q=Restaurante+Paradise+Beach+Club,+Cl.+6+%2320-207,+Salgar,+Puerto+Colombia,+Atl%C3%A1ntico&z=16&output=embed",

  redes: [
    { id: "instagram", nombre: "Instagram", enlace: "https://www.instagram.com/paradise.beach.club" },
    { id: "tiktok", nombre: "TikTok", enlace: "https://www.tiktok.com/@paradise.beach.club" }
  ],

  /* Números de WhatsApp, sin signos ni espacios.
     Los otros dos números que manejaba el cliente quedan fuera de la web
     (ver 02_Decisiones_y_pendientes.md). */
  whatsapp: {
    dia: "573208380457",
    noche: "573135136222",
    /* Alojamiento en cabañas: solo en las preguntas frecuentes y en un
       botón dentro de "Planea tu visita". No es contacto general. */
    cabañas: "573107069664",
    /* Formulario de eventos.
       [PENDIENTE: canal definitivo. Mientras tanto usa el número de día.] */
    eventos: "573208380457"
  },
  atencionWhatsapp: {
    es: "El equipo responde por WhatsApp de 7:00 a. m. a 9:00 p. m.",
    en: "The team answers WhatsApp from 7:00 am to 9:00 pm."
  },

  capacidad: 400,

  /* Experiencias. "servicio" define el horario y el número de WhatsApp. */
  experiencias: [
    {
      id: "pasadia",
      servicio: "dia",
      nombre: { es: "Pasadía Especial de Verano", en: "Pasadía Especial de Verano" },
      corto: { es: "pasadía", en: "day pass" },
      precioCOP: 70000,
      precioUSD: 22,
      resumen: {
        es: "Pasa el día frente al mar con comida y bebida incluidas.",
        en: "Spend the day by the sea with food and drinks included."
      },
      horario: {
        es: "Todos los días, de 9:00 a. m. a 5:00 p. m.",
        en: "Every day, 9:00 am to 5:00 pm"
      },
      imagen: "assets/fotos/foto-sofas-dia-640.webp",
      imagenSrcset: "assets/fotos/foto-sofas-dia-640.webp 640w, assets/fotos/foto-sofas-dia-1200.webp 1200w",
      ancho: 1200, alto: 1600,
      foco: "50% 45%",
      alt: {
        es: "Sofás y sombrillas frente al mar, de día",
        en: "Sofas and umbrellas by the sea, by day"
      },
      incluye: [
        { es: "Margarita tradicional", en: "Traditional margarita" },
        { es: "Canasta de plátano a la criolla", en: "Plantain basket" },
        { es: "Sopa de pescado", en: "Fish soup" },
        { es: "Mojarra negra en salsa de camarones", en: "Black tilapia in shrimp sauce" },
        { es: "Arroz de coco", en: "Coconut rice" },
        { es: "Patacones", en: "Patacones" },
        { es: "Ensalada", en: "Salad" },
        { es: "Limonada", en: "Lemonade" },
        { es: "Frappe de kola con leche", en: "Kola-and-milk shaved ice" }
      ],
      nota: {
        es: "La mojarra roja tiene un adicional de $3.000.",
        en: "Red tilapia costs an extra COP 3,000."
      },
      noIncluye: {
        es: "No incluye el servicio voluntario, ni bebidas o comidas adicionales.",
        en: "Voluntary tip, extra drinks or food are not included."
      }
    },
    {
      id: "pasanoche",
      servicio: "noche",
      nombre: { es: "Pasanoche Brisa Caribeña", en: "Pasanoche Brisa Caribeña" },
      corto: { es: "pasanoche", en: "night pass" },
      precioCOP: 85000,
      precioUSD: 27,
      resumen: {
        es: "Una noche frente al mar con cena y cóctel de bienvenida.",
        en: "A night by the sea with dinner and a welcome cocktail."
      },
      horario: {
        es: "Viernes y sábado de 5:00 p. m. a 11:30 p. m. Domingos y festivos, hasta las 10:30 p. m.",
        en: "Friday and Saturday from 5:00 pm to 11:30 pm. Sundays and holidays until 10:30 pm."
      },
      imagen: "assets/fotos/foto-1789-640.webp",
      imagenSrcset: "assets/fotos/foto-1789-640.webp 640w, assets/fotos/foto-1789-1280.webp 1280w, assets/fotos/foto-1789-1920.webp 1920w",
      ancho: 1920, alto: 3413,
      foco: "50% 45%",
      alt: {
        es: "Sofás frente al mar al atardecer",
        en: "Sofas by the sea at sunset"
      },
      incluye: [
        { es: "Margarita tradicional de bienvenida", en: "Welcome traditional margarita" },
        { es: "Canasta de camarón al ajillo", en: "Garlic shrimp basket" },
        { es: "Arroz cremoso con camarones", en: "Creamy shrimp rice" },
        { es: "Patacones", en: "Patacones" },
        { es: "Limonada", en: "Lemonade" }
      ],
      noIncluye: { es: "No incluye hospedaje.", en: "Lodging is not included." }
    },
    {
      id: "aycd",
      servicio: "noche",
      nombre: { es: "All You Can Drink", en: "All You Can Drink" },
      corto: { es: "All You Can Drink", en: "All You Can Drink" },
      precioCOP: 80000,
      precioUSD: 25,
      resumen: {
        es: "Barra libre de cócteles durante tres horas.",
        en: "Open cocktail bar for three hours."
      },
      horario: {
        es: "Viernes y sábado de 5:00 p. m. a 11:30 p. m. Domingos y festivos, hasta las 10:30 p. m.",
        en: "Friday and Saturday from 5:00 pm to 11:30 pm. Sundays and holidays until 10:30 pm."
      },
      imagen: "assets/carta/carta-margaritas-noche-640.webp",
      imagenSrcset: "assets/carta/carta-margaritas-noche-640.webp 640w, assets/carta/carta-margaritas-noche-1280.webp 1072w",
      ancho: 1072, alto: 1383,
      foco: "50% 88%",
      alt: {
        es: "Margaritas en la barra",
        en: "Margaritas at the bar"
      },
      incluye: [
        { es: "Margarita tradicional", en: "Traditional margarita" },
        { es: "Daiquirí de limón", en: "Lime daiquiri" },
        { es: "Tequila sunrise", en: "Tequila sunrise" },
        { es: "Mojito", en: "Mojito" },
        { es: "Cuba libre", en: "Cuba libre" }
      ],
      nota: {
        es: "Piña colada, Moscow Mule y sabores alternos tienen un adicional de $3.000 por cóctel.",
        en: "Piña colada, Moscow Mule and other flavors cost an extra COP 3,000 each."
      },
      condiciones: {
        es: "Personal e intransferible. Una bebida por persona a la vez, devolviendo el vaso anterior. No se pueden compartir bebidas.",
        en: "Personal and non-transferable. One drink at a time, returning the previous glass. Sharing drinks is not allowed."
      }
    }
  ],

  /* Precios sueltos que se muestran en "Sabores de Paradise". */
  precios: {
    menuInfantil: 35000,
    desayuno: 22000,
    mojarraNegra: 42000
  },

  promociones: {
    tresPorDos: {
      es: "Promoción 3x2 en margaritas y mojitos, todos los días",
      en: "3-for-2 on margaritas and mojitos, every day"
    },
    sinAlcohol: {
      es: "También hay cócteles sin alcohol",
      en: "Non-alcoholic cocktails available"
    }
  },

  /* Ubicaciones que se eligen al reservar. */
  ubicaciones: [
    { id: "carpa", nombre: { es: "Carpa en playa", en: "Beach tent" }, minPersonas: 1 },
    { id: "paragua", nombre: { es: "Paragua en playa", en: "Beach umbrella" }, minPersonas: 1 },
    {
      id: "sofas",
      nombre: { es: "Sofás VIP", en: "VIP sofas" },
      /* [PENDIENTE: confirmar si es "5 o más" o "más de 5" personas.
         Los documentos del cliente dicen "+5" y "más de 5".] */
      minPersonas: 6,
      nota: { es: "Para grupos de más de 5 personas", en: "For groups of more than 5 people" }
    },
    { id: "kiosko", nombre: { es: "Kiosko", en: "Kiosk" }, minPersonas: 1 }
  ],

  /* Reglas de la reserva. */
  reglasReserva: {
    gratis: { es: "Reservar es gratis.", en: "Booking is free." },
    tolerancia: {
      es: "Tu reserva se sostiene hasta 30 minutos después de la hora acordada. Pasado ese tiempo queda sujeta a disponibilidad.",
      en: "Your booking is held for up to 30 minutes after the agreed time. After that, it depends on availability."
    },
    anticipo: {
      es: "Grupos de 10 o más personas: anticipo del 50 %, descontable de tu cuenta. Las condiciones están en los Términos y políticas.",
      en: "Groups of 10 or more: a 50 % deposit, deducted from your bill. Conditions are in the Terms and policies."
    },
    lluvia: { es: "¿Llueve? Reprogramamos sin penalidad.", en: "Rain? We reschedule with no penalty." }
  },

  mediosDePago: {
    es: "Pagas en el establecimiento, en efectivo, transferencia o con tarjeta. No hay pago en línea.",
    en: "You pay at the venue, in cash, by transfer or card. There is no online payment."
  },

  /* Descorche: tabla oficial del cliente. */
  descorche: {
    filas: [
      { es: "Gaseosa, agua o cerveza (máximo 20 unidades)", en: "Soda, water or beer (max. 20 units)", precio: 20000 },
      { es: "Aguardiente o Ron Medellín, 750 ml", en: "Aguardiente or Ron Medellín, 750 ml", precio: 35000 },
      { es: "Aguardiente o Ron Medellín, 1000 ml", en: "Aguardiente or Ron Medellín, 1000 ml", precio: 40000 },
      { es: "Whisky, 750 ml (gaseosa + hielo)", en: "Whisky, 750 ml (soda + ice)", precio: 35000 },
      { es: "Cava grande (21 a 32 unidades)", en: "Large cooler (21 to 32 units)", precio: 30000 }
    ],
    condiciones: {
      es: "No se permite el ingreso de alimentos, bebidas o cavas externas, salvo el descorche de botellas autorizadas según tarifa.",
      en: "Outside food, drinks and coolers are not allowed, except for corkage on authorized bottles, charged at the current rate."
    }
  },

  playa: {
    es: "Puedes bañarte en el mar durante el día. El acceso para bañarse termina a las 4:00 p. m.",
    en: "You can swim in the sea during the day. Swimming ends at 4:00 pm.",
    aviso: { es: "El ingreso al mar es bajo tu responsabilidad.", en: "Entering the sea is at your own responsibility." }
  },

  /* Tipos de celebración. */
  celebraciones: [
    { es: "Cumpleaños", en: "Birthdays" },
    { es: "Propuestas de matrimonio y noviazgo", en: "Marriage and relationship proposals" },
    { es: "Despedidas de soltera", en: "Bachelorette parties" },
    { es: "Grupos sociales", en: "Group gatherings" },
    { es: "Eventos empresariales", en: "Corporate events" }
  ],

  /* Avisos del pie de página. Redactados a partir del texto legal del
     cliente. [PENDIENTE: el abogado valida la redacción final.] */
  avisos: [
    {
      es: "Rechazamos y denunciamos la explotación sexual comercial de niños, niñas y adolescentes (Ley 679 de 2001 y Ley 1336 de 2009).",
      en: "We reject and report the commercial sexual exploitation of children and adolescents (Ley 679 de 2001 and Ley 1336 de 2009)."
    },
    {
      es: "La propina es voluntaria. Sugerimos el 10 % del valor consumido, y puedes aceptarla, rechazarla o modificarla.",
      en: "The tip is voluntary. We suggest 10 % of your bill, and you may accept, decline or change it."
    },
    {
      es: "Prohibida la venta de bebidas embriagantes a menores de 18 años.",
      en: "Selling alcoholic drinks to minors under 18 is forbidden."
    },
    {
      es: "Establecimiento con sistema de videovigilancia.",
      en: "This venue has a video surveillance system."
    }
  ],

  /* Plantilla exacta del mensaje de reserva (plantilla del cliente).
     Los campos entre {llaves} se reemplazan al enviar. */
  plantillaReserva: [
    "🌴 Hola! Quiero reservar en Paradise Beach Club",
    "🎟️ Experiencia: {experiencia}",
    "👯 Número de personas: {personas}",
    "📲 Número de contacto: {telefono}",
    "✏️ Nombre: {nombre}",
    "⏰ Hora de llegada: {hora}",
    "📅 Fecha: {fecha}",
    "📍 Ubicación: {ubicacion}"
  ].join("\n")
};
