// ==========================================
// 1. BANCO DE DATOS DEL PLAN DE 6 MESES
// ==========================================
const SIX_MONTH_PLAN = [
  {
    month: 1,
    phase: "FASE 1 • Cimientos y Oído",
    subtitle: "Objetivo Mes 1: Dominar las primeras 100 palabras + Pimsleur básico + Videos con subtítulos en ESPAÑOL.",
    subtitleRule: "Subtítulos obligatorios: ESPAÑOL (para asociar significado sin frustración).",
    vocabGoal: "100 palabras más comunes (4 palabras nuevas por día + repaso).",
    methodNote: "Repite en voz alta en Misión 1 sin miedo a equivocarte; el micrófono evaluará tu pronunciación."
  },
  {
    month: 2,
    phase: "FASE 1 • Consolidación Auditiva",
    subtitle: "Objetivo Mes 2: Completar 250 palabras + Nivel 2 Pimsleur + Videos con subtítulos en ESPAÑOL.",
    subtitleRule: "Subtítulos: ESPAÑOL, pero intenta mirar menos el texto y escuchar más.",
    vocabGoal: "250 palabras acumuladas + conectores frecuentes.",
    methodNote: "Canta en voz alta durante la Misión 2 leyendo la letra en inglés."
  },
  {
    month: 3,
    phase: "FASE 2 • Transición Assimil",
    subtitle: "Objetivo Mes 3: Subir a 500 palabras + Subtítulos en INGLÉS + Estilo Assimil.",
    subtitleRule: "Subtítulos obligatorios: INGLÉS (prohibido el español en videos).",
    vocabGoal: "500 palabras más comunes + repaso espaciado.",
    methodNote: "En Misión 1 y 4 practicamos estructuras completas tipo Assimil."
  },
  {
    month: 4,
    phase: "FASE 2 • Retención Espaciada",
    subtitle: "Objetivo Mes 4: Consolidar 750 palabras + Repaso inverso (Lección actual + Lección 1).",
    subtitleRule: "Subtítulos: INGLÉS + Anotar expresiones repetidas en el editor.",
    vocabGoal: "750 palabras + verbos irregulares esenciales.",
    methodNote: "Aplica la regla del video: combina lección nueva con repaso desde la lección 1."
  },
  {
    month: 5,
    phase: "FASE 3 • Oído Puro y Dictado Glossika",
    subtitle: "Objetivo Mes 5: Llegar a 1,000 palabras + Videos SIN SUBTÍTULOS + Dictado.",
    subtitleRule: "Subtítulos: DESACTIVADOS (entrenamiento de oído puro).",
    vocabGoal: "1,000 palabras más comunes.",
    methodNote: "En Misión 4 escribe exactamente lo que escuchas (método Glossika)."
  },
  {
    month: 6,
    phase: "FASE 4 • Fluidez y Producción Real",
    subtitle: "Objetivo Mes 6: Producción oral y escrita libre + Medios reales sin subtítulos.",
    subtitleRule: "Inmersión 100% en inglés (noticias, podcasts y conversación).",
    vocabGoal: "+1,200 palabras activas y redacción fluida.",
    methodNote: "Usa el editor de la Misión 4 para redactar párrafos propios y recibir corrección."
  }
];

