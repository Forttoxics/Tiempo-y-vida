/* El Narrador — asistente de "Tiempo y Vida"
 *
 * Modo IA:     si CONFIG.API_URL tiene la URL de tu Worker de Cloudflare, le pregunta a él.
 * Modo básico: sin URL (o si el Worker falla / se acaba el cupo diario), responde con la
 *              información de ia-conocimiento.js, sin IA. Así el asistente nunca queda muerto.
 */
(() => {
  "use strict";

  const CONFIG = {
    API_URL: "https://twilight-cake-2c26.alisonvillalobos15.workers.dev", // URL de tu Worker de Cloudflare (vacío = solo modo básico)
    MAX_HISTORY: 8,
    TIMEOUT_MS: 25000,
    AMAZON: "https://www.amazon.com/dp/B0GDV7CG6M",
    WATTPAD: "https://www.wattpad.com/story/403445678-tiempo-y-vida",
    INSTAGRAM: "https://www.instagram.com/yandellvillalobos",
  };

  const SUGGESTIONS = [
    "¿Quién es Timit?",
    "¿Qué son los destellos?",
    "¿Quién es Radi?",
    "¿Qué representa el reloj?",
    "¿Dónde puedo leerlo?",
  ];

  const K = window.TIEMPO_VIDA_KNOWLEDGE || {};
  const $ = (id) => document.getElementById(id);
  const panel = $("ia-panel");
  const launcher = $("ia-launcher");
  const closeButton = $("ia-close");
  const form = $("ia-form");
  const input = $("ia-input");
  const messagesBox = $("ia-messages");
  const sendButton = $("ia-send");
  const chipsBox = $("ia-chips");
  const spoilersBox = $("ia-spoilers");
  const modeLabel = $("ia-mode");
  const dot = $("ia-dot");
  const status = $("ia-status");
  if (!panel || !launcher || !form) return;

  /* ── Búsqueda en la base de conocimiento (idéntica en cliente y Worker) ── */
  const STOP = new Set(("de la el los las un una unos unas y o a en que es son por con para del al se su sus lo le les " +
    "me mi tu te como mas pero si no ya hay fue ser este esta esto ese esa eso muy sobre entre cuando donde quien quienes " +
    "cual cuales porque dime puedes quiero saber hablame explica explicame cuentame").split(" "));

  const norm = (s) => String(s || "").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

  // Raíz muy simple: primeras 5 letras ("destellos" y "destello" coinciden)
  const stems = (s) => norm(s).split(" ").filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.slice(0, 5));

  function buildChunks(K) {
    const out = [];
    const add = (kind, title, parts, spoilerText, spoilerOnly) => {
      const text = parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
      out.push({
        kind, title, text,
        spoilerText: spoilerText || "",
        spoilerOnly: !!spoilerOnly,
        t: new Set(stems(title)),
        b: new Set(stems(text)),
      });
    };
    const open = (x) => (x ? `Abierto: ${x}` : "");
    (K.characters || []).forEach((c) => add("Personaje", c.name,
      [c.role ? `${c.role}.` : "", c.canon, c.relationships, c.development, c.ideas, c.note, open(c.openQuestions)], c.spoiler));
    (K.concepts || []).forEach((c) => add("Concepto", c.term,
      [c.canon, c.interpretation ? `Interpretación: ${c.interpretation}` : "", c.note, open(c.openQuestions)]));
    (K.groupsAndMysteries || []).forEach((c) => add("Misterio", c.name, [c.canon, open(c.openQuestions)]));
    (K.setting || []).forEach((c) => add("Ambientación", c.name, [c.canon, c.note]));
    (K.chronology || []).forEach((c) => add("Cronología", c.stage.replace(/^\d+\.\s*/, ""),
      [c.canon, open(c.openQuestions)], "", /^(14|15)\./.test(c.stage)));
    (K.faq || []).forEach((c) => add("faq", c.question, [c.answer], "", /al final|mascota/i.test(c.question)));
    return out;
  }

  // Devuelve [{c, s}] ordenado de mayor a menor coincidencia
  function rank(chunks, query, spoilers) {
    const qs = new Set(stems(query));
    if (!qs.size) return [];
    return chunks
      .filter((c) => spoilers || !c.spoilerOnly)
      .map((c) => {
        let s = 0;
        for (const w of qs) s += c.t.has(w) ? 3 : c.b.has(w) ? 1 : 0;
        if (s > 0 && c.kind === "faq") s += 1;
        // Si todo el título (p. ej. "Habert") aparece en la pregunta, esa ficha es la más directa
        if (s > 0 && c.t.size && [...c.t].every((w) => qs.has(w))) s += 2;
        return { c, s };
      })
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s);
  }


  const chunks = buildChunks(K);
  const WHERE = /\b(compr\w*|amazon|wattpad|adelanto|gratis|resen\w*|conseguir|descargar)\b|donde.*\b(leer\w*|compr\w*|consig\w*|encuentr\w*)\b/;
  const SUMMARY = /\b(trata|sinopsis|resumen|argumento)\b|de que va\b/;
  const GREETING = /^(hola|buenas|hey|saludos|buen dia|buenos dias|buenas tardes|buenas noches)\b/;

  let history = [];
  let busy = false;
  let greeted = false;

  /* ── Respuesta local (modo básico) ── */
  function localAnswer(question, spoilers) {
    const q = norm(question);
    if (GREETING.test(q) && q.split(" ").length <= 4) {
      return "Ah… un viajero. Pregúntame por Timit, sus personajes, sus destellos o sus misterios.";
    }
    if (WHERE.test(q)) {
      return `Puedes leer "Tiempo y Vida" en Amazon (${CONFIG.AMAZON}) o en Wattpad (${CONFIG.WATTPAD}). En esta misma web hay un adelanto gratuito, y si dejas tu reseña puedes recibir el libro completo.`;
    }
    if (SUMMARY.test(q) && K.summary) {
      return K.summary.split(/\n\n/).slice(0, 2).join("\n\n");
    }
    // La mejor coincidencia entre TODO el contenido: si es de desenlace y no hay permiso, se avisa
    const all = rank(chunks, question, true);
    if (!spoilers && all.length && all[0].s >= 3 && all[0].c.spoilerOnly) {
      return "Eso ya toca el desenlace. Si quieres saberlo, activa «Permitir spoilers» y vuelve a preguntar.";
    }
    const ranked = rank(chunks, question, spoilers);
    if (!ranked.length || ranked[0].s < 3) {
      return `Eso no lo tengo confirmado en la información del autor. Puedes leer el adelanto o preguntarle directamente a Christian en Instagram (${CONFIG.INSTAGRAM}).`;
    }
    const top = ranked[0].c;
    const base = clip(top.kind === "faq" ? top.text : `${top.title}: ${top.text}`, 600);
    return base + (spoilers && top.spoilerText ? " " + clip(top.spoilerText, 450) : "");
  }

  // Recorta en el último punto antes del límite para no cortar frases a la mitad
  function clip(text, max) {
    if (text.length <= max) return text;
    const cut = text.slice(0, max);
    const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(".\n"));
    return (end > max * 0.5 ? cut.slice(0, end + 1) : cut.trimEnd() + "…");
  }

  /* ── Respuesta con IA (Worker de Cloudflare) ── */
  const fail = (code, extra = {}) => Object.assign(new Error(code), { code }, extra);

  async function askRemote(question, spoilers) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), CONFIG.TIMEOUT_MS);
    try {
      let res;
      try {
        res = await fetch(CONFIG.API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [...history.slice(-CONFIG.MAX_HISTORY), { role: "user", content: question }],
            spoilers,
          }),
          signal: ctrl.signal,
        });
      } catch (e) {
        // fetch solo lanza si no hay red, la URL está mal, el navegador bloqueó por CORS o se agotó el tiempo
        throw fail(e.name === "AbortError" ? "timeout" : "network");
      }
      if (res.status === 429) throw fail("limit");
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw fail("http", { status: res.status, detail: body && (body.detail || body.error) });
      }
      let data;
      try { data = await res.json(); } catch { throw fail("format"); }
      if (typeof data.reply !== "string" || !data.reply.trim()) throw fail("format");
      return data.reply.trim();
    } finally {
      clearTimeout(timer);
    }
  }

  // Frase corta con la causa del fallo (para el pie del panel)
  function reasonOf(err) {
    switch (err.code) {
      case "network": return "el Worker no respondió: URL, CORS o red";
      case "timeout": return "el Worker tardó demasiado";
      case "format":  return "el Worker devolvió un formato inesperado";
      case "http":
        if (err.status === 403) return "origen no autorizado en el Worker";
        if (err.status === 500) return err.detail || "error interno del Worker";
        if (err.status === 502) return "la IA del Worker falló";
        return "error " + err.status;
      default: return "error desconocido";
    }
  }

  // Escribe /diagnostico en el chat para ver el estado del Worker sin abrir herramientas de desarrollo
  async function runDiagnostic() {
    const out = ["Diagnóstico del Narrador", `Página: ${location.origin}`];
    if (!CONFIG.API_URL) return out.concat("API_URL está vacío: solo hay modo básico.").join("\n");
    out.push(`Worker: ${CONFIG.API_URL}`);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const res = await fetch(CONFIG.API_URL + (CONFIG.API_URL.includes("?") ? "&" : "?") + "test=1", { signal: ctrl.signal });
      const data = await res.json().catch(() => null);
      if (!data) {
        out.push(`El Worker respondió HTTP ${res.status} pero no con JSON: parece que no tiene el código de worker.js.`);
      } else if (!("ai" in data)) {
        out.push(`El Worker responde, pero es la versión anterior (sin diagnóstico). Vuelve a pegar el worker.js nuevo. (${data.error || "sin detalle"})`);
      } else {
        out.push(`Binding de IA (variable AI): ${data.ai ? "sí" : "NO — agrégalo en Settings → Bindings"}`);
        (data.pruebas || []).forEach((p) =>
          out.push(`${p.ok ? "✓" : "✗"} ${p.modelo} (${p.ms} ms)${p.ok ? "" : ": " + p.error}`));
        out.push(`Orígenes permitidos: ${(data.origenes || []).join(", ") || "(ninguno)"}`);
        if (data.origenes && !data.origenes.includes(location.origin) && !/^http:\/\/(localhost|127\.0\.0\.1)/.test(location.origin)) {
          out.push("⚠ Tu página no está en esa lista: agrégala a ORIGINS_EXACT en el Worker.");
        }
      }
    } catch {
      out.push("No pude leer la respuesta del Worker. Causas probables: tu página no está en ORIGINS_EXACT, la URL tiene un error o el Worker no está desplegado.");
    } finally {
      clearTimeout(timer);
    }
    return out.join("\n");
  }

  /* ── UI ── */
  function setMode(mode, notice) {
    const ai = mode === "ai";
    dot.classList.toggle("is-basic", !ai);
    modeLabel.textContent = ai ? "Responde con IA" : "Modo básico (sin IA)";
    status.textContent = notice ||
      (ai ? "Respondo con IA usando solo la información del autor."
          : "Respondo con la información del autor, sin IA.");
  }

  function addMessage(text, who = "bot", extraClass = "") {
    const article = document.createElement("article");
    article.className = `ia-message ${who === "user" ? "ia-user-message" : "ia-bot-message"} ${extraClass}`.trim();
    const p = document.createElement("p");
    p.textContent = text;
    article.appendChild(p);
    messagesBox.appendChild(article);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return article;
  }

  function addTyping() {
    const article = document.createElement("article");
    article.className = "ia-message ia-bot-message ia-typing";
    article.setAttribute("aria-label", "El Narrador está escribiendo");
    article.innerHTML = "<span></span><span></span><span></span>";
    messagesBox.appendChild(article);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return article;
  }

  function setBusy(value) {
    busy = value;
    sendButton.disabled = value;
    input.disabled = value;
    chipsBox.querySelectorAll("button").forEach((b) => (b.disabled = value));
  }

  function renderChips() {
    SUGGESTIONS.forEach((text) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ia-chip";
      b.textContent = text;
      b.addEventListener("click", () => handleQuestion(text));
      chipsBox.appendChild(b);
    });
  }

  async function handleQuestion(question) {
    question = question.trim();
    if (!question || busy) return;
    addMessage(question, "user");
    input.value = "";
    input.style.height = "auto";
    const pending = addTyping();
    setBusy(true);

    if (question.toLowerCase() === "/diagnostico") {
      const report = await runDiagnostic();
      pending.remove();
      addMessage(report, "bot");
      setBusy(false);
      input.focus();
      return;
    }

    const spoilers = spoilersBox.checked;
    let answer = "";
    let mode = "basic";
    let notice = "";

    if (CONFIG.API_URL) {
      try {
        answer = await askRemote(question, spoilers);
        mode = "ai";
      } catch (err) {
        console.warn("[Narrador] IA no disponible:", err);
        notice = err.code === "limit"
          ? "Se agotó el cupo de IA por ahora; respondo en modo básico."
          : `No pude conectar con la IA (${reasonOf(err)}); respondí en modo básico. Escribe /diagnostico para ver más.`;
      }
    }
    if (!answer) answer = localAnswer(question, spoilers);

    pending.remove();
    addMessage(answer, "bot");
    history.push({ role: "user", content: question }, { role: "assistant", content: answer });
    history = history.slice(-CONFIG.MAX_HISTORY);
    setMode(mode, notice);
    setBusy(false);
    input.focus();
  }

  function openPanel() {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    if (!greeted) {
      greeted = true;
      addMessage('Ah… siento pasos entre mis páginas. Bienvenido, viajero. Soy El Narrador, guardián de "Tiempo y Vida". Pregúntame por su historia, sus personajes o sus misterios. Evitaré los spoilers, salvo que tú me los pidas.', "bot");
    }
    setTimeout(() => input.focus(), 60);
  }

  function closePanel() {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  launcher.addEventListener("click", () => (panel.hidden ? openPanel() : closePanel()));
  closeButton.addEventListener("click", closePanel);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) closePanel();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleQuestion(input.value);
  });
  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 110)}px`;
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  renderChips();
  setMode(CONFIG.API_URL ? "ai" : "basic");
})();
