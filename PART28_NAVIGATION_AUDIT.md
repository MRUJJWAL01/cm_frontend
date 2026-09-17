# Part 28 — API success → deterministic UI outcome

Audited critical business submissions so a successful mutation is never treated as failed merely because a follow-up refresh/navigation fails.

- Purchase: API success is latched before navigation. Navigation failure cannot unlock/resubmit the completed purchase.
- Canteen: create/update success closes the form once; a list refresh failure is reported separately and never re-runs the mutation.
- Daily Sales: success is acknowledged once; refresh failure is separate from save failure.
- Consumption: save success is acknowledged once; refresh failure does not present the save as failed or encourage duplicate save.
- Expense: create success is acknowledged once; refresh failure is separate.
- Gas: movement success is acknowledged once; register refresh failure is separate.
- Password flows already navigate only after successful mutation and use submission locks.
- Mutation calls remain event-handler driven; no create/update business mutation is triggered by render/useEffect navigation state.
- Backend idempotency from Part 26 remains the final duplicate-effect safety layer.
