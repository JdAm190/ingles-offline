// ==========================================
// 1. BASE DE DATOS PRECARGADA (DESDE CERO)
// ==========================================
const LESSONS = [
  {
    id: 1,
    title: "Lección 1: Primer Contacto y Supervivencia",
    items: [
      { es: "Disculpa, ¿hablas español?", en: "Excuse me, do you speak Spanish?", ph: "Ex-kiús mi, du yu spik Spánish?" },
      { es: "No entiendo muy bien.", en: "I don't understand very well.", ph: "Ai dont ander-stánd veri uél" },
      { es: "¿Puedes hablar más despacio, por favor?", en: "Can you speak slower, please?", ph: "Can yu spik sló-uer, plis?" },
      { es: "Estoy aprendiendo inglés.", en: "I am learning English.", ph: "Ai am lér-ning Ínglish" },
      { es: "¿Cómo estás hoy?", en: "How are you doing today?", ph: "Jau ar yu dú-in tudéi?" },
      { es: "Estoy muy bien, gracias. ¿Y tú?", en: "I'm doing great, thanks. And you?", ph: "Aim dú-in gréit, zenks. And yu?" },
      { es: "¿De dónde eres?", en: "Where are you from?", ph: "Uér ar yu from?" },
      { es: "Soy de Colombia.", en: "I am from Colombia.", ph: "Ai am from Colómbia" }
    ]
  },
  {
    id: 2,
    title: "Lección 2: Pedir Ayuda y Ubicación",
    items: [
      { es: "¿Dónde está el baño?", en: "Where is the bathroom?", ph: "Uér is de báz-rum?" },
      { es: "¿Cuánto cuesta esto?", en: "How much does this cost?", ph: "Jau mach das dis cost?" },
      { es: "Necesito ayuda con esto.", en: "I need help with this.", ph: "Ai nid jelp uiz dis" },
      { es: "¿A qué hora empieza?", en: "What time does it start?", ph: "Uát táim das it start?" },
      { es: "No tengo señal en mi teléfono.", en: "I have no signal on my phone.", ph: "Ai jav no síg-nal on mai fóun" },
      { es: "¿Puedes repetir eso, por favor?", en: "Could you repeat that, please?", ph: "Cud yu ri-pít dat, plis?" }
    ]
  },
  {
    id: 3,
    title: "Lección 3: Trabajo y Rutina Diaria",
    items: [
      { es: "Tengo que trabajar temprano mañana.", en: "I have to work early tomorrow.", ph: "Ai jav tu uérk ér-li tumó-rou" },
      { es: "¿Qué estás haciendo ahora?", en: "What are you doing right now?", ph: "Uát ar yu dú-in ráit náu?" },
      { es: "Voy para mi casa.", en: "I am going home.", ph: "Ai am gó-in jóum" },
      { es: "Dame un segundo, por favor.", en: "Give me one second, please.", ph: "Guiv mi uán sé-cond, plis" },
      { es: "Eso tiene mucho sentido.", en: "That makes a lot of sense.", ph: "Dat méiks a lot of sens" },
      { es: "Hablamos más tarde.", en: "Talk to you later.", ph: "Tok tu yu léi-ter" }
    ]
  }
];

const DIALOGUES = [
  {
    id: 1,
    title: "Diálogo 1: En una cafetería (Velocidad Natural)",
    lines: [
      { speaker: "Barista", en: "Hi there! What can I get started for you today?", es: "¡Hola! ¿Qué te puedo ir preparando hoy?" },
      { speaker: "Tú", en: "Hi! Could I get a large black coffee, please?", es: "¡Hola! ¿Me das un café negro grande, por favor?" },
      { speaker: "Barista", en: "Sure thing. Anything else? Maybe some water?", es: "Claro que sí. ¿Algo más? ¿Tal vez algo de agua?" },
      { speaker: "Tú", en: "No, that's all for now. How much is it?", es: "No, eso es todo por ahora. ¿Cuánto es?" },
      { speaker: "Barista", en: "It's four dollars and fifty cents.", es: "Son cuatro dólares con cincuenta centavos." }
    ]
  },
  {
    id: 2,
    title: "Diálogo 2: Conociendo a alguien nuevo",
    lines: [
      { speaker: "Alex", en: "Hey, I'm Alex. Nice to meet you!", es: "Hola, soy Alex. ¡Mucho gusto!" },
      { speaker: "Tú", en: "Nice to meet you too. My name is Julian.", es: "Mucho gusto también. Mi nombre es Julian." },
      { speaker: "Alex", en: "Your English is pretty good. Where did you learn?", es: "Tu inglés es bastante bueno. ¿Dónde aprendiste?" },
      { speaker: "Tú", en: "Thanks! I'm still practicing every day on my phone.", es: "¡Gracias! Todavía practico todos los días en mi teléfono." }
    ]
  }
];

