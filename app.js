const STORAGE_KEY = "ingles_misiones_6m_v1";

const MISSIONS = [
  {
    id: 0,
    minutes: 20,
    shortTitle: "Oído y Voz",
    title: "Misión 1: Oído y Voz (Pimsleur + Pronunciación)"
  },
  {
    id: 1,
    minutes: 15,
    shortTitle: "Música",
    title: "Misión 2: Música en Inglés con Letra y Vocabulario"
  },
  {
    id: 2,
    minutes: 15,
    shortTitle: "Video / Serie",
    title: "Misión 3: Video / Serie (Progresión de Subtítulos)"
  },
  {
    id: 3,
    minutes: 10,
    shortTitle: "Palabras y Editor",
    title: "Misión 4: Vocabulario + Lápiz y Papel + Editor"
  }
];

const MONTH_PLAN = [
  {
    month: 1,
    stageKey: "phase1",
    phaseLabel: "Fase 1 • Mes 1 de 6 (Arranque y Base)",
    wordGoal: 100,
    subtitleMode: "Subtítulos en español (apoyo inicial)",
    methodFocus: "Pimsleur (audio y respuesta en voz alta) + Música + Video con subtítulos ES + 100 palabras base",
    milestone: "Dominar las primeras tandas de las 100 palabras, anotar en papel y sostener la sesión diaria."
  },
  {
    month: 2,
    stageKey: "phase1",
    phaseLabel: "Fase 1 • Mes 2 de 6 (Consolidación Base)",
    wordGoal: 100,
    subtitleMode: "Subtítulos en español + cazar expresiones repetidas",
    methodFocus: "Pimsleur + Música con letra + Video/Serie con subtítulos ES + Repaso completo de las 100 palabras",
    milestone: "Completar las 100 palabras más comunes con soltura en escritura y pronunciación."
  },
  {
    month: 3,
    stageKey: "phase2",
    phaseLabel: "Fase 2 • Mes 3 de 6 (Escalar a 500 Palabras)",
    wordGoal: 500,
    subtitleMode: "Transición a subtítulos en inglés (conectar sonido y texto)",
    methodFocus: "Pimsleur + Dinámica tipo Assimil (1–2 lecciones/día y repaso escalonado) + Música + Video EN",
    milestone: "Superar las 100 palabras iniciales y avanzar hacia las 500 palabras más comunes."
  },
  {
    month: 4,
    stageKey: "phase2",
    phaseLabel: "Fase 2 • Mes 4 de 6 (Estructuras y Fluidez Inicial)",
    wordGoal: 500,
    subtitleMode: "Subtítulos en inglés + libreta de expresiones frecuentes",
    methodFocus: "Pimsleur + Assimil + Música + Video/Serie en inglés + Cuaderno de expresiones",
    milestone: "Entender ideas cotidianas sencillas y armar frases propias sin traducir palabra por palabra."
  },
  {
    month: 5,
    stageKey: "phase3_4",
    phaseLabel: "Fase 3 • Mes 5 de 6 (Dictado, Traducción y 1.000 Palabras)",
    wordGoal: 1000,
    subtitleMode: "Reto sin subtítulos en tramos cortos + subtítulos EN en escenas largas",
    methodFocus: "Dinámica tipo Glossika (escuchar, escribir y traducir) + Assimil + Música + Video",
    milestone: "Escalar hacia 1.000 palabras y ganar velocidad al reconocer frases reales."
  },
  {
    month: 6,
    stageKey: "phase3_4",
    phaseLabel: "Fase 4 • Mes 6 de 6 (Comprensión y Producción Conversacional)",
    wordGoal: 1000,
    subtitleMode: "Escucha natural en inglés / intercambio conversacional",
    methodFocus: "Producción oral y escrita + Intercambio de idiomas + Medios/Videos en inglés + 1.000+ palabras",
    milestone: "Entender gran parte de lo hablado y hacerse entender con seguridad en situaciones cotidianas."
  }
];

