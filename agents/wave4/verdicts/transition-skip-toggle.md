# Verdict: transition-skip-toggle

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** 8e8053875a5f4317465a95df2338ca6da10a897f
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check matrix-transition.js` | 0 |
| `grep -c 'zenml.skipTransition' matrix-transition.js` | 1 |
| `git show --stat 8e80538` | 2 files changed, 73 insertions(+), 2 deletions(-) |

## Decision

**APPROVE** — переключатель сохраняется между страницами, по умолчанию анимация остаётся включённой.

## Notes

- Состояние хранится в `localStorage` (`zenml.skipTransition`); кнопка `.transition-toggle` отражает `aria-pressed`.
- При выключенной анимации или `prefers-reduced-motion` переход выполняется сразу.
