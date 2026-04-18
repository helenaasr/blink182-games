const quotes = [
  /* MARK */
  { text: "eu gosto quando a musica parece feliz mas na verdade e meio triste", person: "mark" },
  { text: "a gente nunca foi a banda mais tecnica, mas sempre fomos honestos", person: "mark" },
  { text: "eu acho engracado como as melhores ideias surgem quando a gente nao ta tentando tanto", person: "mark" },
  { text: "eu sempre gostei de escrever sobre coisas que eu nao sei explicar direito", person: "mark" },
  { text: "tem algo bonito em admitir que voce nao entende nada", person: "mark" },
  { text: "a gente so queria tocar rapido e fazer piada idiota", person: "mark" },
  { text: "eu nunca levei a gente muito a serio, e acho que isso salvou tudo", person: "mark" },
  { text: "eu gosto de musica que parece simples mas nao e", person: "mark" },
  { text: "a melhor parte e quando a galera canta mais alto que a gente", person: "mark" },
  { text: "eu sempre fui mais sobre a melodia do que sobre parecer legal", person: "mark" },
  { text: "as vezes a musica funciona justamente porque e meio errada", person: "mark" },
  { text: "eu escrevo muito melhor quando estou cansado e meio perdido", person: "mark" },
  { text: "a gente passou anos sendo meio idiota e de repente virou nostalgia", person: "mark" },
  { text: "eu gosto quando uma musica parece uma conversa estranha", person: "mark" },
  { text: "eu nunca quis parecer perfeito, isso seria chato demais", person: "mark" },

  /* TRAVIS */
  { text: "eu penso em ritmo o tempo inteiro, ate quando estou andando na rua", person: "travis" },
  { text: "eu nao toco bateria, eu sinto ela", person: "travis" },
  { text: "pra mim cada musica tem uma energia fisica diferente", person: "travis" },
  { text: "eu gosto de levar a bateria pra um lugar que ninguem espera", person: "travis" },
  { text: "eu sempre quis tocar como se fosse ao vivo mesmo no estudio", person: "travis" },
  { text: "eu tento transformar tudo em groove, ate o silencio", person: "travis" },
  { text: "eu cresci tocando em qualquer lugar, entao palco nunca foi o problema", person: "travis" },
  { text: "quando a bateria encaixa certo, o resto simplesmente acontece", person: "travis" },
  { text: "eu gosto de misturar estilos sem pensar muito se faz sentido", person: "travis" },
  { text: "eu nunca quis soar igual a ninguem", person: "travis" },
  { text: "o importante nao e tocar rapido, e tocar com intencao", person: "travis" },
  { text: "eu trato cada musica como se fosse um desafio novo", person: "travis" },
  { text: "eu aprendi muito mais tocando com gente diferente do que estudando sozinho", person: "travis" },
  { text: "pra mim musica sempre foi movimento", person: "travis" },
  { text: "eu gosto quando a bateria quase vira a voz principal", person: "travis" },

  /* TOM */
  { text: "eu sempre gostei de coisas espaciais, conspiracoes e melodias grandes", person: "tom" },
  { text: "eu acho que aliens provavelmente existem e isso deixa tudo mais interessante", person: "tom" },
  { text: "eu gosto quando a musica parece um filme estranho", person: "tom" },
  { text: "eu nunca consegui separar emocao de criatividade", person: "tom" },
  { text: "eu gosto de escrever como se estivesse em outro planeta", person: "tom" },
  { text: "eu sempre fui meio dramatico, nao vou negar", person: "tom" },
  { text: "eu gosto de ideias que parecem grandes demais pra caber na musica", person: "tom" },
  { text: "eu sempre misturei paranoia com romantismo", person: "tom" },
  { text: "eu acho que o estranho e mais interessante que o normal", person: "tom" },
  { text: "eu gosto de fazer musica que parece um sonho meio quebrado", person: "tom" },
  { text: "eu nunca quis fazer o obvio", person: "tom" },
  { text: "eu gosto quando a musica parece que vai explodir mas nao explode", person: "tom" },
  { text: "eu sempre fui obcecado por atmosfera", person: "tom" },
  { text: "eu gosto quando as pessoas nao entendem completamente", person: "tom" },
  { text: "eu acho que a realidade e meio entediante as vezes", person: "tom" },

  /* ZOEIRAS CLASSICAS / VIBE BLINK */
  { text: "this song is about my mom", person: "mark" },
  { text: "this song is about your mom", person: "tom" },
  { text: "we wrote this in like five minutes", person: "mark" },
  { text: "we are the best band in the world", person: "tom" },
  { text: "this is the worst song we ever wrote", person: "mark" },
  { text: "everybody clap or we leave", person: "tom" },
  { text: "i dont even know what this song is about", person: "mark" },
  { text: "this next song is about aliens probably", person: "tom" },
  { text: "lets go louder i cant hear you", person: "travis" },
  { text: "this song is definitely about something important", person: "mark" },

  /* MAIS DIFICEIS (mistura de estilo) */
  { text: "eu gosto quando tudo parece fora de controle mas ainda funciona", person: "mark" },
  { text: "eu penso na bateria como se fosse arquitetura", person: "travis" },
  { text: "eu gosto de criar coisas que parecem um universo inteiro", person: "tom" },
  { text: "eu sempre achei que humor e tristeza andam juntos", person: "mark" },
  { text: "eu gosto de ritmo que faz o corpo reagir antes da mente", person: "travis" },
  { text: "eu gosto de ideias que parecem teorias da conspiracao", person: "tom" },
  { text: "as melhores musicas nao precisam fazer sentido completo", person: "mark" },
  { text: "pra mim cada batida tem um peso diferente", person: "travis" },
  { text: "eu gosto de coisas que parecem mensagem de outro lugar", person: "tom" }
];

