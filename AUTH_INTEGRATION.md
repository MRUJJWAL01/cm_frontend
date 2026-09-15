# Authentication integration

Verified against the Phase-1 Express backend in this project family.

- `POST /api/v1/auth/login` body `{ "email": string, "password": string }`; response `data.user` + `data.accessToken`; backend sets `refreshToken` as HttpOnly cookie.
- `POST /api/v1/auth/refresh`; browser sends the HttpOnly cookie via Axios `withCredentials`; backend rotates it and returns `data.accessToken`.
- `GET /api/v1/auth/me` requires `Authorization: Bearer <accessToken>` and returns `data.user`.
- `POST /api/v1/auth/logout` revokes/clears the refresh session.

The access token is intentionally kept only in module memory. The refresh token is never read, stored, or exposed by React. On initial load the app attempts refresh then `/auth/me`. A protected request receiving 401 performs one shared refresh attempt and retries once; concurrent 401s reuse the same refresh promise.

## Controlled access-token refresh
Protected API requests refresh only after a `401`. A request is marked after its first refresh attempt so it cannot loop. Concurrent `401` responses share one refresh promise. The refresh call uses a dedicated Axios client with `withCredentials: true`, so the HttpOnly refresh cookie stays browser-managed and the refresh request cannot recursively trigger its own interceptor. `403` and other ordinary authorization/business errors never trigger refresh. If refresh fails, the in-memory access token and AuthContext user are cleared; the protected router then redirects to `/login`.
