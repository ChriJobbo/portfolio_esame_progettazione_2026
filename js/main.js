(() => {
  function setFooterYear() {
    const el = document.getElementById("year");
    if (!el) return;
    el.textContent = String(new Date().getFullYear());
  }

  function setActiveNavLink() {
    const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const links = document.querySelectorAll("nav a[href]");
    for (const a of links) {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (!href) continue;
      if (href === current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    setFooterYear();
    setActiveNavLink();
  });
})();