const ROADMAP = [
  { id: "m1", text: "Mes 1: Completar 30 sesiones de 30 min sin traducir reglas gramaticales." },
  { id: "m2", text: "Mes 2: Dominar las 100 frases más comunes y repetirlas en voz alta sin mirar." },
  { id: "m3", text: "Mes 3: Escuchar diálogos completos ocultando el texto en español." },
  { id: "m4", text: "Mes 4: Ver escenas cortas de series en inglés con subtítulos en inglés." },
  { id: "m5", text: "Mes 5: Entender el 80% de los diálogos sin leer subtítulos." },
  { id: "m6", text: "Mes 6: Tener tu primera conversación real de 10 minutos en inglés." }
];

// ==========================================
// 2. NAVEGACIÓN Y ESTADO LOCAL (OFFLINE)
// ==========================================
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Racha guardada localmente
let streak = parseInt(localStorage.getItem("en_streak") || "0");
document.getElementById("streak-count").textContent = streak;

// ==========================================
// 3. TEMPORIZADOR DE SESIÓN (30 / 60 MIN)
// ==========================================
let totalMinutes = 30;
let currentBlock = 1;
let secondsLeft = 10 * 60;
let timerInterval = null;
let isRunning = false;

const blockNames = {
  1: "Bloque 1: Oído y Voz (Pimsleur)",
  2: "Bloque 2: Reflejo Rápido",
  3: "Bloque 3: Inmersión en Diálogos"
};

document.querySelectorAll(".dur-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (isRunning) return;
    document.querySelectorAll(".dur-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    totalMinutes = parseInt(btn.dataset.minutes);
    resetSession();
  });
});

