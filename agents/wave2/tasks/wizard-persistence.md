# Task: wizard-persistence

- **Wave:** wave2 (высокий приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `wizard.js`
- **Dependencies:** wizard-a11y-focus (общая зона `wizard.js`)
- **Plan/backlog item:** изыскание, улучшение №4

## Goal / result (one paragraph)

Показать в результате, почему выбран этот столп («потому что вы выбрали: …»), и
сохранять путь визарда в `sessionStorage`/URL-hash, чтобы ответ переживал переход
на страницу столпа и возврат. Добавить возврат к алгоритму.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `wizard.js`, `index.html`

## Acceptance gates (DoD)

- [ ] результат показывает выбранный путь/обоснование
- [ ] после перехода на страницу столпа и возврата ответ восстанавливается
- [ ] «Заново» очищает сохранённое состояние
- [ ] `node --check wizard.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/wizard-persistence-result`
