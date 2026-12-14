(() => {
  const TERM_STEP = {
    classification: "2",
    regression: "2",
    clustering: "1",
    "dimensionality-reduction": "1",
    labeling: "1",
    features: "3",
    overfitting: "1",
    generalization: "1",
    metrics: "2",
    "train-test-split": "1",
    "loss-function": "2",
    model: "1",
    "agent-reward": "1",
    hyperparameters: "1",
    "data-drift": "3",
  };

  const STEP_HINT = {
    "1": "выбор типа данных",
    "2": "постановка цели",
    "3": "формат данных",
  };

  const PILLARS = [
    "supervised",
    "unsupervised",
    "reinforcement",
    "semisupervised",
    "selfsupervised",
    "colearning",
    "ensemble",
    "finetuning",
  ];

  function init() {
    const page = location.pathname.split("/").pop().replace(/\.html$/, "");
    if (!page || page === "index") return;

    const content = document.querySelector(".content");
    if (!content || content.querySelector(".bridge-block")) return;

    const block = document.createElement("div");
    block.className = "related-block bridge-block";

    if (TERM_STEP[page]) {
      const step = TERM_STEP[page];
      const hint = STEP_HINT[step] ? " — " + STEP_HINT[step] : "";
      block.innerHTML =
        '<p class="bridge-text">Этот термин всплывает на шаге ' +
        step +
        " алгоритма постановки задачи" +
        hint +
        ".</p>" +
        '<div class="related-links"><a class="nav-btn" data-transition="matrix" href="index.html#wizard">→ пройти визард</a></div>';
    } else if (PILLARS.includes(page)) {
      block.innerHTML =
        '<p class="bridge-text">Не уверены, какой столп ваш? Алгоритм постановки задачи подберёт его за три шага.</p>' +
        '<div class="related-links"><a class="nav-btn" data-transition="matrix" href="index.html#wizard">→ запустить алгоритм</a></div>';
    } else {
      return;
    }

    content.appendChild(block);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
