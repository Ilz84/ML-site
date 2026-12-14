# Task: transition-skip-toggle

- **Wave:** wave4 (низкий приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `matrix-transition.js`
- **Dependencies:** fix-transition-lifecycle (общая зона)
- **Plan/backlog item:** изыскание, улучшение №11

## Goal / result (one paragraph)

Добавить переключатель «пропустить анимацию / короткий переход» с сохранением
выбора в `localStorage`, поверх поддержки `prefers-reduced-motion`. Не менять
поведение по умолчанию.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `matrix-transition.js`

## Acceptance gates (DoD)

- [ ] выбор сохраняется между страницами
- [ ] по умолчанию поведение прежнее
- [ ] `node --check matrix-transition.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/transition-skip-toggle`
