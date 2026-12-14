# Verdict: site-search-occurrences

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** fcd3687c18e101e7513adaa8f445d8976dc9db97
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check site-search.js` | 0 |
| `awk '{o+=gsub(/{/,"{"); c+=gsub(/}/,"}")} END{print o"/"c}' styles.css` | 140/140 |
| runtime DOM-прогон: паритет запросов, пустое состояние, нет совпадений, Escape, «Очистить» | PASS |

## Decision

**APPROVE** — сквозной поиск термина на главной работает по всем вариантам именования и ведёт на все места упоминаний.

## Notes

- На главной добавлена отдельная секция `#site-search`; фильтр словаря `#glossary-filter` не затронут.
- Статический индекс `site-search.js`: 15 терминов + 8 столпов, 23 записи и 215 ссылок-мест; в вариантах — RU/EN-названия, синонимы и альтернативные формулировки с сайта.
- Пары запросов дают одинаковые ссылки: «data labeling» / «разметка данных» — 12 мест, «train / valid / test» / «разделение данных» — 11, «evaluation metrics» / «метрики качества» — 14, «overfitting» / «переобучение» — 9, «fine-tuning» / «fine tuning» — 13.
- Результаты — ссылки с `data-transition="matrix"`, подписями вида/названия/сниппета; предусмотрены пустое состояние, сообщение об отсутствии совпадений, очистка по Escape и кнопке «Очистить», `role="status"`/`aria-live`.
- В `index.html` добавлены якоря `#ml-engine` и `#learning-path`; `Структура.txt` дополнен файлом `site-search.js`.
