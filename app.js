// ==========================================
// 1. CONFIGURACIÓN DEL PLAN DE 6 MESES
// ==========================================
const SIX_MONTH_PLAN = [
  {
    month: 1,
    phase: "FASE 1 • Cimientos y Oído",
    subtitle: "Mes 1: Primeras 100 palabras más comunes + Pimsleur básico + Videos con subtítulos en ESPAÑOL.",
    subtitleRule: "Subtítulos: ESPAÑOL (asocia significado escuchando el inglés).",
    vocabGoal: "100 palabras más comunes (4 nuevas/día en los primeros 25 días + repaso).",
    methodNote: "Repite en voz alta en Misión 1 y verifica tu pronunciación con el micrófono."
  },
  {
    month: 2,
    phase: "FASE 1 • Consolidación Auditiva",
    subtitle: "Mes 2: Hasta 250 palabras + Diálogos cotidianos Pimsleur + Videos con subtítulos en ESPAÑOL.",
    subtitleRule: "Subtítulos: ESPAÑOL, concentrándote en el ritmo natural del idioma.",
    vocabGoal: "250 palabras acumuladas + expresiones de uso diario.",
    methodNote: "Canta y sigue la letra en la Misión 2 para entrenar entonación."
  },
  {
    month: 3,
    phase: "FASE 2 • Transición Assimil",
    subtitle: "Mes 3: Hasta 500 palabras + Estructuras tipo Assimil + Videos con subtítulos en INGLÉS.",
    subtitleRule: "Subtítulos: INGLÉS (comienza a pensar y leer directo en inglés).",
    vocabGoal: "500 palabras acumuladas + construcción de oraciones.",
    methodNote: "Practica frases completas en contexto tanto al hablar como al escribir."
  },
  {
    month: 4,
    phase: "FASE 2 • Retención Espaciada",
    subtitle: "Mes 4: Hasta 750 palabras + Repaso inverso Assimil + Videos con subtítulos en INGLÉS.",
    subtitleRule: "Subtítulos: INGLÉS + Anota expresiones repetidas en el editor.",
    vocabGoal: "750 palabras acumuladas + verbos y conectores clave.",
    methodNote: "Combina la frase del día con repasos acumulados de etapas anteriores."
  },
  {
    month: 5,
    phase: "FASE 3 • Oído Puro y Dictado Glossika",
    subtitle: "Mes 5: Hasta 1,000 palabras + Dictado tipo Glossika + Videos SIN SUBTÍTULOS.",
    subtitleRule: "Subtítulos: DESACTIVADOS (entrenamiento auditivo puro).",
    vocabGoal: "1,000 palabras acumuladas + dictado y traducción.",
    methodNote: "Escucha el audio en Misión 4 y escribe exactamente lo que oyes antes de analizar."
  },
  {
    month: 6,
    phase: "FASE 4 • Fluidez y Producción Real",
    subtitle: "Mes 6: +1,200 palabras + Producción libre oral y escrita + Videos SIN SUBTÍTULOS.",
    subtitleRule: "Subtítulos: DESACTIVADOS (inmersión cercana al uso real).",
    vocabGoal: "+1,200 palabras activas y redacción autónoma.",
    methodNote: "Redacta ideas completas en el editor y valida tu dominio diario."
  }
];

