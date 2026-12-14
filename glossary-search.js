(() => {
  const input = document.getElementById("glossary-filter");
  const grid = document.querySelector(".terms-grid");
  const empty = document.getElementById("glossary-empty");
  if (!input || !grid) return;

  const cards = Array.from(grid.querySelectorAll(".term-card"));

  function apply() {
    const query = input.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const matches = !query || card.textContent.toLowerCase().includes(query);
      card.style.display = matches ? "" : "none";
      if (matches) visible += 1;
    });

    if (empty) empty.hidden = visible !== 0;
  }

  input.addEventListener("input", apply);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      apply();
    }
  });

  apply();
})();
