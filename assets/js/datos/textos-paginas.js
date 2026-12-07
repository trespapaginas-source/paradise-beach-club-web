/* TEXTOS DE LAS OTRAS PÁGINAS — Carta, Celebraciones y textos legales.
   Mismo formato que textos.js: el español va en cada página HTML. */
(function () {
  "use strict";
  var T = window.PBC.textos;

  Object.assign(T.en, {
    "__carta.titulo": "Menu | Paradise Beach Club",
    "__carta.descripcion": "Menu of Paradise Beach Club in Salgar, Puerto Colombia: starters, main courses, cocktails and drinks. Prices in Colombian pesos.",
    "carta.titulo": "Menu",
    "carta.texto": "Prices in Colombian pesos (COP).",
    "carta.buscar": "Search the menu",
    "carta.placeholder": "Type a dish or a drink",
    "carta.categorias": "Categories",
    "carta.sinResultados": "No items match your search.",
    "carta.sinJs": "To see the menu from this page, turn on JavaScript or ask us on WhatsApp.",
    "carta.transcripcion": "Menu transcribed from the printed menu. Marked items still need confirmation.",

    "__evento.titulo": "Celebrations and events | Paradise Beach Club",
    "__evento.descripcion": "Birthdays, proposals, bachelorette parties and group events at Paradise Beach Club, Salgar, Puerto Colombia. Ask for a quote on WhatsApp.",
    "evento.titulo": "Celebrate at Paradise",
    "evento.tipos.t": "What we celebrate",
    "evento.como.t": "How it works",
    "evento.como1": "Tell us about your event with this form.",
    "evento.como2": "The form opens WhatsApp with your request, ready for the team to receive it.",
    "evento.form.t": "Ask for a quote",
    "evento.form.nombre": "Your name",
    "evento.form.telefono": "Contact number (with country code)",
    "evento.form.tipo": "Type of event",
    "evento.form.tipoElige": "Choose one",
    "evento.form.fecha": "Date of the event (if you have it)",
    "evento.form.personas": "Number of guests",
    "evento.form.mensaje": "Tell us more (optional)",
    "evento.form.enviar": "Send my request via WhatsApp",
    "evento.form.acepto": "I accept the <a href='terminos.html'>Terms and policies</a> and authorize the processing of my data under the <a href='politica-datos.html'>Data policy</a>.",
    "evento.enviada.titulo": "Your request is ready in WhatsApp",
    "evento.enviada.texto": "Send the message so the team receives it. The quote depends on their answer.",
    "evento.enviada.boton": "Open WhatsApp again",
    "evento.err.nombre": "Enter your full name.",
    "evento.err.telefono": "Enter a valid contact number.",
    "evento.err.tipo": "Choose the type of event.",
    "evento.err.personas": "Tell us how many people.",
    "evento.err.acepto": "You must accept the Terms and the Data policy to continue.",
    "evento.sinJs": "To ask for a quote from this page, turn on JavaScript or write to us on WhatsApp.",

    "__terminos.titulo": "Terms and policies | Paradise Beach Club",
    "__terminos.descripcion": "Terms and policies of Paradise Beach Club.",
    "__datos.titulo": "Data policy | Paradise Beach Club",
    "__datos.descripcion": "Personal data processing policy of Paradise Beach Club.",
    "legal.inicio": "Back to home",
    "legal.revision": "Legal text provided by the client. Pending review by a lawyer.",
    "legal.soloEspanol": "This legal text is published in Spanish only.",

    "reserva.ubi.ver": "See the locations",
    "planea.tablaOriginal": "Original table from the client",

    "ambiente.instagram": "More photos and videos on Instagram",
    "planea.h.noche": "Night service",
    "planea.h.cuandoVS": "Fridays and Saturdays",
    "planea.h.cuandoDF": "Sundays and holidays",
    "planea.abrirMapa": "Open in Google Maps",
    "pie.explora": "Explore",
    "pie.legal": "Legal"
  });

  Object.assign(T.mensajes.es, {
    porConfirmar: "Por confirmar",
    promocion: "Promoción",
    todo: "Todo",
    otroTipo: "Otro",
    elegirTipo: "Elige una opción",
    sinFecha: "Sin fecha aún",
    sinMensaje: "—"
  });

  Object.assign(T.mensajes.en, {
    porConfirmar: "To be confirmed",
    promocion: "Promotion",
    todo: "All",
    otroTipo: "Other",
    elegirTipo: "Choose an option",
    sinFecha: "No date yet",
    sinMensaje: "-"
  });
})();
