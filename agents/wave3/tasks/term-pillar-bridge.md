# Task: term-pillar-bridge

- **Wave:** wave3 (средний приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** все страницы терминов и столпов (`*.html`, кроме `index.html`)
- **Dependencies:** site-chrome-navigation (общая зона html, каркас навигации)
- **Plan/backlog item:** изыскание, улучшение №7

## Goal / result (one paragraph)

Связать три слоя сайта: на страницах терминов добавить ссылку «этот термин
всплывает на шаге N алгоритма → пройти визард»; на страницах столпов — плашку
«Не уверены в столпе? Запустить алгоритм». Ссылки ведут на `index.html#wizard` и
используют `data-transition="matrix"`.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `supervised.html`, `classification.html`, `metrics.html`, `index.html` (якорь визарда)

## Acceptance gates (DoD)

- [ ] на страницах терминов есть отсылка к шагу визарда
- [ ] на страницах столпов есть плашка запуска алгоритма
- [ ] все ссылки ведут на существующие якоря
- [ ] стиль совпадает с существующими блоками

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/term-pillar-bridge`
