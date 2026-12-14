# Verdict: term-pillar-bridge

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** e863449057d1340ee288e47103f8ee05ce95e180
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check term-pillar-bridge.js` | 0 |
| `grep -l 'term-pillar-bridge.js' *.html \| wc -l` | 23 |
| `git show --stat e863449` | 25 files changed, 101 insertions(+) |

## Decision

**APPROVE** — термины ссылаются на шаг визарда, столпы получают плашку запуска алгоритма; ссылки ведут на `index.html#wizard`.

## Notes

- Карта `TERM_STEP` покрывает все 15 терминов; `STEP_HINT` даёт пояснение шага.
- Скрипт подключён на 23 страницах (кроме главной) и пропускает страницы вне карт.
- Стиль `.bridge-block` совпадает с `.related-block`.
