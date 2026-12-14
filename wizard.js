(() => {
  const PILLARS = {
    supervised: { ru: "Обучение с учителем", href: "supervised.html" },
    unsupervised: { ru: "Обучение без учителя", href: "unsupervised.html" },
    reinforcement: { ru: "Обучение с подкреплением", href: "reinforcement.html" },
    semisupervised: { ru: "Semi-supervised", href: "semisupervised.html" },
    selfsupervised: { ru: "Self-supervised", href: "selfsupervised.html" },
    colearning: { ru: "Co-learning", href: "colearning.html" },
    ensemble: { ru: "Ансамбль", href: "ensemble.html" },
    finetuning: { ru: "Fine-tuning", href: "finetuning.html" },
  };

  const TERMS = {
    classification: { ru: "Классификация", href: "classification.html" },
    regression: { ru: "Регрессия", href: "regression.html" },
    clustering: { ru: "Кластеризация", href: "clustering.html" },
    "dimensionality-reduction": { ru: "Снижение размерности", href: "dimensionality-reduction.html" },
    labeling: { ru: "Разметка данных", href: "labeling.html" },
    features: { ru: "Признаки", href: "features.html" },
    overfitting: { ru: "Переобучение", href: "overfitting.html" },
    generalization: { ru: "Обобщение", href: "generalization.html" },
    metrics: { ru: "Метрики качества", href: "metrics.html" },
    "train-test-split": { ru: "Train/Valid/Test", href: "train-test-split.html" },
    "loss-function": { ru: "Функция потерь", href: "loss-function.html" },
    model: { ru: "Модель и параметры", href: "model.html" },
    "agent-reward": { ru: "Агент, среда, награда", href: "agent-reward.html" },
    hyperparameters: { ru: "Гиперпараметры", href: "hyperparameters.html" },
    "data-drift": { ru: "Дрейф данных", href: "data-drift.html" },
  };

  const STEPS = {
    data: {
      question: "Шаг 1. Какие данные у вас есть?",
      choices: [
        {
          key: "A",
          label: "Размеченные: есть входы и правильные ответы",
          pillar: "supervised",
          terms: ["labeling", "train-test-split"],
          next: "goal",
        },
        {
          key: "B",
          label: "Данных много, меток почти нет",
          pillar: "semisupervised",
          terms: ["labeling", "clustering"],
          next: "goal",
        },
        {
          key: "C",
          label: "Данных много, меток нет совсем",
          pillar: "unsupervised",
          terms: ["clustering", "dimensionality-reduction"],
          next: "goal",
        },
        {
          key: "D",
          label: "Ответов нет, но их можно вывести из самих данных",
          pillar: "selfsupervised",
          terms: ["labeling", "model"],
          next: "goal",
        },
        {
          key: "E",
          label: "Данные появляются при взаимодействии со средой (действие → реакция)",
          pillar: "reinforcement",
          terms: ["agent-reward", "generalization"],
          next: "goal",
        },
        {
          key: "F",
          label: "Своих данных почти нет, зато есть предобученная модель",
          pillar: "finetuning",
          terms: ["hyperparameters", "overfitting"],
          next: "goal",
        },
      ],
    },
    goal: {
      question: "Шаг 2. Что модель должна выдавать?",
      choices: [
        {
          key: "A",
          label: "Категорию: спам/не спам, болезнь/здоров",
          pillars: ["supervised", "semisupervised", "selfsupervised", "finetuning"],
          terms: ["classification", "metrics"],
          recipe: "Определите тип классификации (бинарная / многоклассовая) и дисбаланс классов.",
          next: "dtype",
        },
        {
          key: "B",
          label: "Число: цену, спрос, вероятность",
          pillars: ["supervised", "semisupervised", "selfsupervised", "finetuning"],
          terms: ["regression", "loss-function"],
          recipe: "Начните с простого базлайна (линейная регрессия, дерево) и лишь затем усложняйте.",
          next: "dtype",
        },
        {
          key: "C",
          label: "Структуру: кластеры, аномалии, главные факторы",
          pillars: ["unsupervised", "semisupervised", "selfsupervised", "colearning"],
          terms: ["clustering", "dimensionality-reduction"],
          next: "dtype",
        },
        {
          key: "D",
          label: "Действия: стратегию поведения агента",
          pillars: ["reinforcement"],
          terms: ["agent-reward", "hyperparameters"],
          next: "dtype",
        },
        {
          key: "E",
          label: "Улучшенную версию уже существующей модели",
          pillars: ["finetuning", "colearning", "ensemble", "selfsupervised"],
          terms: ["hyperparameters", "overfitting"],
          next: "dtype",
        },
      ],
    },
    dtype: {
      question: "Шаг 3. С какими данными работаете?",
      choices: [
        {
          key: "A",
          label: "Таблицы: строки-объекты, колонки-признаки",
          pillars: ["supervised", "semisupervised", "unsupervised", "selfsupervised", "reinforcement", "ensemble"],
          terms: ["features", "train-test-split"],
          recipe: "Для табличных данных сильный базлайн — градиентный бустинг или логистическая регрессия.",
        },
        {
          key: "B",
          label: "Текст",
          pillars: ["supervised", "semisupervised", "selfsupervised", "finetuning", "colearning", "ensemble"],
          terms: ["generalization", "finetuning"],
          recipe: "При малом числе меток в тексте почти всегда выигрывает fine-tuning предобученной модели.",
        },
        {
          key: "C",
          label: "Изображения, аудио, видео",
          pillars: ["supervised", "semisupervised", "selfsupervised", "finetuning", "colearning", "ensemble", "reinforcement"],
          terms: ["features", "finetuning"],
          recipe: "Для изображений и аудио стандартный путь — предобученная сеть + тонкая донастройка.",
        },
        {
          key: "D",
          label: "Временной ряд",
          pillars: ["supervised", "semisupervised", "unsupervised", "selfsupervised", "finetuning", "ensemble", "reinforcement"],
          terms: ["regression", "data-drift"],
          recipe: "Валидируйте по времени без подглядывания в будущее и следите за дрейфом данных.",
        },
      ],
    },
  };

  const PILLAR_RECIPES = {
    supervised: [
      "Соберите и разметьте данные, проверьте качество меток.",
      "Разделите данные на train / valid / test.",
      "Обучите базовую модель и зафиксируйте метрику.",
      "Итерируйте: признаки → модель → гиперпараметры.",
      "Деплой, мониторинг, контроль дрейфа и переобучения.",
    ],
    unsupervised: [
      "Опишите данные признаками и нормализуйте их.",
      "Выберите меру похожести объектов (метрику расстояния).",
      "Постройте кластеры / снизьте размерность для визуализации.",
      "Интерпретируйте найденные группы с экспертом.",
      "Проверьте устойчивость структуры на новых данных.",
    ],
    reinforcement: [
      "Сформулируйте среду: состояния, действия, награду.",
      "Задайте цель — долгосрочную суммарную награду.",
      "Выберите алгоритм (Q-learning, policy gradient и др.).",
      "Обучайте агента на симуляции, а не сразу в бою.",
      "Проверьте стратегию и лишь затем переносите в реальную среду.",
    ],
    semisupervised: [
      "Разметьте небольшую Representative выборку.",
      "Обучите модель на размеченной части.",
      "Разметьте предсказаниями самые уверенные немеченые объекты.",
      "Переобучите модель на расширенной выборке.",
      "Повторяйте цикл, контролируя качество на valid.",
    ],
    selfsupervised: [
      "Придумайте задачу, где ответ известен из самих данных (пропуск, порядок, соответствие).",
      "Обучите модель решать эту псевдозадачу.",
      "Переиспользуйте полученные представления.",
      "Донастройте на небольшой размеченной выборке.",
      "Сравните с обучением «с нуля».",
    ],
    colearning: [
      "Найдите два разных представления одного объекта (например, картинка и текст).",
      "Обучите модель на первом представлении, чтобы разметить второе.",
      "Повторите в обратную сторону.",
      "Следите за ошибками: подтверждённые неверные метки усиливаются.",
      "Завершите, когда прирост качества остановился.",
    ],
    ensemble: [
      "Обучите несколько разных моделей (разные алгоритмы, признаки, подвыборки).",
      "Убедитесь, что их ошибки не полностью совпадают.",
      "Объедините предсказания: усреднение, голосование или stacking.",
      "Оцените метрику ансамбля против каждой модели по отдельности.",
      "Оставьте комбинацию, которая реально улучшает качество.",
    ],
    finetuning: [
      "Выберите предобученную модель, близкую к вашей задаче.",
      "Возьмите небольшой размеченный датасет под вашу задачу.",
      "Донастройте модель малым шагом обучения.",
      "Следите за переобучением: замораживайте слои, используйте early stopping.",
      "Сравните с работой базовой модели «из коробки».",
    ],
  };

  const state = { path: [] };

  const STORAGE_KEY = "zenml.wizard.path";

  function serializePath() {
    return state.path.map((choice, i) => ({
      step: i === 0 ? "data" : state.path[i - 1].next,
      key: choice.key,
    }));
  }

  function savePath() {
    try {
      if (!state.path.length) {
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(serializePath()));
      }
    } catch (e) {
      /* sessionStorage может быть недоступен — работаем без сохранения */
    }
  }

  function restorePath() {
    let raw;
    try {
      raw = sessionStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return;
    }
    if (!raw) return;
    let saved;
    try {
      saved = JSON.parse(raw);
    } catch (e) {
      return;
    }
    if (!Array.isArray(saved) || saved.length === 0) return;

    // Восстанавливаем строго по цепочке шагов и проверяем ветвление,
    // чтобы не поднять устаревшую/невалидную комбинацию.
    const path = [];
    let stepName = "data";
    let pillarKey = null;
    for (const entry of saved) {
      if (!entry || entry.step !== stepName) break;
      const step = STEPS[stepName];
      if (!step) break;
      const choice = step.choices.find((c) => c.key === entry.key);
      if (!choice) break;
      if (pillarKey && choice.pillars && !choice.pillars.includes(pillarKey)) break;
      path.push(choice);
      if (path.length === 1) pillarKey = choice.pillar;
      stepName = choice.next;
      if (!stepName) break;
    }
    state.path = path;
  }

  const elProgress = document.getElementById("wizard-progress");
  const elPath = document.getElementById("wizard-path");
  const elQuestion = document.getElementById("wizard-question");
  const elChoices = document.getElementById("wizard-choices");
  const elActions = document.getElementById("wizard-actions");
  const elResult = document.getElementById("wizard-result");

  function currentStep() {
    if (state.path.length === 0) return STEPS.data;
    const last = state.path[state.path.length - 1];
    return last.next ? STEPS[last.next] : null;
  }

  function chip(text) {
    const span = document.createElement("span");
    span.className = "crumb";
    span.textContent = text;
    return span;
  }

  function render() {
    savePath();
    elResult.hidden = true;
    elChoices.innerHTML = "";
    elPath.innerHTML = "";
    elQuestion.style.display = "";

    state.path.forEach((choice) => elPath.appendChild(chip(choice.label)));

    const step = currentStep();
    if (step) {
      elProgress.textContent = `шаг ${state.path.length + 1} / 3`;
      elQuestion.textContent = step.question;
      // Ветвление: на шагах 2–3 показываем только варианты, осмысленные
      // для столпа, выбранного на шаге 1.
      const chosenPillar = state.path[0] ? state.path[0].pillar : null;
      const choices = chosenPillar
        ? step.choices.filter((c) => !c.pillars || c.pillars.includes(chosenPillar))
        : step.choices;
      choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        const key = document.createElement("span");
        key.className = "choice-key";
        key.textContent = `[${choice.key}]`;
        btn.appendChild(key);
        btn.appendChild(document.createTextNode(choice.label));
        btn.addEventListener("click", () => {
          state.path.push(choice);
          render();
        });
        elChoices.appendChild(btn);
      });
      elActions.hidden = state.path.length === 0;
      if (!elActions.hidden) {
        elActions.innerHTML = "";
        const back = document.createElement("button");
        back.className = "choice-btn";
        back.textContent = "← Назад";
        back.addEventListener("click", () => {
          state.path.pop();
          render();
        });
        elActions.appendChild(back);
      }
    } else {
      renderResult();
    }
  }

  function renderResult() {
    const [dataChoice, goalChoice, dtypeChoice] = state.path;
    elProgress.textContent = "готово";
    elQuestion.style.display = "none";
    elChoices.innerHTML = "";
    elActions.hidden = false;

    const pillar = PILLARS[dataChoice.pillar];

    const seen = new Set();
    const termKeys = [];
    state.path.forEach((c) => (c.terms || []).forEach((t) => {
      if (!seen.has(t)) {
        seen.add(t);
        termKeys.push(t);
      }
    }));

    const recipe = [
      ...(PILLAR_RECIPES[dataChoice.pillar] || []),
      ...(goalChoice.recipe ? [goalChoice.recipe] : []),
      ...(dtypeChoice.recipe ? [dtypeChoice.recipe] : []),
    ];

    elResult.innerHTML = "";
    elResult.hidden = false;

    const h3 = document.createElement("h3");
    h3.textContent = "[root@zen-ml ~]$ рекомендация готова";
    elResult.appendChild(h3);

    const verdict = document.createElement("p");
    verdict.className = "verdict";
    verdict.append(document.createTextNode("Ваш случай ближе всего к столпу: "));
    const a = document.createElement("a");
    a.setAttribute("data-transition", "matrix");
    a.href = pillar.href;
    a.textContent = pillar.ru;
    verdict.appendChild(a);
    elResult.appendChild(verdict);

    const why = document.createElement("p");
    why.className = "why";
    why.textContent =
      "Потому что вы выбрали: " + state.path.map((c) => c.label).join(" · ");
    elResult.appendChild(why);

    const links = document.createElement("div");
    links.className = "result-links";
    termKeys.slice(0, 6).forEach((key) => {
      const t = TERMS[key];
      const link = document.createElement("a");
      link.className = "nav-btn";
      link.setAttribute("data-transition", "matrix");
      link.href = t.href;
      link.textContent = t.ru;
      links.appendChild(link);
    });
    elResult.appendChild(links);

    const ol = document.createElement("ol");
    ol.className = "wizard-recipe";
    recipe.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      ol.appendChild(li);
    });
    elResult.appendChild(ol);

    elActions.innerHTML = "";
    const back = document.createElement("button");
    back.className = "choice-btn";
    back.textContent = "← Пересобрать ответ";
    back.addEventListener("click", () => {
      state.path.pop();
      render();
    });
    const reset = document.createElement("button");
    reset.className = "choice-btn";
    reset.textContent = "× Заново";
    reset.addEventListener("click", () => {
      state.path.length = 0;
      render();
    });
    elActions.appendChild(back);
    elActions.appendChild(reset);

    elResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  const root = document.getElementById("wizard");
  if (root) {
    restorePath();
    render();
  }

  // Клавиши A–F выбирают соответствующий вариант текущего шага.
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable)
    ) {
      return;
    }
    const key = e.key ? e.key.toUpperCase() : "";
    if (!/^[A-F]$/.test(key)) return;
    const buttons = elChoices.querySelectorAll(".choice-btn");
    for (const btn of buttons) {
      const keyEl = btn.querySelector(".choice-key");
      if (keyEl && keyEl.textContent.trim() === `[${key}]`) {
        e.preventDefault();
        btn.click();
        return;
      }
    }
  });
})();
