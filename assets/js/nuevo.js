/* DISEÑO NUEVO — cabecera, menú lateral, portada y experiencias.
   El núcleo (modo Día/Noche, idioma, estado en vivo, Soleil, WhatsApp) sigue
   siendo aplicacion.js; la reserva, la galería y las preguntas también se
   reutilizan tal cual. Aquí solo va lo que cambia de diseño. */
(function () {
  "use strict";
  var PBC = window.PBC, N = PBC.negocio, doc = document;
  var $$ = PBC.$$, esc = PBC.esc, t = PBC.t, ms = PBC.ms, rellenar = PBC.rellenar, dinero = PBC.dinero;

  /* Lo que reserva.js espera de inicio.js */
  function porId(lista, id) {
    for (var i = 0; i < lista.length; i++) { if (lista[i].id === id) { return lista[i]; } }
    return null;
  }
  PBC.porId = porId;
  PBC.experienciaInicial = function (modo) {
    return porId(N.experiencias, modo === "noche" ? "pasanoche" : "pasadia") || N.experiencias[0];
  };

  /* ---------- Cabecera: transparente sobre la portada, sólida al bajar ---------- */
  var cabecera = doc.querySelector(".cabecera");
  var portada = doc.querySelector(".portada");
  if (cabecera && portada) {
    var alBajar = function () { cabecera.classList.toggle("solida", window.scrollY > 8); };
    alBajar();
    window.addEventListener("scroll", alBajar, { passive: true });
  }

  /* ---------- Menú lateral ---------- */
  var boton = doc.querySelector(".cabecera-menu");
  var cajon = doc.getElementById("cajon");
  var velo = doc.querySelector("[data-velo]");
  if (boton && cajon && velo) {
    var abrir = function () {
      cajon.hidden = false; velo.hidden = false;
      boton.setAttribute("aria-expanded", "true");
      doc.body.style.overflow = "hidden";
      cajon.querySelector(".cajon-cerrar").focus();
    };
    var cerrar = function (devolverFoco) {
      cajon.hidden = true; velo.hidden = true;
      boton.setAttribute("aria-expanded", "false");
      doc.body.style.overflow = "";
      if (devolverFoco !== false) { boton.focus(); }
    };
    boton.addEventListener("click", abrir);
    velo.addEventListener("click", function () { cerrar(); });
    cajon.addEventListener("click", function (ev) {
      var cierra = ev.target.closest("[data-cerrar]");
      if (cierra) { cerrar(cierra.tagName !== "A"); }
    });
    doc.addEventListener("keydown", function (ev) {
      if (cajon.hidden) { return; }
      if (ev.key === "Escape") { cerrar(); return; }
      if (ev.key !== "Tab") { return; }
      /* El foco se queda dentro del menú mientras está abierto. */
      var enfocables = $$("a[href], button:not([disabled])", cajon);
      var primero = enfocables[0], ultimo = enfocables[enfocables.length - 1];
      if (ev.shiftKey && doc.activeElement === primero) { ev.preventDefault(); ultimo.focus(); }
      else if (!ev.shiftKey && doc.activeElement === ultimo) { ev.preventDefault(); primero.focus(); }
    });
  }

  /* ---------- Portada: fondo según el modo y el ancho ---------- */
  var fondo = doc.getElementById("portada-fondo");
  var fuente = doc.getElementById("portada-fuente");
  if (portada && fondo && fuente) {
    var textos = {
      dia: {
        ancha: { es: "Sofás frente al mar, letrero de Paradise, brindis de margaritas y un plato de comida", en: "Sofas by the sea, the Paradise sign, a toast with margaritas and a plate of food" },
        angosta: { es: "La playa y el mar frente a Paradise, con un techo de palma y plantas de uva de mar", en: "The beach and the sea in front of Paradise, with a palm roof and sea grape plants" }
      },
      noche: {
        ancha: { es: "Sofás bajo las luces al anochecer, letrero del bar de Paradise, margaritas en la barra y mesas con flores", en: "Sofas under the lights at dusk, the Paradise bar sign, margaritas at the bar and tables with flowers" },
        angosta: { es: "Sofás y mesa de madera frente al mar al atardecer", en: "Sofas and a wooden table by the sea at sunset" }
      }
    };
    var ancha = window.matchMedia("(min-width: 900px)");
    var aviso = null;

    var ponerFondo = function () {
      var modo = PBC.modo;
      fuente.srcset = fuente.getAttribute("data-" + modo + "-set");
      fondo.srcset = fondo.getAttribute("data-" + modo + "-angosta-set");
      fondo.src = fondo.getAttribute("data-" + modo + "-angosta-src");
      fondo.alt = t(textos[modo][ancha.matches ? "ancha" : "angosta"]);
    };

    /* El video llega unos segundos después, solo en celular y sin ahorro de datos.
       Si falla, queda la foto. */
    var programarVideo = function () {
      window.clearTimeout(aviso);
      var origen = portada.getAttribute("data-video");
      var viejo = portada.querySelector("video");
      if (viejo && !ancha.matches && PBC.modo === "noche") { return; }
      if (viejo) { viejo.pause(); viejo.remove(); }
      /* De día se queda la foto de la playa; el video solo acompaña a la noche. */
      if (!origen || ancha.matches || PBC.modo !== "noche" || (navigator.connection && navigator.connection.saveData)) { return; }
      aviso = window.setTimeout(function () {
        var v = doc.createElement("video");
        v.className = "portada-video";
        v.src = origen;
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.setAttribute("playsinline", "");
        v.setAttribute("aria-hidden", "true");
        v.addEventListener("playing", function () { v.classList.add("visible"); });
        v.addEventListener("error", function () { v.remove(); });
        portada.appendChild(v);
        var intento = v.play();
        if (intento && intento.catch) { intento.catch(function () { v.remove(); }); }
      }, 2500);
    };

    ponerFondo();
    programarVideo();
    PBC.alCambiarModo.push(ponerFondo, programarVideo);
    PBC.alCambiarIdioma.push(ponerFondo);
    var alCambiarAncho = function () { ponerFondo(); programarVideo(); };
    if (ancha.addEventListener) { ancha.addEventListener("change", alCambiarAncho); }
  }

  /* ---------- Experiencias: tres tarjetas iguales y una ventana con el detalle ---------- */
  /* La mejor foto para cada una: sofás frente al mar de día (pasadía), una mesa
     con flores frente al mar al atardecer (cena del pasanoche) y las margaritas
     en la barra de noche (All You Can Drink). La tarjeta no lleva precio: cuenta
     qué es y cuándo se puede ir; lo demás está en la ventana «Qué incluye». */
  var FOTOS = {
    pasadia: {
      src: "assets/fotos/foto-sofas-dia-640.webp",
      set: "assets/fotos/foto-sofas-dia-640.webp 640w, assets/fotos/foto-sofas-dia-1200.webp 1200w",
      ancho: 1200, alto: 1600, foco: "50% 45%", focoVentana: "50% 50%",
      alt: { es: "Sofás y sombrillas frente al mar, de día", en: "Sofas and umbrellas by the sea, by day" },
      cuando: { es: "Todos los días, de día.", en: "Every day, during the day." }
    },
    pasanoche: {
      src: "assets/fotos/foto-4380-640.webp",
      set: "assets/fotos/foto-4380-640.webp 640w, assets/fotos/foto-4380-1280.webp 1280w",
      ancho: 1280, alto: 2276, foco: "50% 58%", focoVentana: "50% 62%",
      alt: { es: "Mesa con un arreglo de flores frente al mar, al atardecer", en: "Table with a flower arrangement by the sea, at sunset" },
      cuando: { es: "Viernes, sábado, domingos y festivos, de noche.", en: "Friday, Saturday, Sundays and holidays, at night." }
    },
    aycd: {
      src: "assets/carta/carta-margaritas-noche-640.webp",
      set: "assets/carta/carta-margaritas-noche-640.webp 640w, assets/carta/carta-margaritas-noche-1280.webp 1072w",
      ancho: 1072, alto: 1383, foco: "50% 88%", focoVentana: "50% 85%",
      alt: { es: "Margaritas en la barra, de noche", en: "Margaritas at the bar, at night" },
      cuando: { es: "Viernes, sábado, domingos y festivos, de noche.", en: "Friday, Saturday, Sundays and holidays, at night." }
    }
  };

  var cont = doc.querySelector("[data-experiencias]");
  if (cont) {
    var ficha = null, fichaActual = null;

    var pintarTarjetas = function () {
      var E = ms("exp");
      cont.className = "exp-grilla";
      cont.innerHTML = N.experiencias.map(function (e) {
        var f = FOTOS[e.id];
        return "<article class='exp-tarjeta' aria-labelledby='exp-" + e.id + "'>" +
          "<div class='exp-tarjeta-media'><img src='" + f.src + "' srcset='" + f.set + "' sizes='(min-width: 768px) 33vw, 100vw'" +
            " style='object-position:" + f.foco + "' width='" + f.ancho + "' height='" + f.alto + "'" +
            " alt='" + esc(t(f.alt)) + "' loading='lazy' decoding='async'></div>" +
          "<div class='exp-tarjeta-cuerpo'>" +
            "<h3 id='exp-" + e.id + "'>" + esc(t(e.nombre)) + "</h3>" +
            "<p>" + esc(t(e.resumen)) + "</p>" +
            "<p class='exp-tarjeta-dato'>" + esc(t(f.cuando)) + "</p>" +
            "<button class='boton boton-oscuro' type='button' data-exp-abrir='" + e.id + "' aria-haspopup='dialog'>" + esc(E.incluye) + "</button>" +
          "</div>" +
        "</article>";
      }).join("");
    };

    /* La ventana se crea una sola vez y se rellena con la experiencia elegida. */
    var crearFicha = function () {
      ficha = doc.createElement("dialog");
      ficha.className = "ficha";
      ficha.setAttribute("aria-labelledby", "ficha-titulo");
      ficha.innerHTML =
        "<button class='ficha-cerrar' type='button' data-ficha-cerrar><svg class='icono' aria-hidden='true'><use href='#i-cerrar'/></svg></button>" +
        "<div class='ficha-desplazar' data-ficha-desplazar>" +
          "<div class='ficha-media'><img data-ficha-foto alt='' decoding='async'></div>" +
          "<h3 class='ficha-titulo' id='ficha-titulo' data-ficha-titulo></h3>" +
          "<div class='ficha-cuerpo'>" +
            "<section><h4 data-ficha-incluye-titulo></h4><ul data-ficha-incluye></ul><div class='ficha-notas' data-ficha-notas></div></section>" +
            "<section><h4 data-ficha-precio-titulo></h4><p class='ficha-precio' data-ficha-precio></p>" +
              "<h4 class='ficha-horario-titulo' data-ficha-horario-titulo></h4><p data-ficha-horario></p></section>" +
          "</div>" +
        "</div>" +
        "<div class='ficha-pie'><a class='boton boton-primario' data-ficha-reservar target='_blank' rel='noopener'></a></div>";
      doc.body.appendChild(ficha);

      ficha.addEventListener("click", function (ev) {
        /* Un clic en la sombra de fuera o en la X cierra. */
        if (ev.target === ficha || ev.target.closest("[data-ficha-cerrar]")) { ficha.close(); }
      });
      ficha.addEventListener("close", function () {
        doc.body.style.overflow = "";
        var origen = fichaActual && cont.querySelector("[data-exp-abrir='" + fichaActual + "']");
        fichaActual = null;
        if (origen) { origen.focus(); }
      });
    };

    var llenarFicha = function (id) {
      var e = porId(N.experiencias, id), f = FOTOS[id], E = ms("exp");
      var q = function (nombre) { return ficha.querySelector("[data-ficha-" + nombre + "]"); };
      var foto = q("foto");
      foto.src = f.src;
      foto.srcset = f.set;
      foto.sizes = "(min-width: 960px) 920px, 100vw";
      foto.style.objectPosition = f.focoVentana;
      foto.alt = t(f.alt);
      q("titulo").textContent = t(e.nombre);
      q("incluye-titulo").textContent = E.incluye;
      q("horario-titulo").textContent = E.horario;
      q("precio-titulo").textContent = t({ es: "Precio", en: "Price" });
      q("precio").innerHTML = "<strong>" + esc(dinero(e.precioCOP)) + "</strong> COP <span>" + e.precioUSD + " USD</span>";
      q("incluye").innerHTML = e.incluye.map(function (i) { return "<li>" + esc(t(i)) + "</li>"; }).join("");
      var notas = [];
      if (e.nota) { notas.push(t(e.nota)); }
      if (e.noIncluye) { notas.push(t(e.noIncluye)); }
      if (e.condiciones) { notas.push(E.condiciones + ": " + t(e.condiciones)); }
      q("notas").innerHTML = notas.map(function (n) { return "<p>" + esc(n) + "</p>"; }).join("");
      q("horario").textContent = t(e.horario);
      /* Reservar abre WhatsApp en el acto, con el número del servicio y la experiencia ya escrita.
         El mensaje va en español porque lo lee el equipo. */
      var mensaje = N.plantillaReserva.split("\n").slice(0, 2).join("\n").replace("{experiencia}", e.nombre.es);
      var reservar = q("reservar");
      reservar.textContent = rellenar(E.reservar, { corto: t(e.corto) });
      reservar.href = PBC.enlaceWhatsApp(e.servicio, mensaje);
      ficha.querySelector("[data-ficha-cerrar]").setAttribute("aria-label", t({ es: "Cerrar", en: "Close" }));
    };

    cont.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-exp-abrir]");
      if (!b) { return; }
      if (!ficha) { crearFicha(); }
      fichaActual = b.getAttribute("data-exp-abrir");
      llenarFicha(fichaActual);
      ficha.querySelector("[data-ficha-desplazar]").scrollTop = 0;
      doc.body.style.overflow = "hidden";
      ficha.showModal();
      ficha.focus();
    });

    PBC.alCambiarIdioma.push(function () {
      pintarTarjetas();
      if (ficha && fichaActual) { llenarFicha(fichaActual); }
    });
    pintarTarjetas();
  }

  /* ---------- Texto alternativo de las fotos en inglés y lista de celebraciones ---------- */
  function traducirFotos() {
    $$("img[data-alt-en]").forEach(function (img) {
      if (!img.hasAttribute("data-alt-es")) { img.setAttribute("data-alt-es", img.getAttribute("alt") || ""); }
      img.alt = PBC.idioma === "en" ? img.getAttribute("data-alt-en") : img.getAttribute("data-alt-es");
    });
  }
  function pintarCelebraciones() {
    $$("[data-celebraciones-lista]").forEach(function (ul) {
      ul.innerHTML = N.celebraciones.map(function (c) { return "<li>" + esc(t(c)) + "</li>"; }).join("");
    });
  }
  PBC.alCambiarIdioma.push(traducirFotos, pintarCelebraciones);
  traducirFotos();
  pintarCelebraciones();
})();
