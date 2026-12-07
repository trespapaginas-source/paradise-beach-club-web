/* EVENTO — solicitud de cotización que termina en WhatsApp.
   No hay pago en línea ni cotización automática. */
(function () {
  "use strict";
  var PBC = window.PBC, N = PBC.negocio, T = PBC.textos, doc = document;
  var $$ = PBC.$$, esc = PBC.esc, t = PBC.t, ms = PBC.ms, rellenar = PBC.rellenar;

  var form = doc.querySelector("[data-evento]");
  if (!form) { return; }

  var campos = {
    nombre: doc.getElementById("evento-nombre"),
    telefono: doc.getElementById("evento-telefono"),
    tipo: doc.getElementById("evento-tipo"),
    fecha: doc.getElementById("evento-fecha"),
    personas: doc.getElementById("evento-personas"),
    mensaje: doc.getElementById("evento-mensaje"),
    acepto: form.querySelector("input[name='acepto']")
  };
  var enviada = doc.querySelector("[data-evento-enviada]");
  var enlaceEnviada = doc.querySelector("[data-enviada-enlace]");

  /* Opciones de tipo de evento: las que da el cliente y "Otro". */
  campos.tipo.innerHTML = "<option value=''>" + esc(ms("elegirTipo")) + "</option>" +
    N.celebraciones.map(function (c, i) { return "<option value='" + i + "'>" + esc(t(c)) + "</option>"; }).join("") +
    "<option value='otro'>" + esc(ms("otroTipo")) + "</option>";

  /* Cada aviso de error queda ligado a su campo (lectores de pantalla). */
  $$(".campo-error", form).forEach(function (aviso) {
    var campo = aviso.getAttribute("data-error");
    aviso.id = "error-evento-" + campo;
    campos[campo].setAttribute("aria-describedby", aviso.id);
    campos[campo].setAttribute("aria-invalid", "false");
  });

  function marcar(campo, hayError) {
    var aviso = doc.getElementById("error-evento-" + campo);
    if (aviso) { aviso.classList.toggle("visible", hayError); }
    campos[campo].setAttribute("aria-invalid", hayError ? "true" : "false");
    return !hayError;
  }

  function validar() {
    var digitos = campos.telefono.value.replace(/\D/g, "");
    var personas = parseInt(campos.personas.value, 10);
    return [
      marcar("nombre", campos.nombre.value.trim().length < 3),
      marcar("telefono", digitos.length < 7 || digitos.length > 15),
      marcar("tipo", !campos.tipo.value),
      marcar("personas", !(personas >= 1 && personas <= N.capacidad)),
      marcar("acepto", !campos.acepto.checked)
    ].indexOf(false) === -1;
  }

  function enviar(ev) {
    ev.preventDefault();
    if (!validar()) {
      var primero = form.querySelector("[aria-invalid='true']");
      if (primero) { primero.focus(); }
      return;
    }
    /* El mensaje va siempre en español: lo lee el equipo. */
    var M = T.mensajes.es;
    var tipo = campos.tipo.value === "otro" ? M.otroTipo : N.celebraciones[+campos.tipo.value].es;
    var fecha = campos.fecha.value;
    if (fecha) {
      var f = PBC.fechaPartes(fecha);
      fecha = rellenar(M.fechaLarga, { dia: M.dias[f.diaSemana], numero: f.numero, mes: M.meses[f.mes], anio: f.anio });
    }
    var mensaje = [
      "🌴 Hola! Quiero cotizar un evento en Paradise Beach Club",
      "🎉 Tipo de evento: " + tipo,
      "📅 Fecha: " + (fecha || M.sinFecha),
      "👯 Número de personas: " + parseInt(campos.personas.value, 10),
      "📲 Número de contacto: " + campos.telefono.value.trim(),
      "✏️ Nombre: " + campos.nombre.value.trim(),
      "✉️ Mensaje: " + (campos.mensaje.value.trim() || M.sinMensaje)
    ].join("\n");
    var enlace = PBC.enlaceWhatsApp("eventos", mensaje);
    enlaceEnviada.setAttribute("href", enlace);
    form.hidden = true;
    enviada.hidden = false;
    enviada.focus();
    window.open(enlace, "_blank", "noopener");
  }

  Object.keys(campos).forEach(function (campo) {
    var control = campos[campo];
    var suceso = control.tagName === "SELECT" || campo === "acepto" ? "change" : "input";
    control.addEventListener(suceso, function () { marcar(campo, false); });
  });
  form.addEventListener("submit", enviar);

  /* Al cambiar el idioma se renueva la lista de tipos sin perder lo elegido. */
  PBC.alCambiarIdioma.push(function () {
    var elegido = campos.tipo.value;
    campos.tipo.innerHTML = "<option value=''>" + esc(ms("elegirTipo")) + "</option>" +
      N.celebraciones.map(function (c, i) { return "<option value='" + i + "'>" + esc(t(c)) + "</option>"; }).join("") +
      "<option value='otro'>" + esc(ms("otroTipo")) + "</option>";
    campos.tipo.value = elegido;
  });
})();
