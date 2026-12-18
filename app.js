// ============================================================================
// CONFIGURACIÓN GENERAL: 1 HORA = 3 BLOQUES DE 20 MINUTOS (1200s CADA UNO)
// ============================================================================
const BLOCK_SECONDS = 20 * 60; // 1200 segundos por sección
const BLOCKS = [
  { id: 1, tab: "pimsleur", title: "Bloque 1/3: Pimsleur Diario" },
  { id: 2, tab: "karaoke", title: "Bloque 2/3: Música Karaoke (EN + ES)" },
  { id: 3, tab: "video", title: "Bloque 3/3: Video Amigos + Panel EN/ES" }
];

// ============================================================================
// DÍAS 1 A 10 — LECCIONES TIPO PIMSLEUR CON REPASO ESPACIADO
// ============================================================================
const PIMSLEUR_DAYS = [
  {
    day: 1,
    topic: "Saludos iniciales y presentarse",
    reviewDays: [],
    items: [
      { cueEs: "Saluda de forma natural y di que te llamas Julián.", en: "Hi, I'm Julian.", es: "Hola, soy Julián.", pron: "Jai, aim Yúlian." },
      { cueEs: "Di que es un gusto conocer a esa persona.", en: "Nice to meet you.", es: "Mucho gusto en conocerte.", pron: "Nais tu mit iu." },
      { cueEs: "Pregunta cómo le va hoy.", en: "How are you doing today?", es: "¿Cómo te va hoy?", pron: "Jau ar iu dúin tudéi?" },
      { cueEs: "Responde que estás bien y pregunta por la otra persona.", en: "I'm doing well, and you?", es: "Estoy bien, ¿y tú?", pron: "Aim dúin uel, an iu?" },
      { cueEs: "Despídete diciendo que nos vemos pronto.", en: "See you soon!", es: "¡Nos vemos pronto!", pron: "Si iu sun!" }
    ]
  },
  {
    day: 2,
    topic: "Origen y lugar donde vives",
    reviewDays: [1],
    items: [
      { cueEs: "Pregunta de dónde es la otra persona.", en: "Where are you from?", es: "¿De dónde eres?", pron: "Uer ar iu from?" },
      { cueEs: "Di que eres de Colombia.", en: "I'm from Colombia.", es: "Soy de Colombia.", pron: "Aim from Colómbia." },
      { cueEs: "Pregunta dónde vive actualmente.", en: "Where do you live now?", es: "¿Dónde vives ahora?", pron: "Uer du iu liv nau?" },
      { cueEs: "Di que vives aquí cerca.", en: "I live near here.", es: "Vivo aquí cerca.", pron: "Ai liv nir jir." },
      { cueEs: "Di que te gusta mucho este lugar.", en: "I really like this place.", es: "Me gusta mucho este lugar.", pron: "Ai rili laik dis pléis." }
    ]
  },
  {
    day: 3,
    topic: "Pedir aclaración, repetir y hablar despacio",
    reviewDays: [1, 2],
    items: [
      { cueEs: "Di que entiendes un poco de inglés.", en: "I understand a little English.", es: "Entiendo un poco de inglés.", pron: "Ai anderstánd a litl Ínglish." },
      { cueEs: "Di con amabilidad que no alcanzaste a entender.", en: "Sorry, I didn't catch that.", es: "Perdón, no alcancé a entender eso.", pron: "Sori, ai dident kach dat." },
      { cueEs: "Pide que hablen un poco más despacio.", en: "Can you speak a little slower, please?", es: "¿Puedes hablar un poco más despacio, por favor?", pron: "Kan iu spik a litl slóuer, plis?" },
      { cueEs: "Pide que repitan eso otra vez.", en: "Could you say that again?", es: "¿Podrías decir eso otra vez?", pron: "Kud iu séi dat agén?" },
      { cueEs: "Pregunta cómo se dice 'amigo' en inglés.", en: "How do you say 'amigo' in English?", es: "¿Cómo se dice 'amigo' en inglés?", pron: "Jau du iu séi 'amigo' in Ínglish?" }
    ]
  },
  {
    day: 4,
    topic: "Necesidades básicas y cortesía",
    reviewDays: [2, 3],
    items: [
      { cueEs: "Di que tienes hambre ahora mismo.", en: "I'm hungry right now.", es: "Tengo hambre ahorita mismo.", pron: "Aim jángri rait nau." },
      { cueEs: "Pide un café con amabilidad.", en: "I'd like a coffee, please.", es: "Quisiera un café, por favor.", pron: "Aid laik a kófi, plis." },
      { cueEs: "Pregunta si tienen agua fría.", en: "Do you have cold water?", es: "¿Tienes agua fría?", pron: "Du iu jav kould uóter?" },
      { cueEs: "Di que necesitas un minuto.", en: "I need a minute.", es: "Necesito un minuto.", pron: "Ai nid a mínit." },
      { cueEs: "Agradece mucho por la ayuda.", en: "Thanks a lot for your help.", es: "Muchas gracias por tu ayuda.", pron: "Zenks a lot for ior jelp." }
    ]
  },
  {
    day: 5,
    topic: "Rutina diaria y hábitos",
    reviewDays: [3, 4],
    items: [
      { cueEs: "Di que te levantas temprano entre semana.", en: "I wake up early on weekdays.", es: "Me levanto temprano entre semana.", pron: "Ai uéik ap érli on uíkdeis." },
      { cueEs: "Di que practicas inglés todos los días.", en: "I practice English every day.", es: "Practico inglés todos los días.", pron: "Ai práktis Ínglish évri déi." },
      { cueEs: "Pregunta si trabaja hoy.", en: "Do you work today?", es: "¿Trabajas hoy?", pron: "Du iu uork tudéi?" },
      { cueEs: "Di que no trabajas los domingos.", en: "I don't work on Sundays.", es: "No trabajo los domingos.", pron: "Ai dount uork on Sándeis." },
      { cueEs: "Di que escuchas música por la tarde.", en: "I listen to music in the afternoon.", es: "Escucho música en la tarde.", pron: "Ai lisen tu miúzik in di afternún." }
    ]
  },
  {
    day: 6,
    topic: "Gustos y preferencias",
    reviewDays: [4, 5],
    items: [
      { cueEs: "Di que te gusta escuchar música en inglés.", en: "I like listening to music in English.", es: "Me gusta escuchar música en inglés.", pron: "Ai laik lísenin tu miúzik in Ínglish." },
      { cueEs: "Di que no te gusta el tráfico pesado.", en: "I don't like heavy traffic.", es: "No me gusta el tráfico pesado.", pron: "Ai dount laik jévi tráfik." },
      { cueEs: "Pregunta qué tipo de música le gusta.", en: "What kind of music do you like?", es: "¿Qué tipo de música te gusta?", pron: "Uat kaind ov miúzik du iu laik?" },
      { cueEs: "Di que prefieres quedarte en casa hoy.", en: "I prefer to stay home today.", es: "Prefiero quedarme en casa hoy.", pron: "Ai prifér tu stéi jóum tudéi." },
      { cueEs: "Di que eso suena muy bien.", en: "That sounds really good.", es: "Eso suena muy bien.", pron: "Dat saunds rili gud." }
    ]
  },
  {
    day: 7,
    topic: "Ubicación y desplazamientos",
    reviewDays: [1, 5, 6],
    items: [
      { cueEs: "Pregunta dónde está el baño.", en: "Where is the restroom?", es: "¿Dónde queda el baño?", pron: "Uer is da réstrum?" },
      { cueEs: "Pregunta dónde queda la parada más cercana.", en: "Where is the nearest stop?", es: "¿Dónde está la parada más cercana?", pron: "Uer is da nírest stop?" },
      { cueEs: "Di que vas rumbo al centro.", en: "I'm heading downtown.", es: "Voy rumbo al centro.", pron: "Aim jéding dauntaún." },
      { cueEs: "Pregunta si queda lejos de aquí.", en: "Is it far from here?", es: "¿Queda lejos de aquí?", pron: "Is it far from jir?" },
      { cueEs: "Di que está bastante cerca.", en: "It's pretty close.", es: "Está bastante cerca.", pron: "Its príti klous." }
    ]
  },
  {
    day: 8,
    topic: "Hacer planes con amigos",
    reviewDays: [2, 6, 7],
    items: [
      { cueEs: "Propón verse esta tarde.", en: "Let's meet up this afternoon.", es: "Veámonos esta tarde.", pron: "Lets mit ap dis afternún." },
      { cueEs: "Pregunta si está libre este fin de semana.", en: "Are you free this weekend?", es: "¿Estás libre este fin de semana?", pron: "Ar iu fri dis uíkend?" },
      { cueEs: "Di que hoy estás ocupado pero mañana puedes.", en: "I'm busy today, but I'm free tomorrow.", es: "Estoy ocupado hoy, pero mañana estoy libre.", pron: "Aim bízi tudéi, bat aim fri tumórou." },
      { cueEs: "Pregunta a qué hora quieren verse.", en: "What time do you want to meet?", es: "¿A qué hora quieres que nos veamos?", pron: "Uat taim du iu uant tu mit?" },
      { cueEs: "Confirma que es un buen plan.", en: "That's a great plan.", es: "Ese es un gran plan.", pron: "Dats a gréit plan." }
    ]
  },
  {
    day: 9,
    topic: "Reacciones naturales en conversación",
    reviewDays: [3, 7, 8],
    items: [
      { cueEs: "Di que estás totalmente de acuerdo ('¿Verdad que sí?').", en: "I know, right?", es: "¡Sí, verdad? / ¡Totalmente!", pron: "Ai nou, rait?" },
      { cueEs: "Di que por ahora todo va bien.", en: "So far, so good.", es: "Hasta ahora, todo bien.", pron: "Sou far, sou gud." },
      { cueEs: "Muestra comprensión diciendo que entiendes totalmente.", en: "I totally get that.", es: "Lo entiendo totalmente.", pron: "Ai tótali get dat." },
      { cueEs: "Di que estás cansado pero contento.", en: "I'm tired, but happy.", es: "Estoy cansado, pero contento.", pron: "Aim táiard, bat jápi." },
      { cueEs: "Di que tienes que irte ya.", en: "I have to go now.", es: "Tengo que irme ya.", pron: "Ai jav tu gou nau." }
    ]
  },
  {
    day: 10,
    topic: "Charla cotidiana integradora",
    reviewDays: [4, 8, 9],
    items: [
      { cueEs: "Saluda a un amigo y pregúntale cómo ha estado.", en: "Hey! How have you been?", es: "¡Hola! ¿Cómo has estado?", pron: "Jéi! Jau jav iu bin?" },
      { cueEs: "Di que has practicado inglés todos los días.", en: "I've been practicing English every day.", es: "He estado practicando inglés todos los días.", pron: "Aiv bin práktisin Ínglish évri déi." },
      { cueEs: "Pregunta si quiere ir por un café más tarde.", en: "Do you want to grab coffee later?", es: "¿Quieres que vayamos por un café más tarde?", pron: "Du iu uant tu grab kófi léiter?" },
      { cueEs: "Di que te avise cuando esté listo.", en: "Let me know when you're ready.", es: "Avísame cuando estés listo.", pron: "Let mi nou uen ior rédi." },
      { cueEs: "Despídete deseándole un buen día.", en: "Have a good one!", es: "¡Que te vaya bien!", pron: "Jav a gud uan!" }
    ]
  }
];

