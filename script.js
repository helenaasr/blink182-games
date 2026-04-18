const faces = document.querySelectorAll(".face");
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

faces.forEach((face, index) => {
  setTimeout(() => {
    face.classList.add("show");
  }, 250 + index * 280);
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
      console.log("O navegador bloqueou o autoplay.");
    }
  } else {
    music.pause();
  }

  updatePlayerButton();
});

window.addEventListener("load", tryAutoplay);