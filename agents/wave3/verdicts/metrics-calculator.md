# Verdict: metrics-calculator

- **Reviewer (role / dev-id):** Orchestrator / owner
- **Reviewed commit (SHA):** 488a049c83cdf66c80ee83934653707c62315257
- **Branch:** `main` (single-account, standard profile)

## Gates (run by the reviewer)

| command | result (code) |
|---|---|
| `node --check metrics-calculator.js` | 0 |
| `git show --stat 488a049` | 3 files changed, 143 insertions(+) |

## Decision

**APPROVE** — корректно считаются accuracy, precision, recall и F1; нулевые знаменатели дают «—» без `NaN`.

## Notes

- Входы TP/FP/FN/TN; отрицательные значения зажимаются к нулю.
- При нулевом знаменателе соответствующая метрика показывает «—».
- Блок оформлен в стиле терминальных `.block`/`.calc-*`.
