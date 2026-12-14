# Task: learning-path

- **Wave:** wave3 (средний приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `index.html`, `styles.css`, `learning-path.js` (новый)
- **Dependencies:** ml-engine-svg (общая зона `index.html`, `styles.css`)
- **Plan/backlog item:** изыскание, улучшение №10

## Goal / result (one paragraph)

Добавить на главную блок «порядок изучения»: основы (модель, функция потерь,
признаки) → постановка (визард) → столп → термины. Опционально — отметки
пройденного в `localStorage`. Помогает новичку не потеряться.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `index.html`, `styles.css`, `wizard.js` (перечень терминов)

## Acceptance gates (DoD)

- [ ] маршрут отображается и ведёт на существующие страницы
- [ ] отметки прогресса сохраняются и сбрасываются
- [ ] не дублирует существующие блоки главной
- [ ] `node --check learning-path.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/learning-path`
