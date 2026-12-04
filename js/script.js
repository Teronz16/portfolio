// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu
const burger = document.querySelector(".burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// Navbar shadow on scroll
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10));

// Highlight active menu link
const links = [...menu.querySelectorAll("a:not(.nav-cta)")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
links.forEach(l => {
  const s = document.querySelector(l.getAttribute("href"));
  if (s) spy.observe(s);
});

// Reveal on scroll
const reveal = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));

// Contact form -> opens email app
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const msg = document.getElementById("msg").value.trim();
  const subject = encodeURIComponent("Portfolio inquiry from " + name);
  const body = encodeURIComponent(msg + "\n\n- " + name);
  window.location.href = "mailto:tonzterona@gmail.com?subject=" + subject + "&body=" + body;
});
