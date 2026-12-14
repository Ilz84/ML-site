(() => {
  const PILLARS = [
    ["supervised.html", "С учителем"],
    ["unsupervised.html", "Без учителя"],
    ["reinforcement.html", "С подкреплением"],
    ["semisupervised.html", "Semi-supervised"],
    ["selfsupervised.html", "Self-supervised"],
    ["colearning.html", "Co-learning"],
    ["ensemble.html", "Ансамбль"],
    ["finetuning.html", "Fine-tuning"],
  ];

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentPageName() {
    const title = (document.title || "").replace(/^Термин:\s*/, "").trim();
    return title || "…";
  }

  function init() {
    // На главной всё нужное уже есть — не дублируем навигацию.
    const page = location.pathname.split("/").pop() || "index.html";
    if (page === "index.html" || page === "") return;

    const container = document.querySelector(".container");
    if (!container || container.querySelector(".site-chrome")) return;

    const crumbs = document.createElement("nav");
    crumbs.className = "site-chrome breadcrumbs";
    crumbs.setAttribute("aria-label", "Хлебные крошки");
    crumbs.innerHTML =
      '<a data-transition="matrix" href="index.html">Главная</a>' +
      '<span class="sep">/</span>' +
      '<span class="current">' + escapeHtml(currentPageName()) + "</span>";

    const nav = document.createElement("nav");
    nav.className = "site-chrome site-nav";
    nav.setAttribute("aria-label", "Навигация по сайту");
    nav.innerHTML =
      PILLARS.map(
        ([href, label]) =>
          '<a class="nav-btn" data-transition="matrix" href="' +
          href +
          '">' +
          label +
          "</a>"
      ).join("") +
      '<a class="nav-btn site-nav-wizard" data-transition="matrix" href="index.html#wizard">Визард</a>';

    const header = container.querySelector("header");
    if (header) container.insertBefore(crumbs, header);
    else container.insertBefore(crumbs, container.firstChild);

    if (header && header.nextSibling) {
      container.insertBefore(nav, header.nextSibling);
    } else {
      container.appendChild(nav);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
