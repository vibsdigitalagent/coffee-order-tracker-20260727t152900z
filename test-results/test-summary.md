# Functional Test Summary

- Initial empty state visible (`No orders yet.`): PASS
- Espresso click added one timestamped order (`Espresso - 15:34:07`): PASS
- Latte then Cappuccino resulted in at least three orders total: FAIL
  - Observed after both clicks: only `Espresso - 15:34:07` and `Cappuccino - 15:34:20`
  - Missing expected Latte order after click
- Clear All returned to empty state (`No orders yet.`): PASS

Overall functional result: FAIL