// ============================================================================
// MÚSICA KARAOKE DIARIA (DÍAS 1 A 10) — LETRA EN INGLÉS + TRADUCCIÓN COMPLETA
// ============================================================================
const KARAOKE_DAYS = [
  {
    day: 1,
    title: "Day 1 Track — Morning Light",
    lines: [
      { sec: 0, en: "I open up my eyes and greet the morning light,", es: "Abro mis ojos y saludo la luz de la mañana," },
      { sec: 8, en: "Every little step today is taking me toward the bright.", es: "Cada pequeño paso hoy me lleva hacia lo brillante." },
      { sec: 16, en: "I breathe the fresh air in and leave my worries far behind,", es: "Respiro el aire fresco y dejo mis preocupaciones muy atrás," },
      { sec: 24, en: "A brand new day of learning is unfolding in my mind.", es: "Un día totalmente nuevo de aprendizaje se despliega en mi mente." }
    ]
  },
  {
    day: 2,
    title: "Day 2 Track — Where We Belong",
    lines: [
      { sec: 0, en: "No matter where you're from or what road you have walked,", es: "No importa de dónde seas ni qué camino hayas recorrido," },
      { sec: 8, en: "Every story matters when two honest hearts have talked.", es: "Cada historia importa cuando dos corazones sinceros han hablado." },
      { sec: 16, en: "We carry home inside us wherever we may go,", es: "Llevamos el hogar dentro de nosotros dondequiera que vayamos," },
      { sec: 24, en: "And every friend we meet helps our spirit grow.", es: "Y cada amigo que conocemos ayuda a crecer nuestro espíritu." }
    ]
  },
  {
    day: 3,
    title: "Day 3 Track — One Word at a Time",
    lines: [
      { sec: 0, en: "If you miss a word today, don't worry or look down,", es: "Si hoy se te escapa una palabra, no te preocupes ni bajes la mirada," },
      { sec: 8, en: "Just ask to hear it slower and keep moving through the town.", es: "Solo pide escucharlo más despacio y sigue avanzando por el pueblo." },
      { sec: 16, en: "Listening is a rhythm that grows stronger every day,", es: "Escuchar es un ritmo que se hace más fuerte cada día," },
      { sec: 24, en: "Soon you'll understand the things that people have to say.", es: "Pronto entenderás las cosas que la gente tiene por decir." }
    ]
  },
  {
    day: 4,
    title: "Day 4 Track — Coffee & Kindness",
    lines: [
      { sec: 0, en: "A warm cup of coffee on a quiet afternoon,", es: "Una taza tibia de café en una tarde tranquila," },
      { sec: 8, en: "A simple 'please' and 'thank you' brings a friendly tune.", es: "Un simple 'por favor' y 'gracias' trae una melodía amable." },
      { sec: 16, en: "Kindness opens doors that anger never could,", es: "La amabilidad abre puertas que la rabia jamás podría," },
      { sec: 24, en: "Sharing little moments makes the whole world feel good.", es: "Compartir pequeños momentos hace que todo el mundo se sienta bien." }
    ]
  },
  {
    day: 5,
    title: "Day 5 Track — Daily Rhythm",
    lines: [
      { sec: 0, en: "Wake up with a purpose, set your rhythm for the week,", es: "Despierta con un propósito, marca tu ritmo para la semana," },
      { sec: 8, en: "Practice just a little bit in every hour you speak.", es: "Practica solo un poquito en cada hora en que hablas." },
      { sec: 16, en: "Work hard through the daylight and rest when evening falls,", es: "Trabaja duro con la luz del día y descansa cuando cae la tarde," },
      { sec: 24, en: "Consistency is building up your confidence and calls.", es: "La constancia va construyendo tu confianza y tus metas." }
    ]
  },
  {
    day: 6,
    title: "Day 6 Track — Sounds We Love",
    lines: [
      { sec: 0, en: "Some songs make you dance while others make you stay,", es: "Algunas canciones te hacen bailar mientras otras te hacen quedarte," },
      { sec: 8, en: "Choosing what you love is part of finding your own way.", es: "Elegir lo que amas es parte de encontrar tu propio camino." },
      { sec: 16, en: "Turn the volume up on every melody that feels right,", es: "Sube el volumen a cada melodía que se sienta bien," },
      { sec: 24, en: "Music is a bridge across the day and through the night.", es: "La música es un puente a lo largo del día y durante la noche." }
    ]
  },
  {
    day: 7,
    title: "Day 7 Track — Down the Street",
    lines: [
      { sec: 0, en: "Turn the corner carefully and see what lies ahead,", es: "Dobla la esquina con cuidado y mira lo que hay adelante," },
      { sec: 8, en: "Every street can teach you something new instead.", es: "Cada calle puede enseñarte algo nuevo en su lugar." },
      { sec: 16, en: "Near or far, we find our way by asking as we go,", es: "Cerca o lejos, encontramos nuestro camino preguntando mientras avanzamos," },
      { sec: 24, en: "Every single turning helps us learn a bit more.", es: "Cada giro nos ayuda a aprender un poco más." }
    ]
  },
  {
    day: 8,
    title: "Day 8 Track — Weekend Plans",
    lines: [
      { sec: 0, en: "Call a friend and ask them if they're free to take a walk,", es: "Llama a un amigo y pregúntale si está libre para dar un paseo," },
      { sec: 8, en: "Laughing over simple plans and having time to talk.", es: "Riendo con planes sencillos y teniendo tiempo para conversar." },
      { sec: 16, en: "Pick a time that fits you both and keep it light and clear,", es: "Elijan una hora que les sirva a ambos y manténganlo ligero y claro," },
      { sec: 24, en: "Good company turns ordinary days into a cheer.", es: "La buena compañía convierte los días comunes en alegría." }
    ]
  },
  {
    day: 9,
    title: "Day 9 Track — Real Talk",
    lines: [
      { sec: 0, en: "So far, so good, we're moving right along,", es: "Hasta ahora, todo bien, vamos avanzando por buen camino," },
      { sec: 8, en: "I totally get that feeling when the beat is strong.", es: "Entiendo totalmente esa sensación cuando el ritmo es fuerte." },
      { sec: 16, en: "Even when you're tired, keep a smile upon your face,", es: "Incluso cuando estés cansado, mantén una sonrisa en tu rostro," },
      { sec: 24, en: "You are doing better than you think in this place.", es: "Lo estás haciendo mejor de lo que crees en este punto." }
    ]
  },
  {
    day: 10,
    title: "Day 10 Track — See You Tomorrow",
    lines: [
      { sec: 0, en: "Ten days in the making and the habit starts to shine,", es: "Diez días en construcción y el hábito empieza a brillar," },
      { sec: 8, en: "Every conversation feels a little more like mine.", es: "Cada conversación se siente un poco más mía." },
      { sec: 16, en: "Grab a cup of coffee, share a laugh and take it slow,", es: "Toma una taza de café, comparte una risa y tómalo con calma," },
      { sec: 24, en: "Have a good one now, my friend, and watch your English grow.", es: "¡Que te vaya bien ahora, amigo, y mira crecer tu inglés!" }
    ]
  }
];

