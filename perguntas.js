const questions = [
  /* FACIL */
  {
    difficulty: "facil",
    question: "Em que ano o blink-182 foi formado?",
    answers: ["1989", "1992", "1995", "1998"],
    correct: 1
  },
  {
    difficulty: "facil",
    question: "Em qual cidade da California a banda foi formada?",
    answers: ["Poway", "Berkeley", "Anaheim", "Pasadena"],
    correct: 0
  },
  {
    difficulty: "facil",
    question: "Quem era o baterista original antes do Travis Barker?",
    answers: ["Scott Raynor", "Matt Skiba", "Jerry Finn", "Chris Carrabba"],
    correct: 0
  },
  {
    difficulty: "facil",
    question: "Qual album de 1999 explodiu o blink-182 no mainstream?",
    answers: ["Dude Ranch", "Neighborhoods", "California", "Enema of the State"],
    correct: 3
  },
  {
    difficulty: "facil",
    question: "Qual dessas musicas esta em Enema of the State?",
    answers: ["All the Small Things", "Bored to Death", "Edging", "After Midnight"],
    correct: 0
  },
  {
    difficulty: "facil",
    question: "Qual album saiu em 2001?",
    answers: ["Take Off Your Pants and Jacket", "blink-182", "One More Time", "Nine"],
    correct: 0
  },
  {
    difficulty: "facil",
    question: "Qual dessas musicas esta em Take Off Your Pants and Jacket?",
    answers: ["First Date", "Adams Song", "Edging", "Josie"],
    correct: 0
  },
  {
    difficulty: "facil",
    question: "Qual dessas musicas esta em Dude Ranch?",
    answers: ["Dammit", "Feeling This", "Anthem Part Two", "Up All Night"],
    correct: 0
  },
  {
    difficulty: "facil",
    question: "Qual integrante ficou fora da banda por um periodo e depois voltou?",
    answers: ["Tom DeLonge", "Travis Barker", "Mark Hoppus", "Scott Raynor"],
    correct: 0
  },
  {
    difficulty: "facil",
    question: "Qual single marcou a volta da banda em 2022?",
    answers: ["Edging", "I Miss You", "Dammit", "Whats My Age Again"],
    correct: 0
  },
  {
    difficulty: "facil",
    question: "Quem produziu One More Time?",
    answers: ["Rick Rubin", "Travis Barker", "Jerry Finn", "John Feldmann"],
    correct: 1
  },
  {
    difficulty: "facil",
    question: "Qual dessas musicas comeca com a frase Hello there?",
    answers: ["I Miss You", "Dammit", "Bored to Death", "Stay Together for the Kids"],
    correct: 0
  },

  /* MEDIO */
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta no album blink-182 de 2003?",
    answers: ["Feeling This", "Wendy Clear", "Mutt", "Online Songs"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas tem clima mais melancolico e virou hino?",
    answers: ["I Miss You", "Happy Holidays You Bastard", "Built This Pool", "Brohemian Rhapsody"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas faixas esta em One More Time?",
    answers: ["More Than You Know", "M+Ms", "Josie", "Pathetic"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual album veio antes de Enema of the State?",
    answers: ["Dude Ranch", "Nine", "California", "Neighborhoods"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Quem entrou em um periodo no lugar do Tom?",
    answers: ["Matt Skiba", "Dave Grohl", "Brian Fallon", "Pierre Bouvier"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas e do album Neighborhoods?",
    answers: ["Up All Night", "Anthem", "Aliens Exist", "Voyeur"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas e do album Nine?",
    answers: ["Darkside", "Stay Together for the Kids", "The Rock Show", "Dumpweed"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas abre o album Enema of the State?",
    answers: ["Dumpweed", "Mutt", "Aliens Exist", "Anthem"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta em Cheshire Cat?",
    answers: ["Carousel", "Feeling This", "Always", "After Midnight"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas e famosa pela frase Where are you?",
    answers: ["I Miss You", "Adams Song", "No Heart to Speak Of", "Going Away to College"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta em Take Off Your Pants and Jacket?",
    answers: ["The Rock Show", "Pin the Grenade", "No Future", "Pretty Little Girl"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas pertence ao blink-182 e nao ao +44 ou Angels & Airwaves?",
    answers: ["Feeling This", "When Your Heart Stops Beating", "The Adventure", "Lycanthrope"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta em One More Time?",
    answers: ["Dance With Me", "Mutt", "Apple Shampoo", "Shut Up"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta em Enema of the State?",
    answers: ["Adams Song", "No Future", "Darkside", "Ghost on the Dance Floor"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas tem nome de encontro romantico?",
    answers: ["First Date", "Anthem Part Three", "Obvious", "Violence"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta em Neighborhoods?",
    answers: ["After Midnight", "M+Ms", "Voyeur", "Touchdown Boy"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta em California?",
    answers: ["Shes Out of Her Mind", "Wendy Clear", "Story of a Lonely Guy", "Stockholm Syndrome"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta em California Deluxe?",
    answers: ["Parking Lot", "Edging", "Obvious", "Reckless Abandon"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas musicas esta em Nine?",
    answers: ["Heaven", "Stockholm Syndrome", "Dont Leave Me", "Pathetic"],
    correct: 0
  },
  {
    difficulty: "medio",
    question: "Qual dessas faixas pertence a Dogs Eating Dogs?",
    answers: ["Boxing Day", "Darkside", "Generational Divide", "Mutt"],
    correct: 0
  },

  /* DIFICIL */
  {
    difficulty: "dificil",
    question: "Antes de Cheshire Cat, qual era o nome da demo lancada em 1994?",
    answers: ["Flyswatter", "Buddha", "Demo No. 2", "Dogs Eating Dogs"],
    correct: 1
  },
  {
    difficulty: "dificil",
    question: "Qual gravadora lancou Cheshire Cat?",
    answers: ["Geffen", "MCA", "Cargo", "Interscope"],
    correct: 2
  },
  {
    difficulty: "dificil",
    question: "Qual dessas nao era uma das demos caseiras gravadas antes de Buddha?",
    answers: ["Flyswatter", "Demo No. 2", "Dogs Eating Dogs", "Buddha"],
    correct: 2
  },
  {
    difficulty: "dificil",
    question: "Qual album foi lancado quando a banda ainda aparecia so como Blink?",
    answers: ["California", "Cheshire Cat", "Enema of the State", "Neighborhoods"],
    correct: 1
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas foi regravada para Cheshire Cat depois de aparecer em Buddha?",
    answers: ["Carousel", "Bored to Death", "Feeling This", "After Midnight"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas foi regravada de Buddha para Dude Ranch, e nao para Cheshire Cat?",
    answers: ["Dammit", "Carousel", "M+Ms", "Touchdown Boy"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas faixas foi a unica musica de estudio nova em The Mark, Tom, and Travis Show?",
    answers: ["Man Overboard", "Anthem Part Two", "Dumpweed", "Josie"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Man Overboard e geralmente associada a qual ex integrante?",
    answers: ["Matt Skiba", "Scott Raynor", "John Feldmann", "Robert Smith"],
    correct: 1
  },
  {
    difficulty: "dificil",
    question: "Antes de entrar em Enema of the State, Mutt apareceu ligada a qual contexto?",
    answers: ["Um filme da Disney", "Uma turne europeia", "Um surf film", "Um EP acustico"],
    correct: 2
  },
  {
    difficulty: "dificil",
    question: "Na primeira versao lancada de Mutt, quem tocava bateria?",
    answers: ["Travis Barker", "Scott Raynor", "Mark Hoppus", "Jerry Finn"],
    correct: 1
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas tem participacao de Robert Smith?",
    answers: ["All of This", "Always", "Obvious", "Asthenia"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Quem faz a voz falada no interludio antes de Stockholm Syndrome?",
    answers: ["Joanne Whalley", "Winona Ryder", "Gwen Stefani", "Kim Shattuck"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Stockholm Syndrome Interlude aparece ligado a qual faixa logo depois?",
    answers: ["Always", "Easy Target", "Stockholm Syndrome", "Violence"],
    correct: 2
  },
  {
    difficulty: "dificil",
    question: "Qual produtor esta fortemente ligado a fase classica do blink-182 e ao album de 2003?",
    answers: ["Jerry Finn", "John Feldmann", "Butch Walker", "Steve Albini"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas esta no album de 2003 mas nao foi single?",
    answers: ["Stockholm Syndrome", "Feeling This", "I Miss You", "Down"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas esta em Cheshire Cat e nao em Enema of the State?",
    answers: ["M+Ms", "Adams Song", "Dumpweed", "Aliens Exist"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas esta em Dude Ranch e nao em Take Off Your Pants and Jacket?",
    answers: ["Apple Shampoo", "First Date", "Online Songs", "Anthem Part Two"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas esta em Neighborhoods e nao no album de 2003?",
    answers: ["Ghost on the Dance Floor", "Always", "Obvious", "Violence"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas esta em Nine e nao em California?",
    answers: ["No Heart to Speak Of", "Shes Out of Her Mind", "Bored to Death", "San Diego"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas esta em One More Time Part-2 e nao no lancamento base?",
    answers: ["Cut Me Off", "Edging", "One More Time", "Dance With Me"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas abre o album blink-182 de 2003?",
    answers: ["Feeling This", "I Miss You", "Obvious", "Down"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas fecha o album blink-182 de 2003?",
    answers: ["Im Lost Without You", "Always", "Easy Target", "Go"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Em qual album esta a faixa Anthem Part Two?",
    answers: ["Enema of the State", "Take Off Your Pants and Jacket", "Neighborhoods", "Nine"],
    correct: 1
  },
  {
    difficulty: "dificil",
    question: "Em qual album esta a faixa Anthem Part Three?",
    answers: ["One More Time", "California", "blink-182", "Dude Ranch"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas sequencias esta correta?",
    answers: [
      "Anthem, Anthem Part Two, Anthem Part Three",
      "Anthem Part Two, Anthem, Anthem Part Three",
      "Anthem Part Three, Anthem, Anthem Part Two",
      "Anthem, Anthem Part Three, Anthem Part Two"
    ],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas esta em Neighborhoods Deluxe?",
    answers: ["Snake Charmer", "Josie", "Mutt", "Happy Holidays You Bastard"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas faixas esta em One More Time?",
    answers: ["Terrified", "Pathetic", "Enthused", "Wendy Clear"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas faixas esta em One More Time?",
    answers: ["Turpentine", "Waggy", "Aliens Exist", "Story of a Lonely Guy"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas faixas esta em One More Time?",
    answers: ["Childhood", "M+Ms", "Lemmings", "Voyeur"],
    correct: 0
  },
  {
    difficulty: "dificil",
    question: "Qual dessas musicas esta no album blink-182 de 2003?",
    answers: ["Asthenia", "No Future", "Darkside", "Edging"],
    correct: 0
  }
];

const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answersContainer");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");
const currentQuestionEl = document.getElementById("currentQuestion");
const totalQuestionsEl = document.getElementById("totalQuestions");
const resultCard = document.getElementById("resultCard");
const finalScore = document.getElementById("finalScore");
const finalMessage = document.getElementById("finalMessage");
const restartBtn = document.getElementById("restartBtn");
const quizCard = document.getElementById("quizCard");
const difficultyTag = document.getElementById("difficultyTag");
const roundTag = document.getElementById("roundTag");

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const backBtn = document.getElementById("backBtn");

let gameQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function buildGameQuestions() {
  const easy = shuffleArray(
    questions.filter((item) => item.difficulty === "facil")
  );

  const medium = shuffleArray(
    questions.filter((item) => item.difficulty === "medio")
  );

  const hard = shuffleArray(
    questions.filter((item) => item.difficulty === "dificil")
  );

  return [...easy, ...medium, ...hard];
}

function getRoundText(difficulty) {
  if (difficulty === "facil") return "round facil";
  if (difficulty === "medio") return "round medio";
  return "round dificil";
}

function startGame() {
  gameQuestions = buildGameQuestions();
  currentQuestionIndex = 0;
  score = 0;
  answered = false;

  scoreEl.textContent = "0";
  totalQuestionsEl.textContent = gameQuestions.length;
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");

  loadQuestion();
}

function loadQuestion() {
  answered = false;
  feedback.textContent = "";
  nextBtn.classList.add("hidden");

  const currentQuestion = gameQuestions[currentQuestionIndex];

  currentQuestionEl.textContent = currentQuestionIndex + 1;
  questionText.textContent = currentQuestion.question;
  difficultyTag.textContent = currentQuestion.difficulty;
  roundTag.textContent = getRoundText(currentQuestion.difficulty);

  difficultyTag.className = "difficulty-tag";
  difficultyTag.classList.add(currentQuestion.difficulty);

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = answer;
    button.type = "button";

    button.addEventListener("click", () => selectAnswer(index));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const currentQuestion = gameQuestions[currentQuestionIndex];
  const allButtons = document.querySelectorAll(".answer-btn");

  allButtons.forEach((button, index) => {
    button.classList.add("disabled");

    if (index === currentQuestion.correct) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && index !== currentQuestion.correct) {
      button.classList.add("wrong");
    }
  });

  if (selectedIndex === currentQuestion.correct) {
    score++;
    scoreEl.textContent = score;
    feedback.textContent = "acertou";
  } else {
    feedback.textContent = "errou";
  }

  nextBtn.classList.remove("hidden");
}

function showResults() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
  finalScore.textContent = `${score} / ${gameQuestions.length}`;

  if (score === gameQuestions.length) {
    finalMessage.textContent = "absurdo. nivel lenda do blink.";
  } else if (score >= Math.floor(gameQuestions.length * 0.8)) {
    finalMessage.textContent = "brutal. quase entrou pra banda.";
  } else if (score >= Math.floor(gameQuestions.length * 0.55)) {
    finalMessage.textContent = "mandou muito. conhece mesmo.";
  } else if (score >= Math.floor(gameQuestions.length * 0.3)) {
    finalMessage.textContent = "foi bem, mas ainda da pra subir o caos.";
  } else {
    finalMessage.textContent = "hora de revisitar a discografia inteira.";
  }
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < gameQuestions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", () => {
  startGame();
});

backBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});

function updatePlayerButton() {
  musicToggle.textContent = music.paused ? "play" : "pause";
}

async function tryAutoplay() {
  try {
    await music.play();
  } catch (error) {
    music.pause();
  }

  updatePlayerButton();
}

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
    } catch (error) {
      console.log("autoplay bloqueado");
    }
  } else {
    music.pause();
  }

  updatePlayerButton();
});

window.addEventListener("load", () => {
  startGame();
  tryAutoplay();
});