// ==========================================
// 2. BANCO BASE DE 100 PALABRAS + EXPANSIÓN 6 MESES
// ==========================================
const TOP_100_WORDS = [
  { en: "the", es: "el / la / los / las", ex: "The book is on the table." },
  { en: "be", es: "ser / estar", ex: "I want to be fluent." },
  { en: "to", es: "a / hacia / para", ex: "I go to work every day." },
  { en: "of", es: "de", ex: "A cup of coffee, please." },
  { en: "and", es: "y", ex: "You and I are learning." },
  { en: "a", es: "un / una", ex: "I have a good plan." },
  { en: "in", es: "en / dentro de", ex: "I live in Colombia." },
  { en: "that", es: "ese / eso / que", ex: "I know that you can do it." },
  { en: "have", es: "tener / haber", ex: "I have time today." },
  { en: "i", es: "yo", ex: "I practice every single day." },
  { en: "it", es: "eso / ello", ex: "It is very clear." },
  { en: "for", es: "para / por", ex: "This mission is for you." },
  { en: "not", es: "no", ex: "It is not difficult." },
  { en: "on", es: "sobre / en", ex: "The keys are on the desk." },
  { en: "with", es: "con", ex: "Come with me right now." },
  { en: "he", es: "él", ex: "He speaks English well." },
  { en: "as", es: "como / mientras", ex: "Do it as I showed you." },
  { en: "you", es: "tú / usted / ustedes", ex: "Do you understand me?" },
  { en: "do", es: "hacer", ex: "What do you do?" },
  { en: "at", es: "en (lugar/hora)", ex: "See you at seven." },
  { en: "this", es: "este / esto", ex: "This lesson helps a lot." },
  { en: "but", es: "pero", ex: "I am tired, but motivated." },
  { en: "his", es: "su (de él)", ex: "His car is new." },
  { en: "by", es: "por / junto a", ex: "We travel by road." },
  { en: "from", es: "de / desde", ex: "Where are you from?" },
  { en: "they", es: "ellos / ellas", ex: "They finish work at five." },
  { en: "we", es: "nosotros / nosotras", ex: "We learn step by step." },
  { en: "say", es: "decir", ex: "How do you say that?" },
  { en: "her", es: "su (de ella) / a ella", ex: "I called her this morning." },
  { en: "she", es: "ella", ex: "She sings very well." },
  { en: "or", es: "o", ex: "Tea or coffee?" },
  { en: "an", es: "un / una (ante vocal)", ex: "I need an answer." },
  { en: "will", es: "auxiliar de futuro", ex: "I will finish the hour." },
  { en: "my", es: "mi / mis", ex: "My goal is fluency." },
  { en: "one", es: "uno", ex: "One hour every day." },
  { en: "all", es: "todo / todos", ex: "All my notes are ready." },
  { en: "would", es: "haría (condicional)", ex: "I would like some water." },
  { en: "there", es: "allí / hay", ex: "There is a new task." },
  { en: "their", es: "su / sus (de ellos)", ex: "Their project is great." },
  { en: "what", es: "qué / cuál", ex: "What time is it?" },
  { en: "so", es: "así que / tan", ex: "So, let us start now." },
  { en: "up", es: "arriba", ex: "Wake up early today." },
  { en: "out", es: "fuera", ex: "Let us go out later." },
  { en: "if", es: "si (condicional)", ex: "If you practice, you improve." },
  { en: "about", es: "acerca de / casi", ex: "Tell me about your day." },
  { en: "who", es: "quién / quienes", ex: "Who is coming tonight?" },
  { en: "get", es: "obtener / conseguir / llegar", ex: "I get up at six." },
  { en: "which", es: "cuál / que", ex: "Which song do you prefer?" },
  { en: "go", es: "ir", ex: "I go home after work." },
  { en: "me", es: "mí / me", ex: "Can you help me?" },
  { en: "when", es: "cuándo", ex: "When do we start?" },
  { en: "make", es: "hacer / crear", ex: "I make progress daily." },
  { en: "can", es: "poder / saber hacer", ex: "I can understand more now." },
  { en: "like", es: "gustar / como", ex: "I like this method." },
  { en: "time", es: "tiempo / vez", ex: "Time goes fast here." },
  { en: "no", es: "no / ningún", ex: "No problem at all." },
  { en: "just", es: "solo / justo", ex: "Just one more minute." },
  { en: "him", es: "él / a él", ex: "Ask him tomorrow." },
  { en: "know", es: "saber / conocer", ex: "I know the answer." },
  { en: "take", es: "tomar / llevar", ex: "Take a deep breath." },
  { en: "people", es: "gente / personas", ex: "People speak fast here." },
  { en: "into", es: "hacia adentro / en", ex: "Walk into the room." },
  { en: "year", es: "año", ex: "This year is important." },
  { en: "your", es: "tu / su / sus", ex: "Your effort pays off." },
  { en: "good", es: "bueno / bien", ex: "Good job on today's mission." },
  { en: "some", es: "algo / algunos", ex: "I need some rest." },
  { en: "could", es: "podría / pudo", ex: "Could you repeat that?" },
  { en: "them", es: "ellos / ellas / les", ex: "I see them every week." },
  { en: "see", es: "ver / entender", ex: "I see what you mean." },
  { en: "other", es: "otro / otra", ex: "Let us try another phrase." },
  { en: "than", es: "que (comparación)", ex: "Today is better than yesterday." },
  { en: "then", es: "entonces / luego", ex: "First listen, then repeat." },
  { en: "now", es: "ahora", ex: "Start the timer now." },
  { en: "look", es: "mirar / parecer", ex: "Look at the screen." },
  { en: "only", es: "solo / únicamente", ex: "Only ten minutes left." },
  { en: "come", es: "venir", ex: "Come here for a second." },
  { en: "its", es: "su (de algo/animal)", ex: "The app saves its state." },
  { en: "over", es: "sobre / terminado", ex: "The mission is over." },
  { en: "think", es: "pensar / creer", ex: "I think this works well." },
  { en: "also", es: "también", ex: "I also listen to music." },
  { en: "back", es: "atrás / de vuelta", ex: "Come back tomorrow." },
  { en: "after", es: "después de", ex: "After dinner I study." },
  { en: "use", es: "usar / utilizar", ex: "Use your voice out loud." },
  { en: "two", es: "dos", ex: "Two steps at a time." },
  { en: "how", es: "cómo", ex: "How do you say this?" },
  { en: "our", es: "nuestro / nuestra", ex: "Our plan is clear." },
  { en: "work", es: "trabajo / trabajar", ex: "Hard work brings results." },
  { en: "first", es: "primero", ex: "First mission is speaking." },
  { en: "well", es: "bien", ex: "You are doing well." },
  { en: "way", es: "camino / manera", ex: "This is a good way." },
  { en: "even", es: "incluso / aun", ex: "Even five minutes helps." },
  { en: "new", es: "nuevo / nueva", ex: "New words every day." },
  { en: "want", es: "querer", ex: "I want to speak clearly." },
  { en: "because", es: "porque", ex: "I study because I have goals." },
  { en: "any", es: "alguno / cualquier", ex: "Do you have any questions?" },
  { en: "these", es: "estos / estas", ex: "These phrases are useful." },
  { en: "give", es: "dar", ex: "Give it another try." },
  { en: "day", es: "día", ex: "One day at a time." },
  { en: "most", es: "la mayoría / más", ex: "Most words repeat often." },
  { en: "us", es: "nosotros / nos", ex: "Help us stay consistent." }
];

