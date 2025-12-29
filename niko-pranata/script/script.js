/* =========================
   1. GLOBAL & INIT
========================= */
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* =========================
   2. PRELOADER LOGIC
========================= */
const greetings = ["Hello.", "Halo.", "你好.", "Bonjour.", "Hola.", "Ciao."];
const preloader = document.getElementById("preloader");
const greetingText = document.getElementById("greeting-text");
const speed = 200;
const stay = 800;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function playIntro() {
  document.body.style.overflow = "hidden";

  for (const word of greetings) {
    greetingText.textContent = word;
    greetingText.classList.remove("hidden");
    greetingText.classList.add("visible");
    await wait(stay);
    greetingText.classList.remove("visible");
    greetingText.classList.add("hidden");
    await wait(speed);
  }

  preloader.classList.add("fade-out");
  await wait(800);
  document.body.style.overflow = "auto";
  preloader.style.display = "none";
}

// Start intro on load
window.addEventListener("load", playIntro);

/* =========================
   3. NAVIGATION LOGIC
========================= */

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Back to Top Button Visibility
const backToTopBtn = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Highlight Active Nav Link on Scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section, footer");
  const navLinks = document.querySelectorAll(".nav-links a");

  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    // Offset -150 helps trigger the active state slightly before the section hits top
    if (pageYOffset >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").substring(1) === current) {
      link.classList.add("active");
    }
  });
});

// Hamburger Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navLinksContainer = document.querySelector(".nav-links");
const navLinkItems = document.querySelectorAll(".nav-links a");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinksContainer.classList.toggle("active");

  // Lock body scroll if menu is open
  document.body.style.overflow = navLinksContainer.classList.contains("active")
    ? "hidden"
    : "auto";
});

// Close menu when a link is clicked
navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinksContainer.classList.remove("active");
    document.body.style.overflow = "auto";
  });
});

/* =========================
   4. COMPONENT LOGIC
========================= */

// Portfolio Tabs
document.addEventListener("DOMContentLoaded", () => {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");

      // Reset
      tabBtns.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((c) => c.classList.remove("active"));

      // Activate
      btn.classList.add("active");
      const targetContent = document.getElementById(tabId);
      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });
});

// Local Time Clock
function updateTime() {
  const timeElement = document.getElementById("local-time");
  if (timeElement) {
    const now = new Date();
    timeElement.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
}
setInterval(updateTime, 1000);
updateTime();

/* =========================
   5. ANIMATIONS (OBSERVER)
========================= */
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.addEventListener("DOMContentLoaded", () => {
  const elementsToAnimate = document.querySelectorAll(
    ".bio-text, .skill-pill, .project-card, .stack-category, .curated-card, .contact-content, .hero-text-layer"
  );

  elementsToAnimate.forEach((el) => {
    el.classList.add("fade-in");
    observer.observe(el);
  });
});

/* =========================
   6. CUSTOM CURSOR LOGIC
========================= */
const customCursor = document.getElementById("custom-cursor");

// Track Mouse Movement
document.addEventListener("mousemove", (e) => {
  customCursor.style.left = e.clientX + "px";
  customCursor.style.top = e.clientY + "px";
});

// Hover States for Interactive Elements
const interactiveSelectors = [
  "a",
  "button",
  ".hamburger",
  ".nav-social",
  ".tab-btn",
  ".project-card",
  ".tech-item",
  ".curated-card",
  ".social-link",
  ".contact-link",
  ".f-link",
  ".huge-email",
];

const interactiveElements = document.querySelectorAll(
  interactiveSelectors.join(",")
);

interactiveElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    customCursor.classList.add("hovering");
  });

  el.addEventListener("mouseleave", () => {
    customCursor.classList.remove("hovering");
  });
});
