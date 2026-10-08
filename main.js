/* ============================================================
   main.js — Minimal, readable JS
   Sections: Smooth scroll, Contact form, Active nav link
   ============================================================ */

// ── CONTACT FORM: simple submit feedback ──
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message was sent 💖");
    form.reset();
  });
}

// ── ACTIVE NAV LINK on scroll (highlight current section) ──
const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("section[id]");

function setActiveLink() {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.style.color = "";           // reset
    if (link.getAttribute("href") === `#${current}`) {
      link.style.color = "var(--pink-500)"; // highlight active
    }
  });
}

window.addEventListener("scroll", setActiveLink, { passive: true });
