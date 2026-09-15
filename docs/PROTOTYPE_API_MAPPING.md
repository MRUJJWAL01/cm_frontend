# Prototype Screen -> Backend API Mapping

The supplied vanilla prototype is a visual/interaction reference. The Express/PostgreSQL backend is the contract authority.

| Frontend screen | Backend API used | Phase 1 behavior |
|---|---|---|
| Login | `POST /auth/login`, `POST /auth/refresh`, `GET /auth/me`, `POST /auth/logout` | HttpOnly refresh cookie; access token memory-only |
| Dashboard | `GET /reports/dashboard`, `/reports/sales`, `/reports/inventory`, `/orders` | Real KPIs, recent orders, sales and low-stock data |
| Categories | `GET/POST/PUT/DELETE /categories` | Real master data |
| Foods | `GET/POST/PUT/DELETE /foods`, `GET /categories` | Real menu data; backend IDs/prices authoritative |
| Members | `GET/POST/PUT/DELETE /members` | MEMBER records from backend User model |
| Inventory | `GET /inventory`, `POST /inventory/adjust`, `GET /foods` | Backend stock is authoritative |
| Stock Ledger | `GET /inventory/ledger` | Read-only persisted movement history |
| Orders | `GET /orders`, `GET /orders/:id`, `POST /orders`, `PATCH /orders/:id/status` | Backend calculates prices/totals and enforces transitions |
| Payments | `GET /payments`, `POST /payments` | Manual Phase-1 payment recording only |
| Invoices | `GET /invoices`, `GET /invoices/:id`, `GET /invoices/order/:orderId`, approve/reject endpoints | Persisted invoice values; browser print only |
| Reports | `/reports/dashboard`, `/reports/sales`, `/reports/top-foods`, `/reports/inventory` | Real backend aggregates |
| Staff | `/staff` CRUD | Basic backend-supported staff administration |
| Suppliers | `/suppliers` | Basic backend-supported supplier management |
| Purchases | `/purchases`, `/purchases/:id`, `/purchases/:id/cancel` | Backend posts/reverses inventory transactionally |
| Ingredients | `/ingredients` | Basic ingredient master |
| Recipes | `/recipes` | Backend recipe contract; no advanced version UI |
| Production | `/production` | Basic backend-supported production history |

No Phase-2 payment gateway/POS hardware, KOT/Bluetooth printing, multi-tenancy, KDS, websocket, PWA, payroll, loyalty, QR ordering, or similar features are implemented.