// ============================================================================
// VIDEOS DE CONVERSACIÓN COTIDIANA ENTRE AMIGOS + PANEL LATERAL EN/ES
// ============================================================================
const VIDEO_DAYS = [
  {
    day: 1,
    title: "Small Talk with a Friend (5-Minute Practice)",
    youtubeId: "9X4mQFDFutc",
    transcript: [
      { sec: 0, en: "Hey, how's your new job going?", es: "Oye, ¿cómo va tu nuevo trabajo?" },
      { sec: 20, en: "It's going pretty well, thanks for asking!", es: "Va bastante bien, ¡gracias por preguntar!" },
      { sec: 40, en: "How do you usually relax after work?", es: "¿Cómo sueles relajarte después del trabajo?" },
      { sec: 60, en: "I like listening to music and grabbing coffee with friends.", es: "Me gusta escuchar música y tomar café con amigos." }
    ]
  },
  {
    day: 2,
    title: "English Conversation Practice Between Two Friends",
    youtubeId: "X63nWKySB9E",
    transcript: [
      { sec: 0, en: "Long time no see! Where have you been?", es: "¡Cuánto tiempo sin vernos! ¿Dónde has estado?" },
      { sec: 25, en: "I've been busy working and practicing English every day.", es: "He estado ocupado trabajando y practicando inglés todos los días." },
      { sec: 50, en: "That's awesome. Want to catch up later?", es: "¡Qué increíble! ¿Quieres ponernos al día más tarde?" },
      { sec: 75, en: "Sure! Let me know what time works best for you.", es: "¡Claro! Avísame qué hora te queda mejor." }
    ]
  },
  {
    day: 3,
    title: "Let's Hang Out! Everyday Conversations with Friends",
    youtubeId: "PCpQK7Ggl2w",
    transcript: [
      { sec: 0, en: "Are you free this weekend to hang out?", es: "¿Estás libre este fin de semana para pasar el rato?" },
      { sec: 25, en: "I'm free on Saturday afternoon.", es: "Estoy libre el sábado por la tarde." },
      { sec: 50, en: "Let's meet up near the park around four.", es: "Veámonos cerca del parque alrededor de las cuatro." },
      { sec: 75, en: "Sounds good! See you there.", es: "¡Suena bien! Nos vemos allí." }
    ]
  },
  {
    day: 4,
    title: "Speak Like a Native — Friends at a Coffee Shop",
    youtubeId: "Pqvawisbna0",
    transcript: [
      { sec: 0, en: "So far, so good with the new routine.", es: "Hasta ahora, todo bien con la nueva rutina." },
      { sec: 30, en: "I totally get that, starting habits takes time.", es: "Lo entiendo totalmente, empezar hábitos toma tiempo." },
      { sec: 60, en: "I know, right? Speaking out loud really helps.", es: "¡Sí, verdad? Hablar en voz alta ayuda muchísimo." },
      { sec: 90, en: "Let's keep practicing a little every single day.", es: "Sigamos practicando un poquito cada día." }
    ]
  }
];

