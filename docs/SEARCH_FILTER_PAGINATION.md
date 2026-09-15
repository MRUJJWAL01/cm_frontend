# Search, filters and pagination

Phase 1 query controls follow the Express API contract; the React app does not invent query fields or client-side database pagination.

## Backend-backed search/filter controls

- Categories: `q`, `status`
- Foods: `q`, `category`, `status`
- Members: `q`, `role`, `status`
- Staff: `q`, `status`
- Suppliers: `q`, `status`
- Orders: `q` (order number), `status`, plus backend-supported member/date/limit where a workflow needs them
- Payments: `status`, `method`, `order`
- Invoices: `q` (invoice number), `status`, `approvalStatus`, date range and `limit`
- Purchases: `supplier`, `status`, date range
- Inventory ledger: `food`, `type`, `referenceType`, `limit`

Search inputs that call list APIs are debounced where appropriate. Changing a search/filter always issues a fresh backend query; there is no hidden filtering of a previously paginated database result.

## Pagination

The current Phase 1 backend list responses do **not** expose a `page / total / totalPages` contract. Some endpoints support a bounded `limit`, but that is not pagination. Therefore the frontend intentionally renders no prototype pagination controls and does not fetch the entire database to simulate pages in React.

When a backend endpoint later exposes server pagination metadata, the page state must be sent to that API, and page must reset to 1 whenever search/filter criteria change. Only then should a shared Pagination component be introduced.
