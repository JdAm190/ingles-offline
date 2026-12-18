// ============================================================================
// MÓDULO FASE 1 (MESES 1-2): PIMSLEUR DIARIO (DÍAS 1-10), KARAOKE Y VIDEOS
// ============================================================================

const PIMSLEUR_DAYS_1_TO_10 = [
  {
    day: 1,
    topic: "Saludos iniciales y presentarse",
    reviewDays: [],
    prompts: [
      {
        id: "d1-1",
        cueEs: "Saluda de forma amable y di que te llamas Julián.",
        en: "Hi, I'm Julian.",
        es: "Hola, soy Julián.",
        pronHint: "Jai, aim Yúlian."
      },
      {
        id: "d1-2",
        cueEs: "Di que es un gusto conocer a esa persona.",
        en: "Nice to meet you.",
        es: "Mucho gusto en conocerte.",
        pronHint: "Nais tu mit iu."
      },
      {
        id: "d1-3",
        cueEs: "Pregunta cómo está la otra persona hoy.",
        en: "How are you doing today?",
        es: "¿Cómo te va hoy? / ¿Cómo estás hoy?",
        pronHint: "Jau ar iu dúin tudéi?"
      },
      {
        id: "d1-4",
        cueEs: "Responde que estás bien y pregunta por la otra persona.",
        en: "I'm doing well, and you?",
        es: "Estoy bien, ¿y tú?",
        pronHint: "Aim dúin uel, an iu?"
      },
      {
        id: "d1-5",
        cueEs: "Pregunta el nombre de la otra persona de forma casual.",
        en: "What's your name?",
        es: "¿Cómo te llamas?",
        pronHint: "Uats ior néim?"
      },
      {
        id: "d1-6",
        cueEs: "Despídete diciendo que nos vemos pronto.",
        en: "See you soon!",
        es: "¡Nos vemos pronto!",
        pronHint: "Si iu sun!"
      }
    ]
  },
  {
    day: 2,
    topic: "De dónde eres y dónde vives",
    reviewDays: [1],
    prompts: [
      {
        id: "d2-1",
        cueEs: "Pregunta de dónde es la otra persona.",
        en: "Where are you from?",
        es: "¿De dónde eres?",
        pronHint: "Uer ar iu from?"
      },
      {
        id: "d2-2",
        cueEs: "Di que eres de Colombia.",
        en: "I'm from Colombia.",
        es: "Soy de Colombia.",
        pronHint: "Aim from Colómbia."
      },
      {
        id: "d2-3",
        cueEs: "Pregunta dónde vive actualmente.",
        en: "Where do you live now?",
        es: "¿Dónde vives ahora?",
        pronHint: "Uer du iu liv nau?"
      },
      {
        id: "d2-4",
        cueEs: "Di que vives aquí cerca.",
        en: "I live near here.",
        es: "Vivo aquí cerca.",
        pronHint: "Ai liv nir jir."
      },
      {
        id: "d2-5",
        cueEs: "Di que te gusta mucho este lugar.",
        en: "I really like this place.",
        es: "Me gusta mucho este lugar.",
        pronHint: "Ai rili laik dis pléis."
      }
    ]
  },
  {
    day: 3,
    topic: "Entender, pedir repetir y hablar despacio",
    reviewDays: [1, 2],
    prompts: [
      {
        id: "d3-1",
        cueEs: "Di que entiendes un poco de inglés.",
        en: "I understand a little English.",
        es: "Entiendo un poco de inglés.",
        pronHint: "Ai anderstánd a litl Ínglish."
      },
      {
        id: "d3-2",
        cueEs: "Di con amabilidad que no entendiste bien.",
        en: "Sorry, I didn't catch that.",
        es: "Perdón, no alcancé a entender eso.",
        pronHint: "Sori, ai dident kach dat."
      },
      {
        id: "d3-3",
        cueEs: "Pide que por favor hablen más despacio.",
        en: "Can you speak a little slower, please?",
        es: "¿Puedes hablar un poco más despacio, por favor?",
        pronHint: "Kan iu spik a litl slóuer, plis?"
      },
      {
        id: "d3-4",
        cueEs: "Pide que repitan esa frase.",
        en: "Could you say that again?",
        es: "¿Podrías decir eso otra vez?",
        pronHint: "Kud iu séi dat agén?"
      },
      {
        id: "d3-5",
        cueEs: "Pregunta cómo se dice 'amigo' en inglés.",
        en: "How do you say 'amigo' in English?",
        es: "¿Cómo se dice 'amigo' en inglés?",
        pronHint: "Jau du iu séi 'amigo' in Ínglish?"
      }
    ]
  },
  {
    day: 4,
    topic: "Pedir cosas y expresar necesidades",
    reviewDays: [2, 3],
    prompts: [
      {
        id: "d4-1",
        cueEs: "Di que tienes hambre ahora mismo.",
        en: "I'm hungry right now.",
        es: "Tengo hambre ahorita mismo.",
        pronHint: "Aim jángri rait nau."
      },
      {
        id: "d4-2",
        cueEs: "Di que quieres un café, por favor.",
        en: "I want a coffee, please.",
        es: "Quiero un café, por favor.",
        pronHint: "Ai uant a kófi, plis."
      },
      {
        id: "d4-3",
        cueEs: "Pregunta si tienen agua fría.",
        en: "Do you have cold water?",
        es: "¿Tienes agua fría?",
        pronHint: "Du iu jav kould uóter?"
      },
      {
        id: "d4-4",
        cueEs: "Di que necesitas un momento.",
        en: "I need a minute.",
        es: "Necesito un minuto.",
        pronHint: "Ai nid a mínit."
      },
      {
        id: "d4-5",
        cueEs: "Agradece mucho por la ayuda.",
        en: "Thanks a lot for your help.",
        es: "Muchas gracias por tu ayuda.",
        pronHint: "Zenks a lot for ior jelp."
      }
    ]
  },
  {
    day: 5,
    topic: "Rutina diaria y hábitos simples",
    reviewDays: [3, 4],
    prompts: [
      {
        id: "d5-1",
        cueEs: "Di que te levantas temprano entre semana.",
        en: "I wake up early on weekdays.",
        es: "Me despierto temprano entre semana.",
        pronHint: "Ai uéik ap érli on uíkdeis."
      },
      {
        id: "d5-2",
        cueEs: "Di que practicas inglés todos los días.",
        en: "I practice English every day.",
        es: "Practico inglés todos los días.",
        pronHint: "Ai práktis Ínglish évri déi."
      },
      {
        id: "d5-3",
        cueEs: "Pregunta si trabaja hoy.",
        en: "Do you work today?",
        es: "¿Trabajas hoy?",
        pronHint: "Du iu uork tudéi?"
      },
      {
        id: "d5-4",
        cueEs: "Di que no trabajas los domingos.",
        en: "I don't work on Sundays.",
        es: "No trabajo los domingos.",
        pronHint: "Ai dount uork on Sándeis."
      },
      {
        id: "d5-5",
        cueEs: "Di que escuchas música por la tarde.",
        en: "I listen to music in the afternoon.",
        es: "Escucho música en la tarde.",
        pronHint: "Ai lisen tu miúzik in di afternún."
      }
    ]
  },
  {
    day: 6,
    topic: "Gustos y preferencias",
    reviewDays: [4, 5],
    prompts: [
      {
        id: "d6-1",
        cueEs: "Di que te gusta escuchar música en inglés.",
        en: "I like listening to music in English.",
        es: "Me gusta escuchar música en inglés.",
        pronHint: "Ai laik lísenin tu miúzik in Ínglish."
      },
      {
        id: "d6-2",
        cueEs: "Di que no te gusta el tráfico pesado.",
        en: "I don't like heavy traffic.",
        es: "No me gusta el tráfico pesado.",
        pronHint: "Ai dount laik jévi tráfik."
      },
      {
        id: "d6-3",
        cueEs: "Pregunta qué tipo de música le gusta.",
        en: "What kind of music do you like?",
        es: "¿Qué tipo de música te gusta?",
        pronHint: "Uat kaind ov miúzik du iu laik?"
      },
      {
        id: "d6-4",
        cueEs: "Di que prefieres quedarte en casa hoy.",
        en: "I prefer to stay home today.",
        es: "Prefiero quedarme en casa hoy.",
        pronHint: "Ai prifér tu stéi jóum tudéi."
      },
      {
        id: "d6-5",
        cueEs: "Di que eso suena muy bien.",
        en: "That sounds really good.",
        es: "Eso suena muy bien.",
        pronHint: "Dat saunds rili gud."
      }
    ]
  },
  {
    day: 7,
    topic: "Preguntar dónde está algo y moverse",
    reviewDays: [1, 5, 6],
    prompts: [
      {
        id: "d7-1",
        cueEs: "Pregunta dónde está el baño.",
        en: "Where is the restroom?",
        es: "¿Dónde queda el baño?",
        pronHint: "Uer is da réstrum?"
      },
      {
        id: "d7-2",
        cueEs: "Pregunta dónde queda la estación o parada más cercana.",
        en: "Where is the nearest stop?",
        es: "¿Dónde está la parada más cercana?",
        pronHint: "Uer is da nírest stop?"
      },
      {
        id: "d7-3",
        cueEs: "Di que vas hacia el centro.",
        en: "I'm heading downtown.",
        es: "Voy rumbo al centro.",
        pronHint: "Aim jéding dauntaún."
      },
      {
        id: "d7-4",
        cueEs: "Pregunta si está lejos de aquí.",
        en: "Is it far from here?",
        es: "¿Queda lejos de aquí?",
        pronHint: "Is it far from jir?"
      },
      {
        id: "d7-5",
        cueEs: "Di que está bastante cerca.",
        en: "It's pretty close.",
        es: "Está bastante cerca.",
        pronHint: "Its príti klous."
      }
    ]
  },
  {
    day: 8,
    topic: "Hacer planes con amigos",
    reviewDays: [2, 6, 7],
    prompts: [
      {
        id: "d8-1",
        cueEs: "Propón verse esta tarde.",
        en: "Let's meet up this afternoon.",
        es: "Veámonos esta tarde.",
        pronHint: "Lets mit ap dis afternún."
      },
      {
        id: "d8-2",
        cueEs: "Pregunta si está libre el fin de semana.",
        en: "Are you free this weekend?",
        es: "¿Estás libre este fin de semana?",
        pronHint: "Ar iu fri dis uíkend?"
      },
      {
        id: "d8-3",
        cueEs: "Di que estás ocupado hoy, pero mañana puedes.",
        en: "I'm busy today, but I'm free tomorrow.",
        es: "Estoy ocupado hoy, pero mañana estoy libre.",
        pronHint: "Aim bízi tudéi, bat aim fri tumórou."
      },
      {
        id: "d8-4",
        cueEs: "Pregunta a qué hora quieren verse.",
        en: "What time do you want to meet?",
        es: "¿A qué hora quieres que nos veamos?",
        pronHint: "Uat taim du iu uant tu mit?"
      },
      {
        id: "d8-5",
        cueEs: "Confirma que es un buen plan.",
        en: "That's a great plan.",
        es: "Ese es un gran plan.",
        pronHint: "Dats a gréit plan."
      }
    ]
  },
  {
    day: 9,
    topic: "Reaccionar y conversar de forma natural",
    reviewDays: [3, 7, 8],
    prompts: [
      {
        id: "d9-1",
        cueEs: "Di que no lo sabías o que es cierto.",
        en: "I know, right?",
        es: "¡Sí, verdad? / ¡Totalmente!",
        pronHint: "Ai nou, rait?"
      },
      {
        id: "d9-2",
        cueEs: "Di que por ahora todo va bien.",
        en: "So far, so good.",
        es: "Hasta ahora, todo bien.",
        pronHint: "Sou far, sou gud."
      },
      {
        id: "d9-3",
        cueEs: "Muestra empatía diciendo que entiendes totalmente.",
        en: "I totally get that.",
        es: "Lo entiendo totalmente.",
        pronHint: "Ai tótali get dat."
      },
      {
        id: "d9-4",
        cueEs: "Di que estás cansado pero contento.",
        en: "I'm tired, but happy.",
        es: "Estoy cansado, pero contento.",
        pronHint: "Aim táiard, bat jápi."
      },
      {
        id: "d9-5",
        cueEs: "Di que tienes que irte ya.",
        en: "I have to go now.",
        es: "Tengo que irme ya.",
        pronHint: "Ai jav tu gou nau."
      }
    ]
  },
  {
    day: 10,
    topic: "Consolidación: charla cotidiana completa",
    reviewDays: [4, 8, 9],
    prompts: [
      {
        id: "d10-1",
        cueEs: "Saluda a un amigo y pregúntale cómo ha estado.",
        en: "Hey! How have you been?",
        es: "¡Hola! ¿Cómo has estado?",
        pronHint: "Jéi! Jau jav iu bin?"
      },
      {
        id: "d10-2",
        cueEs: "Di que has estado practicando inglés todos los días.",
        en: "I've been practicing English every day.",
        es: "He estado practicando inglés todos los días.",
        pronHint: "Aiv bin práktisin Ínglish évri déi."
      },
      {
        id: "d10-3",
        cueEs: "Pregunta si quiere ir por un café más tarde.",
        en: "Do you want to grab coffee later?",
        es: "¿Quieres que vayamos por un café más tarde?",
        pronHint: "Du iu uant tu grab kófi léiter?"
      },
      {
        id: "d10-4",
        cueEs: "Di que te avisa cuando esté listo.",
        en: "Let me know when you're ready.",
        es: "Avísame cuando estés listo.",
        pronHint: "Let mi nou uen ior rédi."
      },
      {
        id: "d10-5",
        cueEs: "Despídete deseándole un buen día.",
        en: "Have a good one!",
        es: "¡Que te vaya bien!",
        pronHint: "Jav a gud uan!"
      }
    ]
  }
];

