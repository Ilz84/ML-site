# Task: glossary-search

- **Wave:** wave3 (средний приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `index.html`, `styles.css`, `glossary-search.js` (новый)
- **Dependencies:** site-chrome-navigation (общая зона `index.html`, `styles.css`)
- **Plan/backlog item:** изыскание, улучшение №6

## Goal / result (one paragraph)

Добавить на главную поле поиска над словарём терминов с клиентской фильтрацией по
EN/RU названиям и сообщением «ничего не найдено». Работать без перезагрузки и без
новых зависимостей.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `index.html` (секция словаря), `styles.css`

## Acceptance gates (DoD)

- [ ] ввод фильтрует карточки по EN и RU
- [ ] пустой результат показывает понятное сообщение
- [ ] очистка поля возвращает все карточки
- [ ] `node --check glossary-search.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/glossary-search-filter`
