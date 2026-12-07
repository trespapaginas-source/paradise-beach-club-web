/* INICIO — portada y experiencias */
(function () {
  "use strict";
  var PBC = window.PBC, N = PBC.negocio, doc = document;
  var $$ = PBC.$$, esc = PBC.esc, t = PBC.t, ms = PBC.ms, rellenar = PBC.rellenar, dinero = PBC.dinero;

  function porId(lista, id) {
    for (var i = 0; i < lista.length; i++) { if (lista[i].id === id) { return lista[i]; } }
    return null;
  }
  PBC.porId = porId;
  PBC.experienciaInicial = function (modo) {
    return porId(N.experiencias, modo === "noche" ? "pasanoche" : "pasadia") || N.experiencias[0];
  };

  /* ---------- Portada: fondo según el modo y el ancho ---------- */
  var portada = doc.querySelector(".portada");
  var fondo = doc.getElementById("portada-fondo");
  var cabecera = doc.querySelector(".cabecera");
  if (portada && fondo && cabecera) {
    /* Texto alternativo del fondo: la imagen ancha o la foto de celular, en cada modo. */
    var textos = {
      dia: {
        ancha: { es: "Sofás frente al mar, letrero de Paradise, brindis de margaritas y un plato de comida", en: "Sofas by the sea, the Paradise sign, a toast with margaritas and a plate of food" },
        angosta: { es: "Entrada de Paradise Beach Club, con el letrero de madera y el mar al fondo", en: "Entrance of Paradise Beach Club, with the wooden sign and the sea behind" }
      },
      noche: {
        ancha: { es: "Sofás bajo las luces al anochecer, letrero del bar de Paradise, margaritas en la barra y mesas con flores", en: "Sofas under the lights at dusk, the Paradise bar sign, margaritas at the bar and tables with flowers" },
        angosta: { es: "Sofás y mesa de madera frente al mar al atardecer", en: "Sofas and a wooden table by the sea at sunset" }
      }
    };
    /* En pantallas anchas se usa la imagen horizontal; en celular y tablet, una foto vertical. */
    var ancha = window.matchMedia("(min-width: 900px)");
    var aviso = null;

    function ponerFondo() {
      var modo = PBC.modo, forma = ancha.matches ? "ancha" : "angosta";
      fondo.alt = t(textos[modo][forma]);
      fondo.srcset = fondo.getAttribute("data-" + modo + "-" + forma + "-set");
      fondo.src = fondo.getAttribute("data-" + modo + "-" + forma + "-src");
    }

    /* El video llega unos segundos después, el mismo de día y de noche. Si falla, queda la foto. */
    function programarVideo() {
      window.clearTimeout(aviso);
      var fuente = portada.getAttribute("data-video-" + PBC.modo);
      var viejo = portada.querySelector("video");
      /* Al cambiar de modo en celular el archivo es el mismo: el video sigue, sin reiniciarse. */
      if (viejo && fuente && viejo.getAttribute("src") === fuente && !ancha.matches) { return; }
      if (viejo) { viejo.pause(); viejo.remove(); }
      if (!fuente || ancha.matches || (navigator.connection && navigator.connection.saveData)) { return; }
      aviso = window.setTimeout(function () {
        var v = doc.createElement("video");
        v.className = "portada-video";
        v.src = fuente;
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
    }

    /* Deja la cabecera transparente solo con la página arriba del todo: al bajar,
       el texto que pasa por debajo se encimaría. */
    function sobrePortada() {
      doc.documentElement.classList.toggle("sobre-portada", window.scrollY < 8);
    }

    ponerFondo();
    programarVideo();
    sobrePortada();
    PBC.alCambiarModo.push(function () { ponerFondo(); programarVideo(); });
    PBC.alCambiarIdioma.push(ponerFondo);
    if (ancha.addEventListener) {
      ancha.addEventListener("change", function () { ponerFondo(); programarVideo(); });
    }
    window.addEventListener("scroll", sobrePortada, { passive: true });
    window.addEventListener("resize", sobrePortada);
  }

  /* ---------- Experiencias: un bloque editorial por experiencia ---------- */
  var cont = doc.querySelector("[data-experiencias]");
  if (cont) {
    function pintarExperiencias() {
      var E = ms("exp");
      cont.innerHTML = N.experiencias.map(function (e) {
        var abierto = cont.querySelector("[data-exp='" + e.id + "'][open]") !== null;
        var notas = [];
        if (e.nota) { notas.push(t(e.nota)); }
        if (e.noIncluye) { notas.push(t(e.noIncluye)); }
        if (e.condiciones) { notas.push(E.condiciones + ": " + t(e.condiciones)); }
        return "<article class='experiencia' aria-labelledby='exp-" + e.id + "'>" +
          "<div class='experiencia-media'><img src='" + e.imagen + "'" +
            (e.imagenSrcset ? " srcset='" + e.imagenSrcset + "' sizes='(min-width: 900px) 56vw, 100vw'" : "") +
            (e.foco ? " style='object-position:" + e.foco + "'" : "") +
            (e.ancho ? " width='" + e.ancho + "' height='" + e.alto + "'" : "") +
            " alt='" + esc(t(e.alt)) + "' loading='lazy' decoding='async'></div>" +
          "<div class='experiencia-cuerpo'>" +
            "<h3 id='exp-" + e.id + "'>" + esc(t(e.nombre)) + "</h3>" +
            "<p class='experiencia-precio'><strong>" + dinero(e.precioCOP) + "</strong><span>COP</span><span>" + e.precioUSD + " USD</span></p>" +
            "<p class='experiencia-resumen'>" + esc(t(e.resumen)) + "</p>" +
            "<p class='experiencia-horario'>" + esc(t(e.horario)) + "</p>" +
            "<details class='desplegable' data-exp='" + e.id + "'" + (abierto ? " open" : "") + "><summary>" + esc(E.incluye) + "</summary>" +
              "<div class='experiencia-incluye'><ul>" +
                e.incluye.map(function (i) { return "<li>" + esc(t(i)) + "</li>"; }).join("") + "</ul>" +
                (notas.length ? "<div class='experiencia-notas'>" + notas.map(function (n) { return "<p>" + esc(n) + "</p>"; }).join("") + "</div>" : "") +
              "</div></details>" +
            "<button class='btn btn-primario' type='button' data-reservar-experiencia='" + e.id + "'>" +
              esc(rellenar(E.reservar, { corto: t(e.corto) })) + "</button>" +
          "</div>" +
        "</article>";
      }).join("");
    }
    cont.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-reservar-experiencia]");
      if (b && PBC.irAReserva) { PBC.irAReserva(b.getAttribute("data-reservar-experiencia")); }
    });
    PBC.alCambiarIdioma.push(pintarExperiencias);
    pintarExperiencias();
  }
})();
