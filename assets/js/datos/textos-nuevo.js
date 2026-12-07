/* TEXTOS DEL DISEÑO NUEVO — inglés de lo que solo existe en este diseño.
   Mismo formato que textos.js: el español va en el HTML y la clave coincide
   con el atributo data-i18n. Se carga después de textos-paginas.js. */
(function () {
  "use strict";
  var T = window.PBC.textos;

  Object.assign(T.en, {
    "nuevo.menu": "Menu",
    "nuevo.cerrar": "Close",
    "nuevo.legal": "Legal",
    "nuevo.pres.titulo": "A place to enjoy the Caribbean and create memorable moments.",
    "nuevo.pres.texto": "Beach, food and relaxation by the sea, in Salgar. Free entry, free booking on WhatsApp and guarded parking. Day passes by day; night passes and All You Can Drink by night.",
    "nuevo.ambiente.etiqueta": "Photos and videos of Paradise Beach Club",
    "nuevo.salto": "Skip to content",
    "carta.descargar": "Download the menu as a PDF",
    "carta.cargando": "Loading the menu…",
    "carta.visor": "Paradise Beach Club menu",

    /* Los enlaces de estos textos apuntan a las páginas del diseño nuevo. */
    "reserva.acepto": "I accept the <a href='nuevo-terminos.html'>Terms and policies</a> and authorize the processing of my data under the <a href='nuevo-politica-datos.html'>Data policy</a>.",
    "reserva.anticipo": "A 50 % deposit, deducted from your bill. Conditions are in the <a href='nuevo-terminos.html'>Terms and policies</a>.",
    "evento.form.acepto": "I accept the <a href='nuevo-terminos.html'>Terms and policies</a> and authorize the processing of my data under the <a href='nuevo-politica-datos.html'>Data policy</a>."
  });
})();
