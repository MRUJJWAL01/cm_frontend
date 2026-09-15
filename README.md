# Canteen Management Frontend — Phase 1

React + Vite frontend for the Phase-1 canteen management application. The supplied prototype is the visual/UX reference; the existing Node.js/Express + Prisma + PostgreSQL backend is the functional source of truth.

## Requirements

- Node.js 20+
- npm
- The Phase-1 backend running and connected to PostgreSQL
- Backend database migrated and seeded before using the demo flow

The frontend and backend are separate applications. Do not copy Prisma, `DATABASE_URL`, JWT secrets, database credentials, or other backend-only configuration into this project.

## 1. Unzip and install

Open a terminal in the `frontend/` directory:

```bash
npm install
```

## 2. Configure the API URL

Copy the example environment file:

```bash
cp .env.example .env
```

On Windows Command Prompt you can use:

```bat
copy .env.example .env
```

The default development configuration is:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

`VITE_API_URL` must point to the Express API base URL, including `/api/v1`. For staging or production, change this environment value rather than editing source files.

> `VITE_*` variables are visible to browser JavaScript. Never put JWT signing secrets, refresh tokens, PostgreSQL credentials, `DATABASE_URL`, Prisma secrets, seed passwords, or other private values in Vite environment variables.

The Axios client sends credentials so the backend's HttpOnly refresh-token cookie can work. The refresh token is intentionally inaccessible to frontend JavaScript.

## 3. Start the backend

Start the separately delivered Phase-1 backend according to its README. With the default frontend configuration, it is expected at:

```text
http://localhost:5000/api/v1
```

For the demo, ensure the PostgreSQL database has been migrated and the backend seed has been run. Real demo foods, categories, members, inventory and other records come from the backend seed—not from React mock data.

## 4. Start the frontend

```bash
npm run dev
```

Vite normally serves the application at `http://localhost:5173`. Open the URL printed by Vite in your browser if it differs.

The backend CORS configuration must allow the frontend origin. The backend development example uses `http://localhost:5173`.

## Demo login

The backend seed creates the Phase-1 admin account:

- **Email:** `admin@canteen.local`
- **Password:** the value used for backend `SEED_ADMIN_PASSWORD`
- The backend development example uses `Admin@12345`

The password is backend seed configuration and is not stored as a frontend secret. If the backend was seeded with a different password, use that password instead.

Authentication uses the real backend. The access token is kept in memory, while browser refresh/session restoration uses the backend HttpOnly refresh-token cookie and `/auth/refresh` behavior.

## Mandatory Phase-1 demo flow

After login, the primary acceptance path is:

**Login → Dashboard → Categories/Foods → Members → Inventory → Create Order → Order Detail/status progression → Collect Manual Payment → PAID → Invoice → Print (optional) → Dashboard/Reports**

Create Order uses backend members and foods, and sends only supported order inputs. Prices, totals and inventory changes remain backend-authoritative. Manual payment supports the methods exposed by the Phase-1 backend, including CASH, UPI and CARD. Invoice and report values are loaded back from the backend/PostgreSQL.

## Useful commands

```bash
npm run dev       # development server
npm run lint      # ESLint validation
npm run build     # production build
npm run preview   # locally preview the production build
```

For a release/checkpoint, run both `npm run lint` and `npm run build` successfully before treating the package as build-validated.

## Project structure

```text
frontend/
  src/
    assets/       local visual assets and fallbacks
    components/   reusable Phase-1 UI components
    context/      authentication and toast state
    layouts/      application shell/sidebar/header
    pages/        route-level screens
    routes/       routing and protected-route configuration
    services/     centralized Axios client and domain API wrappers
    utils/        formatting, form and access helpers
  .env.example
  package.json
  vite.config.js
```

The project intentionally avoids enterprise-style abstraction layers that are unnecessary for the MVP.

## Important Phase-1 behavior

- All core business data comes from the Express API/PostgreSQL backend; there is no final frontend mock dataset.
- Backend `id` values are treated as opaque identifiers. The frontend does not assume MongoDB `_id` values.
- Backend validation, authorization, totals, inventory, payment state, invoice values and report values are authoritative.
- Role-aware hiding/disabling is UX only; backend authorization remains the security boundary.
- API errors are converted to readable UI messages. Raw Axios objects, SQL/Prisma internals and stack traces should not be displayed.
- Missing/failed food images use the bundled local placeholder.
- Refresh tokens are never stored in `localStorage`, `sessionStorage`, or readable JavaScript state.

## Phase-1 limitations

This release deliberately does **not** implement real Pine Labs/ICICI/Razorpay integration, KOT or Bluetooth printer communication, multi-tenant/multi-outlet switching, kitchen display/websocket ordering, offline/PWA architecture, accounting, payroll, attendance, loyalty/coupons, QR ordering, customer mobile apps, complex GST, advanced procurement/analytics, Redis frontend architecture, or a theme builder.

Payment in Phase 1 is the backend-supported **manual payment** workflow. Secondary modules are kept basic and are only included where corresponding backend APIs exist.

Search/filter controls are limited to actual backend query behavior. The frontend does not download the entire database merely to fake server pagination.

## Troubleshooting

If the UI reports that the server cannot be reached, confirm that the backend is running, `VITE_API_URL` is correct, and backend CORS allows the Vite origin. If login works but seeded records are missing, verify the PostgreSQL migration/seed process in the backend project. If you change `.env`, restart the Vite development server so the new environment value is loaded.
