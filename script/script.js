document.addEventListener("DOMContentLoaded", () => {
  // ======================================================
  // 1. SMOOTH SCROLLING WITH OFFSET
  // ======================================================
  const navLinks = document.querySelectorAll('a[href^="#"]');
  const headerOffset = 100; // Adjusts landing position

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // ======================================================
  // 2. AUTO-ADD ANIMATION CLASSES
  // ======================================================
  const elementsToAnimate = document.querySelectorAll(
    ".content-section, .journey-card, .deliverable-item, .structure-card, .showcase-card, .section-header"
  );

  elementsToAnimate.forEach((el) => {
    el.classList.add("scroll-reveal");
  });

  // ======================================================
  // 3. INTERSECTION OBSERVER (REVEAL ANIMATION)
  // ======================================================
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealOptions = {
    threshold: 0.15, // Trigger when 15% of element is visible
    rootMargin: "0px 0px -50px 0px", // Offset slightly from bottom
  };

  const revealOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Stop watching after animating once
      }
    });
  }, revealOptions);

  revealElements.forEach((element) => {
    revealOnScroll.observe(element);
  });

  // ======================================================
  // 4. ACTIVE NAV LINK HIGHLIGHTER
  // ======================================================
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      // Logic: If we are 1/3rd of the way into a section, make it active
      if (pageYOffset >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active-link");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active-link");
      }
    });
  });

  console.log("System v2.5.0: Loaded successfully.");
});