const quoteText = document.getElementById("quoteText");
const scoreEl = document.getElementById("score");
const currentQuoteEl = document.getElementById("currentQuote");
const totalQuotesEl = document.getElementById("totalQuotes");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const resultCard = document.getElementById("resultCard");
const finalScore = document.getElementById("finalScore");
const finalMessage = document.getElementById("finalMessage");
const restartBtn = document.getElementById("restartBtn");
const quoteCard = document.getElementById("quoteCard");
const headButtons = document.querySelectorAll(".head-btn");

const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const backBtn = document.getElementById("backBtn");

let gameQuotes = [];
let currentIndex = 0;
let score = 0;
let answered = false;

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function startGame() {
  gameQuotes = shuffleArray(quotes);
  currentIndex = 0;
  score = 0;
  answered = false;

  scoreEl.textContent = "0";
  totalQuotesEl.textContent = gameQuotes.length;
  resultCard.classList.add("hidden");
  quoteCard.classList.remove("hidden");

  loadQuote();
}

function resetButtons() {
  headButtons.forEach((button) => {
    button.classList.remove("correct", "wrong", "disabled");
  });
}

function loadQuote() {
  answered = false;
  resetButtons();
  feedback.textContent = "";
  nextBtn.classList.add("hidden");

  const currentQuote = gameQuotes[currentIndex];
  currentQuoteEl.textContent = currentIndex + 1;
  quoteText.textContent = `"${currentQuote.text}"`;
}

function selectPerson(selectedPerson, button) {
  if (answered) return;
  answered = true;

  const currentQuote = gameQuotes[currentIndex];

  headButtons.forEach((btn) => {
    btn.classList.add("disabled");

    if (btn.dataset.person === currentQuote.person) {
      btn.classList.add("correct");
    }
  });

  if (selectedPerson === currentQuote.person) {
    score++;
    scoreEl.textContent = score;
    feedback.textContent = "acertou";
  } else {
    button.classList.add("wrong");
    feedback.textContent = "errou";
  }

  nextBtn.classList.remove("hidden");
}

function showResults() {
  quoteCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
  finalScore.textContent = `${score} / ${gameQuotes.length}`;

  if (score === gameQuotes.length) {
    finalMessage.textContent = "a maior fan de blink, a maioral";
  } else if (score >= Math.floor(gameQuotes.length * 0.75)) {
    finalMessage.textContent = "fofinhaaaaaaaaa";
  } else if (score >= Math.floor(gameQuotes.length * 0.45)) {
    finalMessage.textContent = "foi bem, mas tenta de novo kkkk";
  } else {
    finalMessage.textContent = "oloco, vai de novo.";
  }
}

headButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectPerson(button.dataset.person, button);
  });
});

nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex < gameQuotes.length) {
    loadQuote();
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