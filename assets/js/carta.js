/* CARTA — lista del menú con buscador y filtros por categoría */
(function () {
  "use strict";
  var PBC = window.PBC, doc = document;
  var $$ = PBC.$$, esc = PBC.esc, t = PBC.t, ms = PBC.ms, dinero = PBC.dinero;

  var cont = doc.querySelector("[data-carta-lista]");
  if (!cont) { return; }
  var C = PBC.carta;
  var buscador = doc.getElementById("buscar-carta");
  var filtros = doc.querySelector("[data-filtros]");
  var sinResultados = doc.querySelector("[data-carta-sin]");
  var activa = "todo";

  function normalizar(texto) {
    var s = texto.toLowerCase();
    return s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s;
  }

  function pintarFiltros() {
    var opciones = [{ id: "todo", es: ms("todo"), en: ms("todo") }].concat(C.categorias);
    filtros.innerHTML = opciones.map(function (c) {
      return "<button class='filtro' type='button' data-filtro='" + c.id + "' aria-pressed='" + (c.id === activa) +
        "'>" + esc(t(c)) + "</button>";
    }).join("");
  }

  function pintarCarta() {
    cont.innerHTML = C.categorias.map(function (c) {
      var items = C.productos.filter(function (p) { return p.categoria === c.id; });
      return "<section class='grupo-carta' data-grupo='" + c.id + "'><h2>" + esc(t(c)) + "</h2><ul class='lista-platos'>" +
        items.map(function (p) {
          var nombre = esc(p.nombre) + (p.duda ? " <span data-pendiente>" + esc(ms("porConfirmar")) + "</span>" : "");
          var precio = p.precio != null ? dinero(p.precio) : esc(ms("promocion"));
          return "<li class='plato' data-nombre='" + normalizar(p.nombre) + "'><div class='plato-texto'><p>" + nombre +
            "</p><p class='plato-precio'>" + precio + "</p></div></li>";
        }).join("") + "</ul></section>";
    }).join("");
    filtrar();
  }

  /* Deja visibles solo los platos de la categoría elegida que contienen lo buscado. */
  function filtrar() {
    var buscar = normalizar(buscador.value).trim();
    var visibles = 0;
    $$(".grupo-carta", cont).forEach(function (g) {
      var delGrupo = 0;
      $$(".plato", g).forEach(function (li) {
        var ok = (activa === "todo" || g.getAttribute("data-grupo") === activa) &&
          (!buscar || li.getAttribute("data-nombre").indexOf(buscar) !== -1);
        li.hidden = !ok;
        if (ok) { delGrupo++; }
      });
      g.hidden = delGrupo === 0;
      visibles += delGrupo;
    });
    sinResultados.hidden = visibles > 0;
  }

  filtros.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-filtro]");
    if (!b) { return; }
    activa = b.getAttribute("data-filtro");
    $$("[data-filtro]", filtros).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    filtrar();
  });
  buscador.addEventListener("input", filtrar);
  PBC.alCambiarIdioma.push(function () { pintarFiltros(); pintarCarta(); });

  pintarFiltros();
  pintarCarta();
})();
