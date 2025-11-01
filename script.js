// ====== Navbar Hide on Scroll ======
let lastScrollY = window.scrollY;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY && window.scrollY > 80) {
    header.style.top = "-100px";
  } else {
    header.style.top = "0";
  }
  lastScrollY = window.scrollY;
});

// ====== Smooth Scroll Custom Animation ======
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;

    const start = window.scrollY;
    const end = target.offsetTop - 60; // biar ga ketutup navbar
    const duration = 800;
    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, start + (end - start) * eased);

      if (elapsed < duration) requestAnimationFrame(animation);
    }

    requestAnimationFrame(animation);
  });
});

// ====== Parallax Effect ======
const hero = document.querySelector(".hero");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  hero.style.backgroundPositionY = `${scrollY * 0.4}px`;
});

// ====== Scroll Reveal ======
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
reveals.forEach((r) => observer.observe(r));

// ====== Responsive Navbar Toggle ======
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  menuToggle.classList.toggle("active");
});
