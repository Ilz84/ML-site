# Task: metrics-calculator

- **Wave:** wave3 (средний приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `metrics.html`, `metrics-calculator.js` (новый)
- **Dependencies:** term-pillar-bridge (общая зона страниц терминов)
- **Plan/backlog item:** изыскание, улучшение №9

## Goal / result (one paragraph)

Добавить на страницу метрик мини-калькулятор матрицы ошибок: ввод TP/FP/FN/TN и
расчёт accuracy, precision, recall, F1. Наглядно показывает, почему accuracy
обманывает при дисбалансе классов. Чистый JS, без зависимостей.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `metrics.html`, `styles.css`

## Acceptance gates (DoD)

- [ ] корректный расчёт всех четырёх метрик
- [ ] обработка нулевых знаменателей без `NaN`
- [ ] вёрстка совпадает со стилем терминальных блоков
- [ ] `node --check metrics-calculator.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/metrics-calculator`
