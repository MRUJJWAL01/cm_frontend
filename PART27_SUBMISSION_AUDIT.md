# Part 27 submission audit

Submission behavior is protected in two layers:
1. Immediate UI busy/disabled states on operational forms/actions.
2. A synchronous ref-based submission lock (`src/utils/submission.js`) for rapid repeat events before React can paint the disabled state.

Critical workflows audited: canteen, contract, purchase, stock/adjustment, consumption, daily sales, expense, gas, manager onboarding/reset, forgot/reset/change password. Backend idempotency from Part 26 remains the final duplicate-effect boundary.

Success handlers close/navigate/reset once inside the locked action. Failure handlers clear busy state in `finally` and do not automatically retry.