const EXTRA_VOCAB_POOL = [
  { en: "learn", es: "aprender", ex: "We learn a little every day." },
  { en: "speak", es: "hablar", ex: "Speak out loud without fear." },
  { en: "listen", es: "escuchar", ex: "Listen carefully to the audio." },
  { en: "write", es: "escribir", ex: "Write down what you remember." },
  { en: "read", es: "leer", ex: "Read the lyrics in English." },
  { en: "understand", es: "entender / comprender", ex: "I understand more every week." },
  { en: "practice", es: "practicar", ex: "Daily practice builds confidence." },
  { en: "repeat", es: "repetir", ex: "Repeat the sentence aloud." },
  { en: "question", es: "pregunta", ex: "That is a good question." },
  { en: "answer", es: "respuesta", ex: "Give a clear answer." },
  { en: "word", es: "palabra", ex: "Learn four new words today." },
  { en: "sentence", es: "oración / frase", ex: "Say the full sentence." },
  { en: "today", es: "hoy", ex: "Today is a new mission." },
  { en: "tomorrow", es: "mañana", ex: "See you tomorrow." },
  { en: "morning", es: "mañana (parte del día)", ex: "Good morning, let us start." },
  { en: "evening", es: "tarde / noche", ex: "Good evening, time to review." },
  { en: "help", es: "ayudar / ayuda", ex: "Can you help me please?" },
  { en: "need", es: "necesitar", ex: "I need more practice." },
  { en: "try", es: "intentar / probar", ex: "Try speaking one more time." },
  { en: "start", es: "empezar / iniciar", ex: "Start the timer now." },
  { en: "finish", es: "terminar", ex: "Finish the full hour." },
  { en: "remember", es: "recordar", ex: "I remember this word." },
  { en: "forget", es: "olvidar", ex: "Do not worry if you forget." },
  { en: "mistake", es: "error / equivocación", ex: "Mistakes help you learn." },
  { en: "improve", es: "mejorar", ex: "Your listening will improve." },
  { en: "habit", es: "hábito", ex: "Consistency creates a strong habit." },
  { en: "goal", es: "meta / objetivo", ex: "My goal is six months." },
  { en: "progress", es: "progreso / avance", ex: "Track your progress every day." },
  { en: "sound", es: "sonido", ex: "Listen to the sound closely." },
  { en: "voice", es: "voz", ex: "Use a clear voice." },
  { en: "music", es: "música", ex: "Music makes learning fun." },
  { en: "story", es: "historia", ex: "Follow the short story." },
  { en: "place", es: "lugar", ex: "This is a quiet place." },
  { en: "home", es: "hogar / casa", ex: "I study at home." },
  { en: "city", es: "ciudad", ex: "We live in a busy city." },
  { en: "road", es: "camino / carretera", ex: "The road takes two hours." },
  { en: "travel", es: "viajar / viaje", ex: "I want to travel abroad." },
  { en: "money", es: "dinero", ex: "Save money for your goals." },
  { en: "price", es: "precio", ex: "What is the price?" },
  { en: "buy", es: "comprar", ex: "I buy what I need." },
  { en: "pay", es: "pagar", ex: "Pay attention to the details." },
  { en: "food", es: "comida", ex: "The food is fresh." },
  { en: "water", es: "agua", ex: "Drink some water first." },
  { en: "coffee", es: "café", ex: "A hot coffee in the morning." },
  { en: "friend", es: "amigo / amiga", ex: "Practice with a friend." },
  { en: "family", es: "familia", ex: "My family supports me." },
  { en: "team", es: "equipo", ex: "We work as a team." },
  { en: "ready", es: "listo / preparada", ex: "Are you ready for the next step?" }
];

