const STORAGE_KEY = "ingles_misiones_6meses_v1";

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
    title: "Misión 3: Video / Serie (Apoyo Subtítulos ES)"
  },
  {
    id: 3,
    minutes: 10,
    shortTitle: "100 Palabras",
    title: "Misión 4: 100 Palabras + Lápiz y Papel + Editor"
  }
];

const SIX_MONTH_PLAN = [
  {
    month: 1,
    phase: "Fase 1 • Base",
    vocab: "100 palabras (tandas 1–10)",
    subtitles: "Subtítulos ES",
    focus: "Pimsleur + Música + Video ES + Papel y Editor."
  },
  {
    month: 2,
    phase: "Fase 1 • Fijación",
    vocab: "Dominio 100 palabras + frases",
    subtitles: "Subtítulos ES + notas",
    focus: "Consolidar oído, repetir en voz alta y cazar expresiones."
  },
  {
    month: 3,
    phase: "Fase 2 • Expansión",
    vocab: "Escalar a 500 palabras",
    subtitles: "Transición a EN",
    focus: "Pimsleur + ritmo estilo Assimil + subtítulos en inglés."
  },
  {
    month: 4,
    phase: "Fase 2 • Soltura",
    vocab: "500 palabras + repaso",
    subtitles: "Subtítulos EN",
    focus: "Mayor comprensión auditiva y repetición constante."
  },
  {
    month: 5,
    phase: "Fase 3 • Naturalidad",
    vocab: "Escalar a 1.000+ palabras",
    subtitles: "Reto sin apoyo ES",
    focus: "Estilo Glossika (frases y traducción) + escucha activa."
  },
  {
    month: 6,
    phase: "Meta 6M • Conversación",
    vocab: "1.000+ palabras activas",
    subtitles: "Sin subtítulos / oral",
    focus: "Entender y hacerte entender en conversaciones cotidianas."
  }
];

const PIMSLEUR_DRILLS = [
  {
    promptEs: "Di en voz alta: 'Yo quiero aprender inglés hoy.'",
    targetEn: "I want to learn English today",
    meaningEs: "Quiero aprender inglés hoy."
  },
  {
    promptEs: "Di en voz alta: '¿Puedes ayudarme con esta palabra?'",
    targetEn: "Can you help me with this word",
    meaningEs: "¿Puedes ayudarme con esta palabra?"
  },
  {
    promptEs: "Di en voz alta: 'Yo trabajo aquí y estudio cada día.'",
    targetEn: "I work here and study every day",
    meaningEs: "Trabajo aquí y estudio cada día."
  },
  {
    promptEs: "Di en voz alta: 'No entiendo esto, ¿puedes repetir?'",
    targetEn: "I do not understand this, can you repeat",
    meaningEs: "No entiendo esto, ¿puedes repetir?"
  },
  {
    promptEs: "Di en voz alta: 'Tengo una pregunta sobre esta frase.'",
    targetEn: "I have a question about this sentence",
    meaningEs: "Tengo una pregunta sobre esta frase."
  },
  {
    promptEs: "Di en voz alta: '¿Qué significa esto en español?'",
    targetEn: "What does this mean in Spanish",
    meaningEs: "¿Qué significa esto en español?"
  },
  {
    promptEs: "Di en voz alta: 'Estoy practicando inglés todos los días.'",
    targetEn: "I am practicing English every day",
    meaningEs: "Estoy practicando inglés todos los días."
  },
  {
    promptEs: "Di en voz alta: 'Necesito un poco más de tiempo.'",
    targetEn: "I need a little more time",
    meaningEs: "Necesito un poco más de tiempo."
  }
];

const MUSIC_TRACKS = [
  {
    title: "Sesión Musical Práctica #1 — Vocabulario Cotidiano",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PL8dPuuaLjXtNgK6MZucdYldNkMybYIHKR",
    watchUrl: "https://www.youtube.com/results?search_query=english+listening+practice+with+lyrics",
    keyWords: ["every day", "feel", "know", "time", "world"],
    notes: "Escucha el ritmo y anota 3 expresiones repetidas en tu cuaderno."
  },
  {
    title: "Sesión Musical Práctica #2 — Escucha Activa y Expresiones",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PL8dPuuaLjXtNgK6MZucdYldNkMybYIHKR",
    watchUrl: "https://www.youtube.com/results?search_query=learn+english+through+songs+subtitles",
    keyWords: ["always", "never", "way", "heart", "stay"],
    notes: "Identifica verbos en presente y compáralos con las 100 palabras base."
  }
];