function updateClockUI() {
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  document.getElementById("timer-clock").textContent =
    `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  document.getElementById("block-label").textContent = blockNames[currentBlock];

  const blockDuration = (totalMinutes / 3) * 60;
  const elapsedInSession = ((currentBlock - 1) * blockDuration) + (blockDuration - secondsLeft);
  const pct = Math.min(100, (elapsedInSession / (totalMinutes * 60)) * 100);
  document.getElementById("session-progress").style.width = `${pct}%`;

  [1, 2, 3].forEach(n => {
    document.getElementById(`step-${n}`).classList.toggle("active-step", n === currentBlock);
  });
}

function resetSession() {
  clearInterval(timerInterval);
  isRunning = false;
  currentBlock = 1;
  secondsLeft = (totalMinutes / 3) * 60;
  document.getElementById("btn-start-session").textContent = "▶ Iniciar Sesión";
  updateClockUI();
}

document.getElementById("btn-start-session").addEventListener("click", () => {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    document.getElementById("btn-start-session").textContent = "▶ Reanudar Sesión";
  } else {
    isRunning = true;
    document.getElementById("btn-start-session").textContent = "⏸ Pausar";
    timerInterval = setInterval(() => {
      secondsLeft--;
      if (secondsLeft <= 0) {
        if (currentBlock < 3) {
          currentBlock++;
          secondsLeft = (totalMinutes / 3) * 60;
        } else {
          clearInterval(timerInterval);
          isRunning = false;
          streak++;
          localStorage.setItem("en_streak", streak);
          document.getElementById("streak-count").textContent = streak;
          alert("¡Felicidades! Completaste tu sesión diaria. Racha actualizada.");
          resetSession();
          return;
        }
      }
      updateClockUI();
    }, 1000);
  }
});

document.getElementById("btn-next-block").addEventListener("click", () => {
  if (currentBlock < 3) {
    currentBlock++;
    secondsLeft = (totalMinutes / 3) * 60;
    updateClockUI();
  } else {
    streak++;
    localStorage.setItem("en_streak", streak);
    document.getElementById("streak-count").textContent = streak;
    alert("¡Sesión completada! Sumaste 1 día a tu racha.");
    resetSession();
  }
});

updateClockUI();

// ==========================================
// 4. MOTOR DE VOZ OFFLINE (WEB SPEECH API)
// ==========================================
let autoPlaying = false;
let currentLessonIdx = 0;
let currentItemIdx = 0;

function speak(text, lang = "en-US", rate = 1.0) {
  return new Promise(resolve => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    utter.onend = () => resolve();
    utter.onerror = () => resolve();
    window.speechSynthesis.speak(utter);
  });
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Cargar selector de lecciones
const lessonSelect = document.getElementById("lesson-select");
LESSONS.forEach((l, idx) => {
  const opt = document.createElement("option");
  opt.value = idx;
  opt.textContent = l.title;
  lessonSelect.appendChild(opt);
});

lessonSelect.addEventListener("change", (e) => {
  currentLessonIdx = parseInt(e.target.value);
  currentItemIdx = 0;
  document.getElementById("lesson-selector-label").textContent = LESSONS[currentLessonIdx].title;
});

async function runPimsleurCycle() {
  const items = LESSONS[currentLessonIdx].items;
  while (autoPlaying && currentItemIdx < items.length) {
    const item = items[currentItemIdx];
    const statusEl = document.getElementById("trainer-status");
    const esEl = document.getElementById("prompt-es");
    const enEl = document.getElementById("prompt-en");
    const phEl = document.getElementById("prompt-phonetic");

    enEl.classList.add("blurred");
    esEl.textContent = item.es;
    enEl.textContent = item.en;
    phEl.textContent = item.ph;

    statusEl.textContent = "1. Escucha la situación...";
    await speak(item.es, "es-MX", 1.0);
    if (!autoPlaying) break;

    statusEl.textContent = "2. ¡TU TURNO! Dilo en voz alta (4s)...";
    await wait(4000);
    if (!autoPlaying) break;

    enEl.classList.remove("blurred");
    statusEl.textContent = "3. Escucha despacio...";
    await speak(item.en, "en-US", 0.72);
    if (!autoPlaying) break;

    await wait(800);
    statusEl.textContent = "4. Velocidad natural (Repite tú)...";
    await speak(item.en, "en-US", 1.0);
    await wait(2200);

    currentItemIdx++;
  }
  if (autoPlaying) {
    document.getElementById("trainer-status").textContent = "¡Lección terminada!";
    autoPlaying = false;
  }
}

document.getElementById("btn-auto-pimsleur").addEventListener("click", () => {
  if (autoPlaying) return;
  if (currentItemIdx >= LESSONS[currentLessonIdx].items.length) currentItemIdx = 0;
  autoPlaying = true;
  runPimsleurCycle();
});

document.getElementById("btn-stop-audio").addEventListener("click", () => {
  autoPlaying = false;
  window.speechSynthesis.cancel();
  document.getElementById("trainer-status").textContent = "Pausado";
});

document.getElementById("btn-repeat-one").addEventListener("click", async () => {
  autoPlaying = false;
  const item = LESSONS[currentLessonIdx].items[currentItemIdx] || LESSONS[currentLessonIdx].items[0];
  document.getElementById("prompt-en").classList.remove("blurred");
  await speak(item.en, "en-US", 0.8);
});

document.getElementById("btn-toggle-blur").addEventListener("click", () => {
  document.getElementById("prompt-en").classList.toggle("blurred");
});

// ==========================================
// 5. DIÁLOGOS REALES (INMERSIÓN)
// ==========================================
let dialogueSpeed = 1.0;
const dialogueSelect = document.getElementById("dialogue-select");

DIALOGUES.forEach((d, idx) => {
  const opt = document.createElement("option");
  opt.value = idx;
  opt.textContent = d.title;
  dialogueSelect.appendChild(opt);
});

function renderDialogue(idx) {
  const container = document.getElementById("dialogue-lines");
  container.innerHTML = "";
  DIALOGUES[idx].lines.forEach(line => {
    const div = document.createElement("div");
    div.className = "dialogue-line";
    div.innerHTML = `
      <div class="speaker">${line.speaker} (Toca para oír)</div>
      <div class="en">${line.en}</div>
      <div class="es">${line.es}</div>
    `;
    div.addEventListener("click", () => speak(line.en, "en-US", dialogueSpeed));
    container.appendChild(div);
  });
}

dialogueSelect.addEventListener("change", (e) => renderDialogue(parseInt(e.target.value)));
renderDialogue(0);

document.getElementById("btn-play-dialogue").addEventListener("click", async () => {
  const lines = DIALOGUES[parseInt(dialogueSelect.value)].lines;
  for (const line of lines) {
    await speak(line.en, "en-US", dialogueSpeed);
    await wait(600);
  }
});

document.getElementById("btn-speed-dialogue").addEventListener("click", (e) => {
  dialogueSpeed = dialogueSpeed === 1.0 ? 0.75 : 1.0;
  e.target.textContent = `Velocidad: ${dialogueSpeed.toFixed(2).replace(".00", ".0")}x`;
});

document.getElementById("btn-hide-en").addEventListener("click", () => {
  document.querySelectorAll(".dialogue-line .en").forEach(el => el.classList.toggle("hidden-text"));
});

document.getElementById("btn-hide-es").addEventListener("click", () => {
  document.querySelectorAll(".dialogue-line .es").forEach(el => el.classList.toggle("hidden-text"));
});

// ==========================================
// 6. RUTA DE 6 MESES (CHECKLIST GUARDADO)
// ==========================================
const roadmapContainer = document.getElementById("roadmap-list");
const savedChecks = JSON.parse(localStorage.getItem("en_roadmap") || "{}");

ROADMAP.forEach(item => {
  const label = document.createElement("label");
  label.className = "roadmap-item";
  label.innerHTML = `
    <input type="checkbox" ${savedChecks[item.id] ? "checked" : ""} />
    <span>${item.text}</span>
  `;
  const checkbox = label.querySelector("input");
  checkbox.addEventListener("change", () => {
    savedChecks[item.id] = checkbox.checked;
    localStorage.setItem("en_roadmap", JSON.stringify(savedChecks));
  });
  roadmapContainer.appendChild(label);
});

// ==========================================
// 7. REGISTRO OFFLINE (SERVICE WORKER)
// ==========================================
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