function buildDailyPimsleurSession(dayNumber) {
  const safeDay = Math.max(1, Math.min(10, Number(dayNumber) || 1));
  const current = PIMSLEUR_DAYS_1_TO_10.find((d) => d.day === safeDay);

  const reviewItems = [];
  (current.reviewDays || []).forEach((prevDayNum) => {
    const prevDay = PIMSLEUR_DAYS_1_TO_10.find((d) => d.day === prevDayNum);
    if (prevDay && prevDay.prompts.length > 0) {
      reviewItems.push({
        ...prevDay.prompts[0],
        isReview: true,
        fromDay: prevDayNum
      });
    }
  });

  // Alterna frases nuevas y repasos espaciados estilo Pimsleur
  const sequence = [];
  current.prompts.forEach((item, idx) => {
    sequence.push({ ...item, isReview: false, fromDay: current.day });
    if (reviewItems[idx]) {
      sequence.push(reviewItems[idx]);
    }
  });
  for (let i = current.prompts.length; i < reviewItems.length; i++) {
    sequence.push(reviewItems[i]);
  }

  return {
    day: current.day,
    topic: current.topic,
    totalSteps: sequence.length,
    sequence
  };
}

// Modo karaoke: letra completa en inglés + traducción completa en español
const KARAOKE_SONGS_ES = [
  {
    id: "song-1",
    title: "Sample Karaoke Track (English + Full Spanish)",
    artist: "Practice Track",
    audioSrc: "", // Conecta aquí tu archivo local MP3/WAV o URL de audio
    lines: [
      { time: 0, en: "Walking down the street with a song in my mind,", es: "Caminando por la calle con una canción en mi mente," },
      { time: 5, en: "Every little word is a treasure to find.", es: "Cada pequeña palabra es un tesoro por encontrar." },
      { time: 10, en: "We're learning step by step and we're taking our time,", es: "Vamos aprendiendo paso a paso y tomándonos nuestro tiempo," },
      { time: 15, en: "Turning every day into a brand new rhyme.", es: "Convirtiendo cada día en una rima totalmente nueva." }
    ]
  }
];

