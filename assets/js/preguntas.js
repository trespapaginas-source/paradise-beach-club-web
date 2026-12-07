/* PREGUNTAS — doce preguntas frecuentes en dos columnas */
(function () {
  "use strict";
  var PBC = window.PBC, doc = document;
  var $$ = PBC.$$, esc = PBC.esc, t = PBC.t;

  var cont = doc.querySelector("[data-preguntas]");
  if (!cont) { return; }

  /* Cada entrada es [grupo, número] dentro de datos/preguntas.js.
     Allí están las 46 preguntas; en la página se muestran las doce que
     más le resuelven a quien planea su visita. */
  var columnas = [
    {
      titulo: { es: "Reservas y llegada", en: "Booking and getting here" },
      preguntas: [["reservas", 1], ["reservas", 4], ["reservas", 6],
        ["llegar-y-horarios", 43], ["llegar-y-horarios", 44], ["llegar-y-horarios", 45]]
    },
    {
      titulo: { es: "Tu día en Paradise", en: "Your day at Paradise" },
      preguntas: [["pasad-a-pasanoche-y-promociones", 13], ["pasad-a-pasanoche-y-promociones", 18],
        ["comida-y-bebida", 26], ["instalaciones-y-ambiente", 31],
        ["instalaciones-y-ambiente", 32], ["instalaciones-y-ambiente", 34]]
    }
  ];

  function buscar(grupo, numero) {
    var g = PBC.preguntas.filter(function (x) { return x.id === grupo; })[0];
    if (!g) { return null; }
    return g.preguntas.filter(function (p) { return +p.n === numero; })[0] || null;
  }

  function pintar() {
    cont.innerHTML = "<div class='preguntas-columnas'>" + columnas.map(function (col) {
      return "<div class='columna-preguntas'><h3>" + esc(t(col.titulo)) + "</h3>" +
        col.preguntas.map(function (ref) {
          var p = buscar(ref[0], ref[1]);
          if (!p) { return ""; }
          return "<details class='pregunta'><summary>" + esc(t(p)) + "</summary><p>" +
            esc(t({ es: p.respuesta_es, en: p.respuesta_en })) + "</p></details>";
        }).join("") + "</div>";
    }).join("") + "</div>";
  }

  PBC.alCambiarIdioma.push(pintar);
  pintar();
})();
