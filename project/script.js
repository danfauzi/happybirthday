const overlay = document.getElementById("overlay");
const startButton = document.getElementById("startButton");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");
const muteBtn = document.getElementById("muteBtn");

const typingText = document.getElementById("typingText");
const loveLetter = document.getElementById("loveLetter");

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseText = document.getElementById("surpriseText");

// START
startButton.onclick = () => {
  overlay.style.opacity = "0";
  setTimeout(() => overlay.style.display = "none", 500);

  mainContent.classList.remove("hidden");
  mainContent.style.opacity = "0";

  setTimeout(() => {
    mainContent.style.opacity = "1";
  }, 100);

  music.play();

  typingText.innerHTML = "";
  typeText("Hari ini hari spesial kamu ❤️");

  // kalau kamu pakai paragraf HTML di letter, JANGAN panggil typing lagi
  // typeLetter();
};

// MUTE
muteBtn.onclick = () => {
  music.muted = !music.muted;
  muteBtn.textContent = music.muted ? "🔇" : "🔊";
};

// TYPING TEXT (LEBIH HALUS)
function typeText(text) {
  let i = 0;
  const speed = 50;

  function typing() {
    if (i < text.length) {
      typingText.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

// SURPRISE
surpriseBtn.onclick = () => {
  surpriseText.innerHTML = "Aku sayang kamu besok dan selamanyaaa ❤️";
  createHearts();
};

// HEART EFFECT LEBIH ESTETIK
function createHearts() {
  for (let i = 0; i < 30; i++) {
    let heart = document.createElement("div");
    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.opacity = Math.random();

    heart.style.animation = `floatUp ${2 + Math.random() * 3}s linear`;

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
  }
}

// FLOAT ANIMATION
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  0% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translateY(-120vh) scale(1.5);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);

// SCROLL FADE-IN (VIDEO & SURAT JADI ESTETIK)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".video-section, .letter").forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(50px)";
  el.style.transition = "all 1s ease";
  observer.observe(el);
});