const PIMSLEUR_BANK = [
  { promptEs: "Disculpe, ¿entiende usted inglés?", targetEn: "Excuse me, do you understand English?" },
  { promptEs: "Sí, entiendo un poco.", targetEn: "Yes, I understand a little." },
  { promptEs: "Estoy aprendiendo inglés todos los días.", targetEn: "I am learning English every day." },
  { promptEs: "¿Dónde está la estación, por favor?", targetEn: "Where is the station, please?" },
  { promptEs: "Quisiera tomar un café, por favor.", targetEn: "I would like to drink a coffee, please." },
  { promptEs: "¿Cuánto cuesta esto?", targetEn: "How much does this cost?" },
  { promptEs: "No hablo muy rápido todavía.", targetEn: "I do not speak very fast yet." },
  { promptEs: "¿Puede repetir eso más despacio?", targetEn: "Can you repeat that more slowly?" },
  { promptEs: "Hoy voy a estudiar durante una hora.", targetEn: "Today I am going to study for one hour." },
  { promptEs: "Me gusta mucho esta canción.", targetEn: "I like this song very much." },
  { promptEs: "¿A qué hora empieza la sesión?", targetEn: "What time does the session start?" },
  { promptEs: "Nos vemos mañana por la mañana.", targetEn: "See you tomorrow morning." },
  { promptEs: "¿Cómo se dice esto en inglés?", targetEn: "How do you say this in English?" },
  { promptEs: "Necesito un poco más de práctica.", targetEn: "I need a little more practice." },
  { promptEs: "Estoy listo para la siguiente misión.", targetEn: "I am ready for the next mission." },
  { promptEs: "Muchas gracias por su ayuda.", targetEn: "Thank you very much for your help." }
];

const SONGS_PLAYLIST = [
  {
    title: "Count On Me — Bruno Mars",
    youtubeId: "6k8cpUkKK4c",
    lyrics: [
      { en: "If you ever find yourself stuck in the middle of the sea", es: "Si alguna vez te encuentras atrapado en medio del mar" },
      { en: "I'll sail the world to find you", es: "Navegaré el mundo para encontrarte" },
      { en: "You can count on me like one, two, three", es: "Puedes contar conmigo como uno, dos, tres" },
      { en: "I'll be there and I know when I need it", es: "Estaré ahí y sé que cuando lo necesite" }
    ]
  },
  {
    title: "Lemon Tree — Fools Garden",
    youtubeId: "wCQfkEkePx8",
    lyrics: [
      { en: "I'm sitting here in the boring room", es: "Estoy sentado aquí en la habitación aburrida" },
      { en: "It's just another rainy Sunday afternoon", es: "Es solo otra tarde lluviosa de domingo" },
      { en: "I'm wasting my time, I got nothing to do", es: "Estoy perdiendo mi tiempo, no tengo nada que hacer" },
      { en: "I'm driving around in my car", es: "Estoy conduciendo por ahí en mi auto" }
    ]
  },
  {
    title: "Stand By Me — Ben E. King",
    youtubeId: "hwZNL7QVJjE",
    lyrics: [
      { en: "When the night has come and the land is dark", es: "Cuando la noche ha llegado y la tierra está oscura" },
      { en: "And the moon is the only light we'll see", es: "Y la luna es la única luz que veremos" },
      { en: "No, I won't be afraid, just as long as you stand by me", es: "No, no tendré miedo, siempre y cuando estés junto a mí" }
    ]
  },
  {
    title: "Someone Like You — Adele",
    youtubeId: "hLQl3WQQoYQ",
    lyrics: [
      { en: "Never mind, I'll find someone like you", es: "No importa, encontraré a alguien como tú" },
      { en: "I wish nothing but the best for you, too", es: "Te deseo nada más que lo mejor también" },
      { en: "Don't forget me, I beg, I remember you said", es: "No me olvides, te lo ruego, recuerdo que dijiste" }
    ]
  }
];

