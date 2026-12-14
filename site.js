// Trendscope website: mobile menu, highlight the section you're reading, picture viewer, reveal on scroll.
(() => {
  const nav = document.getElementById("nav");
  const menu = document.querySelector(".menu-btn");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });

  const links = [...nav.querySelectorAll("a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  const onScroll = () => {
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const box = document.querySelector(".lightbox");
  const boxImg = box.querySelector("img");
  document.querySelectorAll(".shot").forEach((b) => b.addEventListener("click", () => {
    boxImg.src = b.dataset.full; boxImg.alt = b.querySelector("img").alt; box.hidden = false;
  }));
  const close = () => { box.hidden = true; };
  box.addEventListener("click", close);
  addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".feature-row, .card, .step, .access-step, .download-card, .video, .shot").forEach((el) => {
    if (!io) return;
    el.classList.add("reveal"); io.observe(el);
  });
})();
