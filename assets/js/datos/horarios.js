/* ============================================================
   HORARIOS Y FESTIVOS — Paradise Beach Club
   ------------------------------------------------------------
   Todo el sitio calcula con este archivo el estado ("Abierto" o
   "Cerrado"), el modo Día/Noche inicial y las fechas válidas de
   reserva. Fuente: 01_Informacion_del_negocio.md
   ============================================================ */
window.PBC = window.PBC || {};

PBC.horarios = {
  /* Zona horaria obligatoria. Nunca se usa la hora del dispositivo. */
  zonaHoraria: "America/Bogota",

  /* Servicio de día: todos los días. */
  dia: { apertura: "09:00", cierre: "17:00" },

  /* Servicio de noche. De lunes a jueves no hay.
     Viernes y sábado cierra a las 23:30; domingos y festivos, a las 22:30.
     [PENDIENTE: confirmar qué cierre aplica cuando un festivo cae en
     viernes o sábado. Hoy gana el más temprano (22:30), para no anunciar
     apertura de más.] */
  noche: { apertura: "17:00", cierreViernesSabado: "23:30", cierreDomingoFestivo: "22:30" },

  /* Hora en que termina el acceso al mar para bañarse. */
  cierrePlaya: "16:00",

  /* Cierres especiales. Tienen prioridad sobre cualquier otro horario. */
  cierresEspeciales: [
    {
      desde: "2026-12-24",
      hasta: "2026-12-31",
      es: "Cerrado del 24 al 31 de diciembre",
      en: "Closed December 24 to 31"
    }
  ],

  /* Festivos de Colombia, con el traslado al lunes ya aplicado.
     Comprobados con timeanddate.com y calendario-colombia.com.

     [PENDIENTE: esos dos calendarios listan además el Día de la Virgen
     de Chiquinquirá (lunes 13 de julio de 2026 y lunes 12 de julio de
     2027). No es festivo nacional, así que aquí NO está. Confirmar con
     el cliente si ese día abren de noche.]

     Cada año nuevo, agrega aquí su lista. Una fecha cuyo año no esté en
     esta lista se trata como día no festivo. */
  festivos: {
    2026: [
      "2026-01-01", "2026-01-12", "2026-03-23", "2026-04-02", "2026-04-03",
      "2026-05-01", "2026-05-18", "2026-06-08", "2026-06-15", "2026-06-29",
      "2026-07-20", "2026-08-07", "2026-08-17", "2026-10-12", "2026-11-02",
      "2026-11-16", "2026-12-08", "2026-12-25"
    ],
    2027: [
      "2027-01-01", "2027-01-11", "2027-03-22", "2027-03-25", "2027-03-26",
      "2027-05-01", "2027-05-10", "2027-05-31", "2027-06-07", "2027-07-05",
      "2027-07-20", "2027-08-07", "2027-08-16", "2027-10-18", "2027-11-01",
      "2027-11-15", "2027-12-08", "2027-12-25"
    ]
  }
};
