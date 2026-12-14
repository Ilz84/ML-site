(() => {
  const section = document.querySelector(".learning-path");
  if (!section) return;

  const STORAGE_KEY = "zenml.learning.done";
  const toggles = Array.from(section.querySelectorAll(".learning-toggle"));
  const reset = section.querySelector(".learning-reset");

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) {
      return new Set();
    }
  }

  function save(done) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(done)));
    } catch (e) {
      /* localStorage недоступен — прогресс живёт только на сессии */
    }
  }

  let done = load();

  function paint() {
    toggles.forEach((btn) => {
      const step = btn.getAttribute("data-step");
      const isDone = done.has(step);
      btn.setAttribute("aria-pressed", String(isDone));
      btn.textContent = isDone ? "✓ пройдено" : "отметить пройденным";
      const li = btn.closest(".learning-step");
      if (li) li.classList.toggle("done", isDone);
    });
  }

  toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = btn.getAttribute("data-step");
      if (done.has(step)) done.delete(step);
      else done.add(step);
      save(done);
      paint();
    });
  });

  if (reset) {
    reset.addEventListener("click", () => {
      done = new Set();
      save(done);
      paint();
    });
  }

  paint();
})();
