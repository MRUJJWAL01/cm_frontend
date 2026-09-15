# Functional Acceptance — Phase 1

This frontend is wired for the mandatory PostgreSQL-backed demo flow and treats the Express API as the sole source of truth.

## Acceptance mapping

- Authentication: `POST /auth/login`; access token is memory-only. Browser refresh calls `POST /auth/refresh` using the backend HttpOnly cookie and then `GET /auth/me`.
- Protected routes: authenticated application routes are gated until refresh/me hydration completes.
- Dashboard: `/reports/dashboard`, `/reports/sales`, `/reports/inventory` and recent `/orders`.
- Categories/Foods/Members: real list and supported mutation APIs; no business mock persistence.
- Inventory: `/inventory`, `/inventory/ledger`, and backend-authoritative `/inventory/adjust`.
- Orders: backend-authoritative create, detail and exact supported status transitions.
- Payments: manual backend payment creation; successful payment refreshes authoritative order/payment state. Duplicate/already-paid errors preserve the order context and refresh server state.
- Invoices: list/detail/order lookup, persisted backend values and browser print.
- Reports: backend report endpoints only; no hardcoded metrics.
- Persistence: React does not persist core business records. Refresh persistence therefore depends on PostgreSQL through the backend, as intended.
- Errors: network failures have a dedicated message; backend business errors remain readable; implementation details such as Prisma/SQL/stack output are filtered from UI error rendering.

## Runtime verification status

A full browser + Express + PostgreSQL end-to-end run could not be executed in the packaging environment because `npm install --no-audit --no-fund` timed out before Vite/ESLint dependencies were installed. Therefore this package does **not** claim that runtime/console acceptance has been proven here. ZIP integrity and source-level contract checks were performed. Final sign-off should run the seeded backend and execute the mandatory demo flow in a browser.
