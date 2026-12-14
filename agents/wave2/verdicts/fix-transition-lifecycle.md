# Verdict: fix-transition-lifecycle

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** e33829e0125d7245e484e7337bfeb42e1b7f53ff
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check matrix-transition.js` | 0 |
| `git show --stat e33829e` | 1 file changed, 41 insertions(+), 2 deletions(-) |

## Decision

**APPROVE** — оверлей и блокировка скролла сбрасываются на `pageshow`/`pagehide`, модифицированные клики и `prefers-reduced-motion` учтены.

## Notes

- `resetOverlay()` снимает `.active` и `body.overflow` при возврате из bfcache.
- Клики с `e.button !== 0` и Ctrl/Cmd/Shift/Alt, а также `target="_blank"`/`download` не перехватываются.
- При `prefers-reduced-motion: reduce` навигация происходит сразу, без длинной анимации.
