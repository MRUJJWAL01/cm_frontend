# Frontend environment configuration

The frontend reads its backend base URL only from Vite environment configuration.

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Copy `.env.example` to `.env` for local development. For staging/production, provide the same `VITE_API_URL` variable through that environment's deployment configuration. Changing the backend host therefore does not require editing React source files.

Only values safe to expose to browser JavaScript may use the `VITE_` prefix. Never place `DATABASE_URL`, PostgreSQL credentials, JWT signing/refresh secrets, Prisma configuration, seed passwords, or other backend secrets in frontend environment files.
