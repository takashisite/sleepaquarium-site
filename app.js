document.documentElement.classList.add("js-ready");

const storageKey = "sleepaquarium-site-lang";
const langButtons = document.querySelectorAll("[data-lang-button]");
const localizedNodes = document.querySelectorAll("[data-lang]");
const revealNodes = document.querySelectorAll("[data-reveal]");
const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
const storedLang = localStorage.getItem(storageKey);
const initialLang = storedLang === "ja" || storedLang === "en" ? storedLang : "en";

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = lang === "ja"
    ? document.body.dataset.titleJa || document.title
    : document.body.dataset.titleEn || document.title;
  localizedNodes.forEach((node) => {
    node.hidden = node.dataset.lang !== lang;
  });
  langButtons.forEach((button) => {
    const active = button.dataset.langButton === lang;
    button.setAttribute("aria-pressed", active ? "true" : "false");
    button.classList.toggle("is-active", active);
  });
  menuButton?.setAttribute(
    "aria-label",
    lang === "ja" ? "メニューを開く" : "Open menu"
  );
  localStorage.setItem(storageKey, lang);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.langButton);
  });
});

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", expanded ? "false" : "true");
  nav?.classList.toggle("is-open", !expanded);
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  });
});

applyLanguage(initialLang);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}