// ==========================================
// 2. CONTENIDO DIARIO ROTATIVO (DÍA A DÍA)
// ==========================================
// Banco de las primeras palabras más comunes del inglés organizadas por día (4 por día = 100 en 25 días + 5 días de examen)
const DAILY_VOCAB_BANK = [
  // Día 1
  [
    { en: "the", es: "el / la / los / las", ex: "The book is on the table." },
    { en: "be", es: "ser / estar", ex: "I want to be fluent." },
    { en: "to", es: "a / hacia / para", ex: "I go to work every day." },
    { en: "of", es: "de", ex: "A cup of coffee, please." }
  ],
  // Día 2
  [
    { en: "and", es: "y", ex: "You and I are learning." },
    { en: "in", es: "en / dentro de", ex: "I live in Colombia." },
    { en: "that", es: "ese / eso / que", ex: "I know that you can do it." },
    { en: "have", es: "tener / haber", ex: "I have a good plan." }
  ],
  // Día 3
  [
    { en: "for", es: "para / por", ex: "This lesson is for you." },
    { en: "not", es: "no", ex: "It is not difficult." },
    { en: "with", es: "con", ex: "Come with me today." },
    { en: "you", es: "tú / usted / ustedes", ex: "Do you understand me?" }
  ],
  // Día 4
  [
    { en: "do", es: "hacer", ex: "What do you do?" },
    { en: "at", es: "en (lugar/hora)", ex: "See you at seven." },
    { en: "this", es: "este / esto", ex: "This song is great." },
    { en: "but", es: "pero", ex: "I am tired, but happy." }
  ],
  // Día 5
  [
    { en: "from", es: "de / desde", ex: "Where are you from?" },
    { en: "they", es: "ellos / ellas", ex: "They speak English well." },
    { en: "say", es: "decir", ex: "How do you say that?" },
    { en: "will", es: "auxiliar de futuro", ex: "I will practice tomorrow." }
  ],
  // Día 6
  [
    { en: "one", es: "uno", ex: "One hour every day." },
    { en: "all", es: "todo / todos", ex: "All my friends are here." },
    { en: "would", es: "haría (condicional)", ex: "I would like some water." },
    { en: "there", es: "allí / hay", ex: "There is a new mission." }
  ],
  // Día 7
  [
    { en: "what", es: "qué / cuál", ex: "What time is it?" },
    { en: "so", es: "así que / tan", ex: "So, let's begin now." },
    { en: "up", es: "arriba", ex: "Wake up early!" },
    { en: "out", es: "fuera", ex: "Let's go out tonight." }
  ]
];

// Frases estilo Pimsleur por día (Escuchar, entender y repetir en voz alta)
const PIMSLEUR_DRILLS = [
  [
    { promptEs: "Disculpe, ¿entiende usted inglés?", targetEn: "Excuse me, do you understand English?" },
    { promptEs: "Sí, entiendo un poco.", targetEn: "Yes, I understand a little." },
    { promptEs: "Estoy aprendiendo inglés todos los días.", targetEn: "I am learning English every day." },
    { promptEs: "¿Dónde está el hotel, por favor?", targetEn: "Where is the hotel, please?" }
  ],
  [
    { promptEs: "Quisiera tomar un café, por favor.", targetEn: "I would like to drink a coffee, please." },
    { promptEs: "¿Cuánto cuesta esto?", targetEn: "How much does this cost?" },
    { promptEs: "No hablo muy rápido todavía.", targetEn: "I do not speak very fast yet." },
    { promptEs: "¿Puede repetir eso, por favor?", targetEn: "Can you repeat that, please?" }
  ],
  [
    { promptEs: "Hoy voy a estudiar durante una hora.", targetEn: "Today I am going to study for one hour." },
    { promptEs: "Me gusta mucho esta música.", targetEn: "I like this music very much." },
    { promptEs: "¿A qué hora empieza el trabajo?", targetEn: "What time does work start?" },
    { promptEs: "Nos vemos mañana por la mañana.", targetEn: "See you tomorrow morning." }
  ]
];

// Canciones educativas embebidas (YouTube ID + Letra bilingüe clave)
const SONGS_PLAYLIST = [
  {
    title: "Count On Me — Bruno Mars (Vocabulario de amistad y promesas)",
    youtubeId: "6k8cpUkKK4c",
    lyrics: [
      { en: "If you ever find yourself stuck in the middle of the sea", es: "Si alguna vez te encuentras atrapado en medio del mar" },
      { en: "I'll sail the world to find you", es: "Navegaré el mundo para encontrarte" },
      { en: "You can count on me like one, two, three", es: "Puedes contar conmigo como uno, dos, tres" },
      { en: "I'll be there and I know when I need it", es: "Estaré ahí y sé que cuando lo necesite" }
    ]
  },
  {
    title: "Lemon Tree — Fools Garden (Presente continuo y acciones diarias)",
    youtubeId: "wCQfkEkePx8",
    lyrics: [
      { en: "I'm sitting here in the boring room", es: "Estoy sentado aquí en la habitación aburrida" },
      { en: "It's just another rainy Sunday afternoon", es: "Es solo otra tarde lluviosa de domingo" },
      { en: "I'm wasting my time, I got nothing to do", es: "Estoy perdiendo mi tiempo, no tengo nada que hacer" },
      { en: "I'm driving around in my car", es: "Estoy conduciendo por ahí en mi auto" }
    ]
  },
  {
    title: "Stand By Me — Ben E. King (Clásico lento y pronunciación clara)",
    youtubeId: "hwZNL7QVJjE",
    lyrics: [
      { en: "When the night has come and the land is dark", es: "Cuando la noche ha llegado y la tierra está oscura" },
      { en: "And the moon is the only light we'll see", es: "Y la luna es la única luz que veremos" },
      { en: "No, I won't be afraid, just as long as you stand by me", es: "No, no tendré miedo, siempre y cuando estés junto a mí" }
    ]
  }
];

