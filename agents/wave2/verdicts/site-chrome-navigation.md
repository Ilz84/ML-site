# Verdict: site-chrome-navigation

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** 18c14420428b622ea835c432dc1c49d4c7245310
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check site-chrome.js` | 0 |
| `grep -l 'site-chrome.js' *.html \| wc -l` | 24 |
| `git show --stat 18c1442` | 26 files changed, 126 insertions(+) |

## Decision

**APPROVE** — крошки и блок навигации единообразно появляются на всех страницах, кроме главной.

## Notes

- `site-chrome.js` подключается на всех 24 страницах и сам пропускает `index.html`.
- Крошки строятся из `<title>` с очисткой префикса «Термин: »; навигация ведёт на 8 столпов и «Визард».
- Все ссылки помечены `data-transition="matrix"`; текст экранируется.