const VIDEO_LESSONS = [
  {
    title: "Video / Escena Práctica #1 — Conversación Diaria (Subtítulos ES)",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PL8dPuuaLjXtNgK6MZucdYldNkMybYIHKR",
    watchUrl: "https://www.youtube.com/results?search_query=english+conversation+practice+spanish+subtitles",
    subtitleTip: "Fase inicial: activa los subtítulos en español (CC) para seguir la historia sin frustrarte, y anota frases cortas.",
    phrases: ["What do you mean?", "Let me see.", "That sounds good."]
  },
  {
    title: "Video / Escena Práctica #2 — Situaciones Reales (Subtítulos ES)",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PL8dPuuaLjXtNgK6MZucdYldNkMybYIHKR",
    watchUrl: "https://www.youtube.com/results?search_query=daily+english+phrases+with+spanish+subtitles",
    subtitleTip: "Escucha el tono de voz, pausa mentalmente y anota 2 o 3 expresiones útiles en tu hoja.",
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
    // Ignorar restricción inicial de audio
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
    alertText.textContent = `¡Tiempo cumplido en ${MISSIONS[currentIdx].shortTitle}! Pasas a: ${MISSIONS[nextIdx].title}.`;
  } else {
    state.weeklySessions += 1;
    alertText.textContent = "¡Completaste las 4 misiones de tu hora! Se sumó +1 sesión a tu avance.";
  }

  banner.classList.remove("hidden");
  saveState();
  renderAll();
}

function startTimer() {
  if (state.isRunning) return;
  state.isRunning = true;
  saveState();
  updateHudButtons();

  timerInterval = setInterval(() => {
    if (!state.isRunning) return;
    state.totalSessionSeconds = Math.min(3600, state.totalSessionSeconds + 1);
    state.missionSecondsRemaining -= 1;

    if (state.missionSecondsRemaining <= 0) {
      state.missionSecondsRemaining = 0;
      handleMissionTimeFinished();
      return;
    }

    if (state.totalSessionSeconds % 5 === 0) {
      saveState();
    }
    updateHudClocks();
  }, 1000);
}

function pauseTimer() {
  state.isRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
  saveState();
  updateHudButtons();
}

function resetSession() {
  pauseTimer();
  state.activeMission = 0;
  state.missionSecondsRemaining = MISSIONS[0].minutes * 60;
  state.totalSessionSeconds = 0;
  document.getElementById("missionAlertBanner").classList.add("hidden");
  saveState();
  renderAll();
}

function updateHudButtons() {
  const btn = document.getElementById("btnStartPause");
  btn.textContent = state.isRunning ? "⏸ Pausar" : "▶ Iniciar";
}

function getSixMonthPercent() {
  const monthBase = ((state.currentMonth - 1) / 6) * 100;
  const sessionBonus = (state.totalSessionSeconds / 3600) * (100 / 6);
  return Math.min(100, Math.round(monthBase + sessionBonus));
}