const DRILLS_BY_STAGE = {
  phase1: [
    { promptEs: "Di en voz alta: 'Yo quiero aprender inglés hoy.'", targetEn: "I want to learn English today", meaningEs: "Quiero aprender inglés hoy." },
    { promptEs: "Di en voz alta: '¿Puedes ayudarme con esta palabra?'", targetEn: "Can you help me with this word", meaningEs: "¿Puedes ayudarme con esta palabra?" },
    { promptEs: "Di en voz alta: 'Yo trabajo aquí y estudio cada día.'", targetEn: "I work here and study every day", meaningEs: "Trabajo aquí y estudio cada día." },
    { promptEs: "Di en voz alta: 'No entiendo esto, ¿puedes repetir?'", targetEn: "I do not understand this, can you repeat", meaningEs: "No entiendo esto, ¿puedes repetir?" },
    { promptEs: "Di en voz alta: 'Tengo una pregunta sobre esta frase.'", targetEn: "I have a question about this phrase", meaningEs: "Tengo una pregunta sobre esta frase." },
    { promptEs: "Di en voz alta: 'Estoy practicando inglés cada día.'", targetEn: "I am practicing English every day", meaningEs: "Estoy practicando inglés cada día." }
  ],
  phase2: [
    { promptEs: "Di en voz alta: '¿Qué significa esa expresión en la serie?'", targetEn: "What does that expression mean in the show", meaningEs: "¿Qué significa esa expresión en la serie?" },
    { promptEs: "Di en voz alta: 'Ayer escribí veinte palabras en mi cuaderno.'", targetEn: "Yesterday I wrote twenty words in my notebook", meaningEs: "Ayer escribí veinte palabras en mi cuaderno." },
    { promptEs: "Di en voz alta: 'Me gustaría hablar con más fluidez este mes.'", targetEn: "I would like to speak more fluently this month", meaningEs: "Me gustaría hablar con más fluidez este mes." },
    { promptEs: "Di en voz alta: '¿Puedes hablar un poco más despacio, por favor?'", targetEn: "Can you speak a little slower please", meaningEs: "¿Puedes hablar un poco más despacio, por favor?" }
  ],
  phase3_4: [
    { promptEs: "Di en voz alta: 'Escuché la frase y ahora la traduzco al español.'", targetEn: "I listened to the sentence and now I translate it to Spanish", meaningEs: "Escuché la frase y ahora la traduzco al español." },
    { promptEs: "Di en voz alta: 'Estoy completando mi plan de seis meses paso a paso.'", targetEn: "I am completing my six month plan step by step", meaningEs: "Estoy completando mi plan de seis meses paso a paso." },
    { promptEs: "Di en voz alta: 'Entiendo la idea principal y puedo explicar lo que necesito.'", targetEn: "I understand the main idea and can explain what I need", meaningEs: "Entiendo la idea principal y puedo explicar lo que necesito." }
  ]
};

const MUSIC_TRACKS = [
  {
    title: "Sesión Musical #1 — Vocabulario Cotidiano",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PL8dPuuaLjXtNgK6MZucdYldNkMybYIHKR",
    watchUrl: "https://www.youtube.com/results?search_query=english+listening+practice+with+lyrics",
    keyWords: ["every day", "feel", "know", "time", "world"],
    notes: "Escucha el ritmo y anota 3 expresiones repetidas en tu cuaderno."
  },
  {
    title: "Sesión Musical #2 — Escucha Activa y Expresiones",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PLp8l3o6G6J9k4L2m8N7p3Q5r6S8t1U3v",
    watchUrl: "https://www.youtube.com/results?search_query=learn+english+through+songs+subtitles",
    keyWords: ["always", "never", "way", "heart", "stay"],
    notes: "Identifica verbos frecuentes y compáralos con las palabras de tu mes."
  }
];

