/* ═══════════════════════════════════════════════════════════
   RELOJ-TUNING · catálogo
   Aquí solo hay DATOS. Para agregar una pieza nueva, añade una línea
   a la lista que corresponda (y, si es una forma/mano/accesorio nuevo,
   su dibujo en dibujo.js con el mismo id).

     id → identificador único dentro de su lista
     n  → nombre que se ve en el taller
     c  → costo en puntos (0 = gratis)
     d  → día de racha en que se regala gratis (opcional)
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  const NS = (window.TVReloj = window.TVReloj || {});

  const CAT = {
    /* ── Forma del reloj ── */
    forma: [
      { id: "pared",    n: "Reloj de pared", c: 0,  nota: "El reloj del libro." },
      { id: "arena",    n: "Reloj de arena", c: 30, nota: "Fuera de canon: el tiempo cae grano a grano." },
      { id: "bolsillo", n: "De bolsillo",    c: 30 },
      { id: "digital",  n: "Digital LED",    c: 40, d: 10 },
    ],

    /* ── Caja / material (m = degradado claro → medio → oscuro) ── */
    caja: [
      { id: "bronce",    n: "Bronce",    c: 0,  m: ["#f0c27e", "#b8743a", "#5e3719"] },
      { id: "plata",     n: "Plata",     c: 15, m: ["#ffffff", "#b6c0cd", "#68727f"] },
      { id: "cobre",     n: "Cobre",     c: 20, m: ["#ffbf9f", "#d06f43", "#762f17"] },
      { id: "obsidiana", n: "Obsidiana", c: 20, m: ["#5a6078", "#262a3b", "#0a0b14"] },
      { id: "oro",       n: "Oro",       c: 25, d: 3,  m: ["#fff2b0", "#f0b73c", "#8f5f10"] },
      { id: "neon-rosa", n: "Neón rosa", c: 40, d: 7,  m: ["#ffd0ea", "#ff4fa3", "#8f1456"], glow: "#ff4fa3" },
      { id: "neon-cian", n: "Neón cian", c: 40, d: 7,  m: ["#d2fbff", "#36d3ff", "#07607f"], glow: "#36d3ff" },
      { id: "cristal",   n: "Cristal",   c: 50, d: 14, m: ["#ffffff", "#bfe0ff", "#7ea6e0"], o: [0.8, 0.45, 0.3], vidrio: true },
      { id: "galaxia",   n: "Galaxia",   c: 60, d: 21, m: ["#8a68f0", "#32208f", "#0b0830"], estrellas: true },
    ],

    /* ── Esfera (bg = color liso · g = degradado radial · ink = tinta · ring = borde) ── */
    esfera: [
      { id: "nocturna",  n: "Esfera Nocturna",     c: 0,  bg: "#0b1424", ink: "#f5f7ff", ring: "#8fd3ff", nota: "El reloj clásico del pueblo de Timit." },
      { id: "atenas",    n: "Mármol de Atenas",    c: 20, g: ["#2c3b57", "#090d16"], ink: "#f5f7ff", ring: "#f5f7ff", nota: "Inspirada en el Liceo de Sócrates." },
      { id: "destello",  n: "Cristal de Destello", c: 20, g: ["#43285f", "#0b132b"], ink: "#ffe6f4", ring: "#ff7ab6", nota: "Refleja los momentos limitados de la vida." },
      { id: "marfil",    n: "Marfil",              c: 10, bg: "#fff6e2", ink: "#3a2a1a", ring: "#b8743a" },
      { id: "pergamino", n: "Pergamino",           c: 15, bg: "#e8d6a8", ink: "#4a3517", ring: "#8a6a2c" },
      { id: "bosque",    n: "Bosque",              c: 20, bg: "#123524", ink: "#d7f2df", ring: "#7dffb0" },
      { id: "cosmos",    n: "Cosmos",              c: 40, d: 14, g: ["#3b2a8f", "#0c0828"], ink: "#efe9ff", ring: "#b69cff", estrellas: true },
    ],

    /* ── Marcas de la esfera ── */
    marcas: [
      { id: "romanos",   n: "Romanos",   c: 0 },
      { id: "numeros",   n: "Números",   c: 0 },
      { id: "rayas",     n: "Rayas",     c: 0 },
      { id: "puntos",    n: "Puntos",    c: 0 },
      { id: "destellos", n: "Destellos", c: 10 },
      { id: "ninguna",   n: "Ninguna",   c: 0 },
    ],

    /* ── Manecillas ── */
    manos: [
      { id: "clasicas",   n: "Agujas Clásicas",     c: 0,  nota: "Sobrias y precisas." },
      { id: "extraviada", n: "Extraviada",          c: 0,  nota: "Una manecilla perdida, como en el libro." },
      { id: "espada",     n: "Espadas de Tiempo",   c: 30, nota: "Manecillas afiladas estilo guardián." },
      { id: "pluma",      n: "Plumas de Timit",     c: 30, nota: "Como la tinta con la que mejora su caligrafía." },
      { id: "flecha",     n: "Flechas",             c: 15 },
      { id: "led",        n: "Barra LED",           c: 30, nota: "Cambia de color sola." },
      { id: "luz",        n: "Hilo de luz",         c: 40, d: 5 },
      { id: "ninguna",    n: "Sin manecillas",      c: 0 },
    ],

    /* ── Color de acento ── */
    color: [
      { id: "cian",     n: "Cian",     c: 0,  col: "#8fd3ff" },
      { id: "rosa",     n: "Rosa",     c: 0,  col: "#ff7ab6" },
      { id: "dorado",   n: "Dorado",   c: 0,  col: "#ffd166" },
      { id: "menta",    n: "Menta",    c: 0,  col: "#7dffb0" },
      { id: "violeta",  n: "Violeta",  c: 10, col: "#b69cff" },
      { id: "rojo",     n: "Rojo",     c: 10, col: "#ff5b5b" },
      { id: "blanco",   n: "Blanco",   c: 0,  col: "#f5f7ff" },
      { id: "arcoiris", n: "Arcoíris", c: 40, d: 7, col: "#ff7ab6", arco: true },
    ],

    /* ── Cara ── */
    ojos: [
      { id: "ninguno",    n: "Sin ojos",   c: 0 },
      { id: "puntos",     n: "Puntos",     c: 0 },
      { id: "felices",    n: "Felices",    c: 0 },
      { id: "brillantes", n: "Brillantes", c: 0 },
      { id: "sueno",      n: "Sueño",      c: 0 },
      { id: "uno",        n: "Uno solo",   c: 10 },
      { id: "gato",       n: "Gato",       c: 10, d: 3 },
    ],
    boca: [
      { id: "ninguna",  n: "Sin boca", c: 0 },
      { id: "sonrisa",  n: "Sonrisa",  c: 0 },
      { id: "o",        n: "Sorpresa", c: 0 },
      { id: "gato",     n: "Gatuna",   c: 0 },
    ],

    /* ── Detalles de la esfera (del libro) ── */
    detalle: [
      { id: "ninguno",  n: "Sin detalle",         c: 0 },
      { id: "burbujas", n: "Letras de Burbujas",  c: 40, nota: "Números hechos de burbujas flotantes." },
      { id: "lampara",  n: "Lámpara de Sócrates", c: 40, nota: "La luz que no se apaga bajo la tormenta." },
      { id: "fuego",    n: "Brasas de Hoguera",   c: 40, nota: "El fuego que enseña a observar la realidad." },
      { id: "lluvia",   n: "Gotas de Lluvia",     c: 40, nota: "Recuerdo del encuentro bajo la lluvia." },
    ],

    /* ── Extras (accesorios fuera del reloj) ── */
    extra: [
      { id: "ninguno",     n: "Nada",       c: 0 },
      { id: "halo",        n: "Halo",       c: 10 },
      { id: "copa",        n: "Sombrero",   c: 15 },
      { id: "gafas",       n: "Gafas",      c: 15 },
      { id: "lazo",        n: "Lazo",       c: 15 },
      { id: "antena",      n: "Antena",     c: 15 },
      { id: "orejas",      n: "Orejas",     c: 15, d: 3 },
      { id: "auriculares", n: "Música",     c: 20, d: 3 },
      { id: "bigote",      n: "Bigote",     c: 15, d: 5 },
      { id: "corona",      n: "Corona",     c: 30, d: 10 },
      { id: "alas",        n: "Alas",       c: 50, d: 14 },
    ],

    /* ── Aura (alrededor del reloj) ── */
    aura: [
      { id: "destello", n: "Destello",  c: 0 },
      { id: "ninguna",  n: "Ninguna",   c: 0 },
      { id: "anillos",  n: "Anillos",   c: 20, d: 3 },
      { id: "estrellas",n: "Estrellas", c: 30, d: 7 },
      { id: "chispas",  n: "Chispas",   c: 40, d: 14 },
      { id: "aurora",   n: "Aurora",    c: 60, d: 30 },
    ],

    /* ── Movimiento en reposo ── */
    mov: [
      { id: "flotar",   n: "Flotar",   c: 0 },
      { id: "pendulo",  n: "Péndulo",  c: 0 },
      { id: "respirar", n: "Respirar", c: 0 },
      { id: "curioso",  n: "Curioso",  c: 0 },
      { id: "rebotar",  n: "Rebotar",  c: 0 },
      { id: "quieto",   n: "Quieto",   c: 0 },
    ],
  };

  /* ── Efectos ambientales de toda la web (1 activo a la vez) ──
     base = cantidad de partículas · col = color propio.
     "polvo" es el efecto por defecto: gratis y activado desde la primera visita. */
  const FX = [
    { id: "polvo",       n: "Polvo de Tiempo",       c: 0,   base: 26, col: "#cfe9ff", nota: "Motas de luz suspendidas en el aire. Viene activado." },
    { id: "burbujas",    n: "Burbujas",              c: 100, d: 5,  base: 14, col: "#8fd3ff" },
    { id: "destellos",   n: "Destellos de Lámpara",  c: 100, base: 16, col: "#ffd166" },
    { id: "chispas",     n: "Chispas de Hoguera",    c: 100, base: 22, col: "#ff9a6b" },
    { id: "lluvia",      n: "Lluvia de Atenas",      c: 100, d: 12, base: 38, col: "#8fd3ff" },
    { id: "luciernagas", n: "Luciérnagas",           c: 100, d: 18, base: 14, col: "#b7ff7a" },
    { id: "arena",       n: "Arena del Tiempo",      c: 100, d: 25, base: 30, col: "#ffd9a0" },
  ];

  /* ── Pestañas del taller (solo = formas donde la pestaña tiene sentido) ── */
  const TABS = [
    { id: "fx",      n: "Efectos" },
    { id: "forma",   n: "Forma" },
    { id: "caja",    n: "Caja" },
    { id: "esfera",  n: "Esfera",     solo: ["pared", "bolsillo", "digital"] },
    { id: "marcas",  n: "Marcas",     solo: ["pared", "bolsillo"] },
    { id: "manos",   n: "Manecillas", solo: ["pared", "bolsillo"] },
    { id: "color",   n: "Color" },
    { id: "ojos",    n: "Ojos" },
    { id: "boca",    n: "Boca" },
    { id: "detalle", n: "Detalles",   solo: ["pared", "bolsillo"] },
    { id: "extra",   n: "Extras" },
    { id: "aura",    n: "Aura" },
    { id: "mov",     n: "Movimiento" },
  ];

  /* Diseño original (el reloj del libro) */
  const DEFAULT = {
    forma: "pared", caja: "bronce", esfera: "nocturna", marcas: "romanos", manos: "clasicas",
    color: "cian", ojos: "puntos", boca: "sonrisa", detalle: "ninguno", extra: "ninguno",
    aura: "destello", mov: "flotar",
  };

  /* Efecto ambiental por defecto: activado, intensidad media, limbo automático */
  const FX_DEFAULT = { on: true, tipo: "polvo", cant: 2, color: "auto", auto: true };

  NS.CAT = CAT;
  NS.FX = FX;
  NS.TABS = TABS;
  NS.DEFAULT = DEFAULT;
  NS.FX_DEFAULT = FX_DEFAULT;
  NS.buscar = (cat, id) => (CAT[cat] || []).find((x) => x.id === id) || (CAT[cat] || [])[0];
  NS.buscarFx = (id) => FX.find((x) => x.id === id) || FX[0];
})();
