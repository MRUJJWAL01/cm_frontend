# Mandatory Phase-1 Demo Flow

This flow is the highest-priority acceptance path and uses the existing Express/PostgreSQL backend only.

1. Start backend and frontend; configure `VITE_API_URL` to the backend `/api/v1` base URL.
2. Sign in with the seeded admin account (`admin@canteen.local`; password comes from backend `SEED_ADMIN_PASSWORD`).
3. Dashboard reads reports/orders/inventory from the API; no frontend demo metrics are authoritative.
4. Categories, Foods, Members and Inventory read seeded PostgreSQL-backed records.
5. Create Order: select an ACTIVE MEMBER, add ACTIVE foods, change quantities, optionally add notes, and submit only `{member, items:[{food,quantity}], notes?}`. Displayed prices/totals are preview-only.
6. Open the persisted Order Detail returned by the backend.
7. Progress only through backend-supported transitions: PENDING -> CONFIRMED -> PREPARING -> READY -> COMPLETED (or CANCELLED where allowed).
8. Collect a manual payment. CASH, UPI and CARD are supported (backend also supports WALLET/ONLINE). The submitted amount is the persisted order total and status is SUCCESS; no gateway/POS integration is contacted.
9. After payment, re-read the order and payment list so backend `paymentStatus=PAID` is visible immediately.
10. View the invoice by order. All invoice item prices/totals/statuses come from persisted backend values. Browser Print is optional.
11. Return to Dashboard/Reports and refresh/navigation re-reads current API data so the completed order/payment is reflected in backend-derived business information.

## Authority rules
- Backend validates authentication/authorization, IDs, prices, totals, inventory, transitions, payment state and invoice values.
- Refresh token remains HttpOnly and inaccessible to React.
- The frontend does not communicate with PostgreSQL/Prisma directly.
- No mock order/payment/invoice/inventory data is used for this flow.
