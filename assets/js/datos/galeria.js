/* GALERÍA — cinco piezas propias del cliente para la franja de "El ambiente".
   El resto del material (fotos y videos) queda en estas carpetas sin
   mostrarse. Los archivos que el inventario marca como "requiere permiso
   expreso" (fotos 4439, 3149, 3150 y videos 3137, 3139) no se usan. */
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
    /* Sin personas identificables, salvo la pieza 4 (solo manos). */
    F("playa-flores", "Playa, flores y el mar desde Paradise", "Beach, flowers and the sea from Paradise", 1, "50% 58%"),
    F("brindis-margaritas", "Brindis de margaritas frente al mar", "A toast with margaritas by the sea", 0, "50% 50%"),
    F("4393", "La playa y las sillas al atardecer", "The beach and chairs at sunset", 0, "50% 62%"),
    V("0768", "Margaritas en la barra", "Margaritas at the bar", 0, "50% 58%"),
    F("menu-playa-luces", "La playa con luces al anochecer", "The beach with lights at dusk", 0, "")
  ];
})();
