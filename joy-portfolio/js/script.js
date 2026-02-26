// ================= ELEMENT SELECT =================
const body = document.body;
const toggleBtn = document.getElementById("themeToggle");
const icon = toggleBtn?.querySelector("i");
const loader = document.querySelector(".loader");
const modal = document.querySelector(".modal");
const openBtn = document.querySelector(".open-modal");
const closeBtn = document.querySelector(".close-modal");
const sections = document.querySelectorAll(".section");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav-links a");
const cursorGlow = document.querySelector(".cursor-glow");
const typingElement = document.querySelector(".typing");

// ================= THEME =================
function applyTheme(theme) {
  body.classList.toggle("dark", theme === "dark");

  if (icon) {
    icon.classList.remove("fa-sun", "fa-moon");
    icon.classList.add(theme === "dark" ? "fa-moon" : "fa-sun");
  }
}

const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

toggleBtn?.addEventListener("click", () => {
  const newTheme = body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
});

// ================= LOADER =================
window.addEventListener("load", () => {
  setTimeout(() => {
    loader?.remove();
  }, 800);
});

// ================= MODAL =================
openBtn?.addEventListener("click", () => {
  modal?.classList.add("show");
});

closeBtn?.addEventListener("click", () => {
  modal?.classList.remove("show");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal?.classList.remove("show");
});

// ================= TYPING EFFECT =================
const textArray = [
  "Hi, I'm Joy Nath",
  "Data Analyst",
  "SQL | Python | Visualization",
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingElement) return;

  const currentText = textArray[textIndex];
  typingElement.textContent = currentText.substring(0, charIndex);

  if (!isDeleting && charIndex < currentText.length) {
    charIndex++;
    setTimeout(typeEffect, 70);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 40);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      textIndex = (textIndex + 1) % textArray.length;
    }
    setTimeout(typeEffect, 1000);
  }
}

typeEffect();

// ================= SCROLL REVEAL =================
function revealSections() {
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < window.innerHeight - 120) {
      section.classList.add("show");
    }
  });
}

// ================= NAVBAR EFFECT + ACTIVE LINK =================
function handleScroll() {
  // Navbar shadow
  if (window.scrollY > 50) {
    nav?.classList.add("scrolled");
  } else {
    nav?.classList.remove("scrolled");
  }

  // Active section highlight
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

  revealSections();
}

window.addEventListener("scroll", handleScroll);
handleScroll();

// ================= CURSOR GLOW =================
document.addEventListener("mousemove", (e) => {
  if (!cursorGlow) return;

  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";
});
