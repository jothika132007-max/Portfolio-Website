const resumeBtn = document.getElementById("resumeBtn");
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    themeToggle.textContent = isLight ? "☀️ Day Mode" : "🌙 Night Mode";
  });
}

if (resumeBtn) {
  resumeBtn.addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });
}

const cards = document.querySelectorAll(".card, .mini-card");

const revealCards = () => {
  cards.forEach((card) => {
    const position = card.getBoundingClientRect().top;
    if (position < window.innerHeight - 90) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
};

window.addEventListener("scroll", revealCards);

cards.forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(18px)";
  card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
});

revealCards();