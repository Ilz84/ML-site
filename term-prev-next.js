(() => {
  // Порядок словаря — совпадает с сеткой терминов на главной.
  const ORDER = [
    "classification",
    "regression",
    "clustering",
    "dimensionality-reduction",
    "labeling",
    "features",
    "overfitting",
    "generalization",
    "metrics",
    "train-test-split",
    "loss-function",
    "model",
    "agent-reward",
    "hyperparameters",
    "data-drift",
  ];

  const LABELS = {
    classification: "Классификация",
    regression: "Регрессия",
    clustering: "Кластеризация",
    "dimensionality-reduction": "Снижение размерности",
    labeling: "Разметка данных",
    features: "Признаки",
    overfitting: "Переобучение",
    generalization: "Обобщение",
    metrics: "Метрики качества",
    "train-test-split": "Разделение данных",
    "loss-function": "Функция потерь",
    model: "Модель и параметры",
    "agent-reward": "Агент, среда, награда",
    hyperparameters: "Гиперпараметры",
    "data-drift": "Дрейф данных",
  };

  function init() {
    const page = location.pathname.split("/").pop().replace(/\.html$/, "");
    const index = ORDER.indexOf(page);
    if (index === -1) return;

    const content = document.querySelector(".content");
    if (!content || content.querySelector(".prevnext-block")) return;

    const links = [];
    if (index > 0) {
      const prev = ORDER[index - 1];
      links.push(
        '<a class="nav-btn" data-transition="matrix" href="' +
          prev +
          '.html">← ' +
          LABELS[prev] +
          "</a>"
      );
    }
    if (index < ORDER.length - 1) {
      const next = ORDER[index + 1];
      links.push(
        '<a class="nav-btn" data-transition="matrix" href="' +
          next +
          '.html">' +
          LABELS[next] +
          " →</a>"
      );
    }
    if (!links.length) return;

    const block = document.createElement("div");
    block.className = "related-block prevnext-block";
    block.innerHTML = '<div class="related-links">' + links.join("") + "</div>";
    content.appendChild(block);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
