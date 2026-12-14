# Task: site-chrome-navigation

- **Wave:** wave2 (высокий приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `site-chrome.js` (новый), все `*.html`, `styles.css`
- **Dependencies:** wizard-persistence (общая зона `index.html`)
- **Plan/backlog item:** изыскание, улучшение №5

## Goal / result (one paragraph)

Добавить сквозную навигацию одним скриптом `site-chrome.js`: на всех страницах
вставлять хлебные крошки («Главная / …») и блок со ссылками «8 столпов / Визард»,
чтобы с любой страницы можно было уйти к соседям без возврата на главную.
Подключение — одной строкой `<script>` на каждой странице; стиль — существующий.

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `index.html`, один столп (`supervised.html`), один термин (`classification.html`),
  `styles.css`

## Acceptance gates (DoD)

- [ ] `site-chrome.js` подключён на всех страницах
- [ ] крошки и блок навигации отображаются единообразно
- [ ] переходы идут через `data-transition="matrix"`
- [ ] `node --check site-chrome.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/site-chrome-navigation`
