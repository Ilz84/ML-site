# Task: term-prev-next

- **Wave:** wave4 (низкий приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** страницы терминов (`*.html`, кроме `index.html`)
- **Dependencies:** term-pillar-bridge (общая зона страниц терминов)
- **Plan/backlog item:** изыскание, улучшение №13

## Goal / result (one paragraph)

Добавить на страницы терминов навигацию «предыдущий / следующий» по порядку
словаря, чтобы листать его как учебник. Ссылки — через `data-transition="matrix"`.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `index.html` (порядок словаря), `classification.html`, `regression.html`

## Acceptance gates (DoD)

- [ ] у каждого термина есть корректные prev/next (с закольцовкой или без)
- [ ] ссылки ведут на существующие страницы
- [ ] стиль совпадает с существующими блоками

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/term-prev-next`
