/* ============================================================
   ARRANQUE — se carga en <head>, después de horarios.js
   ------------------------------------------------------------
   Fija el modo Día/Noche y el idioma antes de que la página se
   pinte, para que no haya parpadeo. Aquí viven también las funciones
   de fecha y horario que usa todo el sitio.
   ============================================================ */
(function () {
  "use strict";
  var PBC = window.PBC = window.PBC || {};
  var H = PBC.horarios;

  /* Almacenamiento del navegador. Si no está disponible, la página
     funciona igual, solo no recuerda las preferencias. */
  function leer(clave) { try { return window.localStorage.getItem(clave); } catch (e) { return null; } }
  function guardar(clave, valor) { try { window.localStorage.setItem(clave, valor); } catch (e) { /* sin almacenamiento */ } }
  PBC.almacen = { leer: leer, guardar: guardar };

  /* Fecha y hora de Colombia en este momento, sin depender del reloj
     ni de la zona horaria del dispositivo. */
  PBC.ahora = function () {
    var partes = new Intl.DateTimeFormat("en-US", {
      timeZone: H.zonaHoraria,
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
      weekday: "short"
    }).formatToParts(new Date());
    var v = {};
    partes.forEach(function (p) { v[p.type] = p.value; });
    var semana = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      anio: +v.year,
      mes: +v.month,
      dia: +v.day,
      hora: (+v.hour) % 24,
      minuto: +v.minute,
      diaSemana: semana[v.weekday],
      fecha: v.year + "-" + v.month + "-" + v.day
    };
  };

  /* "17:00" -> 1020 minutos desde medianoche. */
  PBC.minutos = function (hora) {
    var p = hora.split(":");
    return (+p[0]) * 60 + (+p[1]);
  };

  PBC.esFestivo = function (fecha) {
    var lista = H.festivos[+fecha.slice(0, 4)];
    return !!lista && lista.indexOf(fecha) !== -1;
  };

  /* Devuelve el cierre especial que rige en una fecha, o null. */
  PBC.cierreEspecial = function (fecha) {
    for (var i = 0; i < H.cierresEspeciales.length; i++) {
      var c = H.cierresEspeciales[i];
      if (fecha >= c.desde && fecha <= c.hasta) { return c; }
    }
    return null;
  };

  /* ¿Hay servicio de noche en esta fecha? (fecha: "AAAA-MM-DD") */
  PBC.tieneNoche = function (fecha) {
    if (PBC.cierreEspecial(fecha)) { return false; }
    var dia = new Date(fecha + "T12:00:00").getDay();
    return dia === 5 || dia === 6 || dia === 0 || PBC.esFestivo(fecha);
  };

  /* Hora de cierre del servicio de noche en esta fecha.
     Viernes y sábado (que no sean festivo) cierran más tarde.
     [PENDIENTE: confirmar con el cliente el cierre cuando un festivo
     cae en viernes o sábado. Aquí se usa el horario más corto.] */
  PBC.cierreNoche = function (fecha) {
    var festivo = PBC.esFestivo(fecha);
    var dia = new Date(fecha + "T12:00:00").getDay();
    return ((dia === 5 || dia === 6) && !festivo) ? H.noche.cierreViernesSabado : H.noche.cierreDomingoFestivo;
  };

  /* Modo que corresponde a esta hora: Noche solo si el servicio de
     noche está abierto ahora; si no, Día. */
  PBC.modoAutomatico = function (a) {
    var t = a.hora * 60 + a.minuto;
    var noche = PBC.tieneNoche(a.fecha) && t >= PBC.minutos(H.noche.apertura) && t < PBC.minutos(PBC.cierreNoche(a.fecha));
    return noche ? "noche" : "dia";
  };

  var root = document.documentElement;
  var modoGuardado = leer("pbc.modo");
  var idiomaGuardado = leer("pbc.idioma");
  /* Sin elección guardada, la página abre en Día y en español. La elección del visitante se recuerda al recargar. */
  root.setAttribute("data-modo", modoGuardado === "noche" ? "noche" : "dia");
  if (idiomaGuardado === "en") { root.lang = "en"; }
})();
