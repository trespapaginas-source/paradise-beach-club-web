/* ============================================================
   NÚCLEO — se usa en todas las páginas
   ------------------------------------------------------------
   Modo Día/Noche, idioma, estado en vivo (Abierto o Cerrado),
   menú, Soleil, barra móvil y relleno de datos del negocio.
   ============================================================ */
(function () {
  "use strict";
  var PBC = window.PBC;
  var N = PBC.negocio;
  var T = PBC.textos;
  var H = PBC.horarios;
  var doc = document;
  var root = doc.documentElement;
  var reduceMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  PBC.idioma = root.lang === "en" ? "en" : "es";
  PBC.modo = root.getAttribute("data-modo") === "noche" ? "noche" : "dia";
  PBC.alCambiarModo = [];
  PBC.alCambiarIdioma = [];

  /* ---------- Utilidades ---------- */
  function $$(selector, contexto) {
    return Array.prototype.slice.call((contexto || doc).querySelectorAll(selector));
  }
  function esc(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Texto en el idioma actual de un par { es, en }. */
  function t(par) {
    if (!par) { return ""; }
    return par[PBC.idioma] != null ? par[PBC.idioma] : par.es;
  }
  /* Mensaje en el idioma actual: ms("estado.hasta"). */
  function ms(clave) {
    var partes = clave.split("."), nodo = T.mensajes[PBC.idioma];
    for (var i = 0; i < partes.length; i++) { nodo = nodo[partes[i]]; }
    return nodo;
  }
  function rellenar(plantilla, variables) {
    return String(plantilla).replace(/\{(\w+)\}/g, function (_, k) {
      return variables[k] != null ? variables[k] : "";
    });
  }
  function dinero(valor) {
    return "$" + String(valor).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  function telefono(numero) {
    return "+" + numero.slice(0, 2) + " " + numero.slice(2, 5) + " " + numero.slice(5, 8) + " " + numero.slice(8);
  }
  function hora12(hhmm) { return ms("hora")(hhmm); }
  function rango(de, hasta) { return rellenar(ms("rango"), { de: hora12(de), hasta: hora12(hasta) }); }
  function fechaPartes(iso) {
    var d = new Date(iso + "T12:00:00");
    return {
      diaSemana: d.getDay(),
      numero: d.getDate(),
      mes: d.getMonth(),
      anio: d.getFullYear()
    };
  }
  function fechaLarga(iso) {
    var f = fechaPartes(iso);
    return rellenar(ms("fechaLarga"), { dia: ms("dias")[f.diaSemana], numero: f.numero, mes: ms("meses")[f.mes], anio: f.anio });
  }
  function sumarDias(iso, n) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.toISOString().slice(0, 10);
  }

  /* ---------- WhatsApp, mapa y datos del negocio ---------- */
  function numeroWhatsApp(tipo) {
    return N.whatsapp[tipo === "modo" ? PBC.modo : tipo] || N.whatsapp.dia;
  }
  function enlaceWhatsApp(tipo, texto) {
    return "https://wa.me/" + numeroWhatsApp(tipo) + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }
  function actualizarEnlaces() {
    $$("[data-wa]").forEach(function (a) {
      var tipo = a.getAttribute("data-wa");
      var real = tipo === "modo" ? PBC.modo : tipo;
      a.setAttribute("href", enlaceWhatsApp(tipo, T.whatsapp.es[real]));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
    $$("[data-mapa]").forEach(function (a) { a.setAttribute("href", N.mapa); });
    $$("[data-telefono]").forEach(function (el) { el.textContent = telefono(numeroWhatsApp(el.getAttribute("data-telefono"))); });
  }
  function rellenarDatos() {
    $$("[data-dato]").forEach(function (el) {
      var k = el.getAttribute("data-dato");
      if (k === "direccion") { el.textContent = N.direccion; }
    });
    $$("[data-precio]").forEach(function (el) {
      var valor = N.precios[el.getAttribute("data-precio")];
      if (valor != null) { el.textContent = dinero(valor); }
    });
    $$("[data-texto-dato]").forEach(function (el) {
      var k = el.getAttribute("data-texto-dato");
      if (k === "playa") { el.textContent = t(N.playa); }
      if (k === "playaAviso") { el.textContent = t(N.playa.aviso); }
    });
    $$("[data-horario]").forEach(function (el) {
      var k = el.getAttribute("data-horario");
      if (k === "dia") { el.textContent = rango(H.dia.apertura, H.dia.cierre); }
      if (k === "nocheVS") { el.textContent = rango(H.noche.apertura, H.noche.cierreViernesSabado); }
      if (k === "nocheDF") { el.textContent = rango(H.noche.apertura, H.noche.cierreDomingoFestivo); }
    });
    $$("[data-cierre-especial]").forEach(function (el) {
      /* Solo las fechas: la palabra "Cerrado" ya va en el título de la fila. */
      el.textContent = H.cierresEspeciales.map(function (c) {
        var frase = t(c).replace(/^(Cerrado|Closed)\s+/i, "");
        return frase.charAt(0).toUpperCase() + frase.slice(1);
      }).join(". ");
    });
    $$("[data-redes]").forEach(function (ul) {
      ul.innerHTML = N.redes.map(function (red) {
        return "<li><a href='" + esc(red.enlace) + "' target='_blank' rel='noopener'>" +
          "<svg class='icono icono-sm' aria-hidden='true'><use href='#i-" + red.id + "'/></svg>" +
          "<span>" + esc(red.nombre) + "</span></a></li>";
      }).join("");
    });
    $$("[data-avisos]").forEach(function (ul) {
      ul.innerHTML = N.avisos.map(function (aviso) { return "<li>" + esc(t(aviso)) + "</li>"; }).join("");
    });
    $$("[data-descorche]").forEach(function (el) {
      var filas = N.descorche.filas.map(function (f) {
        return "<tr><td>" + esc(t(f)) + "</td><td>" + dinero(f.precio) + "</td></tr>";
      }).join("");
      el.innerHTML = "<table class='tabla'><thead><tr><th scope='col'>" + esc(ms("descorche").producto) +
        "</th><th scope='col'>" + esc(ms("descorche").precio) + "</th></tr></thead><tbody>" + filas +
        "</tbody></table><p>" + esc(t(N.descorche.condiciones)) + "</p>" +
        "<img class='descorche-original' src='assets/cliente/descorche.webp' alt='Tabla de descorche original' width='807' height='1054' loading='lazy' decoding='async'>";
    });
    var derechos = $$("[data-dato='pieDerechos']");
    if (derechos.length) { derechos[0].textContent = ms("pieDerechos"); }
  }

  /* ---------- Modo Día / Noche ---------- */
  function aplicarModo(modo, animar) {
    var cambia = PBC.modo !== modo;
    PBC.modo = modo;
    if (cambia && animar && !reduceMovimiento) {
      root.classList.add("cambiando-modo");
      window.setTimeout(function () { root.classList.remove("cambiando-modo"); }, 450);
    }
    root.setAttribute("data-modo", modo);
    $$(".opcion-modo").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-modo") === modo));
    });
    $$("img[data-dia]").forEach(function (img) { img.src = img.getAttribute("data-" + modo); });
    actualizarEnlaces();
    var tema = doc.querySelector('meta[name="theme-color"]');
    if (tema) { tema.setAttribute("content", modo === "noche" ? "#086057" : "#FFFFFF"); }
    PBC.alCambiarModo.forEach(function (fn) { fn(modo); });
  }

  /* ---------- Idioma ---------- */
  var tituloEs = doc.title;
  var descripcionEs = (doc.querySelector('meta[name="description"]') || {}).content || "";

  function aplicarIdioma(idioma) {
    PBC.idioma = idioma;
    root.lang = idioma;
    $$(".opcion-idioma").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-idioma") === idioma));
    });
    var dic = T[idioma] || {};

    $$("[data-i18n], [data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html");
      var texto = dic[k];
      if (texto != null) {
        if (!el.hasAttribute("data-es")) { el.setAttribute("data-es", el.innerHTML); }
        el.innerHTML = texto;
      } else if (el.hasAttribute("data-es")) {
        el.innerHTML = el.getAttribute("data-es");
        el.removeAttribute("data-es");
      }
    });
    [["data-i18n-aria", "aria-label"], ["data-i18n-placeholder", "placeholder"]].forEach(function (par) {
      $$("[" + par[0] + "]").forEach(function (el) {
        var k = el.getAttribute(par[0]);
        var texto = dic[k];
        var respaldo = "data-es-" + par[1];
        if (texto != null) {
          if (!el.hasAttribute(respaldo)) { el.setAttribute(respaldo, el.getAttribute(par[1]) || ""); }
          el.setAttribute(par[1], texto);
        } else if (el.hasAttribute(respaldo)) {
          el.setAttribute(par[1], el.getAttribute(respaldo));
          el.removeAttribute(respaldo);
        }
      });
    });
    var llaveTitulo = doc.body.getAttribute("data-titulo") || "__titulo";
    var llaveDescripcion = doc.body.getAttribute("data-descripcion") || "__descripcion";
    doc.title = idioma === "en" ? (dic[llaveTitulo] || tituloEs) : tituloEs;
    var meta = doc.querySelector('meta[name="description"]');
    if (meta) { meta.content = idioma === "en" ? (dic[llaveDescripcion] || descripcionEs) : descripcionEs; }

    actualizarEnlaces();
    rellenarDatos();
    actualizarEstado();
    PBC.alCambiarIdioma.forEach(function (fn) { fn(idioma); });
  }

  /* ---------- Estado en vivo: Abierto o Cerrado ---------- */
  function proximaApertura(ahora) {
    for (var n = 1; n <= 12; n++) {
      var fecha = sumarDias(ahora.fecha, n);
      if (!PBC.cierreEspecial(fecha)) {
        var f = fechaPartes(fecha);
        return { fecha: fecha, cuando: n === 1 ? ms("cuandoManana") : rellenar(ms("cuandoDia"), { dia: ms("dias")[f.diaSemana], numero: f.numero, mes: ms("meses")[f.mes] }) };
      }
    }
    return null;
  }
  function calcularEstado() {
    var a = PBC.ahora();
    var minutos = a.hora * 60 + a.minuto;
    var e = { abierto: false, tipo: "cerrado" };
    var cierre = PBC.cierreEspecial(a.fecha);
    if (cierre) { e.tipo = "especial"; e.siguiente = proximaApertura(a); return e; }
    if (minutos >= PBC.minutos(H.dia.apertura) && minutos < PBC.minutos(H.dia.cierre)) {
      e.abierto = true; e.tipo = "dia"; e.hasta = H.dia.cierre; return e;
    }
    if (PBC.tieneNoche(a.fecha)) {
      var cierreNoche = PBC.cierreNoche(a.fecha);
      if (minutos >= PBC.minutos(H.noche.apertura) && minutos < PBC.minutos(cierreNoche)) {
        e.abierto = true; e.tipo = "noche"; e.hasta = cierreNoche; return e;
      }
    }
    if (minutos < PBC.minutos(H.dia.apertura)) { e.hoy = true; } else { e.siguiente = proximaApertura(a); e.sinNoche = !PBC.tieneNoche(a.fecha); }
    return e;
  }
  function textosEstado(e) {
    var E = ms("estado");
    if (e.tipo === "especial") { return { titulo: E.especial, detalle: e.siguiente ? rellenar(E.abre, { cuando: e.siguiente.cuando, hora: hora12(H.dia.apertura) }) : "" }; }
    if (e.abierto && e.tipo === "noche") { return { titulo: E.abierto, detalle: rellenar(E.noche, { hora: hora12(e.hasta) }) }; }
    if (e.abierto) { return { titulo: E.abierto, detalle: rellenar(E.hasta, { hora: hora12(e.hasta) }) }; }
    if (e.hoy) { return { titulo: E.cerrado, detalle: rellenar(E.abreHoy, { hora: hora12(H.dia.apertura) }) }; }
    var plantilla = e.sinNoche ? E.sinNoche : E.abre;
    return { titulo: E.cerrado, detalle: e.siguiente ? rellenar(plantilla, { cuando: e.siguiente.cuando, hora: hora12(H.dia.apertura) }) : "" };
  }
  function actualizarEstado() {
    var marcados = $$("[data-estado]");
    if (!marcados.length) { return; }
    var e = calcularEstado();
    var texto = textosEstado(e);
    marcados.forEach(function (el) {
      var fuerte = el.querySelector("[data-estado-texto]");
      var resto = el.querySelector("[data-estado-detalle]");
      if (fuerte) { fuerte.textContent = texto.titulo; }
      if (resto) { resto.textContent = texto.detalle; }
      el.classList.toggle("cerrado", !e.abierto);
    });
  }

  /* ---------- Menú del celular ---------- */
  var botonMenu = doc.querySelector(".boton-menu");
  var menuAbierto = false;
  function abrirMenu(abierto) {
    menuAbierto = abierto;
    root.classList.toggle("menu-abierto", abierto);
    if (botonMenu) {
      botonMenu.setAttribute("aria-expanded", String(abierto));
      botonMenu.setAttribute("aria-label", ms(abierto ? "menu.cerrar" : "menu.abrir"));
    }
  }
  function alCambiarTamano() {
    if (window.innerWidth >= 900 && menuAbierto) { abrirMenu(false); }
  }

  /* ---------- Soleil ---------- */
  var soleilBoton = doc.querySelector("[data-soleil-abrir]");
  var soleilPanel = doc.getElementById("soleil-panel");
  var soleilAbierto = false;
  function abrirSoleil(abierto) {
    soleilAbierto = abierto;
    if (!soleilPanel || !soleilBoton) { return; }
    soleilPanel.hidden = !abierto;
    soleilBoton.setAttribute("aria-expanded", String(abierto));
    if (abierto) { var primero = soleilPanel.querySelector("a, button:not(.soleil-cerrar)"); if (primero) { primero.focus(); } }
  }

  /* ---------- Arranque ---------- */
  function iniciar() {
    if (PBC.config.revision) { root.classList.add("revision"); }

    $$(".opcion-modo").forEach(function (b) {
      b.addEventListener("click", function () {
        var modo = b.getAttribute("data-modo");
        if (modo === PBC.modo) { return; }
        PBC.almacen.guardar("pbc.modo", modo);
        aplicarModo(modo, true);
      });
    });
    $$(".opcion-idioma").forEach(function (b) {
      b.addEventListener("click", function () {
        var idioma = b.getAttribute("data-idioma");
        if (idioma === PBC.idioma) { return; }
        PBC.almacen.guardar("pbc.idioma", idioma);
        aplicarIdioma(idioma);
      });
    });

    if (botonMenu) {
      botonMenu.addEventListener("click", function () { abrirMenu(!menuAbierto); });
      $$(".navegacion a").forEach(function (a) { a.addEventListener("click", function () { abrirMenu(false); }); });
    }
    window.addEventListener("resize", alCambiarTamano);
    doc.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape") { return; }
      if (soleilAbierto) { abrirSoleil(false); if (soleilBoton) { soleilBoton.focus(); } }
      else if (menuAbierto) { abrirMenu(false); if (botonMenu) { botonMenu.focus(); } }
    });
    doc.addEventListener("click", function (ev) {
      if (soleilAbierto && !ev.target.closest(".soleil")) { abrirSoleil(false); }
    });

    if (soleilBoton && soleilPanel) {
      soleilBoton.addEventListener("click", function () { abrirSoleil(!soleilAbierto); });
      $$("a", soleilPanel).forEach(function (a) { a.addEventListener("click", function () { abrirSoleil(false); }); });
      var cerrarSoleil = soleilPanel.querySelector("[data-soleil-cerrar]");
      if (cerrarSoleil) { cerrarSoleil.addEventListener("click", function () { abrirSoleil(false); soleilBoton.focus(); }); }
    }

    /* Mapa: se carga solo cuando el visitante lo pide. */
    $$("[data-ver-mapa]").forEach(function (b) {
      b.addEventListener("click", function () {
        var marco = doc.querySelector("[data-mapa-marco]");
        if (!marco) { return; }
        if (!marco.hidden) { marco.hidden = true; marco.innerHTML = ""; b.setAttribute("aria-expanded", "false"); return; }
        marco.innerHTML = "<iframe src='" + esc(N.mapaEmbebido) + "' title='" + esc(ms("mapa")) + "' loading='lazy' allowfullscreen referrerpolicy='no-referrer-when-downgrade'></iframe>";
        marco.hidden = false;
        b.setAttribute("aria-expanded", "true");
      });
    });
    $$("[data-ver-mapa]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });

    aplicarModo(PBC.modo, false);
    aplicarIdioma(PBC.idioma);
    actualizarEstado();
    window.setInterval(actualizarEstado, 60000);
  }

  /* Funciones que usan las páginas. */
  PBC.$$ = $$;
  PBC.esc = esc;
  PBC.t = t;
  PBC.ms = ms;
  PBC.rellenar = rellenar;
  PBC.dinero = dinero;
  PBC.telefono = telefono;
  PBC.hora12 = hora12;
  PBC.rango = rango;
  PBC.fechaLarga = fechaLarga;
  PBC.fechaPartes = fechaPartes;
  PBC.sumarDias = sumarDias;
  PBC.numeroWhatsApp = numeroWhatsApp;
  PBC.enlaceWhatsApp = enlaceWhatsApp;
  PBC.actualizarEstado = actualizarEstado;
  PBC.calcularEstado = calcularEstado;

  iniciar();
})();