function updateHudClocks() {
  const missionObj = MISSIONS[state.activeMission];
  const totalMissionSec = missionObj.minutes * 60;
  const elapsedInMission = Math.max(0, totalMissionSec - state.missionSecondsRemaining);
  const pct = Math.min(100, Math.round((elapsedInMission / Math.max(1, totalMissionSec)) * 100));
  const sixMonthPct = getSixMonthPercent();

  document.getElementById("hudMissionName").textContent = missionObj.title;
  document.getElementById("missionCountdown").textContent = formatMMSS(state.missionSecondsRemaining);
  document.getElementById("sessionElapsed").textContent = `${formatMMSS(state.totalSessionSeconds)} / 60:00`;
  document.getElementById("missionProgressBar").style.width = `${pct}%`;
  document.getElementById("hudMonthProgress").textContent = `🗓️ Mes ${state.currentMonth}/6 (${sixMonthPct}%)`;
  document.getElementById("hudStreak").textContent = `🔥 Racha: ${state.streakDays} día(s)`;
  document.getElementById("hudWeekly").textContent = `📅 Semanal: ${state.weeklySessions}/4`;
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

  if (idx === 0) {
    const drill = PIMSLEUR_DRILLS[state.drillIndex % PIMSLEUR_DRILLS.length];
    const voiceFb = state.lastVoiceFeedback;

    panel.innerHTML = `
      <h2>${m.title}</h2>
      <p class="muted">Escucha la indicación, responde en voz alta y evalúa tu pronunciación antes de avanzar.</p>
      <div class="paper-tip">
        <strong>Dinámica tipo Pimsleur:</strong> Primero intenta responder en voz alta antes de escuchar el modelo en inglés.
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
      state.drillIndex = (state.drillIndex + 1) % PIMSLEUR_DRILLS.length;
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
      <p class="muted">Reproductor integrado de video/escena para entrenar el oído en contexto.</p>
      <div class="paper-tip">
        <strong>Lápiz y papel:</strong> ${lesson.subtitleTip}
      </div>
      <p><strong>${lesson.title}</strong></p>
      <div class="media-frame-wrap">
        <iframe src="${lesson.embedUrl}" allow="autoplay; encrypted-media" allowfullscreen title="Reproductor de video"></iframe>
      </div>
      <p><strong>Expresiones para cazar al oído:</strong> ${lesson.phrases.map((p) => `<span class="pill">${p}</span>`).join(" ")}</p>
      <a class="btn btn-sm btn-ghost" href="${lesson.watchUrl}" target="_blank" rel="noopener noreferrer">Abrir alternativa en nueva pestaña ↗</a>
    `;
    return;
  }

  const batchSize = 10;
  const totalBatches = Math.ceil(WORDS_100.length / batchSize);
  const currentBatch = state.wordBatchIndex % totalBatches;
  const startIdx = currentBatch * batchSize;
  const batchWords = WORDS_100.slice(startIdx, startIdx + batchSize);
  const fb = state.lastWritingFeedback;

  panel.innerHTML = `
    <h2>${m.title}</h2>
    <p class="muted">
      Tanda ${currentBatch + 1} de ${totalBatches} (palabras ${startIdx + 1} a ${startIdx + batchWords.length} de las 100 más comunes).
    </p>
    <div class="paper-tip">
      <strong>Paso 1 (Lápiz y papel):</strong> Te sugiero tomar <strong>lápiz y papel</strong>, leer en voz alta estas palabras y practicar escribiéndolas en tu hoja antes de pasar al editor.
    </div>
    <div class="word-grid">
      ${batchWords
        .map(
          ([en, es]) => `
        <div class="word-chip">
          <strong>${en}</strong>
          <span>${es}</span>
        </div>`
        )
        .join("")}
    </div>
    <div class="hud-controls">
      <button class="btn btn-sm btn-ghost" id="btnPrevBatch">← Tanda anterior</button>
      <button class="btn btn-sm btn-ghost" id="btnNextBatch">Siguiente tanda →</button>
    </div>

    <div style="margin-top: 14px;">
      <label for="memoryEditor"><strong>Paso 2 (Editor de memoria):</strong> Escribe aquí las palabras o frases que memorizaste. No se evalúa mientras escribes; se analiza únicamente cuando pulses <em>Analizar</em>.</label>
      <textarea id="memoryEditor" class="editor-box" placeholder="Escribe aquí lo que recuerdas de esta tanda..."></textarea>
      <div class="hud-controls" style="margin-top: 8px;">
        <button class="btn btn-accent" id="btnAnalyzeWriting">Analizar mi escritura</button>
        <button class="btn btn-ghost" id="btnClearEditor">Limpiar</button>
      </div>
    </div>

    <div class="feedback-box" id="writingFeedbackBox">
      ${
        fb
          ? `<p><strong>Resultado del análisis:</strong> <span class="${fb.score >= 70 ? "tag-ok" : "tag-warn"}">${fb.score}% de coincidencia con esta tanda</span></p>
             <p><span class="tag-ok">Bien escritas:</span> ${fb.matched.join(", ") || "Ninguna aún"}</p>
             <p><span class="tag-bad">Te faltaron de esta tanda:</span> ${fb.missing.join(", ") || "¡Completaste toda la tanda!"}</p>
             <p><span class="tag-warn">Otras palabras escritas:</span> ${fb.extra.join(", ") || "Ninguna extra"}</p>`
          : `<p class="muted">Termina de escribir lo que memorizaste y pulsa <strong>Analizar mi escritura</strong> para ver qué está bien y qué debes corregir.</p>`
      }
    </div>
  `;

  document.getElementById("btnPrevBatch").onclick = () => {
    state.wordBatchIndex = (currentBatch - 1 + totalBatches) % totalBatches;
    state.lastWritingFeedback = null;
    saveState();
    renderMissionPanel();
  };

  document.getElementById("btnNextBatch").onclick = () => {
    state.wordBatchIndex = (currentBatch + 1) % totalBatches;
    state.lastWritingFeedback = null;
    saveState();
    renderMissionPanel();
  };

  document.getElementById("btnClearEditor").onclick = () => {
    document.getElementById("memoryEditor").value = "";
    state.lastWritingFeedback = null;
    saveState();
    renderMissionPanel();
  };

  document.getElementById("btnAnalyzeWriting").onclick = () => {
    const textVal = document.getElementById("memoryEditor").value;
    state.lastWritingFeedback = evaluateWritingAttempt(textVal, batchWords);
    saveState();
    renderMissionPanel();
  };
}

