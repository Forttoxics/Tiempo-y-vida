/* ═══════════════════════════════════════════════════════════
   LETRAS EN PIEDRA · piedra.js
   Marca los títulos y frases destacadas (lista OBJETIVOS) y mueve la luz.
     · Escritorio: la luz sigue al cursor.
     · Celular: la luz sigue tu dedo al tocar; mientras haces scroll, una
       "lámpara" fija en la pantalla ilumina los títulos que pasan por ella.
   API: TVPiedra.activar(true|false) · TVPiedra.activo()
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  /* Qué textos se graban en piedra. Agrega o quita selectores a tu gusto. */
  const OBJETIVOS = ["h1", "h2", ".eyebrow", ".floating-quote", ".subtitle", ".evento-extracto", ".canje-card-titulo"];
  /* Lo que nunca se toca (paneles de la IA y del taller) */
  const EXCLUIR = ".ia-panel, .rl-taller, .rl-ctrl, #tuning-panel";
  const TITULOS = "h1, h2";
  const KEY = "tv_piedra";

  const tactil = window.matchMedia && matchMedia("(hover: none)").matches;
  let activo = localStorage.getItem(KEY) !== "0";
  const marcados = new Set();
  const visibles = new Set();
  let observadorTexto = null, observadorVista = null;
  let lampX = 0, lampY = 0, ultimoToque = 0, raf = 0;

  const sincronizar = (el) => { if (el.dataset.t !== el.textContent) el.dataset.t = el.textContent; };

  function marcar(el) {
    if (marcados.has(el) || el.closest(EXCLUIR) || el.children.length > 0) return;
    marcados.add(el);
    el.classList.add("piedra");
    if (el.matches(TITULOS)) el.classList.add("piedra-roca");
    el.style.setProperty("--dl", (-Math.random() * 10).toFixed(2) + "s");   // cada texto empieza en un momento distinto
    sincronizar(el);
    observadorTexto.observe(el, { childList: true, characterData: true, subtree: true });
    if (observadorVista) observadorVista.observe(el);
  }

  function desmarcar(el) {
    el.classList.remove("piedra", "piedra-roca");
    el.style.removeProperty("--lx"); el.style.removeProperty("--ly"); el.style.removeProperty("--dl");
    delete el.dataset.t;
  }

  function escanear() { document.querySelectorAll(OBJETIVOS.join(",")).forEach(marcar); }

  function iluminar() {
    raf = 0;
    visibles.forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--lx", (lampX - r.left).toFixed(0) + "px");
      el.style.setProperty("--ly", (lampY - r.top).toFixed(0) + "px");
    });
  }
  const pedir = () => { if (!raf) raf = requestAnimationFrame(iluminar); };

  function poner(x, y) { lampX = x; lampY = y; pedir(); }
  function lamparaFija() {                       // en el celular, mientras no se toca nada
    if (Date.now() - ultimoToque > 1800) poner(innerWidth / 2, innerHeight * 0.42);
  }

  function iniciar() {
    observadorTexto = new MutationObserver((lista) => lista.forEach((m) => {
      const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      const host = el && el.closest(".piedra");
      if (host) sincronizar(host);
    }));
    observadorVista = "IntersectionObserver" in window
      ? new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target))), { rootMargin: "120px" })
      : null;
    escanear();
    if (!observadorVista) marcados.forEach((el) => visibles.add(el));

    window.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") poner(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener("pointerdown", (e) => { ultimoToque = Date.now(); poner(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") { ultimoToque = Date.now(); poner(e.clientX, e.clientY); } }, { passive: true });
    if (tactil) {
      window.addEventListener("scroll", lamparaFija, { passive: true });
      window.addEventListener("resize", lamparaFija);
      lamparaFija();
    }
    // elementos que aparecen después (juego, tienda…)
    new MutationObserver(() => { if (activo) escanear(); }).observe(document.body, { childList: true, subtree: true });
  }

  window.TVPiedra = {
    activo: () => activo,
    activar(si) {
      activo = !!si;
      try { localStorage.setItem(KEY, activo ? "1" : "0"); } catch (e) {}
      if (activo) { marcados.forEach((el) => { el.classList.add("piedra"); if (el.matches(TITULOS)) el.classList.add("piedra-roca"); sincronizar(el); }); escanear(); }
      else marcados.forEach(desmarcar);
      if (!activo) marcados.clear(), visibles.clear();
    },
  };

  const arranque = () => { iniciar(); if (!activo) { marcados.forEach(desmarcar); marcados.clear(); visibles.clear(); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arranque); else arranque();
})();
