/* CARTA EN PDF — muestra el PDF del cliente dentro de la página, una página tras otra.
   Usa PDF.js (Mozilla), guardado en assets/vendor/pdfjs, para que funcione igual en
   celular y en computador sin sacar al visitante de la página. Solo dibuja las
   páginas que están cerca de la pantalla y suelta las que quedan lejos. */
(function () {
  "use strict";
  var PBC = window.PBC, doc = document, t = PBC.t;
  var visor = doc.querySelector("[data-visor-carta]");
  if (!visor) { return; }

  var base = doc.currentScript ? doc.currentScript.src : window.location.href;
  var ruta = visor.getAttribute("data-pdf");
  var cont = visor.querySelector("[data-visor-paginas]");
  var estado = visor.querySelector("[data-visor-estado]");
  var T = {
    pagina: { es: "Carta de Paradise Beach Club, página {n} de {total}", en: "Paradise Beach Club menu, page {n} of {total}" },
    error: { es: "No pudimos mostrar la carta en esta página. Ábrela aquí:", en: "We could not show the menu on this page. Open it here:" },
    abrir: { es: "Abrir la carta en PDF", en: "Open the menu as a PDF" }
  };

  var pdf = null, paginas = [], observador = null, anchoVisto = 0, fallo = false;

  function etiqueta(p) {
    return t(T.pagina).replace("{n}", p.num).replace("{total}", paginas.length);
  }

  function mostrarError() {
    if (fallo) { return; }
    fallo = true;
    estado.removeAttribute("data-i18n");
    estado.innerHTML = "";
    estado.appendChild(doc.createTextNode(t(T.error) + " "));
    var a = doc.createElement("a");
    a.href = ruta;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = t(T.abrir);
    estado.appendChild(a);
  }

  function pintar(p) {
    if (p.hecha || p.pintando || !pdf) { return; }
    p.pintando = true;
    pdf.getPage(p.num).then(function (pagina) {
      var base1 = pagina.getViewport({ scale: 1 });
      var ancho = p.caja.clientWidth || cont.clientWidth;
      /* Más resolución que la pantalla para que se lea al ampliar con los dedos. */
      var nitidez = Math.min(Math.max(window.devicePixelRatio || 1, 2), 2.5);
      var vp = pagina.getViewport({ scale: (ancho / base1.width) * nitidez });
      p.canvas.width = Math.floor(vp.width);
      p.canvas.height = Math.floor(vp.height);
      p.tarea = pagina.render({ canvas: p.canvas, viewport: vp });
      return p.tarea.promise;
    }).then(function () {
      p.hecha = true;
      p.pintando = false;
      if (estado.hasAttribute("data-i18n")) { estado.removeAttribute("data-i18n"); estado.textContent = ""; }
    }).catch(function (e) {
      p.pintando = false;
      if (e && e.name === "RenderingCancelledException") { return; }
      mostrarError();
    });
  }

  function soltar(p) {
    if (p.tarea) { p.tarea.cancel(); p.tarea = null; }
    p.canvas.width = 0;
    p.canvas.height = 0;
    p.hecha = false;
    p.pintando = false;
  }

  function observar() {
    if (observador) { observador.disconnect(); }
    observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        var p = e.target._pagina;
        if (e.isIntersecting) { pintar(p); } else { soltar(p); }
      });
    }, { rootMargin: "1200px 0px" });
    paginas.forEach(function (p) { observador.observe(p.caja); });
    /* La primera página no espera al observador: es lo primero que se ve. */
    if (window.scrollY < 200) { pintar(paginas[0]); }
  }

  function armar(total, proporcion) {
    for (var i = 1; i <= total; i++) {
      var caja = doc.createElement("div");
      caja.className = "visor-pagina";
      caja.style.aspectRatio = proporcion;
      var canvas = doc.createElement("canvas");
      canvas.setAttribute("role", "img");
      caja.appendChild(canvas);
      var p = { num: i, caja: caja, canvas: canvas, hecha: false, pintando: false, tarea: null };
      caja._pagina = p;
      paginas.push(p);
      cont.appendChild(caja);
    }
    paginas.forEach(function (p) { p.canvas.setAttribute("aria-label", etiqueta(p)); });
    anchoVisto = cont.clientWidth;
    observar();
  }

  /* Si cambia el ancho (girar el celular, cambiar el tamaño), se vuelve a dibujar. */
  var espera = null;
  window.addEventListener("resize", function () {
    window.clearTimeout(espera);
    espera = window.setTimeout(function () {
      if (!paginas.length || Math.abs(cont.clientWidth - anchoVisto) < 24) { return; }
      anchoVisto = cont.clientWidth;
      paginas.forEach(soltar);
      observar();
    }, 250);
  });
  PBC.alCambiarIdioma.push(function () {
    paginas.forEach(function (p) { p.canvas.setAttribute("aria-label", etiqueta(p)); });
    if (fallo) { fallo = false; mostrarError(); }
  });

  import(new URL("../vendor/pdfjs/pdf.min.mjs", base).href).then(function (lib) {
    lib.GlobalWorkerOptions.workerSrc = new URL("../vendor/pdfjs/pdf.worker.min.mjs", base).href;
    return lib.getDocument({ url: ruta }).promise;
  }).then(function (documento) {
    pdf = documento;
    return pdf.getPage(1);
  }).then(function (primera) {
    var vp = primera.getViewport({ scale: 1 });
    armar(pdf.numPages, vp.width + " / " + vp.height);
  }).catch(mostrarError);
})();
