/* ═══════════════════════════════════════════════════════════
   TIENDA DE FRAGMENTOS · tienda.js
   Dibuja las tarjetas de la tienda a partir de fragmentos.js y se encarga
   de canjearlas. Cada página tiene dos candados:
     · monedas  (costo)  → las ganas jugando "El Momento Decisivo"
     · días     (dia)    → racha de días seguidos que has visitado la web
                           (cuenta tu MEJOR racha: si la pierdes, no se vuelve a cerrar)
   Al canjear, la página aparece como un "flashback": el tiempo se ralentiza
   unos segundos (limbo) y el texto se enfoca poco a poco.
   Usa las mismas claves que el resto de la web: tv_puntos y tv_canjeados.
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  const KEY_PUNTOS = "tv_puntos";
  const KEY_CANJEADOS = "tv_canjeados";
  const cont = document.getElementById("canje-tarjetas");
  if (!cont) return;

  const lista = (window.TVFragmentos || [])
    .filter((f) => f.texto && f.texto.trim())
    .sort((a, b) => (a.pagina || 0) - (b.pagina || 0));

  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pts = () => parseInt(localStorage.getItem(KEY_PUNTOS) || "0", 10) || 0;
  const canjeados = () => { try { return JSON.parse(localStorage.getItem(KEY_CANJEADOS) || "[]"); } catch (e) { return []; } };
  const racha = () => { try { return (window.TVReloj && window.TVReloj.estado().racha.mejor) || 0; } catch (e) { return 0; } };

  /* Los saltos de línea del PDF se unen en una sola frase. Un párrafo nuevo empieza
     tras una línea en blanco o cuando una línea arranca con "-" o "–" (diálogo). */
  function parrafos(texto) {
    const out = [];
    texto.split(/\n\s*\n/).forEach((bloque) => {
      let actual = null;
      bloque.split("\n").forEach((linea) => {
        const l = linea.trim();
        if (!l) return;
        if (actual === null) actual = l;
        else if (/^[-–—]/.test(l)) { out.push(actual); actual = l; }
        else actual += " " + l;
      });
      if (actual !== null) out.push(actual);
    });
    return out.map((p) => `<p>${esc(p)}</p>`).join("");
  }

  function actualizarTotal() {
    const el = document.getElementById("canje-puntos-total");
    if (el) el.textContent = `${pts()} pts disponibles`;
  }

  function pintar() {
    const ya = canjeados(), p = pts(), r = racha();
    cont.innerHTML = lista.map((f) => {
      const abierta = ya.includes(f.id);
      const cerrada = !abierta && f.dia && r < f.dia;
      const alcanza = p >= f.costo;
      const boton = abierta ? "✅ Desbloqueado"
        : cerrada ? `🔒 Se abre el día ${f.dia} de racha (llevas ${r})`
        : alcanza ? "🔓 Desbloquear"
        : `🪙 Te faltan ${f.costo - p} pts`;
      return `<div class="canje-card${abierta ? " desbloqueada" : ""}${cerrada ? " tienda-cerrada" : ""}" id="tienda-card-${f.id}">
        <div class="canje-card-top">
          <img src="/Mi-pagina-web/assets/iconos/puntos/moneda.svg" alt="" class="canje-card-icono" />
          <span class="canje-card-precio">${f.costo} pts</span>
        </div>
        <p class="canje-card-titulo">${esc(f.titulo)}</p>
        <p class="canje-card-desc">${esc(f.desc)}</p>
        ${f.frase && !abierta ? `<p class="tienda-frase">“${esc(f.frase)}”</p>` : ""}
        ${abierta ? `<div class="canje-card-contenido">${parrafos(f.texto)}</div>` : ""}
        <button type="button" class="canje-btn${abierta ? " ya-canjeado" : ""}" data-id="${f.id}"${abierta || cerrada || !alcanza ? " disabled" : ""}>${boton}</button>
      </div>`;
    }).join("");
    actualizarTotal();
  }

  /* Flashback: el tiempo se frena unos segundos mientras la página se enfoca */
  function flashback(id) {
    const card = document.getElementById("tienda-card-" + id);
    if (!card) return;
    card.classList.add("tienda-flash");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) card.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(() => card.classList.remove("tienda-flash"), 3600);
    const NS = window.TVReloj;
    if (NS && NS.limbo && !NS.enLimbo) {
      NS.limbo(true);
      setTimeout(() => NS.limbo(false), 4200);
    }
  }

  cont.addEventListener("click", (e) => {
    const b = e.target.closest(".canje-btn");
    if (!b || b.disabled) return;
    const f = lista.find((x) => x.id === +b.dataset.id);
    const ya = canjeados();
    if (!f || ya.includes(f.id) || pts() < f.costo || (f.dia && racha() < f.dia)) return;
    localStorage.setItem(KEY_PUNTOS, String(pts() - f.costo));
    ya.push(f.id);
    localStorage.setItem(KEY_CANJEADOS, JSON.stringify(ya));
    pintar();
    flashback(f.id);
    window.dispatchEvent(new CustomEvent("tv:fragmento", { detail: { id: f.id, pagina: f.pagina } }));
  });

  window.addEventListener("tv:juegoCompletado", () => setTimeout(pintar, 200));   // script.js suma los puntos primero
  window.addEventListener("tv:diaNuevo", pintar);
  window.addEventListener("storage", pintar);

  window.TVTienda = { pintar };
  pintar();
})();
