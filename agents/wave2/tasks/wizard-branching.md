# Task: wizard-branching

- **Wave:** wave2 (высокий приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `wizard.js`
- **Dependencies:** none
- **Plan/backlog item:** изыскание, улучшение №2

## Goal / result (one paragraph)

Сделать визард действительно ветвящимся: варианты шагов 2–3 должны зависеть от
выбранного на шаге 1 столпа (или переопределять рекомендацию), чтобы не возникало
бессмысленных комбинаций вроде «RL + классификация». Сохранить текущие данные
`STEPS`, `PILLARS`, `TERMS`, `PILLAR_RECIPES` и итоговый формат результата.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `wizard.js`, `index.html` (разметка визарда)

## Acceptance gates (DoD)

- [ ] для каждого столпа шаги 2–3 предлагают только осмысленные варианты
- [ ] итоговая рекомендация и рецепт согласованы со всеми тремя ответами
- [ ] сценарий «Назад» и «Заново» продолжает работать
- [ ] `node --check wizard.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/wizard-branching-steps`