const VIDEO_LESSONS = [
  {
    title: "Video / Escena #1 — Conversación Diaria",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PLp8l3o6G6J9k4L2m8N7p3Q5r6S8t1U3v",
    watchUrl: "https://www.youtube.com/results?search_query=english+conversation+practice+spanish+subtitles",
    phrases: ["What do you mean?", "Let me see.", "That sounds good."]
  },
  {
    title: "Video / Escena #2 — Situaciones Reales",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PL8dPuuaLjXtNgK6MZucdYldNkMybYIHKR",
    watchUrl: "https://www.youtube.com/results?search_query=daily+english+phrases+with+spanish+subtitles",
    phrases: ["I'm on my way.", "Take your time.", "No problem at all."]
  }
];

const WORDS_100 = [
  ["the", "el / la / los / las"], ["be", "ser / estar"], ["to", "a / para"], ["of", "de"],
  ["and", "y"], ["a", "un / una"], ["in", "en (dentro)"], ["that", "ese / esa / que"],
  ["have", "tener / haber"], ["i", "yo"], ["it", "eso / ello"], ["for", "para / por"],
  ["not", "no"], ["on", "sobre / en"], ["with", "con"], ["he", "él"],
  ["as", "como / ya que"], ["you", "tú / usted / ustedes"], ["do", "hacer / auxiliar"], ["at", "en (punto/hora)"],
  ["this", "este / esta"], ["but", "pero"], ["his", "su (de él)"], ["by", "por / junto a"],
  ["from", "desde / de"], ["they", "ellos / ellas"], ["we", "nosotros"], ["say", "decir"],
  ["her", "la / le / su (de ella)"], ["she", "ella"], ["or", "o"], ["an", "un / una"],
  ["will", "futuro (will)"], ["my", "mi / mis"], ["one", "uno / una"], ["all", "todo / todos"],
  ["would", "condicional (would)"], ["there", "ahí / hay"], ["their", "su / sus (de ellos)"], ["what", "qué / cuál"],
  ["so", "así que / tan"], ["up", "arriba"], ["out", "fuera"], ["if", "si (condición)"],
  ["about", "sobre / acerca de"], ["who", "quién / quienes"], ["get", "obtener / conseguir / llegar"], ["which", "cuál / que"],
  ["go", "ir"], ["me", "me / mí"], ["when", "cuándo"], ["make", "hacer / fabricar"],
  ["can", "poder / saber"], ["like", "gustar / como"], ["time", "tiempo / vez"], ["no", "no / ningún"],
  ["just", "solo / justo"], ["him", "lo / le / él"], ["know", "saber / conocer"], ["take", "tomar / llevar"],
  ["people", "personas / gente"], ["into", "hacia adentro / en"], ["year", "año"], ["your", "tu / su (de ti/ustedes)"],
  ["good", "bueno / bien"], ["some", "algo / algunos"], ["could", "podría"], ["them", "los / las / les / ellos"],
  ["see", "ver"], ["other", "otro / otra"], ["than", "que (comparación)"], ["then", "luego / entonces"],
  ["now", "ahora"], ["look", "mirar / verse"], ["only", "solo / únicamente"], ["come", "venir"],
  ["its", "su (de eso)"], ["over", "sobre / encima / terminado"], ["think", "pensar / creer"], ["also", "también"],
  ["back", "atrás / de vuelta"], ["after", "después de"], ["use", "usar"], ["two", "dos"],
  ["how", "cómo"], ["our", "nuestro / nuestra"], ["work", "trabajar / trabajo / funcionar"], ["first", "primero"],
  ["well", "bien / pues"], ["way", "camino / forma / manera"], ["even", "incluso / hasta"], ["new", "nuevo"],
  ["want", "querer"], ["because", "porque"], ["any", "cualquier / algún / nada"], ["these", "estos / estas"],
  ["give", "dar"], ["day", "día"], ["most", "la mayoría / más"], ["us", "nos / nosotros"]
];

