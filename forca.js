const songs = [
  /* CHESHIRE CAT */
  { title: "CAROUSEL", album: "CHESHIRE CAT" },
  { title: "M PLUS M", album: "CHESHIRE CAT" },
  { title: "FENTOOZLER", album: "CHESHIRE CAT" },
  { title: "TOUCHDOWN BOY", album: "CHESHIRE CAT" },
  { title: "STRINGS", album: "CHESHIRE CAT" },
  { title: "PEGGY SUE", album: "CHESHIRE CAT" },
  { title: "SOMETIMES", album: "CHESHIRE CAT" },
  { title: "DOES MY BREATH SMELL", album: "CHESHIRE CAT" },
  { title: "CACOPHONY", album: "CHESHIRE CAT" },
  { title: "TV", album: "CHESHIRE CAT" },
  { title: "TOAST AND BANANAS", album: "CHESHIRE CAT" },
  { title: "WASTING TIME", album: "CHESHIRE CAT" },
  { title: "ROMEO AND REBECCA", album: "CHESHIRE CAT" },
  { title: "BEN WAH BALLS", album: "CHESHIRE CAT" },
  { title: "JUST ABOUT DONE", album: "CHESHIRE CAT" },
  { title: "DEPENDS", album: "CHESHIRE CAT" },

  /* DUDE RANCH */
  { title: "PATHETIC", album: "DUDE RANCH" },
  { title: "VOYEUR", album: "DUDE RANCH" },
  { title: "DAMMIT", album: "DUDE RANCH" },
  { title: "BORING", album: "DUDE RANCH" },
  { title: "DICK LIPS", album: "DUDE RANCH" },
  { title: "WAGGY", album: "DUDE RANCH" },
  { title: "ENTHUSED", album: "DUDE RANCH" },
  { title: "UNTITLED", album: "DUDE RANCH" },
  { title: "APPLE SHAMPOO", album: "DUDE RANCH" },
  { title: "EMO", album: "DUDE RANCH" },
  { title: "JOSIE", album: "DUDE RANCH" },
  { title: "A NEW HOPE", album: "DUDE RANCH" },
  { title: "DEGENERATE", album: "DUDE RANCH" },
  { title: "LEMMINGS", album: "DUDE RANCH" },
  { title: "IM SORRY", album: "DUDE RANCH" },

  /* ENEMA OF THE STATE */
  { title: "DUMPWEED", album: "ENEMA OF THE STATE" },
  { title: "DONT LEAVE ME", album: "ENEMA OF THE STATE" },
  { title: "ALIENS EXIST", album: "ENEMA OF THE STATE" },
  { title: "GOING AWAY TO COLLEGE", album: "ENEMA OF THE STATE" },
  { title: "WHATS MY AGE AGAIN", album: "ENEMA OF THE STATE" },
  { title: "DYSENTERY GARY", album: "ENEMA OF THE STATE" },
  { title: "ADAMS SONG", album: "ENEMA OF THE STATE" },
  { title: "ALL THE SMALL THINGS", album: "ENEMA OF THE STATE" },
  { title: "THE PARTY SONG", album: "ENEMA OF THE STATE" },
  { title: "MUTT", album: "ENEMA OF THE STATE" },
  { title: "WENDY CLEAR", album: "ENEMA OF THE STATE" },
  { title: "ANTHEM", album: "ENEMA OF THE STATE" },

  /* TAKE OFF YOUR PANTS AND JACKET */
  { title: "ANTHEM PART TWO", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "ONLINE SONGS", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "FIRST DATE", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "HAPPY HOLIDAYS YOU BASTARD", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "STORY OF A LONELY GUY", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "THE ROCK SHOW", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "STAY TOGETHER FOR THE KIDS", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "ROLLER COASTER", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "RECKLESS ABANDON", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "EVERY TIME I LOOK FOR YOU", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "GIVE ME ONE GOOD REASON", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "SHUT UP", album: "TAKE OFF YOUR PANTS AND JACKET" },
  { title: "PLEASE TAKE ME HOME", album: "TAKE OFF YOUR PANTS AND JACKET" },

  /* BLINK 182 */
  { title: "FEELING THIS", album: "BLINK 182" },
  { title: "OBVIOUS", album: "BLINK 182" },
  { title: "I MISS YOU", album: "BLINK 182" },
  { title: "VIOLENCE", album: "BLINK 182" },
  { title: "STOCKHOLM SYNDROME INTERLUDE", album: "BLINK 182" },
  { title: "STOCKHOLM SYNDROME", album: "BLINK 182" },
  { title: "DOWN", album: "BLINK 182" },
  { title: "THE FALLEN INTERLUDE", album: "BLINK 182" },
  { title: "GO", album: "BLINK 182" },
  { title: "ASTHENIA", album: "BLINK 182" },
  { title: "ALWAYS", album: "BLINK 182" },
  { title: "EASY TARGET", album: "BLINK 182" },
  { title: "ALL OF THIS", album: "BLINK 182" },
  { title: "HERES YOUR LETTER", album: "BLINK 182" },
  { title: "IM LOST WITHOUT YOU", album: "BLINK 182" },

  /* NEIGHBORHOODS */
  { title: "GHOST ON THE DANCE FLOOR", album: "NEIGHBORHOODS" },
  { title: "NATIVES", album: "NEIGHBORHOODS" },
  { title: "UP ALL NIGHT", album: "NEIGHBORHOODS" },
  { title: "AFTER MIDNIGHT", album: "NEIGHBORHOODS" },
  { title: "SNAKE CHARMER", album: "NEIGHBORHOODS" },
  { title: "HEARTS ALL GONE INTERLUDE", album: "NEIGHBORHOODS" },
  { title: "HEARTS ALL GONE", album: "NEIGHBORHOODS" },
  { title: "WISHING WELL", album: "NEIGHBORHOODS" },
  { title: "KALEIDOSCOPE", album: "NEIGHBORHOODS" },
  { title: "THIS IS HOME", album: "NEIGHBORHOODS" },
  { title: "MH 4 18 2011", album: "NEIGHBORHOODS" },
  { title: "LOVE IS DANGEROUS", album: "NEIGHBORHOODS" },
  { title: "FIGHTING THE GRAVITY", album: "NEIGHBORHOODS" },
  { title: "EVEN IF SHE FALLS", album: "NEIGHBORHOODS" },

  /* CALIFORNIA */
  { title: "CYNICAL", album: "CALIFORNIA" },
  { title: "BORED TO DEATH", album: "CALIFORNIA" },
  { title: "SHES OUT OF HER MIND", album: "CALIFORNIA" },
  { title: "LOS ANGELES", album: "CALIFORNIA" },
  { title: "SOBER", album: "CALIFORNIA" },
  { title: "BUILT THIS POOL", album: "CALIFORNIA" },
  { title: "NO FUTURE", album: "CALIFORNIA" },
  { title: "HOME IS SUCH A LONELY PLACE", album: "CALIFORNIA" },
  { title: "KINGS OF THE WEEKEND", album: "CALIFORNIA" },
  { title: "TEENAGE SATELLITES", album: "CALIFORNIA" },
  { title: "LEFT ALONE", album: "CALIFORNIA" },
  { title: "RABBIT HOLE", album: "CALIFORNIA" },
  { title: "SAN DIEGO", album: "CALIFORNIA" },
  { title: "THE ONLY THING THAT MATTERS", album: "CALIFORNIA" },
  { title: "CALIFORNIA", album: "CALIFORNIA" },
  { title: "BROHEMIAN RHAPSODY", album: "CALIFORNIA" },

  /* NINE */
  { title: "THE FIRST TIME", album: "NINE" },
  { title: "HAPPY DAYS", album: "NINE" },
  { title: "HEAVEN", album: "NINE" },
  { title: "DARKSIDE", album: "NINE" },
  { title: "BLAME IT ON MY YOUTH", album: "NINE" },
  { title: "GENERATIONAL DIVIDE", album: "NINE" },
  { title: "RUN AWAY", album: "NINE" },
  { title: "BLACK RAIN", album: "NINE" },
  { title: "I REALLY WISH I HATED YOU", album: "NINE" },
  { title: "PIN THE GRENADE", album: "NINE" },
  { title: "NO HEART TO SPEAK OF", album: "NINE" },
  { title: "RANSOM", album: "NINE" },
  { title: "ON SOME EMO SHIT", album: "NINE" },
  { title: "HUNGOVER YOU", album: "NINE" },
  { title: "REMEMBER TO FORGET ME", album: "NINE" },

  /* ONE MORE TIME */
  { title: "ANTHEM PART 3", album: "ONE MORE TIME" },
  { title: "DANCE WITH ME", album: "ONE MORE TIME" },
  { title: "FELL IN LOVE", album: "ONE MORE TIME" },
  { title: "TERRIFIED", album: "ONE MORE TIME" },
  { title: "ONE MORE TIME", album: "ONE MORE TIME" },
  { title: "MORE THAN YOU KNOW", album: "ONE MORE TIME" },
  { title: "TURN THIS OFF", album: "ONE MORE TIME" },
  { title: "WHEN WE WERE YOUNG", album: "ONE MORE TIME" },
  { title: "EDGING", album: "ONE MORE TIME" },
  { title: "YOU DONT KNOW WHAT YOUVE GOT", album: "ONE MORE TIME" },
  { title: "BLINK WAVE", album: "ONE MORE TIME" },
  { title: "BAD NEWS", album: "ONE MORE TIME" },
  { title: "HURT INTERLUDE", album: "ONE MORE TIME" },
  { title: "TURPENTINE", album: "ONE MORE TIME" },
  { title: "FUCK FACE", album: "ONE MORE TIME" },
  { title: "OTHER SIDE", album: "ONE MORE TIME" },
  { title: "CHILDHOOD", album: "ONE MORE TIME" }
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123".split("");

const backBtn = document.getElementById("backBtn");
const musicToggle = document.getElementById("musicToggle");
const music = document.getElementById("bgMusic");

const livesCount = document.getElementById("livesCount");
const winsCount = document.getElementById("winsCount");
const hintText = document.getElementById("hintText");
const wordContainer = document.getElementById("wordContainer");
const usedLetters = document.getElementById("usedLetters");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const keyboard = document.getElementById("keyboard");
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");

const bodyParts = document.querySelectorAll(".body-part");

let currentSong = null;
let guessedLetters = [];
let wrongGuesses = 0;
let wins = 0;
let gameEnded = false;

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function normalizeText(text) {
  return text
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getRandomSong() {
  return shuffleArray(songs)[0];
}

function createKeyboard() {
  keyboard.innerHTML = "";

  alphabet.forEach((letter) => {
    const button = document.createElement("button");
    button.className = "key-btn";
    button.type = "button";
    button.textContent = letter;

    button.addEventListener("click", () => handleGuess(letter, button));

    keyboard.appendChild(button);
  });
}

function renderWord() {
  wordContainer.innerHTML = "";

  currentSong.title.split("").forEach((char) => {
    const slot = document.createElement("span");

    if (char === " ") {
      slot.className = "space-slot";
      slot.textContent = "";
    } else if (/[0-9]/.test(char)) {
      slot.className = "letter-slot";
      slot.textContent = char;
    } else {
      slot.className = "letter-slot";
      slot.textContent = guessedLetters.includes(char) ? char : "";
    }

    wordContainer.appendChild(slot);
  });
}

function updateUsedLetters() {
  usedLetters.textContent = guessedLetters.length
    ? guessedLetters.join(", ")
    : "nenhuma";
}

function updateLives() {
  livesCount.textContent = 6 - wrongGuesses;

  bodyParts.forEach((part, index) => {
    if (index < wrongGuesses) {
      part.classList.add("show-part");
      part.classList.remove("hidden-part");
    } else {
      part.classList.remove("show-part");
      part.classList.add("hidden-part");
    }
  });
}

function disableKeyboard() {
  document.querySelectorAll(".key-btn").forEach((btn) => {
    btn.disabled = true;
    btn.classList.add("used");
  });
}

function revealWord() {
  currentSong.title.split("").forEach((char) => {
    if (char !== " " && !/[0-9]/.test(char) && !guessedLetters.includes(char)) {
      guessedLetters.push(char);
    }
  });

  renderWord();
  updateUsedLetters();
}

function getUniqueLetters() {
  return [...new Set(
    currentSong.title
      .replaceAll(" ", "")
      .split("")
      .filter((char) => !/[0-9]/.test(char))
  )];
}

function checkWin() {
  const uniqueLetters = getUniqueLetters();
  return uniqueLetters.every((letter) => guessedLetters.includes(letter));
}

function markKeyboardLetter(letter, type) {
  const buttons = document.querySelectorAll(".key-btn");

  buttons.forEach((button) => {
    if (button.textContent === letter) {
      button.classList.add("used");
      button.classList.add(type);
      button.disabled = true;
    }
  });
}

function handleGuess(letter, button) {
  if (gameEnded || guessedLetters.includes(letter)) return;

  guessedLetters.push(letter);
  button.classList.add("used");

  if (currentSong.title.includes(letter)) {
    button.classList.add("hit");
    feedback.textContent = "boa";
  } else {
    button.classList.add("miss");
    wrongGuesses++;
    feedback.textContent = "errou";
    updateLives();
  }

  renderWord();
  updateUsedLetters();

  if (checkWin()) {
    wins++;
    winsCount.textContent = wins;
    feedback.textContent = "acertou a musica";
    gameEnded = true;
    disableKeyboard();
    nextBtn.classList.remove("hidden");
    return;
  }

  if (wrongGuesses >= 6) {
    revealWord();
    feedback.textContent = "ja era. a musica era " + currentSong.title.toLowerCase();
    gameEnded = true;
    disableKeyboard();
    nextBtn.classList.remove("hidden");
  }
}

function handleFullGuess() {
  if (gameEnded) return;

  const guess = normalizeText(guessInput.value);
  if (!guess) return;

  const correctTitle = normalizeText(currentSong.title);

  if (guess === correctTitle) {
    revealWord();
    wins++;
    winsCount.textContent = wins;
    feedback.textContent = "acertou a musica";
    gameEnded = true;
    disableKeyboard();
    nextBtn.classList.remove("hidden");
    guessInput.value = "";
    return;
  }

  wrongGuesses++;
  updateLives();
  feedback.textContent = "chute errado";
  guessInput.value = "";

  if (wrongGuesses >= 6) {
    revealWord();
    feedback.textContent = "ja era. a musica era " + currentSong.title.toLowerCase();
    gameEnded = true;
    disableKeyboard();
    nextBtn.classList.remove("hidden");
  }
}

function startRound() {
  currentSong = getRandomSong();
  guessedLetters = [];
  wrongGuesses = 0;
  gameEnded = false;

  hintText.textContent = currentSong.album;
  feedback.textContent = "";
  nextBtn.classList.add("hidden");
  guessInput.value = "";

  updateLives();
  updateUsedLetters();
  createKeyboard();
  renderWord();
}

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

backBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});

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

guessBtn.addEventListener("click", handleFullGuess);

guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleFullGuess();
  }
});

nextBtn.addEventListener("click", () => {
  startRound();
});

window.addEventListener("load", () => {
  startRound();
  tryAutoplay();
});