(() => {
  // Статический индекс: 15 терминов и 8 столпов со всеми вариантами
  // именований (RU / EN) и ссылками на все места, где они встречаются.
  const INDEX = [
  {
    "id": "classification",
    "title": "Классификация",
    "kind": "term",
    "variants": [
      "Классификация",
      "Классифицирование",
      "Классификатор",
      "Задача распознавания категорий",
      "Предсказание категории",
      "Classification",
      "Class prediction",
      "Categorization"
    ],
    "places": [
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Задача предсказания категории объекта."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Классификация спама/фрода"
      },
      {
        "href": "semisupervised.html",
        "label": "Столп «Semi-supervised»",
        "kind": "pillar",
        "note": "Классификация изображений при дефиците разметки"
      },
      {
        "href": "ensemble.html",
        "label": "Столп «Ансамбль»",
        "kind": "pillar",
        "note": "Random Forest в классификации"
      },
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "…спрос на товар, температуру завтра. В отличие от классификации, ответ не категория, а величина на непрерывной шкале."
      },
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Частый сценарий: снизить размерность → затем кластеризация или классификация."
      },
      {
        "href": "labeling.html",
        "label": "Термин «Разметка данных»",
        "kind": "term",
        "note": "Классификация"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "…accuracy, precision, recall, F1, ROC-AUC для классификации; MAE, RMSE, R² для регрессии. Выбор метрики равен выбору определения «хорошо» —…"
      },
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Классика: MSE/MAE для регрессии, cross-entropy для классификации."
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "Разметка + предсказание: классификация и регрессия."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "classification"
      }
    ]
  },
  {
    "id": "regression",
    "title": "Регрессия",
    "kind": "term",
    "variants": [
      "Регрессия",
      "Регрессионный анализ",
      "Регрессор",
      "Линейная регрессия",
      "Задача предсказания числа",
      "Задача предсказания величины",
      "Regression",
      "Curve fitting",
      "Value estimation"
    ],
    "places": [
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "Задача предсказания непрерывного числа."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Прогноз продаж/цен (регрессия)"
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Регрессия"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "…F1, ROC-AUC для классификации; MAE, RMSE, R² для регрессии. Выбор метрики равен выбору определения «хорошо» — без него постановка задачи…"
      },
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Классика: MSE/MAE для регрессии, cross-entropy для классификации."
      },
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Регрессия"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "Разметка + предсказание: классификация и регрессия."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "regression"
      }
    ]
  },
  {
    "id": "clustering",
    "title": "Кластеризация",
    "kind": "term",
    "variants": [
      "Кластеризация",
      "Кластерный анализ",
      "Кластер",
      "Автоматическая группировка",
      "Сегментация",
      "Clustering",
      "Segmentation",
      "Unsupervised grouping",
      "K-means",
      "DBSCAN"
    ],
    "places": [
      {
        "href": "clustering.html",
        "label": "Термин «Кластеризация»",
        "kind": "term",
        "note": "Группировка объектов без готовых ответов."
      },
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Модель сама выявляет закономерности: кластеры, факторы, аномалии, представления."
      },
      {
        "href": "semisupervised.html",
        "label": "Столп «Semi-supervised»",
        "kind": "pillar",
        "note": "Кластеризация"
      },
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Частый сценарий: снизить размерность → затем кластеризация или классификация."
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "Структура в данных без меток: кластеры и факторы."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "clustering"
      }
    ]
  },
  {
    "id": "dimensionality-reduction",
    "title": "Снижение размерности",
    "kind": "term",
    "variants": [
      "Снижение размерности",
      "Понижение размерности",
      "Сжатие признакового пространства",
      "Dimensionality reduction",
      "Feature projection",
      "PCA",
      "UMAP",
      "t-SNE"
    ],
    "places": [
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Много признаков — мало важных направлений."
      },
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Снижение размерности (PCA/UMAP)"
      },
      {
        "href": "clustering.html",
        "label": "Термин «Кластеризация»",
        "kind": "term",
        "note": "Снижение размерности"
      },
      {
        "href": "features.html",
        "label": "Термин «Признаки»",
        "kind": "term",
        "note": "Снижение размерности"
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "dimensionality reduction"
      }
    ]
  },
  {
    "id": "labeling",
    "title": "Разметка данных",
    "kind": "term",
    "variants": [
      "Разметка данных",
      "Разметка",
      "Размеченные данные",
      "Аннотирование данных",
      "Аннотирование",
      "Data labeling",
      "Labeling",
      "Annotation",
      "Ground truth",
      "Gold labels",
      "Метка",
      "Метки",
      "Меток",
      "Псевдоразметка",
      "Псевдометки",
      "Label",
      "Labels",
      "Labeled",
      "Unlabeled"
    ],
    "places": [
      {
        "href": "labeling.html",
        "label": "Термин «Разметка данных»",
        "kind": "term",
        "note": "Правильные ответы, на которых учится модель."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Это подход, где у каждого объекта есть метка/цель, и модель минимизирует ошибку предсказания."
      },
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Поиск структуры в данных без целевых меток."
      },
      {
        "href": "semisupervised.html",
        "label": "Столп «Semi-supervised»",
        "kind": "pillar",
        "note": "Мало размеченных данных + много неразмеченных."
      },
      {
        "href": "selfsupervised.html",
        "label": "Столп «Self-supervised»",
        "kind": "pillar",
        "note": "Метки генерируются из структуры самих данных."
      },
      {
        "href": "colearning.html",
        "label": "Столп «Co-learning»",
        "kind": "pillar",
        "note": "Робастность к шумной разметке"
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Виды: бинарная (2 класса), многоклассовая (1 из N), multilabel (несколько меток сразу)."
      },
      {
        "href": "clustering.html",
        "label": "Термин «Кластеризация»",
        "kind": "term",
        "note": "Кластеризация — это поиск групп в данных без меток: модель сама решает, какие объекты похожи и объединяет их в кластеры. Пример: сегментация…"
      },
      {
        "href": "features.html",
        "label": "Термин «Признаки»",
        "kind": "term",
        "note": "— описание без меток"
      },
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "— подгонка под метки"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "Разметка + предсказание: классификация и регрессия."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "data labeling"
      }
    ]
  },
  {
    "id": "features",
    "title": "Признаки",
    "kind": "term",
    "variants": [
      "Признак",
      "Признаки",
      "Признаковое описание",
      "Признаковое пространство",
      "Фактор",
      "Факторы",
      "Переменная",
      "Feature",
      "Features",
      "Variable",
      "Feature engineering",
      "Feature extraction"
    ],
    "places": [
      {
        "href": "features.html",
        "label": "Термин «Признаки»",
        "kind": "term",
        "note": "То, что модель видит вместо сырого мира."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Медицинская диагностика по признакам"
      },
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Модель сама выявляет закономерности: кластеры, факторы, аномалии, представления."
      },
      {
        "href": "colearning.html",
        "label": "Столп «Co-learning»",
        "kind": "pillar",
        "note": "Признаки"
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "…здоровье, кошка или собака. Модель смотрит на признаки объекта и выдаёт категорию (часто вместе с вероятностью)."
      },
      {
        "href": "clustering.html",
        "label": "Термин «Кластеризация»",
        "kind": "term",
        "note": "Результат зависит от меры похожести и масштабирования признаков."
      },
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Много признаков — мало важных направлений."
      },
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "…— это настраиваемая функция: на вход получает признаки, на выходе даёт предсказание. Параметры — внутренние «ручки» модели (веса), которые…"
      },
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Виды: меняются признаки (covariate shift), меняется связь признаков с целью (concept drift)."
      },
      {
        "href": "index.html#learning-path",
        "label": "Главная: Порядок изучения",
        "kind": "section",
        "note": "Модель, функция потерь, признаки — базовые кирпичи."
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "Структура в данных без меток: кластеры и факторы."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "сжать признаки до главных"
      }
    ]
  },
  {
    "id": "overfitting",
    "title": "Переобучение",
    "kind": "term",
    "variants": [
      "Переобучение",
      "Переподгонка",
      "Чрезмерная подгонка",
      "Переобучаться",
      "Overfitting",
      "Overtraining",
      "Underfitting",
      "Недообучение"
    ],
    "places": [
      {
        "href": "overfitting.html",
        "label": "Термин «Переобучение»",
        "kind": "term",
        "note": "Модель выучила шум вместо закономерности."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Риск переобучения"
      },
      {
        "href": "finetuning.html",
        "label": "Столп «Fine-tuning»",
        "kind": "pillar",
        "note": "Риск overfit на малых данных"
      },
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "Разрыв «train vs test» — прямая мера переобучения."
      },
      {
        "href": "train-test-split.html",
        "label": "Термин «Разделение данных»",
        "kind": "term",
        "note": "— контроль переобучения"
      },
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "Сложность модели подбирается под объём данных: большая модель на малых данных = переобучение."
      },
      {
        "href": "hyperparameters.html",
        "label": "Термин «Гиперпараметры»",
        "kind": "term",
        "note": "Гиперпараметры, подобранные под valid, тоже переобучаются — потому и нужен test."
      },
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Защита: мониторинг, переобучение по расписанию, запасной вариант (fallback)."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "overfitting"
      }
    ]
  },
  {
    "id": "generalization",
    "title": "Обобщение",
    "kind": "term",
    "variants": [
      "Обобщение",
      "Обобщающая способность",
      "Способность к переносу знаний",
      "Перенос знаний",
      "Обобщать",
      "Generalization",
      "Out-of-sample performance",
      "Out-of-sample"
    ],
    "places": [
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "Смысл всего ML: работать на невиданных данных."
      },
      {
        "href": "reinforcement.html",
        "label": "Столп «Обучение с подкреплением»",
        "kind": "pillar",
        "note": "Обобщение"
      },
      {
        "href": "colearning.html",
        "label": "Столп «Co-learning»",
        "kind": "pillar",
        "note": "Модели обучаются вместе, обмениваются сигналами и улучшают устойчивость/обобщение."
      },
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Обобщение"
      },
      {
        "href": "overfitting.html",
        "label": "Термин «Переобучение»",
        "kind": "term",
        "note": "Обобщение"
      },
      {
        "href": "agent-reward.html",
        "label": "Термин «Агент, среда, награда»",
        "kind": "term",
        "note": "Обобщение"
      },
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Обобщение"
      },
      {
        "href": "index.html",
        "label": "Главная: вступление",
        "kind": "section",
        "note": "Смысл всего процесса — обобщение: модель должна работать на данных, которых никогда не видела."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "generalization"
      }
    ]
  },
  {
    "id": "metrics",
    "title": "Метрики качества",
    "kind": "term",
    "variants": [
      "Метрики качества",
      "Метрика качества",
      "Метрики оценки",
      "Показатели качества модели",
      "Метрика",
      "Метрики",
      "Evaluation metrics",
      "Quality metrics",
      "Performance measures",
      "Accuracy",
      "Precision",
      "Recall",
      "F1",
      "ROC-AUC",
      "MAE",
      "RMSE"
    ],
    "places": [
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "Чем измеряем «насколько модель ошибается»."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Понятные метрики качества"
      },
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Чувствительность к масштабированию и метрике похожести"
      },
      {
        "href": "ensemble.html",
        "label": "Столп «Ансамбль»",
        "kind": "pillar",
        "note": "Оценить прирост по метрикам и latency"
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Дисбаланс классов — главная ловушка: accuracy обманывает, смотрите precision/recall."
      },
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "Типичные метрики: MAE, RMSE, R² — выбор зависит от цены больших ошибок."
      },
      {
        "href": "labeling.html",
        "label": "Термин «Разметка данных»",
        "kind": "term",
        "note": "Метрики качества"
      },
      {
        "href": "features.html",
        "label": "Термин «Признаки»",
        "kind": "term",
        "note": "Утечка данных (data leakage) — признак, содержащий ответ, делает метрики лживыми."
      },
      {
        "href": "overfitting.html",
        "label": "Термин «Переобучение»",
        "kind": "term",
        "note": "Симптом: метрика на train растёт, на valid — падает."
      },
      {
        "href": "train-test-split.html",
        "label": "Термин «Разделение данных»",
        "kind": "term",
        "note": "Если test «утёк» в обучение — метрики красивые, модель бесполезна."
      },
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Классика: MSE/MAE для регрессии, cross-entropy для классификации."
      },
      {
        "href": "agent-reward.html",
        "label": "Термин «Агент, среда, награда»",
        "kind": "term",
        "note": "Метрики качества"
      },
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Симптомы: тихое падение метрик, рост жалоб, «странное» распределение входов."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "evaluation metrics"
      }
    ]
  },
  {
    "id": "train-test-split",
    "title": "Разделение данных",
    "kind": "term",
    "variants": [
      "Разделение данных",
      "Разделение выборки",
      "Отложенная выборка",
      "Обучающая выборка",
      "Валидационная выборка",
      "Тестовая выборка",
      "Обучающая часть",
      "Валидационная часть",
      "Тестовая часть",
      "Разбиение данных",
      "Разбиение выборки",
      "Train / Valid / Test",
      "Train / Validation / Test",
      "Train / Valid / Test split",
      "Train / Validation / Test split",
      "Train",
      "Valid",
      "Validation",
      "Test",
      "Тест",
      "Holdout",
      "Cross-validation",
      "Кросс-валидация"
    ],
    "places": [
      {
        "href": "train-test-split.html",
        "label": "Термин «Разделение данных»",
        "kind": "term",
        "note": "Train / Valid / Test — три выборки, три роли."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Разделение на train/valid/test"
      },
      {
        "href": "ensemble.html",
        "label": "Столп «Ансамбль»",
        "kind": "pillar",
        "note": "Разделение данных"
      },
      {
        "href": "finetuning.html",
        "label": "Столп «Fine-tuning»",
        "kind": "pillar",
        "note": "Разделение данных"
      },
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Метод подбирается на train и применяется одинаково к train и test."
      },
      {
        "href": "labeling.html",
        "label": "Термин «Разметка данных»",
        "kind": "term",
        "note": "Разделение данных"
      },
      {
        "href": "overfitting.html",
        "label": "Термин «Переобучение»",
        "kind": "term",
        "note": "…когда модель слишком проста даже для train."
      },
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "…главная цель всего машинного обучения: запомнить обучающую выборку может и таблица, а вот правильно ответить на новый вопрос — только…"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "Метрика считается на valid/test, но никогда — на train."
      },
      {
        "href": "hyperparameters.html",
        "label": "Термин «Гиперпараметры»",
        "kind": "term",
        "note": "Подбор идёт по valid-выборке; test остаётся чистым до финала."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "train / valid / test"
      }
    ]
  },
  {
    "id": "loss-function",
    "title": "Функция потерь",
    "kind": "term",
    "variants": [
      "Функция потерь",
      "Функция ошибки",
      "Критерий качества обучения",
      "Потери",
      "Loss function",
      "Loss",
      "Cost function",
      "Objective function"
    ],
    "places": [
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Формула ошибки, которую модель минимизирует."
      },
      {
        "href": "selfsupervised.html",
        "label": "Столп «Self-supervised»",
        "kind": "pillar",
        "note": "Функция потерь"
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Функция потерь"
      },
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "Функция потерь"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "Функция потерь"
      },
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "…в процессе обучения. Модель + параметры + функция потерь + данные = полный комплект любого ML-эксперимента."
      },
      {
        "href": "index.html#learning-path",
        "label": "Главная: Порядок изучения",
        "kind": "section",
        "note": "Модель, функция потерь, признаки — базовые кирпичи."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "loss function"
      }
    ]
  },
  {
    "id": "model",
    "title": "Модель и параметры",
    "kind": "term",
    "variants": [
      "Модель",
      "Машинная модель",
      "Параметры",
      "Веса модели",
      "Веса",
      "Model",
      "Parameters",
      "Weights"
    ],
    "places": [
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "Настраиваемая машина превращения данных в ответы."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Модель учится на размеченных примерах: вход → правильный ответ."
      },
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Модель сама выявляет закономерности: кластеры, факторы, аномалии, представления."
      },
      {
        "href": "reinforcement.html",
        "label": "Столп «Обучение с подкреплением»",
        "kind": "pillar",
        "note": "Модель и параметры"
      },
      {
        "href": "semisupervised.html",
        "label": "Столп «Semi-supervised»",
        "kind": "pillar",
        "note": "Требует уверенной модели-разметчика"
      },
      {
        "href": "selfsupervised.html",
        "label": "Столп «Self-supervised»",
        "kind": "pillar",
        "note": "Модель решает вспомогательные задачи (pretext tasks), чтобы выучить полезные представления."
      },
      {
        "href": "colearning.html",
        "label": "Столп «Co-learning»",
        "kind": "pillar",
        "note": "Совместное обучение нескольких моделей/взглядов на данные."
      },
      {
        "href": "ensemble.html",
        "label": "Столп «Ансамбль»",
        "kind": "pillar",
        "note": "Комбинирование нескольких моделей в один сильный предиктор."
      },
      {
        "href": "finetuning.html",
        "label": "Столп «Fine-tuning»",
        "kind": "pillar",
        "note": "Тонкая настройка предобученной модели под конкретную задачу."
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Классификация — это задача, где модель должна отнести объект к одной из заранее известных категорий: спам или не спам, болезнь или здоровье,…"
      },
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "Регрессия — это задача, где модель предсказывает число: цену квартиры, спрос на товар, температуру завтра. В отличие от классификации, ответ…"
      },
      {
        "href": "clustering.html",
        "label": "Термин «Кластеризация»",
        "kind": "term",
        "note": "…— это поиск групп в данных без меток: модель сама решает, какие объекты похожи и объединяет их в кластеры. Пример: сегментация клиентов по…"
      },
      {
        "href": "labeling.html",
        "label": "Термин «Разметка данных»",
        "kind": "term",
        "note": "Правильные ответы, на которых учится модель."
      },
      {
        "href": "features.html",
        "label": "Термин «Признаки»",
        "kind": "term",
        "note": "То, что модель видит вместо сырого мира."
      },
      {
        "href": "overfitting.html",
        "label": "Термин «Переобучение»",
        "kind": "term",
        "note": "Модель выучила шум вместо закономерности."
      },
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "Обобщение — это способность модели работать на данных, которых она никогда не видела. Это главная цель всего машинного обучения: запомнить…"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "Чем измеряем «насколько модель ошибается»."
      },
      {
        "href": "train-test-split.html",
        "label": "Термин «Разделение данных»",
        "kind": "term",
        "note": "Данные разделяют на три части: train — на ней модель учится; valid — на ней подбираются модели и гиперпараметры; test — финальная проверка…"
      },
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Формула ошибки, которую модель минимизирует."
      },
      {
        "href": "agent-reward.html",
        "label": "Термин «Агент, среда, награда»",
        "kind": "term",
        "note": "Агент — тот, кто принимает решения (модель). Среда — мир, в котором он действует, и который отвечает на действия. Награда — числовой сигнал…"
      },
      {
        "href": "hyperparameters.html",
        "label": "Термин «Гиперпараметры»",
        "kind": "term",
        "note": "Ручки, которые крутит человек, а не модель."
      },
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Мир меняется — модель устаревает."
      },
      {
        "href": "index.html",
        "label": "Главная: вступление",
        "kind": "section",
        "note": "Есть данные. Есть модель (набор настраиваемых параметров). Есть способ измерить, насколько модель ошибается. Имеем процесс подгонки…"
      },
      {
        "href": "index.html#ml-engine",
        "label": "Главная: Двигатель ML",
        "kind": "section",
        "note": "Двигатель ML: данные → модель → ошибка → подгонка"
      },
      {
        "href": "index.html#learning-path",
        "label": "Главная: Порядок изучения",
        "kind": "section",
        "note": "Модель, функция потерь, признаки — базовые кирпичи."
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "Модели или представления учатся совместно."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "признаки, по которым учится модель"
      }
    ]
  },
  {
    "id": "agent-reward",
    "title": "Агент, среда, награда",
    "kind": "term",
    "variants": [
      "Агент, среда, награда",
      "Агент",
      "Среда",
      "Награда",
      "Стратегия",
      "Политика поведения",
      "Политика",
      "Agent",
      "Environment",
      "Reward",
      "Policy",
      "Action",
      "State",
      "Действие",
      "Состояние"
    ],
    "places": [
      {
        "href": "agent-reward.html",
        "label": "Термин «Агент, среда, награда»",
        "kind": "term",
        "note": "Тройка, на которой держится обучение с подкреплением."
      },
      {
        "href": "reinforcement.html",
        "label": "Столп «Обучение с подкреплением»",
        "kind": "pillar",
        "note": "Агент учится действовать через награды и штрафы."
      },
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "— агент в новых состояниях"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "— метрика награды"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "Агент, среда, награда, стратегия."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "agent / environment / reward"
      }
    ]
  },
  {
    "id": "hyperparameters",
    "title": "Гиперпараметры",
    "kind": "term",
    "variants": [
      "Гиперпараметры",
      "Настройки обучения",
      "Параметры алгоритма",
      "Тюнинг",
      "Hyperparameters",
      "Grid search",
      "Random search",
      "Hyperparameter tuning",
      "Bayesian optimization",
      "Learning rate",
      "Скорость обучения"
    ],
    "places": [
      {
        "href": "hyperparameters.html",
        "label": "Термин «Гиперпараметры»",
        "kind": "term",
        "note": "Ручки, которые крутит человек, а не модель."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Оценка метрик и тюнинг"
      },
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Подбор гиперпараметров"
      },
      {
        "href": "ensemble.html",
        "label": "Столп «Ансамбль»",
        "kind": "pillar",
        "note": "Гиперпараметры"
      },
      {
        "href": "finetuning.html",
        "label": "Столп «Fine-tuning»",
        "kind": "pillar",
        "note": "Обучить с малым learning rate"
      },
      {
        "href": "train-test-split.html",
        "label": "Термин «Разделение данных»",
        "kind": "term",
        "note": "…учится; valid — на ней подбираются модели и гиперпараметры; test — финальная проверка «вслепую», которую открывают последним. Нарушение…"
      },
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Сложные ландшафты потерь → нужны продуманные оптимизаторы и learning rate."
      },
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "Не путайте параметры (учатся сами) и гиперпараметры (задаёт человек)."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "hyperparameters"
      }
    ]
  },
  {
    "id": "data-drift",
    "title": "Дрейф данных",
    "kind": "term",
    "variants": [
      "Дрейф данных",
      "Дрейф",
      "Смещение распределения",
      "Дрейф концепта",
      "Сдвиг данных",
      "Data drift",
      "Distribution shift",
      "Concept drift",
      "Covariate shift"
    ],
    "places": [
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Мир меняется — модель устаревает."
      },
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Плохая работа при сдвиге данных"
      },
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "Дрейф данных"
      },
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "Дрейф данных со временем убивает обобщение — мониторьте прод."
      },
      {
        "href": "index.html#glossary",
        "label": "Главная: Словарь терминов",
        "kind": "section",
        "note": "data drift"
      }
    ]
  },
  {
    "id": "supervised",
    "title": "Обучение с учителем",
    "kind": "pillar",
    "variants": [
      "Обучение с учителем",
      "Обучение по размеченным данным",
      "Обучение на размеченных данных",
      "Supervised learning",
      "Supervised",
      "Labelled learning",
      "Learning from labeled data"
    ],
    "places": [
      {
        "href": "supervised.html",
        "label": "Столп «Обучение с учителем»",
        "kind": "pillar",
        "note": "Модель учится на размеченных примерах: вход → правильный ответ."
      },
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Помогает понять данные до постановки supervised-задачи"
      },
      {
        "href": "semisupervised.html",
        "label": "Столп «Semi-supervised»",
        "kind": "pillar",
        "note": "Комбинирует supervised и unsupervised подходы для повышения качества при нехватке меток."
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "labeling.html",
        "label": "Термин «Разметка данных»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "features.html",
        "label": "Термин «Признаки»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "overfitting.html",
        "label": "Термин «Переобучение»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "train-test-split.html",
        "label": "Термин «Разделение данных»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "hyperparameters.html",
        "label": "Термин «Гиперпараметры»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Обучение с учителем"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "1. Обучение с учителем"
      }
    ]
  },
  {
    "id": "unsupervised",
    "title": "Обучение без учителя",
    "kind": "pillar",
    "variants": [
      "Обучение без учителя",
      "Неразмеченное обучение",
      "Unsupervised learning",
      "Unsupervised",
      "Learning from unlabeled data"
    ],
    "places": [
      {
        "href": "unsupervised.html",
        "label": "Столп «Обучение без учителя»",
        "kind": "pillar",
        "note": "Поиск структуры в данных без целевых меток."
      },
      {
        "href": "semisupervised.html",
        "label": "Столп «Semi-supervised»",
        "kind": "pillar",
        "note": "Комбинирует supervised и unsupervised подходы для повышения качества при нехватке меток."
      },
      {
        "href": "clustering.html",
        "label": "Термин «Кластеризация»",
        "kind": "term",
        "note": "Segmentation / Unsupervised grouping"
      },
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Обучение без учителя"
      },
      {
        "href": "features.html",
        "label": "Термин «Признаки»",
        "kind": "term",
        "note": "Обучение без учителя"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "2. Обучение без учителя"
      }
    ]
  },
  {
    "id": "reinforcement",
    "title": "Обучение с подкреплением",
    "kind": "pillar",
    "variants": [
      "Обучение с подкреплением",
      "Обучение через награду",
      "Reinforcement Learning",
      "Reinforcement learning",
      "RL",
      "Reward-driven learning"
    ],
    "places": [
      {
        "href": "reinforcement.html",
        "label": "Столп «Обучение с подкреплением»",
        "kind": "pillar",
        "note": "Агент учится действовать через награды и штрафы."
      },
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "Обучение с подкреплением"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "Обучение с подкреплением"
      },
      {
        "href": "agent-reward.html",
        "label": "Термин «Агент, среда, награда»",
        "kind": "term",
        "note": "Тройка, на которой держится обучение с подкреплением."
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "3. Обучение с подкреплением"
      }
    ]
  },
  {
    "id": "semisupervised",
    "title": "Semi-supervised",
    "kind": "pillar",
    "variants": [
      "Semi-supervised",
      "Semi supervised",
      "Semi-supervised learning",
      "Semi supervised learning",
      "Полу-контролируемое обучение",
      "Частично контролируемое обучение",
      "Обучение с частичным самообучением",
      "Learning with few labels"
    ],
    "places": [
      {
        "href": "semisupervised.html",
        "label": "Столп «Semi-supervised»",
        "kind": "pillar",
        "note": "Мало размеченных данных + много неразмеченных."
      },
      {
        "href": "clustering.html",
        "label": "Термин «Кластеризация»",
        "kind": "term",
        "note": "Semi-supervised"
      },
      {
        "href": "labeling.html",
        "label": "Термин «Разметка данных»",
        "kind": "term",
        "note": "Semi-supervised"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "4. Semi-supervised"
      }
    ]
  },
  {
    "id": "selfsupervised",
    "title": "Self-supervised",
    "kind": "pillar",
    "variants": [
      "Self-supervised",
      "Self supervised",
      "Self-supervised learning",
      "Self supervised learning",
      "Самоконтролируемое обучение",
      "Самонаблюдаемое обучение",
      "Representation pretraining",
      "SSL"
    ],
    "places": [
      {
        "href": "selfsupervised.html",
        "label": "Столп «Self-supervised»",
        "kind": "pillar",
        "note": "Метки генерируются из структуры самих данных."
      },
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Self-supervised"
      },
      {
        "href": "labeling.html",
        "label": "Термин «Разметка данных»",
        "kind": "term",
        "note": "Self-supervised"
      },
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Self-supervised"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "5. Self-supervised"
      }
    ]
  },
  {
    "id": "colearning",
    "title": "Co-learning",
    "kind": "pillar",
    "variants": [
      "Co-learning",
      "Co learning",
      "Совместное обучение",
      "Ко-обучение",
      "Кооперативное обучение",
      "Co-training",
      "Co training"
    ],
    "places": [
      {
        "href": "colearning.html",
        "label": "Столп «Co-learning»",
        "kind": "pillar",
        "note": "Совместное обучение нескольких моделей/взглядов на данные."
      },
      {
        "href": "clustering.html",
        "label": "Термин «Кластеризация»",
        "kind": "term",
        "note": "Co-learning"
      },
      {
        "href": "dimensionality-reduction.html",
        "label": "Термин «Снижение размерности»",
        "kind": "term",
        "note": "Co-learning"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "6. Co-learning"
      }
    ]
  },
  {
    "id": "ensemble",
    "title": "Ансамбль",
    "kind": "pillar",
    "variants": [
      "Ансамбль",
      "Ансамбли",
      "Ансамблевое обучение",
      "Комитет моделей",
      "Ensemble learning",
      "Ensemble",
      "Model aggregation"
    ],
    "places": [
      {
        "href": "ensemble.html",
        "label": "Столп «Ансамбль»",
        "kind": "pillar",
        "note": "Комбинирование нескольких моделей в один сильный предиктор."
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Ансамбль"
      },
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "Ансамбль"
      },
      {
        "href": "features.html",
        "label": "Термин «Признаки»",
        "kind": "term",
        "note": "Ансамбль"
      },
      {
        "href": "overfitting.html",
        "label": "Термин «Переобучение»",
        "kind": "term",
        "note": "Ансамбль"
      },
      {
        "href": "metrics.html",
        "label": "Термин «Метрики качества»",
        "kind": "term",
        "note": "Ансамбль"
      },
      {
        "href": "train-test-split.html",
        "label": "Термин «Разделение данных»",
        "kind": "term",
        "note": "Ансамбль"
      },
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "Ансамбль"
      },
      {
        "href": "hyperparameters.html",
        "label": "Термин «Гиперпараметры»",
        "kind": "term",
        "note": "Ансамбль"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "7. Ансамбль"
      }
    ]
  },
  {
    "id": "finetuning",
    "title": "Fine-tuning",
    "kind": "pillar",
    "variants": [
      "Fine-tuning",
      "Тонкая настройка модели",
      "Тонкая настройка",
      "Дообучение",
      "Domain adaptation"
    ],
    "places": [
      {
        "href": "finetuning.html",
        "label": "Столп «Fine-tuning»",
        "kind": "pillar",
        "note": "Тонкая настройка предобученной модели под конкретную задачу."
      },
      {
        "href": "selfsupervised.html",
        "label": "Столп «Self-supervised»",
        "kind": "pillar",
        "note": "Fine-tuning"
      },
      {
        "href": "classification.html",
        "label": "Термин «Классификация»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "regression.html",
        "label": "Термин «Регрессия»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "overfitting.html",
        "label": "Термин «Переобучение»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "generalization.html",
        "label": "Термин «Обобщение»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "train-test-split.html",
        "label": "Термин «Разделение данных»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "loss-function.html",
        "label": "Термин «Функция потерь»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "model.html",
        "label": "Термин «Модель и параметры»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "agent-reward.html",
        "label": "Термин «Агент, среда, награда»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "hyperparameters.html",
        "label": "Термин «Гиперпараметры»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "data-drift.html",
        "label": "Термин «Дрейф данных»",
        "kind": "term",
        "note": "Fine-tuning"
      },
      {
        "href": "index.html#pillars",
        "label": "Главная: 8 столпов машинного обучения",
        "kind": "section",
        "note": "8. Fine-tuning"
      }
    ]
  }
];

  const input = document.getElementById("site-search-input");
  const clearBtn = document.getElementById("site-search-clear");
  const hint = document.getElementById("site-search-hint");
  const status = document.getElementById("site-search-status");
  const results = document.getElementById("site-search-results");
  if (!input || !status || !results) return;

  const RU_ENDINGS = [
    "иями", "ться", "ются", "ется", "ями", "ами", "ого", "его", "ому", "ему",
    "ыми", "ими", "ую", "юю", "ая", "яя", "ое", "ее", "ые", "ых", "их", "ым", "им",
    "ов", "ев", "ей", "ой", "ом", "ем", "ам", "ям", "ах", "ях", "ью",
    "а", "я", "о", "е", "у", "ю", "ы", "и", "й", "ь"
  ].sort((a, b) => b.length - a.length);

  function stemWord(w) {
    if (w.includes("-")) return w;
    if (/^[a-z0-9]+$/.test(w)) {
      if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
      if (w.endsWith("s") && !w.endsWith("ss") && w.length > 4) return w.slice(0, -1);
      return w;
    }
    for (const suf of RU_ENDINGS) {
      if (w.endsWith(suf) && w.length - suf.length >= 3) {
        return w.slice(0, w.length - suf.length);
      }
    }
    return w;
  }

  function normalizeTokens(text) {
    let s = String(text).toLowerCase().replace(/ё/g, "е");
    s = s.replace(/[^a-zа-я0-9-]+/g, " ");
    const raw = s.split(/\s+/).filter(Boolean);
    const out = [];
    for (const w0 of raw) {
      const w = w0.replace(/^-+|-+$/g, "");
      if (!w) continue;
      let parts;
      if (w.includes("-")) {
        if (/^[a-z0-9]+(-[a-z0-9]+)+$/.test(w)) parts = [w];
        else parts = w.split("-").filter(Boolean);
      } else {
        parts = [w];
      }
      for (const p of parts) out.push(stemWord(p));
    }
    return out;
  }

  function looseTokens(text) {
    let s = String(text).toLowerCase().replace(/ё/g, "е");
    s = s.replace(/[^a-zа-я0-9-]+/g, " ");
    const raw = s.split(/\s+/).filter(Boolean);
    const out = [];
    for (const w0 of raw) {
      const w = w0.replace(/^-+|-+$/g, "");
      if (!w) continue;
      const parts = w.split("-").filter(Boolean);
      for (const p of parts) out.push(stemWord(p));
    }
    return out;
  }

  function tokenMatches(a, b) {
    if (a === b) return true;
    const min = Math.min(a.length, b.length);
    if (min < 6) return false;
    return a.startsWith(b) || b.startsWith(a);
  }

  function containsSeq(hay, needle) {
    if (!needle.length || needle.length > hay.length) return false;
    for (let i = 0; i <= hay.length - needle.length; i++) {
      let ok = true;
      for (let j = 0; j < needle.length; j++) {
        if (!tokenMatches(hay[i + j], needle[j])) {
          ok = false;
          break;
        }
      }
      if (ok) return true;
    }
    return false;
  }

  const PREPARED = INDEX.map((entry) => ({
    id: entry.id,
    title: entry.title,
    kind: entry.kind,
    places: entry.places,
    preparedVariants: entry.variants
      .map((v) => ({ tokens: normalizeTokens(v), loose: looseTokens(v) }))
      .filter((v) => v.tokens.length),
  }));

  function findEntries(query) {
    const q = normalizeTokens(query);
    if (!q.length) return [];
    let bestSpan = 0;
    const precise = [];
    for (const entry of PREPARED) {
      let span = 0;
      for (const v of entry.preparedVariants) {
        if (containsSeq(q, v.tokens)) span = Math.max(span, v.tokens.length);
        if (containsSeq(q, v.loose)) span = Math.max(span, v.loose.length);
      }
      if (span > 0) {
        precise.push({ entry, span });
        if (span > bestSpan) bestSpan = span;
      }
    }
    if (precise.length) {
      return precise
        .filter((item) => item.span === bestSpan)
        .map((item) => item.entry);
    }
    return PREPARED.filter((entry) =>
      q.every((qt) =>
        entry.preparedVariants.some((v) => v.tokens.some((vt) => tokenMatches(qt, vt)))
      )
    );
  }

  const KIND_LABELS = {
    term: "термин",
    pillar: "столп",
    section: "раздел",
    page: "страница",
  };

  function plural(n, one, few, many) {
    const n10 = n % 10;
    const n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return few;
    return many;
  }

  function render() {
    const query = input.value.trim();
    const hasQuery = query.length > 0;
    if (clearBtn) clearBtn.hidden = !hasQuery;
    if (hint) hint.hidden = hasQuery;

    if (!hasQuery) {
      status.hidden = true;
      status.textContent = "";
      results.hidden = true;
      results.textContent = "";
      return;
    }

    const entries = findEntries(query);
    const placeMap = new Map();
    for (const entry of entries) {
      for (const place of entry.places) {
        if (!placeMap.has(place.href)) {
          placeMap.set(place.href, Object.assign({}, place));
        }
      }
    }
    const places = Array.from(placeMap.values());

    results.textContent = "";
    status.hidden = false;

    if (!entries.length) {
      status.textContent =
        "Ничего не найдено по запросу «" + query +
        "». Попробуйте другое название или вариант термина.";
      results.hidden = true;
      return;
    }

    const countText =
      "Найдено " + places.length + " " +
      plural(places.length, "место", "места", "мест");
    if (entries.length === 1) {
      const entry = entries[0];
      const kindWord =
        entry.kind === "term" ? "термину" :
        entry.kind === "pillar" ? "столпу" : "теме";
      status.textContent = countText + " по " + kindWord + " «" + entry.title + "».";
    } else {
      status.textContent =
        countText + " по темам: " + entries.map((e) => e.title).join(", ") + ".";
    }

    const fragment = document.createDocumentFragment();
    for (const place of places) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.className = "site-search-result";
      link.setAttribute("data-transition", "matrix");
      link.setAttribute("href", place.href);

      const kind = document.createElement("span");
      kind.className = "site-search-kind";
      kind.textContent = KIND_LABELS[place.kind] || "страница";

      const title = document.createElement("span");
      title.className = "site-search-title";
      title.textContent = place.label || place.href;

      link.appendChild(kind);
      link.appendChild(title);

      if (place.note) {
        const note = document.createElement("span");
        note.className = "site-search-note";
        note.textContent = place.note;
        link.appendChild(note);
      }

      li.appendChild(link);
      fragment.appendChild(li);
    }
    results.appendChild(fragment);
    results.hidden = false;
  }

  function reset() {
    input.value = "";
    render();
    input.focus();
  }

  input.addEventListener("input", render);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      reset();
    }
  });
  if (clearBtn) {
    clearBtn.addEventListener("click", reset);
  }

  render();
})();