const EXPANSION_500_PLUS = [
  ["learn", "aprender"], ["speak", "hablar"], ["listen", "escuchar"], ["write", "escribir"],
  ["read", "leer"], ["understand", "entender"], ["need", "necesitar"], ["feel", "sentir"],
  ["try", "intentar / probar"], ["ask", "preguntar / pedir"], ["help", "ayudar"], ["start", "empezar"],
  ["keep", "mantener / seguir"], ["find", "encontrar"], ["tell", "contar / decir"], ["become", "convertirse"],
  ["leave", "irse / dejar"], ["put", "poner"], ["mean", "significar"], ["let", "dejar / permitir"],
  ["begin", "comenzar"], ["seem", "parecer"], ["happen", "ocurrir"], ["show", "mostrar"],
  ["hear", "oír"], ["play", "jugar / tocar / reproducir"], ["run", "correr / funcionar"], ["move", "mover / avanzar"],
  ["live", "vivir"], ["believe", "creer"], ["bring", "traer"], ["write down", "anotar"],
  ["sit", "sentarse"], ["stand", "ponerse de pie"], ["lose", "perder"], ["pay", "pagar"],
  ["meet", "conocer / reunirse"], ["include", "incluir"], ["continue", "continuar"], ["set", "establecer"],
  ["follow", "seguir"], ["stop", "detener"], ["create", "crear"], ["practice", "practicar"],
  ["remember", "recordar"], ["forget", "olvidar"], ["sentence", "frase / oración"], ["word", "palabra"],
  ["story", "historia / relato"], ["conversation", "conversación"]
];

function loadState() {
  const defaults = {
    currentMonth: 1,
    activeMission: 0,
    unlockedUpTo: 0,
    completedMissions: [],
    missionSecondsRemaining: MISSIONS[0].minutes * 60,
    totalSessionSeconds: 0,
    isRunning: false,
    streakDays: 1,
    weeklySessions: 0,
    cycleIndex: 0,
    wordBatchIndex: 0,
    drillIndex: 0,
    lastVoiceFeedback: null,
    lastWritingFeedback: null
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { ...defaults, ...saved };
  } catch {
    return defaults;
  }
}

let state = loadState();
let timerInterval = null;

function getCurrentMonthPlan() {
  return MONTH_PLAN[(state.currentMonth - 1 + MONTH_PLAN.length) % MONTH_PLAN.length];
}

function getActiveWordBank() {
  const plan = getCurrentMonthPlan();
  if (plan.wordGoal <= 100) return WORDS_100;
  return [...WORDS_100, ...EXPANSION_500_PLUS];
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatMMSS(sec) {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function playAlertTone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [587.33, 783.99, 987.77];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.26);
    });
  } catch {
    // Ignorar si el navegador bloquea audio hasta interacción
  }
}

