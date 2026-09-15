# Phase 1 Visual Acceptance

The supplied prototype remains the visual reference for the React/Vite frontend. The final UI intentionally preserves its core product language: `#f4f6f8` application background, `#172033` navigation, blue primary actions, white bordered surfaces, compact status pills, dense operational tables, sticky top navigation, modal forms, responsive navigation drawer, and desktop-first information density.

## Critical Phase-1 navigation

The critical navigation routes are implemented screens rather than placeholders: Dashboard, Orders, Inventory, Stock Ledger, Payments, Invoices, Foods / Menu, Categories, Members (role-aware), and Reports. There are no `Coming Soon` pages in this path. Primary calls to action on these screens are tied to routes, forms, filters, refreshes, print, or backend mutations.

## Content rules

Runtime business content comes from the backend. Empty states and field placeholders are instructional UI copy, not fake records. Lorem Ipsum, debug panels, hardcoded dashboard/order/payment/invoice records, and prototype-only fake business content are not permitted in the packaged frontend.

## Consistency

Shared layout, page headings, cards/panels, tables, badges, forms, dialogs, loading/error/empty states and responsive behavior are used to keep core and useful secondary screens visually recognizable as one product. Secondary backend-backed screens use the same panel/table/form surface treatment instead of falling back to unstyled generic markup.
