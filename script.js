// 1. Dynamic copyright year in the footer
const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 2. Smooth scrolling and active link highlighting
const navLinks = document.querySelectorAll('.top-nav a[href^="#"], .sidebar a[href^="#"]');
const sections = document.querySelectorAll("#about, #sagrada, #gothic, #camp-nou, #facts");

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      event.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

function updateActiveLink() {
  let currentId = "about";
  const scrollPosition = window.scrollY + 140;

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isMatch = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isMatch);
  });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

// 3. Dark / Light theme toggle with localStorage persistence
const themeToggleBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
}

const savedTheme = localStorage.getItem("barcelona-theme") || "light";
applyTheme(savedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
    localStorage.setItem("barcelona-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

// 4. Interactive "Random Barcelona Fact" widget in the sidebar
const barcelonaFacts = [
  "Sagrada Família has been under construction for over 140 years — longer than the Great Pyramids of Giza.",
  "FC Barcelona was founded in 1899 by a group of Swiss, Catalan, German, and English footballers led by Joan Gamper.",
  "Barcelona's Eixample district is famous for its octagonal city blocks designed to improve sunlight and traffic flow.",
  "La Boqueria market on La Rambla has roots going all the way back to the year 1217.",
  "Barcelona is the only city in the world to receive the Royal Gold Medal for architecture from RIBA (1999).",
  "Every April 23, locals celebrate Sant Jordi's Day by gifting books and roses across the city."
];

const factBtn = document.getElementById("fact-btn");
const factText = document.getElementById("fact-text");
let factIndex = 0;

if (factBtn && factText) {
  factBtn.addEventListener("click", () => {
    factIndex = (factIndex + 1) % barcelonaFacts.length;
    factText.textContent = barcelonaFacts[factIndex];
  });
}

// 5. "Back to Top" button
const backToTopBtn = document.getElementById("back-to-top");

if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("visible", window.scrollY > 250);
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 6. Click/tap press highlight effect on all links
document.addEventListener("DOMContentLoaded", () => {
  const allLinks = document.querySelectorAll("a");

  allLinks.forEach((link) => {
    const activateClicked = () => {
      link.classList.add("clicked");
    };

    const releaseClicked = () => {
      setTimeout(() => {
        link.classList.remove("clicked");
      }, 350);
    };

    link.addEventListener("mousedown", activateClicked);
    link.addEventListener("touchstart", activateClicked, { passive: true });
    link.addEventListener("mouseup", releaseClicked);
    link.addEventListener("mouseleave", releaseClicked);
    link.addEventListener("touchend", releaseClicked);
  });
});
