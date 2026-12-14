# Verdict: term-prev-next

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** 45898f4c73253100f6d95f1be7222c9f1ffe107a
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check term-prev-next.js` | 0 |
| `grep -l 'term-prev-next.js' *.html \| wc -l` | 15 |
| `git show --stat 45898f4` | 17 files changed, 101 insertions(+) |

## Decision

**APPROVE** — у каждого из 15 терминов есть корректные prev/next по порядку словаря, без закольцовки на краях.

## Notes

- `ORDER` совпадает с порядком карточек на главной; `LABELS` даёт русские названия.
- Ссылки ведут только на существующие страницы терминов и помечены `data-transition="matrix"`.
- Блок использует `.related-block`/`.nav-btn`; крайние термины показывают одну ссылку.