// ============================================================================
// 100 PALABRAS MÁS COMUNES EN INGLÉS + EVALUADOR DE MEMORIA
// ============================================================================
const TOP_100_WORDS = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "i",
  "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
  "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
  "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
  "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
  "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
  "back", "after", "use", "two", "how", "our", "work", "first", "well", "way",
  "even", "new", "want", "because", "any", "these", "give", "day", "most", "us"
];
const TOP_100_SET = new Set(TOP_100_WORDS.map((w) => w.toLowerCase()));

// ============================================================================
// ESTADO DE LA APLICACIÓN Y TEMPORIZADOR DE 3 BLOQUES DE 20 MINUTOS
// ============================================================================
const state = {
  day: 1,
  blockIndex: 0, // 0, 1, 2
  blockRemaining: BLOCK_SECONDS,
  elapsedHourSeconds: 0,
  running: false,
  intervalId: null,
  pimsleurStep: 0,
  answerVisible: false,
  karaokeSec: 0,
  videoSec: 0,
  showWordsBank: true
};

function getDayData(dayNum) {
  return PIMSLEUR_DAYS.find((d) => d.day === dayNum) || PIMSLEUR_DAYS[0];
}

function buildSessionSequence(dayNum) {
  const current = getDayData(dayNum);
  const seq = current.items.map((item, idx) => ({
    ...item,
    isReview: false,
    label: `Nueva ${idx + 1}/${current.items.length}`
  }));

  (current.reviewDays || []).forEach((prevDay) => {
    const prev = getDayData(prevDay);
    if (prev && prev.items[0]) {
      seq.push({
        ...prev.items[0],
        isReview: true,
        label: `Repaso Día ${prevDay}`
      });
    }
  });
  return seq;
}

