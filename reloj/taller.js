/* ═══════════════════════════════════════════════════════════
   RELOJ-TUNING · taller.js
   Todo lo que ve y toca la persona:
     · la mascota flotante (tocar = editar, arrastrar = mover)
     · la racha diaria y el destello de llegada (una vez al día)
     · el taller: pestañas, piezas, "probar antes de comprar", efectos
     · el limbo (manual con el botón, o automático tras 45 s con el taller abierto)
   Crea su propio HTML: index.html solo necesita los <script> de reloj/.

   Para probar sin esperar:  ?reloj=todo (desbloquea todo) · ?reloj=nuevo
   (repite el destello de llegada) · ?reloj=reset (borra el progreso del reloj)
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  const NS = window.TVReloj;
  if (NS.listo) return;
  NS.listo = true;

  const { CAT, FX, TABS, DEFAULT, FX_DEFAULT, buscar } = NS;
  const KEY = "tv_reloj_v2";
  const KEY_PUNTOS = "tv_puntos";
  const KEY_RACHA_VIEJA = "tv_racha_data";
  const URL = location.search;
  const FORZAR_TODO = /[?&]reloj=todo\b/.test(URL);
  if (/[?&]reloj=reset\b/.test(URL)) try { localStorage.removeItem(KEY); } catch (e) {}

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dosDig = (n) => String(n).padStart(2, "0");
  const hoyKey = () => { const d = new Date(); return `${d.getFullYear()}-${dosDig(d.getMonth() + 1)}-${dosDig(d.getDate())}`; };
  const difDias = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);

  /* ═══ 1 · Estado guardado ═══ */
  const nuevoEstado = () => ({
    d: { ...DEFAULT }, own: [], nombre: "Reloj",
    fx: { ...FX_DEFAULT }, racha: { dias: 0, mejor: 0, ultima: "" }, pos: null,
  });

  function cargar() {
    let s = nuevoEstado();
    try {
      const j = JSON.parse(localStorage.getItem(KEY));
      if (j) s = { ...s, ...j, d: { ...s.d, ...j.d }, fx: { ...s.fx, ...j.fx }, racha: { ...s.racha, ...j.racha } };
    } catch (e) {}
    if (!s.racha.ultima) {                      // trae la racha del sistema anterior
      try {
        const v = JSON.parse(localStorage.getItem(KEY_RACHA_VIEJA));
        if (v && v.ultimaFecha) s.racha = { dias: v.dias || 1, mejor: v.dias || 1, ultima: v.ultimaFecha };
      } catch (e) {}
    }
    return s;
  }
  let S = cargar();
  const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ═══ 2 · Puntos y piezas ═══ */
  const pts = () => parseInt(localStorage.getItem(KEY_PUNTOS) || "0", 10) || 0;
  function setPts(n) {
    localStorage.setItem(KEY_PUNTOS, String(n));
    const el = document.getElementById("canje-puntos-total");
    if (el) el.textContent = `${n} pts disponibles`;
    pintarPuntos();
  }
  const clave = (cat, id) => cat + ":" + id;
  const pieza = (cat, id) => (cat === "fx" ? NS.buscarFx(id) : buscar(cat, id));
  const esGratis = (it) => !it.c || (it.d && S.racha.mejor >= it.d);
  const tiene = (cat, id) => FORZAR_TODO || esGratis(pieza(cat, id)) || S.own.includes(clave(cat, id));

  /* ═══ 3 · Racha diaria ═══ */
  function registrarVisita() {
    const hoy = hoyKey(), rc = S.racha;
    if (rc.ultima === hoy) return null;
    const mejorAntes = rc.mejor;
    let tipo = "sigue";
    if (!rc.ultima) { tipo = "primera"; rc.dias = 1; }
    else {
      const g = difDias(rc.ultima, hoy);
      if (g < 0) return null;
      if (g === 1) rc.dias++; else { tipo = "regreso"; rc.dias = 1; }
    }
    rc.mejor = Math.max(rc.mejor, rc.dias);
    rc.ultima = hoy;
    guardar();
    let nuevos = 0;
    const cuenta = (it) => { if (it.c && it.d && it.d > mejorAntes && it.d <= rc.mejor) nuevos++; };
    Object.values(CAT).forEach((l) => l.forEach(cuenta));
    FX.forEach(cuenta);
    return { tipo, dias: rc.dias, nuevos };
  }

  const saludo = () => { const h = new Date().getHours(); return h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches"; };

  /* Destello del día: una frase por día (cambia a medianoche), de reloj/frases.js */
  function fraseDelDia() {
    const l = NS.frases || [];
    if (!l.length) return "";
    const d = new Date();
    return l[Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) % l.length];
  }

  function mensaje(v) {
    const n = S.nombre;
    let t;
    if (v.tipo === "primera") t = "Soy el reloj que vio Timit. Tócame para darme forma.";
    else if (v.tipo === "regreso") t = "Me detuve un instante… pero aquí estamos otra vez.";
    else t = ({ 2: "Dos destellos seguidos. Me gusta.", 3: "Tres días: el tiempo empieza a notarte.", 7: "Una semana entera de destellos.", 14: "Dos semanas. Ya somos costumbre.", 30: "Un mes. El tiempo ya sabe tu nombre." })[v.dias] || `Día ${v.dias}. Gracias por volver.`;
    return `${n}: ${saludo()}. ${t}` + (v.nuevos ? " Hay piezas nuevas en el taller." : "");
  }

  /* ═══ 4 · HTML (se crea desde aquí) ═══ */
  function crear(tag, id, cls, html) {
    const el = document.createElement(tag);
    if (id) el.id = id;
    if (cls) el.className = cls;
    if (html) el.innerHTML = html;
    return el;
  }

  const capaFx = document.getElementById("tuning-fx-layer") || document.body.insertBefore(crear("div", "tuning-fx-layer", "tuning-fx-layer"), document.body.firstChild);
  capaFx.setAttribute("aria-hidden", "true");

  const mascota = crear("div", "reloj-mascota", "rl-mascota", `
    <div class="rl-fx" aria-hidden="true"><i class="rl-onda"></i><i class="rl-flash"></i><i class="rl-estrella"></i></div>
    <button type="button" class="rl-pet"></button>
    <div class="rl-badge"><span aria-hidden="true">🔥</span><span id="racha-dias">1 día</span></div>
    <p class="rl-burbuja" role="status" hidden></p>`);
  document.body.appendChild(mascota);

  const panel = crear("aside", "tuning-panel", "rl-taller", `
    <div class="rl-hoja">
      <header class="rl-cab">
        <div class="rl-tit"><span class="rl-punto"></span><div><h2>Reloj-Tuning</h2><p id="tuning-puntos-txt">0 pts</p></div></div>
        <div class="rl-acc">
          <button type="button" id="btn-toggle-limbo" class="rl-limbo-btn" aria-pressed="false" title="Ralentiza el tiempo a tu alrededor">⏳ Limbo</button>
          <button type="button" id="tuning-close" class="rl-cerrar" aria-label="Cerrar taller">×</button>
        </div>
      </header>
      <div id="limbo-banner" class="rl-limbo-banner" hidden>⏳ <strong>Limbo temporal:</strong> el tiempo se ha ralentizado a tu alrededor…</div>
      <div class="rl-escena">
        <div class="rl-prev" id="rl-prev" title="Toca para repetir el destello"></div>
        <div class="rl-info">
          <label class="rl-nombre"><span>Nombre</span><input id="rl-nombre" maxlength="14" autocomplete="off" spellcheck="false"></label>
          <p class="rl-racha" id="rl-racha-txt"></p>
          <p class="rl-fxact">Efecto activo: <strong id="tuning-anim-actual"></strong></p>
        </div>
      </div>
      <p class="rl-frase" id="rl-frase" hidden></p>
      <div class="rl-compra" id="rl-compra" hidden></div>
      <div class="rl-ctrl">
        <div class="rl-tabs" id="rl-tabs" role="tablist"></div>
        <div class="rl-grid" id="tuning-items-grid"></div>
        <footer class="rl-pie">
          <button type="button" id="rl-azar">🎲 Sorpréndeme</button>
          <button type="button" id="rl-orig">↺ Original</button>
          <button type="button" id="rl-listo" class="rl-ok">Listo</button>
        </footer>
      </div>
    </div>`);
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Taller Reloj-Tuning");
  document.body.appendChild(panel);

  const petBtn = $(".rl-pet", mascota), burbuja = $(".rl-burbuja", mascota), rachaEl = $("#racha-dias", mascota);
  const prev = $("#rl-prev", panel), tabsEl = $("#rl-tabs", panel), grid = $("#tuning-items-grid", panel), compra = $("#rl-compra", panel);
  const btnLimbo = $("#btn-toggle-limbo", panel), banner = $("#limbo-banner", panel), inputNombre = $("#rl-nombre", panel);

  /* ═══ 5 · Dibujo en pantalla ═══ */
  let tab = "fx";
  let probando = null;                         // { cat, id } pieza en prueba, aún sin comprar
  const vista = () => (probando && probando.cat !== "fx" ? { ...S.d, [probando.cat]: probando.id } : S.d);
  const etiquetaDias = (n) => `${n} ${n === 1 ? "día" : "días"}`;

  function pintarMascota() {
    petBtn.innerHTML = NS.dibujar(S.d);
    petBtn.setAttribute("aria-label", `${S.nombre}: ${etiquetaDias(S.racha.dias)} seguidos. Toca para editar tu reloj; arrástralo para moverlo.`);
    rachaEl.textContent = etiquetaDias(S.racha.dias);
  }

  function pintarPuntos() {
    const el = $("#tuning-puntos-txt", panel);
    if (el) el.textContent = `${pts()} pts`;
  }

  function aplicarFx() {
    NS.fxAplicar(S.fx);
    $("#tuning-anim-actual", panel).textContent = S.fx.on ? NS.buscarFx(S.fx.tipo).n : "Apagado";
  }

  function pintarPestanas() {
    const visibles = TABS.filter((t) => !t.solo || t.solo.includes(vista().forma));
    if (!visibles.some((t) => t.id === tab)) tab = "forma";
    tabsEl.innerHTML = visibles.map((t) => `<button type="button" role="tab" class="rl-tab${t.id === tab ? " on" : ""}" data-tab="${t.id}" aria-selected="${t.id === tab}">${t.n}</button>`).join("");
  }

  function etiquetaPieza(cat, it) {
    if (S.d[cat] === it.id) return "Equipado";
    if (tiene(cat, it.id)) return it.c ? "Tuyo" : "Gratis";
    return it.d ? `🪙 ${it.c} · día ${it.d}` : `🪙 ${it.c}`;
  }

  function pintarGrid() {
    if (tab === "fx") return pintarFx();
    grid.innerHTML = CAT[tab].map((it) => {
      const eq = S.d[tab] === it.id, pr = probando && probando.cat === tab && probando.id === it.id, own = tiene(tab, it.id);
      return `<button type="button" class="rl-tile${eq ? " on" : ""}${pr ? " prob" : ""}${own ? "" : " lock"}" data-id="${it.id}" title="${esc(it.nota || it.n)}" aria-pressed="${eq}">
        <span class="rl-th">${NS.dibujar({ ...S.d, [tab]: it.id }, { mini: true, anim: tab === "mov" })}</span>
        <span class="rl-tn">${esc(it.n)}</span><span class="rl-tp">${etiquetaPieza(tab, it)}</span></button>`;
    }).join("");
  }

  function pintarFx() {
    const f = S.fx;
    const sw = (id, txt, on) => `<label class="rl-sw"><input type="checkbox" id="${id}"${on ? " checked" : ""}><span class="rl-sw-t"></span><span>${txt}</span></label>`;
    const colores = ["#8fd3ff", "#ff7ab6", "#ffd166", "#7dffb0", "#b69cff", "#ffffff"];
    let h = `<div class="rl-fxctl">
      ${sw("rl-fx-on", "Efecto ambiental", f.on)}${sw("rl-fx-auto", "Limbo automático (45 s)", f.auto)}${window.TVPiedra ? sw("rl-piedra", "Letras en piedra", window.TVPiedra.activo()) : ""}
      <div class="rl-seg" role="group" aria-label="Intensidad">${["Suave", "Normal", "Intenso"].map((t, i) => `<button type="button" data-cant="${i + 1}" class="${f.cant === i + 1 ? "on" : ""}">${t}</button>`).join("")}</div>
      <div class="rl-cols" role="group" aria-label="Color del efecto"><button type="button" data-col="auto" class="rl-colb rl-auto${f.color === "auto" ? " on" : ""}" title="Color propio del efecto">A</button>${colores.map((c) => `<button type="button" data-col="${c}" class="rl-colb${f.color === c ? " on" : ""}" style="--c:${c}" aria-label="Color ${c}"></button>`).join("")}</div>
    </div>`;
    h += FX.map((it) => {
      const eq = S.fx.tipo === it.id, pr = probando && probando.cat === "fx" && probando.id === it.id, own = tiene("fx", it.id);
      const et = eq ? (S.fx.on ? "Activo" : "Elegido") : own ? (it.c ? "Tuyo" : "Gratis") : (it.d ? `🪙 ${it.c} · día ${it.d}` : `🪙 ${it.c}`);
      return `<button type="button" class="rl-tile${eq ? " on" : ""}${pr ? " prob" : ""}${own ? "" : " lock"}" data-fx="${it.id}" title="${esc(it.nota || it.n)}">
        <span class="rl-th rl-fxdemo" data-fx="${it.id}"></span><span class="rl-tn">${esc(it.n)}</span><span class="rl-tp">${et}</span></button>`;
    }).join("");
    grid.innerHTML = h;
    grid.querySelectorAll(".rl-fxdemo").forEach((el) => NS.fxAplicar({ on: true, tipo: el.dataset.fx, cant: 2, color: "auto" }, el));
  }

  function pintarCompra() {
    if (!probando) { compra.hidden = true; return; }
    const it = pieza(probando.cat, probando.id), alcanza = pts() >= it.c;
    compra.hidden = false;
    compra.innerHTML = `<span>Probando <strong>${esc(it.n)}</strong>${it.d ? ` · gratis al llegar a ${it.d} días (llevas ${S.racha.mejor})` : ""}</span>
      <div><button type="button" id="rl-comprar"${alcanza ? "" : " disabled"}>🪙 Comprar ${it.c}</button><button type="button" id="rl-descartar">Descartar</button></div>`;
  }

  function pintar() {
    prev.innerHTML = NS.dibujar(vista());
    $("#rl-racha-txt", panel).textContent = `Racha: ${etiquetaDias(S.racha.dias)} · mejor ${S.racha.mejor}`;
    const fr = fraseDelDia(), elFrase = $("#rl-frase", panel);
    elFrase.hidden = !fr;
    if (fr) { elFrase.textContent = ""; const b = document.createElement("b"); b.textContent = "Destello del día"; elFrase.append(b, "✦ " + fr); }
    pintarPestanas();
    pintarGrid();
    pintarCompra();
    pintarPuntos();
    NS.fxRefrescar && NS.fxRefrescar();
  }

  /* ═══ 6 · Acciones ═══ */
  function equipar(cat, id) {
    if (cat === "fx") { S.fx.tipo = id; S.fx.on = true; aplicarFx(); }
    else { S.d[cat] = id; pintarMascota(); }
    guardar();
    pintar();
  }

  function elegir(cat, id) {
    if (tiene(cat, id)) { probando = null; equipar(cat, id); return; }
    probando = { cat, id };
    if (cat === "fx") NS.fxAplicar({ ...S.fx, tipo: id, on: true });
    pintar();
  }

  function descartar() {
    const p = probando;
    probando = null;
    if (p && p.cat === "fx") aplicarFx();
    pintar();
  }

  function comprar() {
    if (!probando) return;
    const { cat, id } = probando, it = pieza(cat, id);
    if (pts() < it.c) return;
    setPts(pts() - it.c);
    S.own.push(clave(cat, id));
    probando = null;
    equipar(cat, id);
    feliz();
  }

  function feliz() {
    mascota.classList.remove("rl-feliz");
    void mascota.offsetWidth;
    mascota.classList.add("rl-feliz");
    setTimeout(() => mascota.classList.remove("rl-feliz"), 1000);
  }

  function alAzar() {
    probando = null;
    Object.keys(CAT).forEach((cat) => {
      const libres = CAT[cat].filter((it) => tiene(cat, it.id));
      if (libres.length) S.d[cat] = libres[Math.floor(Math.random() * libres.length)].id;
    });
    guardar(); pintarMascota(); pintar();
  }

  /* ═══ 7 · Abrir / cerrar y limbo ═══ */
  let segundos = 0, autoLimbo = true;

  function abrir() {
    panel.hidden = false;
    document.body.classList.add("rl-abierto");
    segundos = 0; autoLimbo = true;
    pintar();
    aplicarFx();
    setTimeout(() => $("#tuning-close", panel).focus({ preventScroll: true }), 60);
  }

  function cerrar() {
    if (probando) descartar();
    panel.hidden = true;
    document.body.classList.remove("rl-abierto");
    NS.limbo(false);
  }

  window.addEventListener("tv:limbo", (e) => {
    banner.hidden = !e.detail.activo;
    btnLimbo.classList.toggle("on", e.detail.activo);
    btnLimbo.setAttribute("aria-pressed", String(e.detail.activo));
  });

  btnLimbo.addEventListener("click", () => {
    if (NS.enLimbo) { autoLimbo = false; NS.limbo(false); } else NS.limbo(true);
  });

  setInterval(() => {
    if (panel.hidden || NS.enLimbo || !autoLimbo || !S.fx.auto) return;
    if (++segundos >= 45) NS.limbo(true);
  }, 1000);

  /* ═══ 8 · Mascota: llegada diaria, burbuja y arrastre ═══ */
  let tBurbuja = 0;
  function decir(txt, frase, ms) {
    burbuja.textContent = txt;
    if (frase) { const em = document.createElement("em"); em.textContent = "✦ " + frase; burbuja.appendChild(em); }
    burbuja.hidden = false;
    requestAnimationFrame(() => burbuja.classList.add("ver"));
    clearTimeout(tBurbuja);
    tBurbuja = setTimeout(() => { burbuja.classList.remove("ver"); setTimeout(() => (burbuja.hidden = true), 600); }, ms || 7000);
  }

  function llegada(v) {
    mascota.classList.remove("rl-llega");
    void mascota.offsetWidth;                        // reinicia la animación
    mascota.classList.add("rl-llega");
    setTimeout(() => mascota.classList.remove("rl-llega"), 4300);
    if (v) decir(mensaje(v), fraseDelDia(), 11000);
  }

  function posicionar() {
    if (!S.pos) return;
    const r = mascota.getBoundingClientRect();
    const x = Math.min(innerWidth - r.width - 4, Math.max(4, S.pos.fx * innerWidth));
    const y = Math.min(innerHeight - r.height - 4, Math.max(4, S.pos.fy * innerHeight));
    mascota.style.left = x + "px"; mascota.style.top = y + "px"; mascota.style.bottom = "auto";
  }

  (function arrastre() {
    let ini = null, movido = false;
    petBtn.addEventListener("pointerdown", (e) => {
      ini = { x: e.clientX, y: e.clientY, r: mascota.getBoundingClientRect() };
      movido = false;
      try { petBtn.setPointerCapture(e.pointerId); } catch (err) {}
    });
    petBtn.addEventListener("pointermove", (e) => {
      if (!ini) return;
      const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
      if (!movido && Math.hypot(dx, dy) < 7) return;
      movido = true;
      mascota.classList.add("arrastrando");
      const x = Math.min(innerWidth - ini.r.width - 4, Math.max(4, ini.r.left + dx));
      const y = Math.min(innerHeight - ini.r.height - 4, Math.max(4, ini.r.top + dy));
      mascota.style.left = x + "px"; mascota.style.top = y + "px"; mascota.style.bottom = "auto";
    });
    petBtn.addEventListener("pointerup", () => {
      if (!ini) return;
      const fueArrastre = movido;
      ini = null;
      mascota.classList.remove("arrastrando");
      if (fueArrastre) {
        const r = mascota.getBoundingClientRect();
        S.pos = { fx: r.left / innerWidth, fy: r.top / innerHeight };
        guardar();
      } else panel.hidden ? abrir() : cerrar();
    });
    petBtn.addEventListener("pointercancel", () => { ini = null; mascota.classList.remove("arrastrando"); });
    petBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); panel.hidden ? abrir() : cerrar(); }
    });
  })();
  window.addEventListener("resize", posicionar);

  /* Los ojos siguen el dedo o el cursor; si nadie toca nada, miran a los lados */
  (function ojos() {
    let ult = 0, raf = 0, px = 0, py = 0;
    const mirar = (el, x, y) => {
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 180);
      el.style.setProperty("--ox", ((dx / d) * 5 * k).toFixed(2));
      el.style.setProperty("--oy", ((dy / d) * 5 * k).toFixed(2));
    };
    const aplicar = () => { raf = 0; mirar(mascota, px, py); if (!panel.hidden) mirar(prev, px, py); };
    const alMover = (e) => { px = e.clientX; py = e.clientY; ult = Date.now(); if (!raf) raf = requestAnimationFrame(aplicar); };
    window.addEventListener("pointermove", alMover, { passive: true });
    window.addEventListener("pointerdown", alMover, { passive: true });
    setInterval(() => {
      if (Date.now() - ult < 6000) return;
      const ox = ((Math.random() * 2 - 1) * 4).toFixed(2), oy = ((Math.random() * 2 - 1) * 2.5).toFixed(2);
      [mascota, prev].forEach((el) => { el.style.setProperty("--ox", ox); el.style.setProperty("--oy", oy); });
    }, 3200);
  })();

  /* ═══ 9 · Eventos del taller ═══ */
  $("#tuning-close", panel).addEventListener("click", cerrar);
  $("#rl-listo", panel).addEventListener("click", cerrar);
  $("#rl-azar", panel).addEventListener("click", alAzar);
  $("#rl-orig", panel).addEventListener("click", () => { probando = null; S.d = { ...DEFAULT }; guardar(); pintarMascota(); pintar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) cerrar(); });

  prev.addEventListener("click", () => {
    prev.classList.remove("rl-llega"); void prev.offsetWidth; prev.classList.add("rl-llega");
    setTimeout(() => prev.classList.remove("rl-llega"), 4300);
  });

  inputNombre.value = S.nombre;
  inputNombre.addEventListener("input", () => {
    S.nombre = inputNombre.value.trim().slice(0, 14) || "Reloj";
    guardar(); pintarMascota();
  });

  tabsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (!b) return;
    tab = b.dataset.tab;
    pintarPestanas(); pintarGrid();
  });

  compra.addEventListener("click", (e) => {
    if (e.target.closest("#rl-comprar")) comprar();
    else if (e.target.closest("#rl-descartar")) descartar();
  });

  grid.addEventListener("click", (e) => {
    const t = e.target.closest(".rl-tile");
    if (t) { elegir(t.dataset.fx ? "fx" : tab, t.dataset.fx || t.dataset.id); return; }
    const c = e.target.closest("[data-cant]"), col = e.target.closest("[data-col]");
    if (c) { S.fx.cant = +c.dataset.cant; guardar(); aplicarFx(); pintarGrid(); }
    else if (col) { S.fx.color = col.dataset.col; guardar(); aplicarFx(); pintarGrid(); }
  });
  grid.addEventListener("change", (e) => {
    if (e.target.id === "rl-fx-on") { S.fx.on = e.target.checked; guardar(); aplicarFx(); pintarGrid(); }
    else if (e.target.id === "rl-fx-auto") { S.fx.auto = e.target.checked; guardar(); }
    else if (e.target.id === "rl-piedra" && window.TVPiedra) window.TVPiedra.activar(e.target.checked);
  });

  window.addEventListener("tv:juegoCompletado", () => setTimeout(() => { pintarPuntos(); if (!panel.hidden) pintar(); }, 120));

  /* ═══ 10 · Reloj en vivo: las manecillas siguen la hora (y se retrasan en el limbo) ═══ */
  let atraso = 0, ultimo = performance.now();
  setInterval(() => {
    const ahora = performance.now(), dt = ahora - ultimo;
    ultimo = ahora;
    if (document.hidden) return;
    const v = NS.fxRate();
    if (v < 0.999) atraso += dt * (1 - v);                     // el tiempo corre más lento
    else if (atraso > 0) atraso = Math.max(0, atraso - dt * 3);  // y al salir se pone al día
    const t = new Date(Date.now() - atraso), a = NS.angulos(t);
    const hhmm = `${dosDig(t.getHours())}:${dosDig(t.getMinutes())}`;
    document.querySelectorAll(".rl-live").forEach((svg) => {
      ["h", "m", "s"].forEach((k) => {
        const g = svg.querySelector(".rl-" + k);
        if (g) g.setAttribute("transform", `rotate(${a[k].toFixed(1)} ${g.dataset.c})`);
      });
      svg.querySelectorAll(".rl-dg, .rl-glow").forEach((tx) => { if (tx.textContent !== hhmm) tx.textContent = hhmm; });
    });
  }, 250);

  /* ═══ 11 · Arranque ═══ */
  pintarMascota();
  posicionar();
  aplicarFx();
  pintarPuntos();
  const visita = registrarVisita();
  if (visita) {
    pintarMascota();
    setTimeout(() => llegada(visita), 900);
    window.dispatchEvent(new CustomEvent("tv:diaNuevo", { detail: { ...visita, mejor: S.racha.mejor } }));
  }
  if (/[?&]reloj=nuevo\b/.test(URL)) setTimeout(() => llegada({ tipo: "sigue", dias: S.racha.dias, nuevos: 0 }), 900);

  NS.abrir = abrir;
  NS.cerrar = cerrar;
  NS.demo = () => llegada({ tipo: "sigue", dias: S.racha.dias, nuevos: 0 });
  NS.fraseDelDia = fraseDelDia;
  NS.estado = () => JSON.parse(JSON.stringify(S));
})();
