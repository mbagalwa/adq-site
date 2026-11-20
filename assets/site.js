const header = document.querySelector(".site-header");
const nav = document.querySelector(".nav-links");

function updateHeader() {
  const scrolled = window.scrollY > 40;
  header.classList.toggle("is-scrolled", scrolled);
  nav.setAttribute("aria-hidden", scrolled ? "false" : "true");
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