const SHORT_VIDEOS = [
  {
    title: "Conversación Cotidiana en Inglés (Situaciones Reales)",
    youtubeId: "henIVlCPVIY",
    tip: "Escucha cómo se enlazan las palabras y anota expresiones útiles."
  },
  {
    title: "Historias Cortas en Inglés para Entrenar el Oído",
    youtubeId: "t2z_y1H3fE8",
    tip: "Sigue la idea principal de cada escena sin detenerte en cada palabra."
  },
  {
    title: "Diálogos Prácticos para Viajes y Trabajo",
    youtubeId: "7S5TDrAWQSA",
    tip: "Repite en voz baja las preguntas clave que escuchas."
  }
];

// ==========================================
// 3. GENERADOR AUTÓNOMO DE LOS 180 DÍAS (6 MESES)
// ==========================================
function getGlobalDay() {
  return (state.month - 1) * 30 + state.day;
}

function getDailyWords() {
  const globalDay = getGlobalDay();

  // Mes 1, días 1..25: 4 palabras nuevas por día = 100 palabras
  if (state.month === 1 && state.day <= 25) {
    const startIdx = (state.day - 1) * 4;
    return TOP_100_WORDS.slice(startIdx, startIdx + 4);
  }

  // Mes 1, días 26..30: repaso acumulativo de las 100 palabras (6 por día)
  if (state.month === 1) {
    const startIdx = ((state.day - 26) * 16) % TOP_100_WORDS.length;
    return TOP_100_WORDS.slice(startIdx, startIdx + 6);
  }

  // Meses 2 a 6: combina palabras de EXTRA_VOCAB_POOL y TOP_100_WORDS
  const combined = [...EXTRA_VOCAB_POOL, ...TOP_100_WORDS];
  const baseIdx = (globalDay * 4) % combined.length;
  const words = [];
  for (let i = 0; i < 4; i++) {
    words.push(combined[(baseIdx + i) % combined.length]);
  }
  return words;
}

function getDailyDrills() {
  const globalDay = getGlobalDay();
  const drills = [];
  for (let i = 0; i < 4; i++) {
    drills.push(PIMSLEUR_BANK[(globalDay + i) % PIMSLEUR_BANK.length]);
  }

  // Mes 4: añade repaso inverso desde una frase previa
  if (state.month === 4) {
    const prevIdx = ((globalDay - 1) % PIMSLEUR_BANK.length + PIMSLEUR_BANK.length) % PIMSLEUR_BANK.length;
    drills.push(PIMSLEUR_BANK[prevIdx]);
  }
  return drills;
}

function getEstimatedWordCount() {
  const globalDay = getGlobalDay();
  if (state.month === 1) {
    return Math.min(100, state.day * 4);
  }
  return Math.min(1350, 100 + (globalDay - 30) * 8);
}

// ==========================================
// 4. ESTADO Y PERSISTENCIA LOCAL
// ==========================================
const MISSION_DURATIONS = [20 * 60, 15 * 60, 15 * 60, 10 * 60];
const MISSION_NAMES = [
  "Misión 1: Oído y Voz (Pimsleur)",
  "Misión 2: Música y Letra",
  "Misión 3: Video / Serie por Nivel",
  "Misión 4: Vocabulario y Editor Evaluador"
];

let state = JSON.parse(localStorage.getItem("ingles6m_autonomo_v1")) || {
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
  localStorage.setItem("ingles6m_autonomo_v1", JSON.stringify(state));
}

// ==========================================
// 5. CRONÓMETRO AUTOMÁTICO ENCADENADO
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
  document.getElementById("hudTotalDayBadge").textContent = `🏁 Día Global ${getGlobalDay()} / 180`;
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
    playBeep();
    state.xp += 50;
    if (state.currentMission < 3) {
      state.currentMission++;
      state.missionRemaining = MISSION_DURATIONS[state.currentMission];
      showAlert(`¡Misión completada (+50 XP)! Avanzando automáticamente a ${MISSION_NAMES[state.currentMission]}`);
      renderMissionPanel();
    } else {
      clearInterval(timerInterval);
      isRunning = false;
      document.getElementById("btnStartPause").textContent = "▶ Iniciar Hora";
      state.xp += 100;
      showAlert("🏆 ¡Hora diaria completada (+150 XP)! Usa 'Siguiente Día' cuando estés listo para mañana.");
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
// 6. MOTOR DE VOZ Y EVALUADOR DE ESCRITURA
// ==========================================
function getEnglishVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return voices.find(v => v.lang && v.lang.toLowerCase().startsWith("en-us"))
    || voices.find(v => v.lang && v.lang.toLowerCase().startsWith("en"))
    || null;
}

