# Phase-1 Frontend Implementation Report

## Source of truth
- UI/UX: uploaded `multi-canteen-prototype-part23-main` prototype. Its dark grouped sidebar, sticky header/breadcrumbs, KPI cards, dense tables, status pills, modals, responsive behavior and operational visual hierarchy are recreated in React.
- Data/API: Phase-1 Express + Prisma + PostgreSQL backend created earlier in the same project. Prototype mock/localStorage data is not used.

## Implemented React routes
`/login`, `/dashboard`, `/orders`, `/orders/new`, `/orders/:id`, `/foods`, `/categories`, `/members`, `/inventory`, `/payments`, `/invoices`, `/invoices/:id`, `/invoices/order/:orderId`, `/reports`.

## Backend integration
Auth: `/auth/login`, `/auth/refresh`, `/auth/me`, `/auth/logout`.
Core: `/categories`, `/foods`, `/members`, `/inventory`, `/inventory/ledger`, `/inventory/adjust`, `/orders`, `/orders/:id`, `/orders/:id/status`, `/payments`, `/invoices`, `/invoices/:id`, `/invoices/order/:orderId`, invoice approve/reject, `/reports/dashboard`, `/reports/sales`, `/reports/top-foods`, `/reports/inventory`.

Access tokens are kept in memory. Refresh uses the backend HttpOnly cookie with `withCredentials: true`. The frontend never contains PostgreSQL/Prisma credentials.

## Demo flow
Login -> Dashboard -> Categories/Foods -> Members -> Inventory -> Create Order -> Order Detail -> status progression -> manual CASH/UPI/CARD payment -> PAID -> Invoice -> Reports.

Order totals shown before submission are a preview only. The frontend sends food IDs and quantities; authoritative prices/totals and inventory validation remain backend responsibilities.

## Environment
`VITE_API_URL=http://localhost:5000/api/v1`

## Validation performed in this environment
- Prototype archive inspected and visual shell/components mapped.
- Backend route/controller contracts inspected against frontend calls.
- `npm install --no-audit --no-fund` was actually attempted for 300 seconds but timed out in the execution environment; no `node_modules` directory was produced.
- `npm run build` was actually attempted and failed with `vite: not found` because dependency installation did not complete.
- ZIP integrity is verified when the final artifact is created.

No claim is made that the Vite build passed in this environment.

## Intentionally deferred Phase 2 prototype modules
Multi-canteen/contract switching, stock transfer, kitchen return, physical count, enterprise purchase-request/PO/GRN chain, KOT/Bluetooth printing, real Pine Labs/ICICI gateway flows, WebSockets, forecasting, audit center, enterprise settings and other prototype-only modules without matching Phase-1 backend contracts.

## Authentication hardening checkpoint
- Verified backend routes/controllers: login, refresh, logout, me under `/api/v1/auth`.
- Axios uses `withCredentials: true`; access token is memory-only and attached as Bearer auth.
- HttpOnly refresh token is never stored/read by frontend JavaScript.
- Session bootstrap: refresh -> me; protected 401s share one refresh promise and retry once.
- Removed source-code localhost API fallback; `VITE_API_URL` is required.
- Removed pre-filled admin credentials from login inputs; development seed hint remains informational.
- Static auth scans passed. `npm run build` was attempted but could not start because dependencies are not installed in this execution environment (`vite: not found`).

## Login screen checkpoint
- Preserved prototype-inspired split-screen login presentation.
- Real AuthContext login only; successful authentication redirects to `/dashboard`.
- Added client-side email/password validation, accessible inline field errors, readable API errors, show/hide password, disabled controls and visible loading spinner.
- No signup, forgot-password, OTP, social login, mock authentication or seed credentials are exposed on the screen.

## Protected routes hardening
- Added a top-level SessionGate that blocks route rendering until AuthContext finishes the real refresh + `/auth/me` session verification.
- All Phase-1 operational/admin routes remain nested behind ProtectedRoute and the authenticated AppLayout.
- Login is also gated during hydration, preventing login/dashboard flashes while the existing HttpOnly-cookie session is being restored.
- Route guards are UX only; backend authorization remains authoritative for every API call.

## Inventory screen update
- Inventory UI reads real `/inventory` rows and summary and displays food, current quantity, unit, reorder level and computed low-stock/in-stock state from returned values.
- Stock adjustments use `POST /inventory/adjust` with opaque food ID, non-zero numeric quantity and optional note.
- No optimistic inventory mutation is performed. Rejected adjustments remain visibly unchanged; successful adjustments are followed by a full inventory/ledger refresh before success is shown and the modal closes.
- Active foods are loaded from `/foods?status=ACTIVE` so an admin can initialize stock for an active food that does not yet have an inventory row.

## Orders list implementation
- Rebuilt the Phase-1 Orders list against the real `GET /orders` contract.
- Uses only backend-supported `q` and `status` query parameters.
- Status filter exactly matches: PENDING, CONFIRMED, PREPARING, READY, COMPLETED, CANCELLED.
- Displays order number, member/customer, item count from returned items, authoritative total, payment status, order status, created date/time and a real order-detail action.
- No hardcoded order rows, totals or fake status transitions are used on the list screen.


## Manual payment flow
- Order Detail exposes Collect Payment only for operational roles when the backend order is `UNPAID` and not `CANCELLED`.
- Modal shows the persisted order number and backend-authoritative `order.total`.
- `POST /payments` sends `{ order, amount, method, status: "SUCCESS", transactionId? }`.
- Supported methods mirror the backend enum: CASH, UPI, CARD, WALLET, ONLINE.
- This is a manual Phase-1 record only; no fake gateway, QR, card authorization, or payment success simulation exists in the frontend.