function getActiveKaraokeLineIndex(lines, currentSeconds) {
  if (!Array.isArray(lines) || lines.length === 0) return -1;
  let activeIdx = 0;
  for (let i = 0; i < lines.length; i++) {
    if (currentSeconds >= lines[i].time) {
      activeIdx = i;
    } else {
      break;
    }
  }
  return activeIdx;
}

function renderKaraokeLyrics(containerEl, song, currentSeconds = 0) {
  if (!containerEl || !song) return;
  const activeIdx = getActiveKaraokeLineIndex(song.lines, currentSeconds);

  containerEl.innerHTML = song.lines
    .map((line, idx) => {
      const activeClass = idx === activeIdx ? "karaoke-line is-active" : "karaoke-line";
      return `
        <div class="${activeClass}" data-time="${line.time}">
          <div class="lyric-en">${line.en}</div>
          <div class="lyric-es">${line.es}</div>
        </div>
      `;
    })
    .join("");
}

// Videos gratuitos de conversación entre amigos para práctica en línea
const FRIEND_CONVERSATION_VIDEOS = [
  {
    id: "X63nWKySB9E",
    title: "English Conversation Practice Between Two Friends",
    channel: "Better English Online",
    watchUrl: "https://www.youtube.com/watch?v=X63nWKySB9E",
    embedUrl: "https://www.youtube.com/embed/X63nWKySB9E",
    noteEs: "Conversación cotidiana entre dos amigos. Activa CC en español o usa la guía en español."
  },
  {
    id: "9X4mQFDFutc",
    title: "5-Minute English Conversation Practice: Small Talk with a Friend",
    channel: "English Together",
    watchUrl: "https://www.youtube.com/watch?v=9X4mQFDFutc",
    embedUrl: "https://www.youtube.com/embed/9X4mQFDFutc",
    noteEs: "Charla corta entre amigos sobre trabajo, rutina y descanso (nivel inicial A1)."
  },
  {
    id: "PCpQK7Ggl2w",
    title: "Let's Hang Out! Learn Real English Conversations with Friends",
    channel: "Mr. English Channel",
    watchUrl: "https://www.youtube.com/watch?v=PCpQK7Ggl2w",
    embedUrl: "https://www.youtube.com/embed/PCpQK7Ggl2w",
    noteEs: "Conversaciones entre amigos para hacer planes, invitar y usar expresiones cotidianas."
  },
  {
    id: "Pqvawisbna0",
    title: "English Speaking Practice | Speak Like a Native",
    channel: "English Easy Practice",
    watchUrl: "https://www.youtube.com/watch?v=Pqvawisbna0",
    embedUrl: "https://www.youtube.com/embed/Pqvawisbna0",
    noteEs: "Dos amigos reencontrándose en una cafetería; incluye escucha, preguntas y repetición."
  }
];
