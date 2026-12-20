/* "TIEMPO Y VIDA"*/
(function () {
  const el = document.getElementById('bookTitle');
  const text = 'TIEMPO Y VIDA';
  let i = 0;

  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, 95);
    } else {
      el.classList.add('done'); // oculta el cursor parpadeante
    }
  }

  setTimeout(type, 400); // pequeño delay para que se note al cargar
})();

//Cita flotante
(function () {
  const quotes = [
    '"El tiempo no espera a nadie, pero la vida sí."',
    '"Hay decisiones que duran segundos y consecuencias que duran toda la vida."',
    '"No todo lo que se pierde es una pérdida."',
    '"A veces el destino se escribe con errores."',
  ];

  const el = document.getElementById('floatingQuote');
  el.textContent = quotes[Math.floor(Math.random() * quotes.length)];

  // Aparece con fade-in tras el typewriter
  setTimeout(() => el.classList.add('visible'), 1600);
})();


/*PARTÍCULAS*/
(function () {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');

  let W, H, particles;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.floor((W * H) / 14000); // densidad relativa al tamaño
    particles = Array.from({ length: count }, () => ({
      x:   Math.random() * W,
      y:   Math.random() * H,
      r:   Math.random() * 1.4 + 0.3,          // radio 0.3–1.7 px
      dx:  (Math.random() - 0.5) * 0.18,
      dy:  (Math.random() - 0.5) * 0.18,
      o:   Math.random() * 0.5 + 0.15,         // opacidad 0.15–0.65
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(143,211,255,${p.o})`; // acento azul suave
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      // rebote en bordes
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); createParticles(); });
  resize();
  createParticles();
  draw();
})();


/*REPRODUCTOR + BARRA DE PROGRESO*/
(function () {
  const audioPlayer = document.getElementById('audioPlayer');
  const wraps       = document.querySelectorAll('.music-btn-wrap');

  let activeWrap = null;
  let rafId      = null;

  function updateBar(wrap) {
    const bar = wrap.querySelector('.progress-bar');
    if (!bar) return;

    const pct = audioPlayer.duration
      ? (audioPlayer.currentTime / audioPlayer.duration) * 100
      : 0;
    bar.style.width = pct + '%';

    if (!audioPlayer.paused) {
      rafId = requestAnimationFrame(() => updateBar(wrap));
    }
  }

  function stopBar() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  function activateWrap(wrap) {
  
    if (activeWrap && activeWrap !== wrap) {
      activeWrap.classList.remove('playing');
      const prevBar = activeWrap.querySelector('.progress-bar');
      if (prevBar) prevBar.style.width = '0%';
    }
    activeWrap = wrap;
  }

  wraps.forEach(wrap => {
    const btn = wrap.querySelector('.music-btn');
    const src = btn.dataset.audio;
    if (!src) return;

    btn.addEventListener('click', () => {
      const isThisTrack = audioPlayer.src.includes(encodeURIComponent(src).replace(/%20/g, ' '))
                       || audioPlayer.src.endsWith(src);

      if (isThisTrack && !audioPlayer.paused) {
        // Pausar
        audioPlayer.pause();
        wrap.classList.remove('playing');
        stopBar();
        return;
      }

      // Cambiar pista
      activateWrap(wrap);
      audioPlayer.src = src;
      audioPlayer.currentTime = 0;

      audioPlayer.play().then(() => {
        wrap.classList.add('playing');
        stopBar();
        updateBar(wrap);

       
      }).catch(() => {});
    });
  });

 
  audioPlayer.addEventListener('ended', () => {
    if (activeWrap) {
      activeWrap.classList.remove('playing');
      const bar = activeWrap.querySelector('.progress-bar');
      if (bar) bar.style.width = '0%';
    }
    stopBar();
    activeWrap = null;
  });
})();
(function () {
  const naturalezas = [
    {
      icono: '/Mi-pagina-web/assets/iconos/naturaleza/explorador.svg',
      nombre: 'Explorador',
      texto: 'Vas donde otros dudan, porque tu alma florece cuando descubre.'
    },
    {
      icono: '/Mi-pagina-web/assets/iconos/naturaleza/sword.svg',
      nombre: 'Guerrero',
      texto: 'Luchas por lo que quieres, pero nunca olvides que también mereces tu propia paz.'
    },
    {
      icono: '/Mi-pagina-web/assets/iconos/naturaleza/protector.svg',
      nombre: 'Protector',
      texto: 'Defiendes a quienes amas, pero tu corazón también merece refugio.'
    },
    {
      icono: '/Mi-pagina-web/assets/iconos/naturaleza/mediador.svg',
      nombre: 'Mediador',
      texto: 'Tu fuerza está en calmar, unir y darle forma al equilibrio.'
    },
    {
      icono: '/Mi-pagina-web/assets/iconos/naturaleza/sabio.svg',
      nombre: 'Sabio',
      texto: 'Ves más allá de la prisa; tu poder está en comprender antes de decidir.'
    },
  ];

  const btn       = document.getElementById('naturaleza-btn');
  const resultado = document.getElementById('naturaleza-resultado');
  const icono     = document.getElementById('naturaleza-icono');
  const nombre    = document.getElementById('naturaleza-nombre');
  const texto     = document.getElementById('naturaleza-texto');

  btn.addEventListener('click', () => {
    const eleccion = naturalezas[Math.floor(Math.random() * naturalezas.length)];

    icono.src        = eleccion.icono;
    icono.alt        = eleccion.nombre;
    nombre.textContent = eleccion.nombre;
    texto.textContent  = eleccion.texto;

    resultado.classList.add('hidden');
    requestAnimationFrame(() => {
      resultado.classList.remove('hidden');
    });
  });
})();

(function () {

  /* ── Textos para respuesta INCORRECTA ── */
  const textosFallo = [
    'Tu elección abrió un nuevo camino en la vida de Timit.',
    'Tu reacción cambió la historia como la conocemos.',
    'Estás destinado a crear tu propia historia.',
    'La historia no coincide; una nueva línea temporal acaba de abrirse.',
  ];

  /* ── Rangos de puntaje final ── */
  const rangos = [
    {
      min: 50, max: 50,
      titulo: 'Leyenda de Tiempo y Vida',
      desc: 'Tu afinidad con Timit es única.',
    },
    {
      min: 30, max: 40,
      titulo: 'Viajero del Tiempo',
      desc: 'Conoces bien el camino, aunque aún hay momentos por descubrir.',
    },
    {
      min: 10, max: 20,
      titulo: 'Aprendiz',
      desc: 'Estás comenzando a comprender el mundo de Timit.',
    },
    {
      min: 0, max: 0,
      titulo: 'Tu línea temporal es única',
      desc: 'Quizás tu historia aún no ha sido escrita.',
    },
  ];

  // ESCENARIOS — 10 pts por acierto, 5 escenarios = 50 pts/
  const escenarios = [

    /* ── EVENTO 1: La lluvia / Sócrates ── */
    {
      escena: 'Estás herido bajo la lluvia. Una lámpara se enciende entre el agua. Un hombre de barba te observa con calma; parece misterioso, pero tranquilo.',
      opciones: [
        { texto: 'Conversas con él',                             correcta: true  },
        { texto: 'Te vas sin decir nada',                        correcta: false },
        { texto: 'Agradeces la compañía, pero guardas silencio', correcta: false },
        { texto: 'Preguntas quién es',                           correcta: false },
      ],
      textoAcierto: 'Elegiste hablar. La lluvia no fue un obstáculo, sino la puerta de entrada a un encuentro histórico; ese hombre era Sócrates y en Tiempo y Vida, esa conversación se volvió un destello decisivo para Timit.',
      extracto: 'Me llamo Sócrates, ¿Me conoces de algún lado, pequeño?', //EXTRACTO DEL LIBRO
    },

    /* ── EVENTO 2: El reloj viejo ── */
    {
      escena: 'Te detienes frente a un reloj viejo. Sientes que el tiempo pesa más de lo normal.',
      opciones: [
        { texto: 'Lo observas con atención',           correcta: true  },
        { texto: 'Lo ignoras y sigues caminando',      correcta: false },
        { texto: 'Intentas arreglarlo',                correcta: false },
        { texto: 'Preguntas por qué es tan importante', correcta: false },
      ],
      textoAcierto: 'Mirarlo fue entenderlo. El reloj no era solo un objeto, era una advertencia. En el libro, el tiempo aparece como algo que debe ser respetado, no perseguido.',
      extracto: 'El tiempo es valioso, y la vida depende de nuestras acciones, debes mantenerte consciente para lograr controlarla', //EXTRACTO DEL LIBRO
    },

    /* ── EVENTO 3: El cuaderno vacío ── */
    {
      escena: 'Tienes un cuaderno vacío. Quieres escribir algo, pero la caligrafía te traiciona.',
      opciones: [
        { texto: 'Escribes de todos modos',         correcta: false },
        { texto: 'Reescribes hasta que quede bien', correcta: true  },
        { texto: 'Cierras el cuaderno y lo dejas',  correcta: false },
        { texto: 'Pides ayuda',                     correcta: false },
      ],
      textoAcierto: 'Reescribir fue un pequeño sacrificio, pero también una victoria. En Tiempo y Vida, la escritura se vuelve una forma de disciplina, paciencia y crecimiento interior.',
      extracto: 'Mi ortografia es horrible, escribí una pagina y entiendo la mitad.', //EXTRACTO DEL LIBRO
    },

    /* ── EVENTO 4: La discusión familiar ── */
    {
      escena: 'Escuchas una discusión en casa. La tensión pesa más que cualquier ruido.',
      opciones: [
        { texto: 'Intervienes',                                correcta: false },
        { texto: 'Te quedas callado',                          correcta: false },
        { texto: 'Sales de la casa',                           correcta: true  },
        { texto: 'Intentas calmar el ambiente con una frase',  correcta: false },
      ],
      textoAcierto: 'Salir fue la respuesta de Timit; no para huir, sino para buscar aire, sentido y un camino propio dentro del conflicto.',
      extracto: '¡Ya basta!! la luz del dia apenas nos acompaña, no es tiempo de discutir', //EXTRACTO DEL LIBRO
    },

    /* ── EVENTO 5: El fuego ── */
    {
      escena: 'Un fuego arde frente a ti. Sientes que su luz responde al estado de tu mente.',
      opciones: [
        { texto: 'Te acercas',               correcta: false },
        { texto: 'Lo contemplas de lejos',   correcta: true  },
        { texto: 'Intentas apagarlo',        correcta: false },
        { texto: 'Preguntas qué representa', correcta: false },
      ],
      textoAcierto: 'El fuego no solo calienta: enseña. En el libro, el abuelo lo usa como símbolo de reflexión, energía y tiempo que se consume.',
      extracto: 'La hoguera parece estar débil, sus llamas quieren apagarse', //EXTRACTO DEL LIBRO
    },

  ];

    // LÓGICA //

  const iconoPuerta = '/Mi-pagina-web/assets/iconos/eventos/puerta.svg';
  const PTS_ACIERTO = 10;

  const elEscena      = document.getElementById('evento-escena');
  const elPuertas     = document.getElementById('evento-puertas');
  const elIntro       = document.getElementById('evento-intro');
  const elResultado   = document.getElementById('evento-resultado');
  const elResTexto    = document.getElementById('evento-resultado-texto');
  const elExtracto    = document.getElementById('evento-extracto');
  const elSiguiente   = document.getElementById('evento-siguiente');
  const elFinal       = document.getElementById('evento-final');
  const elPuntajeTxt  = document.getElementById('evento-puntaje-texto');
  const elRangoTxt    = document.getElementById('evento-rango-texto');
  const elRangoDesc   = document.getElementById('evento-rango-desc');
  const elReiniciar   = document.getElementById('evento-reiniciar');
  const elContador    = document.getElementById('evento-contador');
  const elPuntosLive  = document.getElementById('evento-puntos-live');

  let cola    = [];   // escenarios mezclados pendientes
  let actual  = 0;    // índice dentro de la cola (0-4)
  let puntos  = 0;

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function iniciar() {
    cola   = shuffle(escenarios);
    actual = 0;
    puntos = 0;
    actualizarLive();
    mostrarEscenario();

    elFinal.classList.add('hidden');
    elResultado.classList.add('hidden');
    elIntro.style.display = '';
  }

  function actualizarLive() {
    elContador.textContent   = `Momento ${actual + 1} de ${escenarios.length}`;
    elPuntosLive.textContent = `⬡ ${puntos} pts`;
  }

  function mostrarEscenario() {
    const s = cola[actual];
    elEscena.textContent = s.escena;
    elPuertas.innerHTML  = '';

    shuffle(s.opciones).forEach(op => {
      const btn = document.createElement('button');
      btn.className = 'puerta-btn';
      btn.innerHTML = `<img src="${iconoPuerta}" alt="Puerta"><span>${op.texto}</span>`;
      btn.addEventListener('click', () => elegir(op, s));
      elPuertas.appendChild(btn);
    });

    actualizarLive();
    elIntro.style.display = '';
    elResultado.classList.add('hidden');
  }

  function elegir(opcion, escenario) {
    elIntro.style.display = 'none';

    if (opcion.correcta) {
      puntos += PTS_ACIERTO;
      elPuntosLive.textContent = `⬡ ${puntos} pts`;
      elResTexto.textContent   = escenario.textoAcierto;

      if (escenario.extracto && escenario.extracto.trim() !== '') {
        elExtracto.textContent = escenario.extracto;
        elExtracto.classList.remove('hidden');
      } else {
        elExtracto.classList.add('hidden');
      }
    } else {
      elResTexto.textContent = textosFallo[Math.floor(Math.random() * textosFallo.length)];
      elExtracto.classList.add('hidden');
    }

    /* Texto del botón según si es el último */
    const esUltimo = actual === escenarios.length - 1;
    elSiguiente.textContent = esUltimo ? '★ Ver resultado final' : '→ Siguiente momento';

    elResultado.classList.remove('hidden');
  }

  elSiguiente.addEventListener('click', () => {
    actual++;
    if (actual >= escenarios.length) {
      mostrarFinal();
    } else {
      elResultado.classList.add('hidden');
      mostrarEscenario();
    }
  });

  function mostrarFinal() {
    elResultado.classList.add('hidden');

    const rango = rangos.find(r => puntos >= r.min && puntos <= r.max)
                || rangos[rangos.length - 1];

    elPuntajeTxt.textContent = `${puntos} / ${escenarios.length * PTS_ACIERTO}`;
    elRangoTxt.textContent   = rango.titulo;
    elRangoDesc.textContent  = rango.desc;

    elFinal.classList.remove('hidden');
    window.dispatchEvent(new CustomEvent('tv:juegoCompletado', {
      detail: { puntos }
    }));
  }

  elReiniciar.addEventListener('click', iniciar);

  /* Arranque */
  iniciar();

})();

(function () {

  /* ════════════════════════════
     CLAVES DE LOCALSTORAGE
     ════════════════════════════ */
  const KEY_PUNTOS      = 'tv_puntos';        // puntos acumulados
  const KEY_CANJEADOS   = 'tv_canjeados';     // array de IDs canjeados
  const KEY_ULTIMO_JUEGO = 'tv_ultimo_juego'; // timestamp del último juego completado

  const MS_24H = 24 * 60 * 60 * 1000;

  /* ════════════════════════════
     HELPERS DE STORAGE
     ════════════════════════════ */
  function getPuntos() {
    return parseInt(localStorage.getItem(KEY_PUNTOS) || '0', 10);
  }

  function setPuntos(n) {
    localStorage.setItem(KEY_PUNTOS, String(n));
  }

  function getCanjeados() {
    try {
      return JSON.parse(localStorage.getItem(KEY_CANJEADOS) || '[]');
    } catch { return []; }
  }

  function addCanjeado(id) {
    const lista = getCanjeados();
    if (!lista.includes(id)) lista.push(id);
    localStorage.setItem(KEY_CANJEADOS, JSON.stringify(lista));
  }

  function puedeJugarHoy() {
    const ultimo = parseInt(localStorage.getItem(KEY_ULTIMO_JUEGO) || '0', 10);
    return Date.now() - ultimo > MS_24H;
  }

  function registrarJuegoCompletado() {
    localStorage.setItem(KEY_ULTIMO_JUEGO, String(Date.now()));
  }

  function tiempoRestante() {
    const ultimo = parseInt(localStorage.getItem(KEY_ULTIMO_JUEGO) || '0', 10);
    const diff   = MS_24H - (Date.now() - ultimo);
    if (diff <= 0) return null;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return `${h}h ${m}m`;
  }

  /* ════════════════════════════
     ELEMENTOS DEL DOM — CANJE
     ════════════════════════════ */
  const elPuntosTotal    = document.getElementById('canje-puntos-total');
  const elAvisoBloqueo   = document.getElementById('canje-aviso-bloqueo');

  function actualizarPanelCanje() {
    const pts = getPuntos();
    elPuntosTotal.textContent = `${pts} pts disponibles`;

    const canjeados = getCanjeados();
    [1, 2, 3].forEach(id => {
      const btn      = document.getElementById(`canje-btn-${id}`);
      const card     = document.getElementById(`canje-card-${id}`);
      const contenido = document.getElementById(`canje-texto-${id}`);
      if (!btn) return;

      if (canjeados.includes(id)) {
        /* Ya canjeado — mostrar contenido, deshabilitar botón */
        btn.textContent = '✅ Desbloqueado';
        btn.classList.add('ya-canjeado');
        btn.disabled = true;
        card.classList.add('desbloqueada');
        contenido.classList.remove('hidden');
      } else {
        const costo = parseInt(btn.dataset.costo, 10);
        btn.disabled = pts < costo;
      }
    });

    /* Aviso si el juego está bloqueado */
    const restante = tiempoRestante();
    if (restante && !puedeJugarHoy()) {
      elAvisoBloqueo.textContent = `⏳ Podrás ganar más puntos en ${restante}. ¡Vuelve mañana!`;
      elAvisoBloqueo.classList.remove('hidden');
    } else {
      elAvisoBloqueo.classList.add('hidden');
    }
  }

  /* ════════════════════════════
     BOTONES DE CANJE
     ════════════════════════════ */
  [1, 2, 3].forEach(id => {
    const btn = document.getElementById(`canje-btn-${id}`);
    if (!btn) return;

    btn.addEventListener('click', () => {
      const costo     = parseInt(btn.dataset.costo, 10);
      const ptsActual = getPuntos();

      if (ptsActual < costo) return;

      setPuntos(ptsActual - costo);
      addCanjeado(id);
      actualizarPanelCanje();
    });
  });

  /* ════════════════════════════
     INTEGRACIÓN CON EL MINIJUEGO
     Al terminar los 5 eventos, sumar puntos al localStorage
     y bloquear el juego por 24h
     ════════════════════════════ */

  /* Esperamos a que el minijuego dispare un evento custom */
  window.addEventListener('tv:juegoCompletado', (e) => {
    const ganados = e.detail.puntos;
    if (!puedeJugarHoy()) return; // ya jugó hoy, no suma

    const nuevos = getPuntos() + ganados;
    setPuntos(nuevos);
    registrarJuegoCompletado();
    actualizarPanelCanje();
  });

  /* Carga inicial */
  actualizarPanelCanje();

})();

/* PORTADAS INTERCALADAS + CALIFICACIÓN DE ESTRELLAS */
(function () {
  const card = document.getElementById('coverCard');
  if (!card) return;

  const covers = card.querySelectorAll('.cover');
  const stars = card.querySelectorAll('.star');
  const label = document.getElementById('ratingLabel');
  let current = 0;
  let hovered = false;

  // Pausa el cambio de portada si el cursor entra (o se toca en móvil)
  card.addEventListener('mouseenter', () => { hovered = true; });
  card.addEventListener('mouseleave', () => { hovered = false; });

  setInterval(() => {
    if (hovered || covers.length < 2) return;
    covers[current].classList.remove('active');
    current = (current + 1) % covers.length;
    covers[current].classList.add('active');
  }, 4500);

  // Calificación interactiva (guardada en el navegador del lector)
  const KEY_RATING = 'tv_user_rating';
  let savedRating = parseInt(localStorage.getItem(KEY_RATING) || '5', 10);

  function paintStars(count) {
    stars.forEach((s, idx) => {
      s.classList.toggle('lit', idx < count);
    });
  }

  paintStars(savedRating);

  stars.forEach((star) => {
    const val = parseInt(star.dataset.val, 10);

    star.addEventListener('mouseenter', () => paintStars(val));
    star.addEventListener('mouseleave', () => paintStars(savedRating));

    star.addEventListener('click', (e) => {
      e.stopPropagation();
      savedRating = val;
      localStorage.setItem(KEY_RATING, String(val));
      paintStars(savedRating);
      if (label) {
        label.textContent = `Christian Yandel · ★ ${val}/5`;
      }
    });
  });

  if (localStorage.getItem(KEY_RATING) && label) {
    label.textContent = `Christian Yandel · ★ ${savedRating}/5`;
  }
})();

/* ══════════════════════════════════════════════
   NOTA DEL AUTOR + RELOJ DE LAS 12 (CICLO 24H)
   ══════════════════════════════════════════════ */
(function () {
  /* 1. CONFIGURACIÓN DE LA NOTA DEL AUTOR (Edita esto cuando quieras) */
  const NOTA_AUTOR = {
    activo: true, // Cambia a false para ocultar la tarjeta temporalmente
    fecha: "Diciembre 2026",
    mensaje: "Gracias por acompañar el viaje de Timit. Muy pronto compartiré avances sobre mi próximo manuscrito... (Ya estamos en NoveLista, seria de gran apoyo si me leen un poco por allí."
  };

  const notaSec = document.getElementById('autor-nota-section');
  const notaTxt = document.getElementById('autor-nota-texto');
  const notaFec = document.getElementById('autor-nota-fecha');

  if (notaSec && notaTxt && notaFec) {
    if (NOTA_AUTOR.activo && NOTA_AUTOR.mensaje.trim() !== "") {
      notaTxt.textContent = `"${NOTA_AUTOR.mensaje}"`;
      notaFec.textContent = NOTA_AUTOR.fecha;
      notaSec.classList.remove('hidden');
    } else {
      notaSec.classList.add('hidden');
    }
  }

  /* 2. RELOJ DE LAS 12 (Sincronizado con tv_ultimo_juego) */
  const KEY_ULTIMO_JUEGO = 'tv_ultimo_juego';
  const MS_24H = 24 * 60 * 60 * 1000;

  const wrap = document.getElementById('reloj-ciclo-wrap');
  const manecillaH = document.getElementById('manecilla-hora');
  const manecillaM = document.getElementById('manecilla-min');
  const titulo = document.getElementById('reloj-estado-titulo');
  const subtitulo = document.getElementById('canje-aviso-bloqueo');

  if (!wrap || !manecillaH || !manecillaM) return;

  function actualizarReloj() {
    const ultimo = parseInt(localStorage.getItem(KEY_ULTIMO_JUEGO) || '0', 10);
    const transcurrido = Date.now() - ultimo;

    if (!ultimo || transcurrido >= MS_24H) {
      // Ya pasó el día o nunca ha jugado: ambas manecillas a las 12:00 (0 grados)
      manecillaH.style.transform = 'rotate(0deg)';
      manecillaM.style.transform = 'rotate(0deg)';
      wrap.classList.add('en-punto');
      if (titulo) titulo.textContent = '🕛 El reloj marca las 12';
      if (subtitulo) {
        subtitulo.textContent = 'Un nuevo ciclo ha comenzado. Puedes ganar puntos hoy.';
        subtitulo.classList.remove('hidden');
      }
    } else {
      // El día sigue corriendo: calcula el progreso de 0 a 1 (equivale a 12 horas en la esfera)
      const progreso = transcurrido / MS_24H;
      const gradosHora = progreso * 360;
      const gradosMin = (progreso * 12 * 360) % 360;

      manecillaH.style.transform = `rotate(${gradosHora}deg)`;
      manecillaM.style.transform = `rotate(${gradosMin}deg)`;
      wrap.classList.remove('en-punto');

      const diff = MS_24H - transcurrido;
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);

      if (titulo) titulo.textContent = '⏳ El tiempo sigue su curso...';
      if (subtitulo) {
        subtitulo.textContent = `Las manecillas volverán a las 12 en ${h}h ${m}m.`;
        subtitulo.classList.remove('hidden');
      }
    }
  }

  actualizarReloj();
  setInterval(actualizarReloj, 30000); // Actualiza cada 30 segundos
  window.addEventListener('tv:juegoCompletado', actualizarReloj);
})();

/* ══════════════════════════════════════════════
   RACHA FLOTANTE + RELOJ-TUNING + LIMBO TEMPORAL
   ══════════════════════════════════════════════ */
(function () {
  const KEY_PUNTOS = 'tv_puntos';
  const KEY_TUNING = 'tv_reloj_tuning_v1';
  const KEY_RACHA  = 'tv_racha_data';

  /* ── 1. Racha Diaria Flotante ── */
  const btnRacha = document.getElementById('racha-flotante');
  const elRachaDias = document.getElementById('racha-dias');
  const elRachaPts  = document.getElementById('racha-pts-mini');

  function actualizarRacha() {
    const hoy = new Date().toISOString().slice(0, 10);
    let data = { dias: 1, ultimaFecha: hoy };
    try {
      const saved = JSON.parse(localStorage.getItem(KEY_RACHA));
      if (saved && saved.ultimaFecha) {
        if (saved.ultimaFecha === hoy) {
          data = saved;
        } else {
          const ayer = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          data.dias = (saved.ultimaFecha === ayer) ? saved.dias + 1 : 1;
          data.ultimaFecha = hoy;
        }
      }
    } catch {}
    localStorage.setItem(KEY_RACHA, JSON.stringify(data));
    if (elRachaDias) elRachaDias.textContent = `${data.dias} ${data.dias === 1 ? 'día' : 'días'}`;
  }

  if (btnRacha) {
    btnRacha.addEventListener('click', () => {
      const sec = document.getElementById('tuning-section');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ── 2. Catálogo de Piezas SVG y Efectos (100 pts cada FX) ── */
  const CATALOGO = {
    esferas: [
      { id: 'esf_base', nombre: 'Esfera Nocturna', desc: 'El reloj clásico del pueblo de Timit.', costo: 0, fill: 'rgba(8,17,29,0.85)', stroke: '#8fd3ff' },
      { id: 'esf_atenas', nombre: 'Mármol de Atenas', desc: 'Inspirada en el Liceo de Sócrates.', costo: 20, fill: 'url(#grad-atenas)', stroke: '#f5f7ff' },
      { id: 'esf_destello', nombre: 'Cristal de Destello', desc: 'Refleja los momentos limitados de la vida.', costo: 20, fill: 'url(#grad-destello)', stroke: '#ff7ab6' },
    ],
    agujas: [
      { id: 'agu_base', nombre: 'Agujas Clásicas', desc: 'Sobrias y precisas.', costo: 0, tipo: 'base' },
      { id: 'agu_espada', nombre: 'Espadas de Tiempo', desc: 'Manecillas afiladas estilo guardián.', costo: 30, tipo: 'espada' },
      { id: 'agu_pluma', nombre: 'Plumas de Timit', desc: 'Como la tinta con la que mejora su caligrafía.', costo: 30, tipo: 'pluma' },
    ],
    accesorios: [
      {
        id: 'acc_ninguno', nombre: 'Sin detalle', desc: 'Esfera despejada.', costo: 0,
        svg: ''
      },
      {
        id: 'acc_burbujas', nombre: 'Letras de Burbujas', desc: 'Números hechos de burbujas flotantes.', costo: 40,
        fxId: 'fx_burbujas', fxNombre: 'Burbujas en la web', fxCosto: 100,
        svg: `
          <circle cx="100" cy="30" r="7" fill="rgba(143,211,255,0.25)" stroke="#8fd3ff" stroke-width="1.5"/>
          <circle cx="170" cy="100" r="6" fill="rgba(143,211,255,0.25)" stroke="#8fd3ff" stroke-width="1.5"/>
          <circle cx="100" cy="170" r="7" fill="rgba(143,211,255,0.25)" stroke="#8fd3ff" stroke-width="1.5"/>
          <circle cx="30" cy="100" r="6" fill="rgba(143,211,255,0.25)" stroke="#8fd3ff" stroke-width="1.5"/>
          <circle cx="145" cy="52" r="4" fill="rgba(255,122,182,0.3)" stroke="#ff7ab6" stroke-width="1"/>
          <circle cx="55" cy="148" r="4" fill="rgba(255,122,182,0.3)" stroke="#ff7ab6" stroke-width="1"/>`
      },
      {
        id: 'acc_lampara', nombre: 'Lámpara de Sócrates', desc: 'La luz que no se apaga bajo la tormenta.', costo: 40,
        fxId: 'fx_destellos', fxNombre: 'Destellos de Lámpara', fxCosto: 100,
        svg: `
          <path d="M92 142 L108 142 L104 156 L96 156 Z" fill="#ffd166" opacity="0.85"/>
          <circle cx="100" cy="136" r="6" fill="#fff3b0"/>
          <circle cx="100" cy="136" r="14" fill="rgba(255,209,102,0.2)"/>`
      },
      {
        id: 'acc_fuego', nombre: 'Brasas de Hoguera', desc: 'El fuego que enseña a observar la realidad.', costo: 40,
        fxId: 'fx_chispas', fxNombre: 'Chispas de Hoguera', fxCosto: 100,
        svg: `
          <path d="M100 132 C108 144, 106 156, 100 158 C94 156, 92 144, 100 132 Z" fill="#ff7ab6"/>
          <path d="M100 140 C104 147, 103 154, 100 155 C97 154, 96 147, 100 140 Z" fill="#ffd166"/>`
      },
      {
        id: 'acc_lluvia', nombre: 'Gotas de Lluvia', desc: 'Recuerdo del encuentro bajo la lluvia.', costo: 40,
        fxId: 'fx_lluvia', fxNombre: 'Lluvia de Atenas', fxCosto: 100,
        svg: `
          <path d="M65 55 Q68 62 65 65 Q62 62 65 55 Z" fill="#8fd3ff"/>
          <path d="M135 60 Q138 67 135 70 Q132 67 135 60 Z" fill="#8fd3ff"/>
          <path d="M72 130 Q75 137 72 140 Q69 137 72 130 Z" fill="#8fd3ff"/>`
      }
    ]
  };

  /* ── 3. Estado guardado ── */
  let state = {
    comprados: ['esf_base', 'agu_base', 'acc_ninguno'],
    fxComprados: [],
    equipado: { esferas: 'esf_base', agujas: 'agu_base', accesorios: 'acc_ninguno' },
    fxActivo: null // Solo 1 animación global activa a la vez
  };

  try {
    const saved = JSON.parse(localStorage.getItem(KEY_TUNING));
    if (saved) state = { ...state, ...saved };
  } catch {}

  function saveState() {
    localStorage.setItem(KEY_TUNING, JSON.stringify(state));
  }

  function getPts() {
    return parseInt(localStorage.getItem(KEY_PUNTOS) || '0', 10);
  }

  function setPts(n) {
    localStorage.setItem(KEY_PUNTOS, String(n));
    const elCanje = document.getElementById('canje-puntos-total');
    if (elCanje) elCanje.textContent = `${n} pts disponibles`;
    actualizarSaldoUI();
  }

  function actualizarSaldoUI() {
    const pts = getPts();
    const elTuningPts = document.getElementById('tuning-puntos-txt');
    if (elTuningPts) elTuningPts.textContent = `${pts} pts`;
    if (elRachaPts) elRachaPts.textContent = `${pts} pts`;
  }

  /* ── 4. Renderizar el Reloj SVG ── */
  function renderRelojSVG() {
    const esf = CATALOGO.esferas.find(x => x.id === state.equipado.esferas) || CATALOGO.esferas[0];
    const agu = CATALOGO.agujas.find(x => x.id === state.equipado.agujas) || CATALOGO.agujas[0];
    const acc = CATALOGO.accesorios.find(x => x.id === state.equipado.accesorios) || CATALOGO.accesorios[0];

    const svgEsfera = document.getElementById('svg-esfera');
    const svgCapaAcc = document.getElementById('svg-capa-accesorio');
    const svgManecillas = document.getElementById('svg-manecillas');

    if (svgEsfera) {
      svgEsfera.setAttribute('fill', esf.fill);
      svgEsfera.setAttribute('stroke', esf.stroke);
    }
    if (svgCapaAcc) {
      svgCapaAcc.innerHTML = acc.svg || '';
    }
    if (svgManecillas) {
      if (agu.tipo === 'espada') {
        svgManecillas.innerHTML = `
          <polygon points="100,46 104,100 96,100" fill="#ff7ab6" />
          <polygon points="146,100 100,103 100,97" fill="#8fd3ff" />`;
      } else if (agu.tipo === 'pluma') {
        svgManecillas.innerHTML = `
          <path d="M100 100 Q92 72 100 48 Q108 72 100 100 Z" fill="#ffd166" />
          <path d="M100 100 Q124 93 145 100 Q124 107 100 100 Z" fill="#8fd3ff" />`;
      } else {
        svgManecillas.innerHTML = `
          <line x1="100" y1="100" x2="100" y2="54" stroke="#f5f7ff" stroke-width="4.5" stroke-linecap="round" />
          <line x1="100" y1="100" x2="138" y2="100" stroke="#8fd3ff" stroke-width="3" stroke-linecap="round" />`;
      }
    }
  }

  /* ── 5. Motor de Efectos Ambientales (1 solo activo a la vez) ── */
  const fxLayer = document.getElementById('tuning-fx-layer');
  const elFxActual = document.getElementById('tuning-anim-actual');

  function aplicarEfectoGlobal(fxId) {
    state.fxActivo = fxId;
    saveState();

    if (!fxLayer) return;
    fxLayer.innerHTML = '';

    const accObj = CATALOGO.accesorios.find(a => a.fxId === fxId);
    if (elFxActual) elFxActual.textContent = accObj ? accObj.fxNombre : 'Ninguno';
    if (!fxId) return;

    const count = 18;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'fx-particula';
      el.style.left = `${Math.random() * 100}%`;
      const dur = 5 + Math.random() * 6;
      const delay = -(Math.random() * 8);
      el.style.animationDuration = `${dur}s`;
      el.style.animationDelay = `${delay}s`;

      if (fxId === 'fx_burbujas') {
        const size = 10 + Math.random() * 18;
        el.classList.add('fx-burbuja');
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
      } else if (fxId === 'fx_destellos') {
        const size = 4 + Math.random() * 6;
        el.classList.add('fx-destello');
        el.style.top = `${Math.random() * 100}%`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
      } else if (fxId === 'fx_chispas') {
        el.classList.add('fx-chispa');
      } else if (fxId === 'fx_lluvia') {
        el.classList.add('fx-lluvia');
        el.style.animationDuration = `${1.1 + Math.random() * 0.8}s`;
      }
      fxLayer.appendChild(el);
    }
  }

  /* ── 6. Renderizar Catálogo y Pestañas ── */
  let catActual = 'esferas';
  const grid = document.getElementById('tuning-items-grid');

  function renderCatalogo() {
    if (!grid) return;
    grid.innerHTML = '';
    const pts = getPts();
    const items = CATALOGO[catActual] || [];

    items.forEach(item => {
      const comprado = state.comprados.includes(item.id);
      const equipado = state.equipado[catActual] === item.id;

      const card = document.createElement('div');
      card.className = `tuning-item ${equipado ? 'equipado' : ''}`;

      let botonesHTML = '';
      if (!comprado) {
        botonesHTML += `<button class="t-btn" data-action="buy" data-id="${item.id}" ${pts < item.costo ? 'disabled' : ''}>🪙 Comprar (${item.costo} pts)</button>`;
      } else {
        botonesHTML += `<button class="t-btn" data-action="equip" data-id="${item.id}" ${equipado ? 'disabled' : ''}>${equipado ? '✅ Equipado' : 'Equipar pieza'}</button>`;
      }

      if (item.fxId) {
        const fxComprado = state.fxComprados.includes(item.fxId);
        const fxEncendido = state.fxActivo === item.fxId;

        if (!comprado) {
          botonesHTML += `<button class="t-btn" disabled>🔒 Requiere pieza para FX</button>`;
        } else if (!fxComprado) {
          botonesHTML += `<button class="t-btn" data-action="buy-fx" data-fx="${item.fxId}" ${pts < item.fxCosto ? 'disabled' : ''}>✨ Desbloquear FX (${item.fxCosto} pts)</button>`;
        } else {
          botonesHTML += `<button class="t-btn ${fxEncendido ? 'fx-on' : ''}" data-action="toggle-fx" data-fx="${item.fxId}">${fxEncendido ? '⏸ Desactivar FX' : '▶ Activar FX'}</button>`;
        }
      }

      card.innerHTML = `
        <div>
          <h3 class="tuning-item-title">${item.nombre}</h3>
          <p class="tuning-item-desc">${item.desc}</p>
        </div>
        <div class="tuning-item-actions">
          ${botonesHTML}
        </div>
      `;
      grid.appendChild(card);
    });
  }

  if (grid) {
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn || btn.disabled) return;

      registrarActividadTuning();
      const action = btn.dataset.action;
      const pts = getPts();

      if (action === 'buy') {
        const item = CATALOGO[catActual].find(x => x.id === btn.dataset.id);
        if (item && pts >= item.costo) {
          setPts(pts - item.costo);
          state.comprados.push(item.id);
          state.equipado[catActual] = item.id;
          saveState();
        }
      } else if (action === 'equip') {
        state.equipado[catActual] = btn.dataset.id;
        saveState();
      } else if (action === 'buy-fx') {
        const item = CATALOGO.accesorios.find(x => x.fxId === btn.dataset.fx);
        if (item && pts >= item.fxCosto) {
          setPts(pts - item.fxCosto);
          state.fxComprados.push(item.fxId);
          aplicarEfectoGlobal(item.fxId);
        }
      } else if (action === 'toggle-fx') {
        const nuevoFx = (state.fxActivo === btn.dataset.fx) ? null : btn.dataset.fx;
        aplicarEfectoGlobal(nuevoFx);
      }

      renderRelojSVG();
      renderCatalogo();
    });
  }

  document.querySelectorAll('.tuning-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tuning-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      catActual = tab.dataset.cat;
      registrarActividadTuning();
      renderCatalogo();
    });
  });

  /* ── 7. Easter Egg: Limbo Temporal (si pasa +45s mirando/editando el reloj) ── */
  let segundosEditando = 0;
  let enTaller = false;
  const tuningSec = document.getElementById('tuning-section');
  const limboBanner = document.getElementById('limbo-banner');

  function registrarActividadTuning() {
    enTaller = true;
  }

  if (tuningSec) {
    tuningSec.addEventListener('mouseenter', () => { enTaller = true; });
    tuningSec.addEventListener('mouseleave', () => {
      enTaller = false;
      segundosEditando = 0;
      document.body.classList.remove('en-limbo');
      if (limboBanner) limboBanner.classList.add('hidden');
    });
  }

  setInterval(() => {
    if (!enTaller) return;
    segundosEditando++;
    if (segundosEditando >= 45 && !document.body.classList.contains('en-limbo')) {
      document.body.classList.add('en-limbo');
      if (limboBanner) limboBanner.classList.remove('hidden');
    }
  }, 1000);

  /* ── Arranque inicial ── */
  actualizarRacha();
  actualizarSaldoUI();
  renderRelojSVG();
  renderCatalogo();
  aplicarEfectoGlobal(state.fxActivo);

  window.addEventListener('tv:juegoCompletado', () => {
    setTimeout(() => {
      actualizarSaldoUI();
      renderCatalogo();
    }, 100);
  });
})();
