/* RESERVA — solicitud en 4 pasos que termina en WhatsApp.
   No hay pago en línea ni confirmación automática. */
(function () {
  "use strict";
  var PBC = window.PBC, N = PBC.negocio, H = PBC.horarios, T = PBC.textos, doc = document;
  var $$ = PBC.$$, esc = PBC.esc, t = PBC.t, ms = PBC.ms, rellenar = PBC.rellenar, porId = PBC.porId;

  var form = doc.querySelector("[data-reserva]");
  if (!form) { return; }

  var pasos = $$(".paso", form);
  var indicador = doc.querySelector("[data-paso-indicador]");
  var atras = doc.querySelector("[data-atras]");
  var enviar = doc.querySelector("[data-continuar]");
  var enviada = doc.querySelector("[data-enviada]");
  var enlaceEnviada = doc.querySelector("[data-enviada-enlace]");
  var resumen = doc.querySelector("[data-resumen]");
  var personasValor = doc.querySelector("[data-personas-valor]");
  var menos = doc.querySelector("[data-personas-menos]");
  var mas = doc.querySelector("[data-personas-mas]");
  var fecha = doc.getElementById("reserva-fecha");
  var hora = doc.getElementById("reserva-hora");
  var nombre = doc.getElementById("reserva-nombre");
  var telefono = doc.getElementById("reserva-telefono");
  var grupos = {
    experiencia: $$("input[name='experiencia']", form),
    ubicacion: $$("input[name='ubicacion']", form)
  };
  var campos = {
    fecha: fecha, hora: hora, nombre: nombre, telefono: telefono,
    acepto: form.querySelector("input[name='acepto']")
  };
  var estado = { paso: 1, personas: 2 };

  /* Cada aviso de error queda ligado a su campo (lectores de pantalla). */
  $$(".campo-error", form).forEach(function (aviso) {
    var nombreCampo = aviso.getAttribute("data-error");
    aviso.id = "error-" + nombreCampo;
    (grupos[nombreCampo] || [campos[nombreCampo]]).forEach(function (control) {
      control.setAttribute("aria-describedby", aviso.id);
      control.setAttribute("aria-invalid", "false");
    });
  });
  pasos.forEach(function (p) { p.setAttribute("tabindex", "-1"); });

  function elegido(grupo) {
    var marcado = grupos[grupo].filter(function (i) { return i.checked; })[0];
    return marcado ? marcado.value : "";
  }
  function experiencia() { return porId(N.experiencias, elegido("experiencia")); }

  /* Muestra u oculta el aviso de error de un campo. */
  function marcar(campo, hayError, mensaje) {
    var aviso = doc.getElementById("error-" + campo);
    if (!aviso) { return !hayError; }
    if (mensaje) { aviso.textContent = mensaje; }
    aviso.classList.toggle("visible", hayError);
    (grupos[campo] || [campos[campo]]).forEach(function (control) {
      control.setAttribute("aria-invalid", hayError ? "true" : "false");
    });
    return !hayError;
  }

  function limpiarErrores() {
    $$(".campo-error.visible", form).forEach(function (a) { a.classList.remove("visible"); });
    $$("[aria-invalid='true']", form).forEach(function (c) { c.setAttribute("aria-invalid", "false"); });
  }

  /* Horas de llegada: cada 30 minutos dentro del horario del servicio.
     Si la fecha es hoy, solo las que aún no han pasado en Colombia. */
  function horasDisponibles() {
    var exp = experiencia(), lista = [];
    if (!exp || !fecha.value) { return lista; }
    var noche = exp.servicio === "noche";
    var cierre = PBC.minutos(noche ? PBC.cierreNoche(fecha.value) : H.dia.cierre);
    var ahora = PBC.ahora();
    var ya = fecha.value === ahora.fecha ? ahora.hora * 60 + ahora.minuto : -1;
    for (var m = PBC.minutos(noche ? H.noche.apertura : H.dia.apertura); m < cierre; m += 30) {
      if (m > ya) { lista.push((m / 60 | 0) + ":" + (m % 60 < 10 ? "0" : "") + (m % 60)); }
    }
    return lista;
  }

  function validarFecha() {
    var valor = fecha.value, exp = experiencia();
    if (!valor) { return ms("err.fechaVacia"); }
    if (valor < PBC.ahora().fecha) { return ms("err.fechaPasada"); }
    if (PBC.cierreEspecial(valor)) { return ms("err.fechaCerrada"); }
    if (exp && exp.servicio === "noche" && !PBC.tieneNoche(valor)) { return ms("err.fechaSinNoche"); }
    if (horasDisponibles().length === 0) { return ms("errSinHoras"); }
    return "";
  }

  function validar(n) {
    if (n === 1) { return marcar("experiencia", !experiencia()); }
    if (n === 2) { var f = validarFecha(); return marcar("fecha", !!f, f); }
    if (n === 3) { return marcar("ubicacion", !elegido("ubicacion")); }
    var digitos = telefono.value.replace(/\D/g, "");
    return [
      marcar("hora", !hora.value),
      marcar("nombre", nombre.value.trim().length < 3),
      marcar("telefono", digitos.length < 7 || digitos.length > 15),
      marcar("acepto", !campos.acepto.checked)
    ].indexOf(false) === -1;
  }

  function pintarHoras() {
    var anterior = hora.value, horas = horasDisponibles();
    hora.innerHTML = "<option value=''>" + esc(ms("eligeHora")) + "</option>" + horas.map(function (h) {
      return "<option value='" + h + "'>" + esc(PBC.hora12(h)) + "</option>";
    }).join("");
    hora.value = horas.indexOf(anterior) !== -1 ? anterior : "";
  }

  function pintarPersonas() {
    personasValor.textContent = estado.personas;
    menos.disabled = estado.personas <= 1;
    mas.disabled = estado.personas >= PBC.config.maxPersonas;
    /* Los sofás VIP son para grupos grandes. */
    var etiqueta = form.querySelector("[data-ubi-sofas]");
    if (!etiqueta) { return; }
    var disponible = estado.personas >= porId(N.ubicaciones, "sofas").minPersonas;
    var input = etiqueta.querySelector("input");
    input.disabled = !disponible;
    etiqueta.classList.toggle("deshabilitada", !disponible);
    if (!disponible) { input.checked = false; }
  }

  function pintarResumen() {
    var R = ms("resumen"), exp = experiencia(), ubi = porId(N.ubicaciones, elegido("ubicacion"));
    var filas = [
      [R.experiencia, exp ? t(exp.nombre) : "", 1],
      [R.fecha, fecha.value && !validarFecha() ? PBC.fechaLarga(fecha.value) : "", 2],
      [R.personas, rellenar(ms(estado.personas === 1 ? "persona" : "personas"), { n: estado.personas }), 2],
      [R.ubicacion, ubi ? t(ubi.nombre) : "", 3]
    ];
    resumen.innerHTML = "<h3>" + esc(R.titulo) + "</h3><dl>" + filas.map(function (f) {
      return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1] || R.sinElegir) + "</dd>" +
        "<button class='resumen-cambiar' type='button' data-ir='" + f[2] + "' aria-label='" +
        esc(rellenar(ms("cambiarA"), { campo: f[0] })) + "'>" + esc(R.cambiar) + "</button></div>";
    }).join("") + "</dl>";
  }

  var progreso = doc.querySelector("[data-progreso]");

  function pintarTextos() {
    if (progreso) { progreso.setAttribute("data-paso", String(estado.paso)); }
    indicador.textContent = rellenar(ms("paso"), { n: estado.paso, titulo: ms("pasos")[estado.paso - 1] });
    atras.hidden = estado.paso === 1;
    enviar.textContent = estado.paso === 4 ? ms("enviar") : ms("continuar");
  }

  function irA(n) {
    estado.paso = n;
    pasos.forEach(function (p) { p.hidden = +p.getAttribute("data-paso") !== n; });
    limpiarErrores();
    if (n === 3) { pintarPersonas(); }
    if (n === 4) { pintarHoras(); pintarResumen(); }
    pintarTextos();
    pasos[n - 1].focus();
  }

  function marcarSeleccion() {
    $$(".opcion", form).forEach(function (o) {
      o.classList.toggle("seleccionada", o.querySelector("input:checked") !== null);
    });
  }

  function preseleccionar(id) {
    grupos.experiencia.forEach(function (i) { i.checked = i.value === id; });
    marcarSeleccion();
    marcar("experiencia", false);
    pintarHoras();
  }

  function enviarWhatsApp() {
    var exp = experiencia(), ubi = porId(N.ubicaciones, elegido("ubicacion"));
    /* El mensaje va siempre en español: lo lee el equipo. */
    var M = T.mensajes.es, f = PBC.fechaPartes(fecha.value);
    var mensaje = rellenar(N.plantillaReserva, {
      experiencia: exp.nombre.es,
      personas: estado.personas,
      telefono: telefono.value.trim(),
      nombre: nombre.value.trim(),
      hora: M.hora(hora.value),
      fecha: rellenar(M.fechaLarga, { dia: M.dias[f.diaSemana], numero: f.numero, mes: M.meses[f.mes], anio: f.anio }),
      ubicacion: ubi ? M.ubiMensaje[ubi.id] : ""
    });
    var enlace = PBC.enlaceWhatsApp(exp.servicio === "noche" ? "noche" : "dia", mensaje);
    enlaceEnviada.setAttribute("href", enlace);
    form.hidden = true;
    enviada.hidden = false;
    enviada.focus();
    window.open(enlace, "_blank", "noopener");
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (!validar(estado.paso)) {
      var primero = form.querySelector("[aria-invalid='true']");
      if (primero) { primero.focus(); }
      return;
    }
    if (estado.paso < 4) { irA(estado.paso + 1); } else { enviarWhatsApp(); }
  });
  atras.addEventListener("click", function () { if (estado.paso > 1) { irA(estado.paso - 1); } });
  doc.querySelector("[data-nueva]").addEventListener("click", function () {
    form.reset();
    estado.paso = 1;
    estado.personas = 2;
    enviada.hidden = true;
    form.hidden = false;
    preseleccionar(PBC.experienciaInicial(PBC.modo).id);
    pintarPersonas();
    irA(1);
  });
  resumen.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-ir]");
    if (b) { irA(+b.getAttribute("data-ir")); }
  });
  menos.addEventListener("click", function () { if (estado.personas > 1) { estado.personas--; pintarPersonas(); } });
  mas.addEventListener("click", function () { if (estado.personas < PBC.config.maxPersonas) { estado.personas++; pintarPersonas(); } });
  fecha.addEventListener("change", function () { marcar("fecha", false); pintarHoras(); });
  hora.addEventListener("change", function () { marcar("hora", false); });
  nombre.addEventListener("input", function () { marcar("nombre", false); });
  telefono.addEventListener("input", function () { marcar("telefono", false); });
  campos.acepto.addEventListener("change", function () { marcar("acepto", false); });
  grupos.experiencia.forEach(function (i) {
    i.addEventListener("change", function () { marcar("experiencia", false); pintarHoras(); });
  });
  grupos.ubicacion.forEach(function (i) {
    i.addEventListener("change", function () { marcar("ubicacion", false); });
  });
  form.addEventListener("change", marcarSeleccion);

  /* Botón "Reservar…" de cada experiencia: la deja elegida en el formulario. */
  PBC.irAReserva = function (id) {
    enviada.hidden = true;
    form.hidden = false;
    if (estado.paso !== 1) { irA(1); }
    preseleccionar(id);
    var radio = grupos.experiencia.filter(function (i) { return i.value === id; })[0];
    if (radio) { radio.focus(); }
  };

  PBC.alCambiarIdioma.push(function () {
    limpiarErrores();
    pintarHoras();
    pintarTextos();
    if (estado.paso === 4) { pintarResumen(); }
  });

  fecha.min = PBC.ahora().fecha;
  preseleccionar(PBC.experienciaInicial(PBC.modo).id);
  pintarPersonas();
  pintarTextos();
})();
