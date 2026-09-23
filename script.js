
document.getElementById("year").textContent = new Date().getFullYear();

const button = document.querySelector(".menu-btn");
const links = document.querySelector(".nav-links");

button.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  button.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    links.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
  });
});

// Scroll reveal
const revealItems = document.querySelectorAll(".reveal, .reveal-card");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 6, 5) * 70}ms`;
  observer.observe(el);
});

// Animated scroll progress
const progress = document.querySelector(".scroll-progress");
function updateProgress(){
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = `${pct}%`;
}
window.addEventListener("scroll", updateProgress, { passive:true });
updateProgress();

// Soft cursor glow
const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// Rotating typed role
const roles = [
  "LLM Evaluation",
  "AI Quality Control",
  "Chemistry Content Validation",
  "LaTeX Review",
  "Scientific QA"
];
const roleEl = document.getElementById("typed-role");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole(){
  const word = roles[roleIndex];
  if (!deleting){
    charIndex++;
    roleEl.textContent = word.slice(0, charIndex);
    if (charIndex === word.length){
      deleting = true;
      setTimeout(typeRole, 1200);
      return;
    }
  } else {
    charIndex--;
    roleEl.textContent = word.slice(0, charIndex);
    if (charIndex === 0){
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 45 : 75);
}
typeRole();

// Subtle 3D tilt on cards
document.querySelectorAll(".skill-card, .project-card, .spotlight-card").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*5).toFixed(2)}deg)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});
