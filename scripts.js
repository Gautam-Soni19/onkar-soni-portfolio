const revealElements = document.querySelectorAll(
  ".section-label, .section h2, .work-card, .service-card, .about p, .contact, .showreel-box, .gallery-img"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.15 });

revealElements.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  menuBtn.textContent = navMenu.classList.contains("open") ? "×" : "☰";
});

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    workCards.forEach((card) => {
      if (filter === "all" || card.dataset.category === filter) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});

document.querySelectorAll(".work-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--y", `${e.clientY - rect.top}px`);
  });
});

document.querySelectorAll(".magnetic").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "translate(0, 0)";
  });
});

document.addEventListener("mousemove", (e) => {
  const panel = document.querySelector(".hero-panel");
  const glow = document.querySelector(".cursor-glow");

  if (glow) {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }

  if (panel) {
    const x = (window.innerWidth / 2 - e.clientX) / 48;
    const y = (window.innerHeight / 2 - e.clientY) / 48;
    panel.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
  }
});

window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  const bg = document.querySelector(".hero-bg");

  if (nav) {
    nav.style.background =
      window.scrollY > 80 ? "rgba(3,4,3,0.97)" : "rgba(3,4,3,0.88)";
  }

  if (bg) {
    bg.style.transform = `translateY(${window.scrollY * 0.18}px) scale(1.06)`;
  }
});