function speakText(text, lang = "en-US") {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function normalizeTokens(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z'\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function evaluateWritingAttempt(rawText, batchWords) {
  const targetList = batchWords.map((w) => w[0].toLowerCase());
  const targetSet = new Set(targetList);
  const tokens = normalizeTokens(rawText);

  const matched = [];
  const seen = new Set();
  for (const tok of tokens) {
    if (targetSet.has(tok) && !seen.has(tok)) {
      seen.add(tok);
      matched.push(tok);
    }
  }
  const missing = targetList.filter((w) => !seen.has(w));
  const extra = tokens.filter((tok) => !targetSet.has(tok));
  const score = Math.round((matched.length / Math.max(1, targetList.length)) * 100);

  return { score, matched, missing, extra };
}

function evaluatePronunciationAttempt(spokenText, targetPhrase) {
  const targetTokens = normalizeTokens(targetPhrase);
  const spokenSet = new Set(normalizeTokens(spokenText));
  const hits = targetTokens.filter((t) => spokenSet.has(t));
  const misses = targetTokens.filter((t) => !spokenSet.has(t));
  const accuracy = Math.round((hits.length / Math.max(1, targetTokens.length)) * 100);
  return { spokenText, accuracy, hits, misses };
}

function handleMissionTimeFinished() {
  state.isRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;

  const currentIdx = state.activeMission;
  if (!state.completedMissions.includes(currentIdx)) {
    state.completedMissions.push(currentIdx);
  }

  playAlertTone();

  const banner = document.getElementById("missionAlertBanner");
  const alertText = document.getElementById("missionAlertText");

  if (currentIdx < MISSIONS.length - 1) {
    const nextIdx = currentIdx + 1;
    state.unlockedUpTo = Math.max(state.unlockedUpTo, nextIdx);
    state.activeMission = nextIdx;
    state.missionSecondsRemaining = MISSIONS[nextIdx].minutes * 60;
    alertText.textContent = `¡Tiempo cumplido en ${MISSIONS[currentIdx].shortTitle}! Se desbloqueó: ${MISSIONS[nextIdx].title}.`; } else { state.weeklySessions += 1; alertText.textContent = "¡Completaste las 4 misiones de tu hora! Se sumó +1 a tu meta semanal."; }  banner.classList.remove("hidden"); saveState(); renderAll(); }  function startTimer() { if (state.isRunning) return; state.isRunning = true; saveState(); updateHudButtons();  timerInterval = setInterval(() => { if (!state.isRunning) return; state.totalSessionSeconds = Math.min(3600, state.totalSessionSeconds + 1); state.missionSecondsRemaining -= 1;  if (state.missionSecondsRemaining <= 0) { state.missionSecondsRemaining = 0; handleMissionTimeFinished(); return; }  if (state.totalSessionSeconds \% 5 === 0) { saveState(); } updateHudClocks(); }, 1000); }  function pauseTimer() { state.isRunning = false; clearInterval(timerInterval); timerInterval = null; saveState(); updateHudButtons(); }  function resetSession() { pauseTimer(); state.activeMission = 0; state.missionSecondsRemaining = MISSIONS[0].minutes * 60; state.totalSessionSeconds = 0; document.getElementById("missionAlertBanner").classList.add("hidden"); saveState(); renderAll(); }  function updateHudButtons() { const btn = document.getElementById("btnStartPause"); btn.textContent = state.isRunning ? "⏸ Pausar" : "▶ Iniciar"; }  function updateHudClocks() { const missionObj = MISSIONS[state.activeMission]; const totalMissionSec = missionObj.minutes * 60; const elapsedInMission = Math.max(0, totalMissionSec - state.missionSecondsRemaining); const pct = Math.min(100, Math.round((elapsedInMission / Math.max(1, totalMissionSec)) * 100));  document.getElementById("hudMissionName").textContent = missionObj.title; document.getElementById("missionCountdown").textContent = formatMMSS(state.missionSecondsRemaining); document.getElementById("sessionElapsed").textContent = `${formatMMSS(state.totalSessionSeconds)} / 60:00`;
  document.getElementById("missionProgressBar").style.width = `${pct}\%`; document.getElementById("hudMonthBadge").textContent = `🗓️ Mes ${state.currentMonth} de 6`;
  document.getElementById("hudStreak").textContent = `🔥 Racha: ${state.streakDays} día(s)`; document.getElementById("hudWeekly").textContent = `📅 Semanal: ${state.weeklySessions}/4`;
}

function renderTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const idx = Number(btn.dataset.mission);
    btn.classList.toggle("active", idx === state.activeMission);
    btn.classList.toggle("unlocked-badge", state.completedMissions.includes(idx));
  });
}

