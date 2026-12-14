# Task: wizard-a11y-focus

- **Wave:** wave2 (высокий приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `wizard.js`, `styles.css`, `index.html`
- **Dependencies:** wizard-branching (общая зона `wizard.js`)
- **Plan/backlog item:** изыскание, улучшение №3

## Goal / result (one paragraph)

Сделать визард доступным: `aria-live="polite"` на вопросе и результате, рабочие
клавиши A–F для выбора варианта, видимый `:focus-visible` у интерактивных
элементов, `aria-hidden="true"` у декоративных SVG-иконок.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `wizard.js`, `styles.css`, `index.html`

## Acceptance gates (DoD)

- [ ] смена вопроса/результата объявляется скринридером (`aria-live`)
- [ ] клавиши A–F выбирают соответствующий вариант
- [ ] фокус виден на ссылках, кнопках, карточках
- [ ] декоративные svg скрыты от скринридера
- [ ] `node --check wizard.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/wizard-a11y-focus`