// Videos cortos educativos (~10-15 min) con control de subtítulos según el mes
const SHORT_VIDEOS = [
  {
    title: "Conversación Cotidiana en Inglés (Situaciones Reales)",
    youtubeId: "henIVlCPVIY",
    tip: "Presta atención a cómo conectan las palabras al hablar rápido."
  },
  {
    title: "Historias Cortas en Inglés para Entrenar el Oído",
    youtubeId: "t2z_y1H3fE8",
    tip: "Anota 3 expresiones que se repitan en el diálogo."
  },
  {
    title: "Inglés en el Trabajo y Viajes — Diálogos Prácticos",
    youtubeId: "7S5TDrAWQSA",
    tip: "Intenta anticipar lo que responderá el personaje."
  }
];

// ==========================================
// 3. ESTADO DEL JUEGO Y PERSISTENCIA
// ==========================================
const MISSION_DURATIONS = [20 * 60, 15 * 60, 15 * 60, 10 * 60]; // 20m, 15m, 15m, 10m = 60m
const MISSION_NAMES = [
  "Misión 1: Oído y Voz (Pimsleur)",
  "Misión 2: Música y Letra",
  "Misión 3: Video / Serie por Nivel",
  "Misión 4: Palabras y Editor Evaluador"
];

let state = JSON.parse(localStorage.getItem("ingles6m_game_v2")) || {
  month: 1,
  day: 1,
  streak: 1,
  xp: 0,
  currentMission: 0,
  missionRemaining: MISSION_DURATIONS[0],
  sessionElapsed: 0,
  drillIndex: 0,
  hideWordsForTest: false
};

let timerInterval = null;
let isRunning = false;

function saveState() {
  localStorage.setItem("ingles6m_game_v2", JSON.stringify(state));
}

// ==========================================
// 4. CRONÓMETRO AUTOMÁTICO ENCADENADO (60 MIN)
// ==========================================
function formatTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (e) {}
}

function updateHUD() {
  const plan = SIX_MONTH_PLAN[state.month - 1];
  document.getElementById("hudPhaseBadge").textContent = plan.phase;
  document.getElementById("hudMissionName").textContent = MISSION_NAMES[state.currentMission];
  document.getElementById("hudMonthBadge").textContent = `🗓️ Mes ${state.month} de 6`;
  document.getElementById("hudDayBadge").textContent = `📆 Día ${state.day} / 30`;
  document.getElementById("hudStreak").textContent = `🔥 Racha: ${state.streak} día(s)`;
  document.getElementById("hudPoints").textContent = `⭐ ${state.xp} XP`;

  document.getElementById("missionCountdown").textContent = formatTime(state.missionRemaining);
  document.getElementById("sessionElapsed").textContent = `${formatTime(state.sessionElapsed)} / 60:00`;

  const totalMissionSec = MISSION_DURATIONS[state.currentMission];
  const pct = ((totalMissionSec - state.missionRemaining) / totalMissionSec) * 100;
  document.getElementById("missionProgressBar").style.width = `${Math.min(100, pct)}%`;

  document.querySelectorAll(".tab-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === state.currentMission);
  });
}