function renderMissionPanel() {
  const panel = document.getElementById("missionPanel");
  const idx = state.activeMission;
  const m = MISSIONS[idx];
  const plan = getCurrentMonthPlan();
  const stageDrills = DRILLS_BY_STAGE[plan.stageKey] || DRILLS_BY_STAGE.phase1;

  if (idx === 0) {
    const drill = stageDrills[state.drillIndex % stageDrills.length];
    const voiceFb = state.lastVoiceFeedback;

    panel.innerHTML = `
      <h2>${m.title}</h2>
      <p class="muted">Escucha la indicación, responde en voz alta y evalúa tu pronunciación (${plan.phaseLabel}).</p>
      <div class="paper-tip">
        <strong>Dinámica del video:</strong> Primero responde en voz alta antes de escuchar el modelo en inglés; luego revisa qué palabras mejorar.
      </div>
      <p><strong>Indicador:</strong> ${drill.promptEs}</p>
      <p><strong>Frase objetivo:</strong> <span class="highlight-text">${drill.targetEn}</span> (${drill.meaningEs})</p>
      <div class="hud-controls">
        <button class="btn btn-primary" id="btnSpeakTarget">🔊 Escuchar en inglés</button>
        <button class="btn" id="btnMicCheck">🎤 Evaluar mi voz</button>
        <button class="btn btn-ghost" id="btnNextDrill">Siguiente frase ⏭</button>
      </div>
      <div class="feedback-box" id="voiceFeedbackBox">
        ${
          voiceFb
            ? `<p><strong>Escuchado:</strong> "${voiceFb.spokenText}" — <span class="${voiceFb.accuracy >= 75 ? "tag-ok" : "tag-warn"}">Precisión: ${voiceFb.accuracy}%</span></p>
               <p><span class="tag-ok">Bien dichas:</span> ${voiceFb.hits.join(", ") || "Ninguna aún"}</p>
               <p><span class="tag-bad">Por mejorar:</span> ${voiceFb.misses.join(", ") || "¡Excelente, todas claras!"}</p>`
            : `<p class="muted">Pulsa <strong>Evaluar mi voz</strong> y di la frase en inglés para recibir retroalimentación.</p>`
        }
      </div>
    `;

    document.getElementById("btnSpeakTarget").onclick = () => speakText(drill.targetEn, "en-US");
    document.getElementById("btnNextDrill").onclick = () => {
      state.drillIndex = (state.drillIndex + 1) % stageDrills.length;
      state.lastVoiceFeedback = null;
      saveState();
      renderMissionPanel();
    };
    document.getElementById("btnMicCheck").onclick = () => {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        state.lastVoiceFeedback = {
          spokenText: "(Reconocimiento no disponible en este navegador)",
          accuracy: 0,
          hits: [],
          misses: normalizeTokens(drill.targetEn)
        };
        saveState();
        renderMissionPanel();
        return;
      }
      const rec = new SpeechRec();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || "";
        state.lastVoiceFeedback = evaluatePronunciationAttempt(transcript, drill.targetEn);
        saveState();
        renderMissionPanel();
      };
      rec.onerror = () => {
        state.lastVoiceFeedback = {
          spokenText: "No se detectó audio claro o faltó permiso de micrófono",
          accuracy: 0,
          hits: [],
          misses: normalizeTokens(drill.targetEn)
        };
        saveState();
        renderMissionPanel();
      };
      rec.start();
    };
    return;
  }

  if (idx === 1) {
    const track = MUSIC_TRACKS[state.cycleIndex % MUSIC_TRACKS.length];
    panel.innerHTML = `
      <h2>${m.title}</h2>
      <p class="muted">Reproductor integrado para escuchar canciones/prácticas en inglés y detectar vocabulario.</p>
      <div class="paper-tip">
        <strong>Sugerencia con lápiz y papel:</strong> Toma hoja y lápiz y anota 3 expresiones o palabras que reconozcas mientras suena la música.
      </div>
      <p><strong>${track.title}</strong> — <span class="muted">${track.notes}</span></p>
      <div class="media-frame-wrap">
        <iframe src="${track.embedUrl}" allow="autoplay; encrypted-media" allowfullscreen title="Reproductor de música"></iframe>
      </div>
      <p><strong>Palabras clave de esta tanda:</strong> ${track.keyWords.map((w) => `<span class="pill">${w}</span>`).join(" ")}</p>
      <a class="btn btn-sm btn-ghost" href="${track.watchUrl}" target="_blank" rel="noopener noreferrer">Abrir búsqueda alternativa si el reproductor lo bloquea ↗</a>
    `;
    return;
  }

  if (idx === 2) {
    const lesson = VIDEO_LESSONS[state.cycleIndex % VIDEO_LESSONS.length];
    panel.innerHTML = `
      <h2>${m.title}</h2>
      <p class="muted">Reproductor integrado de video/escena — <strong>${plan.subtitleMode}</strong>.</p>
      <div class="paper-tip">
        <strong>Lápiz y papel:</strong> Aplica <em>${plan.subtitleMode}</em> y anota expresiones que se repitan en la escena.
