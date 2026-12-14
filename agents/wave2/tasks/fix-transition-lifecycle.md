# Task: fix-transition-lifecycle

- **Wave:** wave2 (высокий приоритет)
- **Executor role:** Fixer
- **Write zone (files/directories):** `matrix-transition.js`
- **Dependencies:** none
- **Plan/backlog item:** изыскание, улучшение №1

## Goal / result (one paragraph)

Исправить жизненный цикл матричной заставки: сбрасывать оверлей и блокировку
скролла на `pageshow`/`pagehide` (чтобы возврат «Назад» из bfcache не застревал),
пропускать перехват клика при Ctrl/Cmd/Shift и не-левой кнопке (открытие в новой
вкладке), уважать `prefers-reduced-motion` (пропускать или сокращать анимацию).

## Reading bundle (only this)

- `AGENTS.md`, `.metronome/PROJECT.md`
- `matrix-transition.js`, `styles.css` (оверлей)

## Acceptance gates (DoD)

- [ ] возврат «Назад» не оставляет активный оверлей и не блокирует скролл
- [ ] Ctrl/Cmd/Shift-клик открывает ссылку штатно, без анимации
- [ ] при `prefers-reduced-motion: reduce` переход без длинной анимации
- [ ] `node --check matrix-transition.js` -> 0

## Owner and branch (filled in on claim)

- **Owner (dev-id):** <…>
- **Branch:** `agent/<dev-id>/fix-transition-lifecycle-overlay`
