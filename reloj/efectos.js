/* ═══════════════════════════════════════════════════════════
   RELOJ-TUNING · efectos.js
   1) Efecto ambiental: partículas sobre toda la web (un tipo a la vez).
      El efecto POR DEFECTO es "Polvo de Tiempo": viene activado, se puede
      cambiar de tipo, intensidad y color, o apagar desde el taller.
   2) Limbo: el tiempo se ralentiza (todas las animaciones bajan a ~12%
      de velocidad, con transición suave) y el efecto ambiental brilla y
      crece, por eso se nota tanto. Los estilos del limbo están en reloj.css.
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  const NS = window.TVReloj;
  const sinMovimiento = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MULT = { 1: 0.5, 2: 1, 3: 1.8 };
  const VELOCIDAD_LIMBO = 0.12;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const px = (v) => v.toFixed(1) + "px";

  /* ── Partículas ──
     fx   = { on, tipo, cant, color }
     cont = contenedor (opcional): si no se da, se usa la capa global de la web */
  NS.fxAplicar = function (fx, cont) {
    const capa = cont || document.getElementById("tuning-fx-layer");
    if (!capa) return;
    capa.textContent = "";
    if (!fx || !fx.on) return;

    const def = NS.buscarFx(fx.tipo);
    const demo = !!cont;
    const ancho = window.innerWidth;
    const n = demo ? 7 : Math.round(Math.min(46, def.base * (MULT[fx.cant] || 1) * (ancho < 600 ? 0.7 : 1)));
    capa.style.setProperty("--fxc", fx.color && fx.color !== "auto" ? fx.color : def.col);

    for (let i = 0; i < n; i++) {
      const el = document.createElement("span");
      el.className = "fx-p fx-" + def.id + (sinMovimiento ? " fx-quieto" : "");
      let s, d;                                       // s = tamaño · d = duración
      switch (def.id) {
        case "polvo":       s = rnd(2, 6);   d = rnd(14, 28); break;
        case "burbujas":    s = rnd(10, 28); d = rnd(9, 18);  break;
        case "destellos":   s = rnd(6, 14);  d = rnd(3, 7);   break;
        case "chispas":     s = rnd(3, 6);   d = rnd(5, 10);  break;
        case "lluvia":      s = rnd(14, 26); d = rnd(0.9, 1.8); break;
        case "luciernagas": s = rnd(4, 7);   d = rnd(9, 16);  break;
        default:            s = rnd(2, 4);   d = rnd(10, 20); break;   // arena
      }
      if (demo) { s = Math.min(s, 9); d = Math.max(3, d / 3); }
      el.style.setProperty("--x", rnd(2, 98).toFixed(1) + "%");
      el.style.setProperty("--y", rnd(4, 96).toFixed(1) + "%");
      el.style.setProperty("--s", px(s));
      el.style.setProperty("--d", d.toFixed(2) + "s");
      el.style.setProperty("--dl", "-" + rnd(0, d).toFixed(2) + "s");
      el.style.setProperty("--dx", px(rnd(-46, 46)));
      capa.appendChild(el);
    }
    aplicarVelocidad();
  };

  /* ── Velocidad del tiempo (Limbo) ──
     Se usa playbackRate de la Web Animations API para que el cambio de
     velocidad sea continuo (sin saltos) en TODAS las animaciones de la web,
     excepto los controles del taller (.rl-ctrl), que siguen usables. */
  let velocidad = 1, objetivo = 1, raf = 0, repaso = 0;

  function aplicarVelocidad() {
    if (!document.getAnimations) return;
    document.getAnimations().forEach((a) => {
      const t = a.effect && a.effect.target;
      if (t && t.closest && t.closest(".rl-ctrl")) return;
      if (a.playbackRate !== velocidad) a.playbackRate = velocidad;
    });
  }

  function acercar() {
    cancelAnimationFrame(raf);
    const paso = () => {
      velocidad += (objetivo - velocidad) * 0.07;
      if (Math.abs(objetivo - velocidad) < 0.004) velocidad = objetivo;
      aplicarVelocidad();
      if (velocidad !== objetivo) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
  }

  NS.fxRate = () => velocidad;
  NS.enLimbo = false;

  NS.limbo = function (activo) {
    activo = !!activo;
    if (activo === NS.enLimbo) return;
    NS.enLimbo = activo;
    document.body.classList.toggle("en-limbo", activo);
    objetivo = activo ? VELOCIDAD_LIMBO : 1;
    acercar();
    clearInterval(repaso);
    if (activo) repaso = setInterval(aplicarVelocidad, 700);   // atrapa animaciones nuevas
    window.dispatchEvent(new CustomEvent("tv:limbo", { detail: { activo } }));
  };
})();