function formatMMSS(totalSec) {
  const safe = Math.max(0, Math.floor(totalSec));
  const m = String(Math.floor(safe / 60)).padStart(2, "0");
  const s = String(safe % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${tabName}`);
  });
}

function advanceToNextBlock(autoFromTimer = false) {
  if (state.blockIndex < BLOCKS.length - 1) {
    state.blockIndex += 1;
    state.blockRemaining = BLOCK_SECONDS;
    switchTab(BLOCKS[state.blockIndex].tab);
  } else {
    state.running = false;
    clearInterval(state.intervalId);
    state.intervalId = null;
    state.blockRemaining = 0;
    if (autoFromTimer) {
      switchTab("words100");
    }
  }
  renderAll();
}

function startHourTimer() {
  if (state.running) return;
  state.running = true;
  switchTab(BLOCKS[state.blockIndex].tab);

  state.intervalId = setInterval(() => {
    if (!state.running) return;
    state.blockRemaining -= 1;
    state.elapsedHourSeconds += 1;

    if (BLOCKS[state.blockIndex].tab === "karaoke") {
      state.karaokeSec += 1;
      renderKaraoke();
    } else if (BLOCKS[state.blockIndex].tab === "video") {
      state.videoSec += 1;
      renderVideo();
    }

    if (state.blockRemaining <= 0) {
      advanceToNextBlock(true);
    } else {
      updateTimerHeader();
    }
  }, 1000);

  updateTimerHeader();
}

function pauseHourTimer() {
  state.running = false;
  clearInterval(state.intervalId);
  state.intervalId = null;
  updateTimerHeader();
}

function updateTimerHeader() {
  const currentBlock = BLOCKS[state.blockIndex] || BLOCKS[BLOCKS.length - 1];
  document.getElementById("timerDisplay").textContent = formatMMSS(state.blockRemaining);
  const doneMsg =
    state.elapsedHourSeconds >= BLOCK_SECONDS * 3
      ? "¡Hora completada! Revisa las 100 palabras."
      : `${currentBlock.title} · Hora: ${formatMMSS(state.elapsedHourSeconds)} / 60:00`;
  document.getElementById("timerStatus").textContent = doneMsg;
}

function renderPimsleur() {
  const container = document.getElementById("panel-pimsleur");
  const dayData = getDayData(state.day);
  const seq = buildSessionSequence(state.day);
  const idx = Math.min(state.pimsleurStep, seq.length - 1);
  const item = seq[idx];

  container.innerHTML = `
    <h2>Día ${dayData.day} — ${dayData.topic}</h2>
    <p>Paso ${idx + 1} de ${seq.length}. Lee la consigna en español, dilo en voz alta y luego verifica.</p>
    <div class="prompt-card">
      <span class="badge ${item.isReview ? "review" : ""}">${item.label}</span>
      <h3>${item.cueEs}</h3>
      <div class="actions">
        <button id="btnToggleAnswer" class="primary">${state.answerVisible ? "Ocultar respuesta" : "Ya lo dije / Ver respuesta"}</button>
        <button id="btnPrevStep">Anterior</button>
        <button id="btnNextStep">Siguiente frase</button>
      </div>
      <div class="answer-box ${state.answerVisible ? "visible" : ""}">
        <div><strong>Inglés:</strong> ${item.en}</div>
        <div><strong>Español:</strong> ${item.es}</div>
        <div><strong>Guía de sonido:</strong> <em>${item.pron}</em></div>
      </div>
    </div>
  `;

  document.getElementById("btnToggleAnswer").onclick = () => {
    state.answerVisible = !state.answerVisible;
    renderPimsleur();
  };
  document.getElementById("btnPrevStep").onclick = () => {
    state.pimsleurStep = Math.max(0, state.pimsleurStep - 1);
    state.answerVisible = false;
    renderPimsleur();
  };
  document.getElementById("btnNextStep").onclick = () => {
    state.pimsleurStep = (state.pimsleurStep + 1) % seq.length;
    state.answerVisible = false;
    renderPimsleur();
  };
}

function renderKaraoke() {
  const container = document.getElementById("panel-karaoke");
  const song = KARAOKE_DAYS.find((s) => s.day === state.day) || KARAOKE_DAYS[0];
  // Ciclo de 32s para previsualizar el avance karaoke línea por línea
  const cycleSec = state.karaokeSec % 32;
  let activeIdx = 0;
  song.lines.forEach((line, i) => {
    if (cycleSec >= line.sec) activeIdx = i;
  });

  container.innerHTML = `
    <h2>Música Karaoke — ${song.title}</h2>
    <p>Letra completa en inglés con traducción completa en español (segundo de práctica: ${cycleSec}s).</p>
    <div class="actions">
      <button id="btnStepKaraoke">Avanzar línea (+8s)</button>
      <button id="btnResetKaraoke">Reiniciar letra</button>
    </div>
    <div class="karaoke-list">
      ${song.lines
        .map(
          (line, i) => `
        <div class="karaoke-line ${i === activeIdx ? "active" : ""}">
          <div class="en-line">${line.en}</div>
          <div class="es-line">${line.es}</div>
        </div>
      `
        )
        .join("")}
    </div>
  `;

  document.getElementById("btnStepKaraoke").onclick = () => {
    state.karaokeSec += 8;
    renderKaraoke();
  };
  document.getElementById("btnResetKaraoke").onclick = () => {
    state.karaokeSec = 0;
    renderKaraoke();
  };
}

function renderVideo() {
  const container = document.getElementById("panel-video");
  const vid = VIDEO_DAYS[(state.day - 1) % VIDEO_DAYS.length];
  const cycleSec = state.videoSec % 100;
  let activeIdx = 0;
  vid.transcript.forEach((row, i) => {
    if (cycleSec >= row.sec) activeIdx = i;
  });

  container.innerHTML = `
    <h2>Video de Conversación Cotidiana + Panel EN / ES</h2>
    <p><strong>${vid.title}</strong> · Tiempo de seguimiento: ${cycleSec}s</p>
    <div class="actions">
      <button id="btnStepVideo">Siguiente línea del panel (+25s)</button>
    </div>
    <div class="video-grid">
      <div>
        <iframe
          src="https://www.youtube.com/embed/${vid.youtubeId}"
          title="${vid.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
      <div class="karaoke-list">
        ${vid.transcript
          .map(
            (row, i) => `
          <div class="karaoke-line ${i === activeIdx ? "active" : ""}">
            <div class="en-line">${row.en}</div>
            <div class="es-line">${row.es}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  document.getElementById("btnStepVideo").onclick = () => {
    state.videoSec += 25;
    renderVideo();
  };
}

function renderWords100() {
  const container = document.getElementById("panel-words100");
  container.innerHTML = `
    <h2>100 Palabras Más Comunes en Inglés + Evaluación</h2>
    <p>Escribe palabras separadas por coma, espacio o salto de línea para verificar cuáles memorizaste.</p>
    <input
      type="text"
      id="wordsTestInput"
      style="width: 100%; margin-top: 8px;"
      placeholder="Ejemplo: the, have, you, good, time, work..."
    />
    <div class="actions">
      <button id="btnEvalWords" class="primary">Evaluar palabras</button>
      <button id="btnToggleBank">${state.showWordsBank ? "Ocultar banco de 100" : "Mostrar banco de 100"}</button>
    </div>
    <div id="wordsEvalResult" style="margin-top: 14px;"></div>
    ${
      state.showWordsBank
        ? `<div class="words-grid">${TOP_100_WORDS.map((w, i) => `<div class="word-chip">${i + 1}. <strong>${w}</strong></div>`).join("")}</div>`
        : ""
    }
  `;

  document.getElementById("btnToggleBank").onclick = () => {
    state.showWordsBank = !state.showWordsBank;
    renderWords100();
  };

  document.getElementById("btnEvalWords").onclick = () => {
    const raw = document.getElementById("wordsTestInput").value || "";
    const tokens = raw.split(/[\s,;]+/).map((t) => t.trim().toLowerCase()).filter(Boolean);
    const seen = new Set();
    const valid = [];
    const invalid = [];

    tokens.forEach((word) => {
      if (seen.has(word)) return;
      seen.add(word);
      if (TOP_100_SET.has(word)) {
        valid.push(word);
      } else {
        invalid.push(word);
      }
    });

    document.getElementById("wordsEvalResult").innerHTML = `
      <div><strong>Puntaje:</strong> ${valid.length} / ${TOP_100_WORDS.length} palabras correctas</div>
      <div style="margin-top: 8px;">
        <strong>Correctas (${valid.length}):</strong><br/>
        ${valid.length ? valid.map((w) => `<span class="pill-ok">${w}</span>`).join("") : "<span>Ninguna aún</span>"}
      </div>
      <div style="margin-top: 8px;">
        <strong>No están en el top 100 (${invalid.length}):</strong><br/>
        ${invalid.length ? invalid.map((w) => `<span class="pill-bad">${w}</span>`).join("") : "<span>Sin errores</span>"}
      </div>
    `;
  };
}

function renderAll() {
  updateTimerHeader();
  renderPimsleur();
  renderKaraoke();
  renderVideo();
  renderWords100();
}

function initApp() {
  const daySelect = document.getElementById("daySelect");
  for (let d = 1; d <= 10; d++) {
    const opt = document.createElement("option");
    opt.value = String(d);
    opt.textContent = `Día ${d}`;
    daySelect.appendChild(opt);
  }

  daySelect.onchange = (e) => {
    state.day = Number(e.target.value) || 1;
    state.pimsleurStep = 0;
    state.answerVisible = false;
    state.karaokeSec = 0;
    state.videoSec = 0;
    renderAll();
  };

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  document.getElementById("btnStartHour").onclick = startHourTimer;
  document.getElementById("btnPauseHour").onclick = pauseHourTimer;
  document.getElementById("btnNextBlock").onclick = () => advanceToNextBlock(false);

  renderAll();
}

document.addEventListener("DOMContentLoaded", initApp);
