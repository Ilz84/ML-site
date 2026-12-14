# Verdict: wizard-a11y-focus

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** 02bf02baeb170ba44ee09c1558b9d2e96274deb5
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check wizard.js` | 0 |
| `grep -c 'aria-live' index.html` | 3 |
| `git show --stat 02bf02b` | 3 files changed, 122 insertions(+), 12 deletions(-) |

## Decision

**APPROVE** — смена вопроса/результата объявляется, клавиши A–F работают, фокус видим, декоративные svg скрыты.

## Notes

- `aria-live="polite"` на `#wizard-question` и `#wizard-result`.
- Обработчик A–F игнорирует поля ввода, `contentEditable` и модификаторы.
- 9 декоративных `<svg class="icon">` получили `aria-hidden="true"` и `focusable="false"`; добавлен `:focus-visible`.
