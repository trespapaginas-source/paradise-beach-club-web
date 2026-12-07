/* GALERÍA — mosaico de "El ambiente" y visor ampliado */
(function () {
  "use strict";
  var PBC = window.PBC, doc = document;
  var $$ = PBC.$$, esc = PBC.esc, t = PBC.t, ms = PBC.ms, rellenar = PBC.rellenar;
  var datos = PBC.galeria || [];

  function miniatura(item) {
    return item.tipo === "video" ? "assets/posters/poster-" + item.archivo + ".webp" : "assets/fotos/foto-" + item.archivo + "-640.webp";
  }
  function ampliada(item) {
    if (item.tipo === "video") { return "assets/videos/video-" + item.archivo + "-720.mp4"; }
    return "assets/fotos/foto-" + item.archivo + (item.archivo.indexOf("menu-") === -1 ? "-1920" : "-1280") + ".webp";
  }

  var mosaico = doc.querySelector("[data-mosaico]");
  if (mosaico) {
    mosaico.innerHTML = datos.map(function (item, i) {
      var estilo = item.foco ? " style='object-position:" + item.foco + "'" : "";
      var imagen = "<img src='" + miniatura(item) + "' alt='' width='720' height='1280' loading='lazy' decoding='async'" + estilo + ">";
      if (item.tipo === "foto") {
        imagen = "<img src='" + miniatura(item) + "' srcset='" + miniatura(item) + " 640w, assets/fotos/foto-" + item.archivo +
          "-1280.webp 1280w' sizes='" + (item.grande ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1100px) 25vw, 50vw") +
          "' alt='' width='1280' height='2276' loading='lazy' decoding='async'" + estilo + ">";
      }
      return "<button class='mosaico-tile" + (item.grande ? " mosaico-tile-grande" : "") + "' type='button' data-indice='" + i +
        "' aria-label='" + esc(rellenar(ms("ampliar"), { pie: t(item.pie) })) + "'>" + imagen +
        "</button>";
    }).join("");
    abrirAlLlegar(mosaico);
  }

  /* Las fotos se abren una tras otra la primera vez que el mosaico entra en pantalla.
     Al terminar se quitan las clases, para que el foco del teclado no quede recortado. */
  function abrirAlLlegar(caja) {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
    var fichas = caja.children;
    for (var i = 0; i < fichas.length; i++) { fichas[i].style.setProperty("--orden", i); }
    caja.classList.add("mosaico-espera");
    var vigia = new IntersectionObserver(function (entradas) {
      if (!entradas[0].isIntersecting) { return; }
      vigia.disconnect();
      caja.classList.add("mosaico-visto");
      window.setTimeout(function () {
        caja.classList.remove("mosaico-espera", "mosaico-visto");
      }, 1500 + fichas.length * 120 + 100);
    }, { threshold: 0.2 });
    vigia.observe(caja);
  }

  /* ---------- Visor ---------- */
  var visor = doc.querySelector("[data-luz-dialog]");
  if (!visor) { return; }
  var medio = visor.querySelector("[data-luz-medio]");
  var pie = visor.querySelector("[data-luz-pie]");
  var anterior = visor.querySelector("[data-luz-anterior]");
  var siguiente = visor.querySelector("[data-luz-siguiente]");
  var elementos = [], indice = 0;

  function pintar() {
    var item = elementos[indice];
    medio.innerHTML = item.tipo === "video"
      ? "<video src='" + ampliada(item) + "' poster='" + miniatura(item) + "' controls autoplay muted loop playsinline preload='metadata'></video>"
      : "<img src='" + ampliada(item) + "' alt='" + esc(t(item.pie)) + "' decoding='async'>";
    pie.textContent = t(item.pie);
  }
  function abrir(lista, i) {
    elementos = lista;
    indice = i;
    anterior.hidden = lista.length < 2;
    siguiente.hidden = lista.length < 2;
    pintar();
    if (!visor.open) { visor.showModal(); }
  }
  function mover(delta) {
    indice = (indice + delta + elementos.length) % elementos.length;
    pintar();
  }

  /* El nombre de cada pieza va en su botón para los lectores de pantalla. */
  function nombrarBotones() {
    $$("[data-luz]").forEach(function (b) {
      b.setAttribute("aria-label", rellenar(ms("ampliar"), { pie: t({ es: b.getAttribute("data-luz-es") || "", en: b.getAttribute("data-luz-en") || "" }) }));
    });
  }
  PBC.alCambiarIdioma.push(nombrarBotones);
  nombrarBotones();
  if (mosaico) {
    mosaico.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-indice]");
      if (b) { abrir(datos, +b.getAttribute("data-indice")); }
    });
  }
  /* Botones sueltos que abren un video en el visor. */
  $$("[data-luz]").forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.getAttribute("data-luz").replace("video-", "");
      abrir([{ tipo: "video", archivo: id, pie: { es: b.getAttribute("data-luz-es") || "", en: b.getAttribute("data-luz-en") || "" } }], 0);
    });
  });
  visor.querySelector("[data-luz-cerrar]").addEventListener("click", function () { visor.close(); });
  anterior.addEventListener("click", function () { mover(-1); });
  siguiente.addEventListener("click", function () { mover(1); });
  /* Clic fuera de la imagen, tecla Esc o flechas del teclado. */
  visor.addEventListener("click", function (ev) { if (ev.target === visor) { visor.close(); } });
  visor.addEventListener("keydown", function (ev) {
    if (ev.target.tagName === "VIDEO") { return; }
    if (ev.key === "ArrowLeft") { mover(-1); }
    if (ev.key === "ArrowRight") { mover(1); }
  });
  visor.addEventListener("close", function () { medio.innerHTML = ""; pie.textContent = ""; });
})();