function tick() {
  if (state.missionRemaining > 0) {
    state.missionRemaining--;
    state.sessionElapsed++;
  } else {
    // ¡Tiempo de la misión cumplido! Pasar automáticamente a la siguiente
    playBeep();
    state.xp += 50;
    if (state.currentMission < 3) {
      state.currentMission++;
      state.missionRemaining = MISSION_DURATIONS[state.currentMission];
      showAlert(`¡Misión completada (+50 XP)! Iniciando automáticamente: ${MISSION_NAMES[state.currentMission]}`);
      renderMissionPanel();
    } else {
      // Completó la hora entera
      clearInterval(timerInterval);
      isRunning = false;
      document.getElementById("btnStartPause").textContent = "▶ Iniciar Hora";
      state.xp += 100;
      showAlert("🏆 ¡FELICITACIONES! Completaste tu hora diaria de entrenamiento (+150 XP total).");
    }
  }
  saveState();
  updateHUD();
}

function showAlert(msg) {
  const banner = document.getElementById("missionAlertBanner");
  document.getElementById("missionAlertText").textContent = msg;
  banner.classList.remove("hidden");
}

// ==========================================
// 5. MOTOR DE VOZ Y EVALUACIÓN (WEB SPEECH API)
// ==========================================
function speakEnglish(text) {
  if (!("speechSynthesis" in window)) {
    alert("Tu navegador no soporta síntesis de voz. Usa Google Chrome.");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.92; // Velocidad clara para entrenar oído
  window.speechSynthesis.speak(utter);
}

function evaluatePronunciation(targetText) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const resultBox = document.getElementById("speechFeedback");

  if (!SpeechRecognition) {
    resultBox.innerHTML = `<span class="feedback-bad">Tu navegador no soporta reconocimiento de voz. Ábrelo en Google Chrome.</span>`;
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  resultBox.innerHTML = `<span class="feedback-warn">🎙️ Escuchando... Habla ahora en inglés.</span>`;

  recognition.onresult = (event) => {
    const spoken = event.results[0][0].transcript;
    const cleanTarget = targetText.toLowerCase().replace(/[?.!,']/g, "").trim();
    const cleanSpoken = spoken.toLowerCase().replace(/[?.!,']/g, "").trim();

    const targetWords = cleanTarget.split(" ");
    const spokenWords = cleanSpoken.split(" ");
    let matches = 0;

    const wordComparison = targetWords.map(w => {
      if (spokenWords.includes(w)) {
        matches++;
        return `<span class="feedback-ok">${w}</span>`;
      } else {
        return `<span class="feedback-bad" style="text-decoration: underline;">${w}</span>`;
      }
    }).join(" ");

    const accuracy = Math.round((matches / targetWords.length) * 100);

    if (accuracy >= 75) {
      state.xp += 15;
      saveState();
      updateHUD();
    }

    resultBox.innerHTML = `
      <p><strong>Lo que escuché:</strong> "${spoken}"</p>
      <p><strong>Precisión:</strong> <span class="${accuracy >= 75 ? 'feedback-ok' : 'feedback-warn'}">${accuracy}%</span></p>
      <p><strong>Detalle palabra por palabra:</strong> ${wordComparison}</p>
      <p class="muted">${accuracy >= 75 ? "¡Excelente pronunciación! +15 XP. Pasa a la siguiente frase." : "Repite las palabras en rojo escuchando de nuevo el audio."}</p>
    `;
  };

  recognition.onerror = (e) => {
    resultBox.innerHTML = `<span class="feedback-bad">Error de micrófono (${e.error}). Asegúrate de dar permiso al micrófono en Chrome.</span>`;
  };

  recognition.start();
}

// ==========================================
// 6. EVALUADOR INTELIGENTE DE VOCABULARIO (MISIÓN 4)
// ==========================================
function analyzeWrittenWords() {
  const userInput = document.getElementById("userEditorInput").value;
  const analysisBox = document.getElementById("editorAnalysisResult");
  const todayWords = getTodayWords();

  if (!userInput.trim()) {
    analysisBox.innerHTML = `<p class="feedback-warn">⚠️ Escribe primero las palabras o frases que recuerdas antes de analizar.</p>`;
    return;
  }

  const normalizedInput = userInput.toLowerCase().replace(/[.,!?;"'()]/g, " ");
  const inputTokens = normalizedInput.split(/\s+/).filter(Boolean);

  let learned = [];
  let missing = [];

  todayWords.forEach(item => {
    if (inputTokens.includes(item.en.toLowerCase())) {
      learned.push(item);
    } else {
      missing.push(item);
    }
  });

  // Detectar palabras sospechosas / posibles errores ortográficos cercanos
  const targetList = todayWords.map(w => w.en.toLowerCase());
  const nearMisses = [];
  inputTokens.forEach(token => {
    if (!targetList.includes(token) && token.length >= 2) {
      targetList.forEach(target => {
        if (Math.abs(token.length - target.length) <= 1 && (token[0] === target[0])) {
          nearMisses.push({ typed: token, expected: target });
        }
      });
    }
  });

  const score = Math.round((learned.length / todayWords.length) * 100);
  if (score === 100) {
    state.xp += 30;
    saveState();
    updateHUD();
  }

  analysisBox.innerHTML = `
    <h4>📊 Diagnóstico de tu Escritura (${score}% de precisión)</h4>
    <p class="feedback-ok">✅ Correctas (${learned.length}/${todayWords.length}): ${learned.map(w => `<strong>${w.en}</strong> (${w.es})`).join(", ") || "Ninguna aún"}</p>
    <p class="feedback-bad">❌ Te faltaron por recordar: ${missing.map(w => `<strong>${w.en}</strong> (${w.es})`).join(", ") || "¡Ninguna, las lograste todas!"}</p>
    ${nearMisses.length > 0 ? `<p class="feedback-warn">✏️ Posible error de ortografía: escribiste <em>"${nearMisses[0].typed}"</em>, ¿quisiste escribir <strong>"${nearMisses[0].expected}"</strong>?</p>` : ""}
    <p class="muted" style="margin-top:8px;">💡 Consejo: Borra el texto, oculta las palabras arriba e inténtalo de nuevo hasta lograr el 100%.</p>
  `;
}

function getTodayWords() {
  const idx = (state.day - 1) % DAILY_VOCAB_BANK.length;
  return DAILY_VOCAB_BANK[idx];
}

// ==========================================
// 7. RENDERIZADO DE CADA MISIÓN
// ==========================================
function renderMissionPanel() {
  const panel = document.getElementById("missionPanel");
  const plan = SIX_MONTH_PLAN[state.month - 1];

  // MISIÓN 1: OÍDO Y VOZ (PIMSLEUR INTERACTIVO)
  if (state.currentMission === 0) {
    const dayDrills = PIMSLEUR_DRILLS[(state.day - 1) % PIMSLEUR_DRILLS.length];
    const drill = dayDrills[state.drillIndex % dayDrills.length];

    panel.innerHTML = `
      <h2>🎧 Misión 1: Oído y Voz (20 min) — Día ${state.day}</h2>
      <p class="muted">Escucha la situación en español, piensa cómo decirla, escucha el audio nativo y repítelo en voz alta.</p>
      
      <div class="checklist-box">
        <p class="muted">Frase ${ (state.drillIndex % dayDrills.length) + 1 } de ${dayDrills.length}:</p>
        <h3 style="margin: 8px 0;">🇪🇸 "${drill.promptEs}"</h3>
        <p style="font-size: 1.15rem; color: var(--accent); margin-bottom: 12px;">🇺🇸 <strong>${drill.targetEn}</strong></p>
        
        <div class="hud-controls" style="justify-content: flex-start;">
          <button class="btn btn-primary" onclick="speakEnglish('${drill.targetEn.replace(/'/g, "\\'")}')">🔊 Escuchar Pronunciación</button>
          <button class="btn btn-accent" onclick="evaluatePronunciation('${drill.targetEn.replace(/'/g, "\\'")}')">🎙️ Hablar y Calificarme</button>
          <button class="btn btn-ghost" onclick="nextDrill()">Siguiente Frase →</button>
        </div>

        <div id="speechFeedback" class="checklist-box" style="background: var(--bg); margin-top: 14px;">
          Presiona <strong>🔊 Escuchar</strong> y luego <strong>🎙️ Hablar y Calificarme</strong> para analizar tu voz.
        </div>
      </div>
    `;
  }

  // MISIÓN 2: MÚSICA CON SUBTÍTULOS DENTRO DE LA APP
  else if (state.currentMission === 1) {
    const song = SONGS_PLAYLIST[(state.day - 1) % SONGS_PLAYLIST.length];
    const lyricsHtml = song.lyrics.map(line => `
      <div style="margin-bottom: 10px; border-bottom: 1px solid var(--border); padding-bottom: 6px;">
        <div style="color: #fff; font-weight: 600;">🇺🇸 ${line.en}</div>
        <div class="muted">🇪🇸 ${line.es}</div>
      </div>
    `).join("");

    panel.innerHTML = `
      <h2>🎵 Misión 2: Música para Educar el Oído (15 min)</h2>
      <p class="muted">No salgas de la app: reproduce la canción aquí mismo mientras sigues la letra en inglés y español.</p>
      
      <div class="grid-2">
        <div>
          <h4 style="margin-bottom: 8px;">${song.title}</h4>
          <div class="video-wrapper">
            <iframe src="https://www.youtube.com/embed/${song.youtubeId}?cc_load_policy=1&cc_lang_pref=es" allowfullscreen></iframe>
          </div>
        </div>
        <div class="checklist-box" style="margin-top: 0;">
          <h4>📜 Letra Clave para Cantar y Memorizar</h4>
          <div style="margin-top: 10px;">${lyricsHtml}</div>
        </div>
      </div>
    `;
  }

  // MISIÓN 3: VIDEO / SERIE CON REGLA DE SUBTÍTULOS SEGÚN EL MES
  else if (state.currentMission === 2) {
    const vid = SHORT_VIDEOS[(state.day - 1) % SHORT_VIDEOS.length];
    // Mes 1-2: Subtítulos español | Mes 3-4: Subtítulos inglés | Mes 5-6: Sin subtítulos
    let subParams = "cc_load_policy=1&cc_lang_pref=es";
    if (state.month === 3 || state.month === 4) subParams = "cc_load_policy=1&cc_lang_pref=en";
    if (state.month >= 5) subParams = "cc_load_policy=0";

    panel.innerHTML = `
      <h2>🎬 Misión 3: Inmersión con Video Corto (15 min)</h2>
      <p class="feedback-warn">${plan.subtitleRule}</p>
      
      <div class="grid-2">
        <div>
          <h4 style="margin-bottom: 8px;">${vid.title}</h4>
          <div class="video-wrapper">
            <iframe src="https://www.youtube.com/embed/${vid.youtubeId}?${subParams}" allowfullscreen></iframe>
          </div>
        </div>
        <div class="checklist-box" style="margin-top: 0;">
          <h4>🎯 Tu objetivo en estos 15 minutos:</h4>
          <p style="margin: 8px 0;">${vid.tip}</p>
          <p class="muted">En el video guía se recomienda no solo ver pasivamente, sino detectar las palabras que más se repiten y anotarlas.</p>
        </div>
      </div>
    `;
  }

  // MISIÓN 4: VOCABULARIO DEL DÍA + EDITOR EVALUADOR
  else if (state.currentMission === 3) {
    const todayWords = getTodayWords();
    const wordsDisplay = state.hideWordsForTest
      ? `<p class="feedback-warn">🙈 Palabras ocultas (Modo Examen). ¡Escríbelas de memoria abajo!</p>`
      : todayWords.map(w => `
          <div class="word-chip">
            <strong>${w.en}</strong> = ${w.es} <br/>
            <span class="muted" style="font-size:0.78rem;">Ej: "${w.ex}"</span>
            <button class="btn btn-sm btn-ghost" style="margin-left:6px;" onclick="speakEnglish('${w.en}')">🔊</button>
          </div>
        `).join("");

    panel.innerHTML = `
      <h2>✍️ Misión 4: Meta 100 Palabras y Editor Evaluador (10 min)</h2>
      <p class="muted">Paso 1: Memoriza las 4 palabras de hoy (llevas <strong>${Math.min(100, state.day * 4)} / 100</strong> palabras del Mes 1). Paso 2: Ocúltalas, escríbelas en el editor y presiona <strong>Analizar</strong>.</p>
      
      <div class="checklist-box">
        <div class="cycle-row">
          <h4>📚 Palabras Precargadas — Día ${state.day}</h4>
          <button class="btn btn-sm btn-ghost" onclick="toggleHideWords()">
            ${state.hideWordsForTest ? "👁️ Mostrar Palabras" : "🙈 Ocultar para Evaluarme"}
          </button>
        </div>
        <div style="margin-top: 10px;">${wordsDisplay}</div>
      </div>

      <div class="checklist-box">
        <h4>📝 Editor de Evaluación Automática</h4>
        <p class="muted">Escribe las palabras en inglés que recuerdas (o úsalas dentro de frases):</p>
        <textarea id="userEditorInput" class="editor-box" placeholder="Escribe aquí las palabras en inglés que memorizaste hoy..."></textarea>
        <button class="btn btn-accent" onclick="analyzeWrittenWords()">🔍 Analizar y Calificar mi Escritura</button>
        <div id="editorAnalysisResult" class="checklist-box" style="background: var(--bg);"></div>
      </div>
    `;
  }
}

function nextDrill() {
  state.drillIndex++;
  saveState();
  renderMissionPanel();
}

function toggleHideWords() {
  state.hideWordsForTest = !state.hideWordsForTest;
  renderMissionPanel();
}

function renderRoadmap() {
  const plan = SIX_MONTH_PLAN[state.month - 1];
  document.getElementById("monthPhaseSubtitle").textContent = plan.subtitle;
  document.getElementById("sixMonthProgressBar").style.width = `${(state.month / 6) * 100}%`;
  document.getElementById("monthDetailBox").innerHTML = `
    <p><strong>🎯 Meta de vocabulario:</strong> ${plan.vocabGoal}</p>
    <p><strong>📺 Regla de subtítulos:</strong> ${plan.subtitleRule}</p>
    <p><strong>🧠 Método del mes:</strong> ${plan.methodNote}</p>
  `;
}

// ==========================================
// 8. EVENTOS E INICIALIZACIÓN
// ==========================================
document.getElementById("btnStartPause").addEventListener("click", () => {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    document.getElementById("btnStartPause").textContent = "▶ Reanudar Hora";
  } else {
    isRunning = true;
    document.getElementById("btnStartPause").textContent = "⏸ Pausar";
    timerInterval = setInterval(tick, 1000);
  }
});

document.getElementById("btnResetSession").addEventListener("click", () => {
  clearInterval(timerInterval);
  isRunning = false;
  state.currentMission = 0;
  state.missionRemaining = MISSION_DURATIONS[0];
  state.sessionElapsed = 0;
  document.getElementById("btnStartPause").textContent = "▶ Iniciar Hora";
  saveState();
  updateHUD();
  renderMissionPanel();
});

document.getElementById("btnNextDay").addEventListener("click", () => {
  state.day++;
  if (state.day > 30) {
    state.day = 1;
    if (state.month < 6) state.month++;
  }
  state.streak++;
  state.currentMission = 0;
  state.missionRemaining = MISSION_DURATIONS[0];
  state.sessionElapsed = 0;
  state.hideWordsForTest = false;
  saveState();
  updateHUD();
  renderMissionPanel();
  renderRoadmap();
});

document.getElementById("btnPrevMonth").addEventListener("click", () => {
  if (state.month > 1) {
    state.month--;
    saveState();
    updateHUD();
    renderMissionPanel();
    renderRoadmap();
  }
});

document.getElementById("btnNextMonth").addEventListener("click", () => {
  if (state.month < 6) {
    state.month++;
    saveState();
    updateHUD();
    renderMissionPanel();
    renderRoadmap();
  }
});

document.getElementById("btnAcknowledgeAlert").addEventListener("click", () => {
  document.getElementById("missionAlertBanner").classList.add("hidden");
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.mission);
    state.currentMission = idx;
    state.missionRemaining = MISSION_DURATIONS[idx];
    saveState();
    updateHUD();
    renderMissionPanel();
  });
});

// Arrancar interfaz
updateHUD();
renderMissionPanel();
renderRoadmap();