function renderSixMonthRoadmap() {
  const monthObj = SIX_MONTH_PLAN[state.currentMonth - 1] || SIX_MONTH_PLAN[0];
  const pct = getSixMonthPercent();

  document.getElementById("sixMonthSummaryText").textContent =
    `Mes ${monthObj.month} de 6 (${monthObj.phase}) • Avance acumulado: ${pct}% • Meta: ${monthObj.vocab} • ${monthObj.subtitles}.`;
  document.getElementById("sixMonthBar").style.width = `${pct}%`;

  const cardsEl = document.getElementById("sixMonthCards");
  cardsEl.innerHTML = SIX_MONTH_PLAN.map((item) => {
    const isCurrent = item.month === state.currentMonth;
    const isDone = item.month < state.currentMonth;
    return `
      <div class="word-chip" style="${isCurrent ? "border-color: var(--accent);" : ""}">
        <strong>Mes ${item.month}: ${item.phase} ${isDone ? "✓" : isCurrent ? "• Actual" : ""}</strong>
        <span>${item.vocab} (${item.subtitles})</span>
      </div>`;
  }).join("");
}

function renderWeeklyAndCycle() {
  const weekNum = (state.cycleIndex % 4) + 1;
  const monthObj = SIX_MONTH_PLAN[state.currentMonth - 1] || SIX_MONTH_PLAN[0];
  document.getElementById("cycleLabel").textContent = `Ciclo actual: Semana ${weekNum} (Mes ${state.currentMonth}/6)`;

  const weeklyGoals = [
    { label: "Completar 4 sesiones de 1 hora esta semana", done: state.weeklySessions >= 4 },
    { label: "Practicar pronunciación en Misión 1", done: Boolean(state.lastVoiceFeedback) },
    { label: "Analizar al menos una tanda de palabras", done: Boolean(state.lastWritingFeedback) }
  ];

  const listEl = document.getElementById("weeklyMissionsList");
  listEl.innerHTML = weeklyGoals
    .map(
      (g) => `
    <li class="weekly-item">
      <span>${g.label}</span>
      <strong>${g.done ? "✅ Listo" : "⏳ En curso"}</strong>
    </li>`
    )
    .join("");

  const startWord = (state.wordBatchIndex % 10) * 10 + 1;
  document.getElementById("todayFocusText").textContent =
    `Mes ${state.currentMonth} (${monthObj.phase}) • ${monthObj.focus} Hoy: 100 Palabras #${startWord}–#${startWord + 9} con papel y editor.`;
}

function renderAll() {
  updateHudClocks();
  updateHudButtons();
  renderTabs();
  renderMissionPanel();
  renderSixMonthRoadmap();
  renderWeeklyAndCycle();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btnStartPause").onclick = () => {
    if (state.isRunning) pauseTimer();
    else startTimer();
  };

  document.getElementById("btnResetSession").onclick = resetSession;

  document.getElementById("btnTestAlert").onclick = () => {
    playAlertTone();
    const banner = document.getElementById("missionAlertBanner");
    document.getElementById("missionAlertText").textContent =
      "Prueba de alerta: así te avisará cuando termine el tiempo de una misión.";
    banner.classList.remove("hidden");
  };

  document.getElementById("btnAcknowledgeAlert").onclick = () => {
    document.getElementById("missionAlertBanner").classList.add("hidden");
  };

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => {
      const targetIdx = Number(btn.dataset.mission);
      state.activeMission = targetIdx;
      state.missionSecondsRemaining = MISSIONS[targetIdx].minutes * 60;
      saveState();
      renderAll();
    };
  });

  document.getElementById("btnPrevMonth").onclick = () => {
    state.currentMonth = Math.max(1, state.currentMonth - 1);
    saveState();
    renderAll();
  };

  document.getElementById("btnNextMonth").onclick = () => {
    state.currentMonth = Math.min(6, state.currentMonth + 1);
    saveState();
    renderAll();
  };

  document.getElementById("btnNextCycle").onclick = () => {
    state.cycleIndex += 1;
    state.wordBatchIndex += 1;
    state.drillIndex += 1;
    state.lastVoiceFeedback = null;
    state.lastWritingFeedback = null;
    saveState();
    renderAll();
  };

  renderAll();
});
