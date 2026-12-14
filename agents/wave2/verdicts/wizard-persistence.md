# Verdict: wizard-persistence

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** 02bf02baeb170ba44ee09c1558b9d2e96274deb5
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check wizard.js` | 0 |
| `grep -c 'zenml.wizard.path' wizard.js` | 1 |
| `git show --stat 02bf02b` | 3 files changed, 122 insertions(+), 12 deletions(-) |

## Decision

**APPROVE** — путь сохраняется в `sessionStorage`, восстанавливается после возврата и очищается по «Заново».

## Notes

- `savePath()` вызывается в начале `render()`; пустой путь удаляет ключ.
- `restorePath()` валидирует цепочку шагов и ветвление, отбрасывая устаревшие комбинации.
- В результате выводится `.why` с выбранными ответами; «× Заново» обнуляет путь и сохранение.
