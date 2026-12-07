/* GALERÍA DEL DISEÑO NUEVO — cinco piezas para «El ambiente».
   Cada espacio usa la mejor foto para lo que cuenta: la playa de día, los
   brindis, el atardecer en la orilla, la barra y los sofás de noche.
   Sin personas identificables, salvo la pieza de video (solo manos y copas).
   La foto 4393 (playa y sillas al atardecer) va en «Planea tu visita». */
(function () {
  "use strict";
  var PBC = window.PBC = window.PBC || {};
  /* (archivo, español, inglés, grande, punto de enfoque) */
  function F(archivo, es, en, grande, foco) {
    return { tipo: "foto", archivo: archivo, pie: { es: es, en: en }, grande: !!grande, foco: foco || "" };
  }
  function V(archivo, es, en, grande, foco) {
    return { tipo: "video", archivo: archivo, pie: { es: es, en: en }, grande: !!grande, foco: foco || "" };
  }
  PBC.galeria = [
    F("playa-flores", "Playa, flores y el mar desde Paradise", "Beach, flowers and the sea from Paradise", 1, "50% 58%"),
    F("brindis-margaritas", "Brindis de margaritas frente al mar", "A toast with margaritas by the sea", 0, "50% 50%"),
    F("menu-playa-atardecer", "Atardecer en la orilla, con una carpa frente al mar", "Sunset on the shore, with a tent facing the sea", 0, "50% 50%"),
    V("0768", "Margaritas en la barra", "Margaritas at the bar", 0, "50% 58%"),
    F("menu-sofas-vip-noche", "Sofás VIP y mesas de tronco, de noche", "VIP sofas and log tables at night", 0, "50% 55%")
  ];
})();