function speakEnglish(text) {
  if (!("speechSynthesis" in window)) {
    alert("Tu navegador no soporta síntesis de voz. Usa Google Chrome.");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = getEnglishVoice();
  if (voice) utter.voice = voice;
  utter.lang = "en-US";
  utter.rate = state.month >= 5 ? 1.0 : 0.92;
  window.speechSynthesis.speak(utter);
}

function normalizePhrase(str) {
  return str
    .toLowerCase()
    .replace(/\bi'm\b/g, "i am")
    .replace(/\bdon't\b/g, "do not")
    .replace(/\bcan't\b/g, "can not")
    .replace(/\bwon't\b/g, "will not")
    .replace(/\bit's\b/g, "it is")
    .replace(/[?.!,"'()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshteinDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function evaluatePronunciation(targetText) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const resultBox = document.getElementById("speechFeedback");

  if (!SpeechRecognition) {
    resultBox.innerHTML = `<span class="feedback-bad">Tu navegador no soporta reconocimiento de voz. Usa Google Chrome.</span>`;
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  resultBox.innerHTML = `<span class="feedback-warn">🎙️ Escuchando... Repite la frase en voz alta.</span>`;

  recognition.onresult = (event) => {
    const spoken = event.results[0][0].transcript;
    const cleanTarget = normalizePhrase(targetText);
    const cleanSpoken = normalizePhrase(spoken);

    const targetWords = cleanTarget.split(" ").filter(Boolean);
    const spokenWords = cleanSpoken.split(" ").filter(Boolean);
    let matches = 0;

    const wordComparison = targetWords.map(w => {
      if (spokenWords.includes(w)) {
        matches++;
        return `<span class="feedback-ok">${w}</span>`;
      }
      return `<span class="feedback-bad" style="text-decoration: underline;">${w}</span>`;
    }).join(" ");

    const accuracy = targetWords.length > 0 ? Math.round((matches / targetWords.length) * 100) : 0;
    if (accuracy >= 75) {
      state.xp += 15;
      saveState();
      updateHUD();
    }

    resultBox.innerHTML = `
      <p><strong>Escuché:</strong> "${spoken}"</p>
      <p><strong>Precisión:</strong> <span class="${accuracy >= 75 ? "feedback-ok" : "feedback-warn"}">${accuracy}%</span></p>
      <p><strong>Palabra por palabra:</strong> ${wordComparison}</p>
      <p class="muted">${accuracy >= 75 ? "¡Buen trabajo (+15 XP)! Avanza a la siguiente frase." : "Repite en voz alta las palabras marcadas en rojo."}</p>
    `;
  };

  recognition.onerror = (e) => {
    const msg = e.error === "no-speech"
      ? "No detecté voz. Acércate al micrófono y habla con claridad."
      : `Error de micrófono (${e.error}). Verifica los permisos de micrófono en Chrome.`;
    resultBox.innerHTML = `<span class="feedback-bad">${msg}</span>`;
  };

  try {
    recognition.start();
  } catch (err) {
    resultBox.innerHTML = `<span class="feedback-warn">Espera un momento y vuelve a presionar el botón de micrófono.</span>`;
  }
}

function analyzeWrittenWords() {
  const userInput = document.getElementById("userEditorInput").value;
  const analysisBox = document.getElementById("editorAnalysisResult");
  const todayWords = getDailyWords();

  if (!userInput.trim()) {
    analysisBox.innerHTML = `<p class="feedback-warn">⚠️ Escribe primero las palabras o frases que recuerdas antes de analizar.</p>`;
    return;
  }

  const normalizedInput = normalizePhrase(userInput);
  const inputTokens = normalizedInput.split(/\s+/).filter(Boolean);

  const learned = [];
  const missing = [];

  todayWords.forEach(item => {
    const target = item.en.toLowerCase();
    if (inputTokens.includes(target) || (target.length >= 3 && normalizedInput.includes(target))) {
      learned.push(item);
    } else {
      missing.push(item);
    }
  });

  const targetList = todayWords.map(w => w.en.toLowerCase());
  const nearMisses = [];

  inputTokens.forEach(token => {
    if (!targetList.includes(token) && token.length >= 2) {
      for (const target of targetList) {
        if (target.length >= 2 && levenshteinDistance(token, target) <= 1) {
          nearMisses.push({ typed: token, expected: target });
          break;
        }
      }
    }
  });

  const score = Math.round((learned.length / todayWords.length) * 100);
  if (score === 100) {
    state.xp += 30;
    saveState();
    updateHUD();
  }

  analysisBox.innerHTML = `
    <h4>📊 Diagnóstico del Editor (${score}% de precisión)</h4>
    <p class="feedback-ok">✅ Recordadas (${learned.length}/${todayWords.length}): ${learned.map(w => `<strong>${w.en}</strong> (${w.es})`).join(", ") || "Ninguna aún"}</p>
    <p class="feedback-bad">❌ Pendientes por recordar: ${missing.map(w => `<strong>${w.en}</strong> (${w.es})`).join(", ") || "¡Completaste todas las de hoy!"}</p>
    ${nearMisses.length > 0 ? `<p class="feedback-warn">✏️ Posible error ortográfico: escribiste <em>"${nearMisses[0].typed}"</em>, revisa si querías escribir <strong>"${nearMisses[0].expected}"</strong>.</p>` : ""}
    <p class="muted" style="margin-top:8px;">💡 Oculta las palabras arriba, borra el cuadro y vuelve a intentar hasta alcanzar el 100%.</p>
  `;
}

// ==========================================
// 7. RENDERIZADO DE MISIONES Y RUTA DE 6 MESES
// ==========================================
function escapeJsString(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function renderMissionPanel() {
  const panel = document.getElementById("missionPanel");
  const plan = SIX_MONTH_PLAN[state.month - 1];
  const globalDay = getGlobalDay();

  if (state.currentMission === 0) {
    const dayDrills = getDailyDrills();
    const drill = dayDrills[state.drillIndex % dayDrills.length];
    const modeLabel = state.month >= 3 ? "Assimil / Estructuras" : "Pimsleur / Oído y Voz";
    const safeTarget = escapeJsString(drill.targetEn);

    panel.innerHTML = `
      <h2>🎧 Misión 1: ${modeLabel} (20 min) — Día Global ${globalDay}</h2>
      <p class="muted">Escucha la pista en español, responde en voz alta en inglés y verifica tu pronunciación.</p>
      <div class="checklist-box">
        <p class="muted">Frase ${(state.drillIndex % dayDrills.length) + 1} de ${dayDrills.length}:</p>
        <h3 style="margin: 8px 0;">🇪🇸 "${drill.promptEs}"</h3>
        <p style="font-size: 1.15rem; color: var(--accent); margin-bottom: 12px;">🇺🇸 <strong>${drill.targetEn}</strong></p>
        <div class="hud-controls" style="justify-content: flex-start;">
          <button class="btn btn-primary" onclick="speakEnglish('${safeTarget}')">🔊 Escuchar Audio</button>
          <button class="btn btn-accent" onclick="evaluatePronunciation('${safeTarget}')">🎙️ Hablar y Calificarme</button>
          <button class="btn btn-ghost" onclick="nextDrill()">Siguiente Frase →</button>
        </div>
        <div id="speechFeedback" class="checklist-box" style="background: var(--bg); margin-top: 14px;">
          Presiona <strong>🔊 Escuchar Audio</strong> y luego <strong>🎙️ Hablar y Calificarme</strong>.
        </div>
      </div>
    `;
  } else if (state.currentMission === 1) {
    const song = SONGS_PLAYLIST[(globalDay - 1) % SONGS_PLAYLIST.length];
    const lyricsHtml = song.lyrics.map(line => `
      <div style="margin-bottom: 10px; border-bottom: 1px solid var(--border); padding-bottom: 6px;">
        <div style="color: #fff; font-weight: 600;">🇺🇸 ${line.en}</div>
        <div class="muted">🇪🇸 ${line.es}</div>
      </div>
    `).join("");

    panel.innerHTML = `
      <h2>🎵 Misión 2: Música y Letra (15 min)</h2>
      <p class="muted">Reproduce la canción dentro de la aplicación y sigue la letra para acostumbrar el oído al ritmo natural.</p>
      <div class="grid-2">
        <div>
          <h4 style="margin-bottom: 8px;">${song.title}</h4>
          <div class="video-wrapper">
            <iframe src="https://www.youtube.com/embed/${song.youtubeId}?cc_load_policy=1&cc_lang_pref=es" allowfullscreen></iframe>
          </div>
        </div>
        <div class="checklist-box" style="margin-top: 0;">
          <h4>📜 Letra de Referencia</h4>
          <div style="margin-top: 10px;">${lyricsHtml}</div>
        </div>
      </div>
    `;
  } else if (state.currentMission === 2) {
    const vid = SHORT_VIDEOS[(globalDay - 1) % SHORT_VIDEOS.length];
    let subParams = "cc_load_policy=1&cc_lang_pref=es";
    if (state.month === 3 || state.month === 4) subParams = "cc_load_policy=1&cc_lang_pref=en";
    if (state.month >= 5) subParams = "cc_load_policy=0";

    panel.innerHTML = `
      <h2>🎬 Misión 3: Video / Serie por Nivel (15 min)</h2>
      <p class="feedback-warn">${plan.subtitleRule}</p>
      <div class="grid-2">
        <div>
          <h4 style="margin-bottom: 8px;">${vid.title}</h4>
          <div class="video-wrapper">
            <iframe src="https://www.youtube.com/embed/${vid.youtubeId}?${subParams}" allowfullscreen></iframe>
          </div>
        </div>
        <div class="checklist-box" style="margin-top: 0;">
          <h4>🎯 Enfoque de la Sesión</h4>
          <p style="margin: 8px 0;">${vid.tip}</p>
          <p class="muted">Etapa actual: ${plan.phase}.</p>
        </div>
      </div>
    `;
  } else if (state.currentMission === 3) {
    const todayWords = getDailyWords();
    const estimatedWords = getEstimatedWordCount();
    const wordsDisplay = state.hideWordsForTest
      ? `<p class="feedback-warn">🙈 Palabras ocultas. ¡Escríbelas de memoria en el editor de abajo!</p>`
      : todayWords.map(w => `
          <div class="word-chip">
            <strong>${w.en}</strong> = ${w.es}<br/>
            <span class="muted" style="font-size:0.78rem;">Ej: "${w.ex}"</span>
            <button class="btn btn-sm btn-ghost" style="margin-left:6px;" onclick="speakEnglish('${escapeJsString(w.en)}')">🔊</button>
          </div>
        `).join("");

    const dictationText = escapeJsString(todayWords.map(w => w.ex).join(" "));
    const dictationHint = state.month >= 5
      ? `<button class="btn btn-sm btn-primary" onclick="speakEnglish('${dictationText}')">🎧 Escuchar Dictado del Día</button>`
      : "";

    panel.innerHTML = `
      <h2>✍️ Misión 4: Vocabulario y Editor Evaluador (10 min)</h2>
      <p class="muted">Vocabulario acumulado estimado: <strong>${estimatedWords} palabras</strong> (Meta Mes 1: 100 palabras). Memoriza, oculta las palabras y evalúate en el editor.</p>
      <div class="checklist-box">
        <div class="cycle-row">
          <h4>📚 Palabras del Día — Mes ${state.month}, Día ${state.day}</h4>
          <div class="hud-controls">
            ${dictationHint}
            <button class="btn btn-sm btn-ghost" onclick="toggleHideWords()">
              ${state.hideWordsForTest ? "👁️ Mostrar Palabras" : "🙈 Ocultar para Evaluarme"}
            </button>
          </div>
        </div>
        <div style="margin-top: 10px;">${wordsDisplay}</div>
      </div>

      <div class="checklist-box">
        <h4>📝 Editor de Evaluación Automática</h4>
        <p class="muted">Escribe de memoria las palabras en inglés o redacta frases usando el vocabulario de hoy:</p>
        <textarea id="userEditorInput" class="editor-box" placeholder="Escribe aquí las palabras o frases en inglés..."></textarea>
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
  saveState();
  renderMissionPanel();
}

function renderRoadmap() {
  const plan = SIX_MONTH_PLAN[state.month - 1];
  document.getElementById("monthPhaseSubtitle").textContent = plan.subtitle;
  document.getElementById("sixMonthProgressBar").style.width = `${(state.month / 6) * 100}%`;
  document.getElementById("monthDetailBox").innerHTML = `
    <p><strong>🎯 Meta de vocabulario:</strong> ${plan.vocabGoal}</p>
    <p><strong>📺 Regla de subtítulos:</strong> ${plan.subtitleRule}</p>
    <p><strong>🧠 Dinámica del mes:</strong> ${plan.methodNote}</p>
  `;
}

// ==========================================
// 8. CONTROLES Y ARRANQUE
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
    if (state.month < 6) {
      state.month++;
    } else {
      state.month = 6;
      state.day = 30;
    }
  }
  state.streak++;
  state.currentMission = 0;
  state.missionRemaining = MISSION_DURATIONS[0];
  state.sessionElapsed = 0;
  state.drillIndex = 0;
  state.hideWordsForTest = false;
  saveState();
  updateHUD();
  renderMissionPanel();
  renderRoadmap();
});

document.getElementById("btnPrevMonth").addEventListener("click", () => {
  if (state.month > 1) {
    state.month--;
    state.day = 1;
    state.drillIndex = 0;
    state.hideWordsForTest = false;
    saveState();
    updateHUD();
    renderMissionPanel();
    renderRoadmap();
  }
});

document.getElementById("btnNextMonth").addEventListener("click", () => {
  if (state.month < 6) {
    state.month++;
    state.day = 1;
    state.drillIndex = 0;
    state.hideWordsForTest = false;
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

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}

updateHUD();
renderMissionPanel();
renderRoadmap();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("Error al registrar Service Worker:", err);
    });
  });
}
