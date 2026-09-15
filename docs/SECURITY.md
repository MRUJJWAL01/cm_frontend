# Frontend security rules

1. Only browser-safe configuration belongs in `VITE_*`; currently the frontend needs only `VITE_API_URL`.
2. Never expose `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `DATABASE_URL`, PostgreSQL credentials, Prisma configuration, seed passwords, or backend service secrets to Vite.
3. Access tokens are memory-only. Refresh tokens are backend-issued HttpOnly cookies and are intentionally inaccessible to React.
4. Do not persist authentication tokens in localStorage/sessionStorage or manually read/write the refresh cookie.
5. Render backend text through React's normal escaped JSX. Do not introduce `dangerouslySetInnerHTML` or other raw-HTML sinks for API content.
6. UI role checks only improve usability. Server-side Express authorization is authoritative.
