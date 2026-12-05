# Backend Deployment Guide — praveenkumar2014/gsareamedu

## Runtime & Stack
- **Stack**: Next.js, React, Tailwind CSS
- **Databases**: Drizzle ORM, PostgreSQL
- **Port**: `3000`
- **Health Route Detected**: `False`

## Server Environment Variables
- `ADMIN_EMAIL`
- `ADMIN_NAME`
- `ADMIN_PASSWORD`
- `CHROMIUM_PATH`
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `NODE_ENV`
- `POSTGRES_PASSWORD`
- `PREVIEW_MODE`
- `TEST_ADMIN_EMAIL`
- `TEST_ADMIN_PASSWORD`
- `TEST_BASE_URL`

## Production Checklist
- Bind to `0.0.0.0:3000` inside containers.
- Configure strict CORS allowlists for production frontend origins.
- Configure structured logging and `/api/health` (or `/health`) readiness probe.
- Run database migrations before traffic cutover; keep previous container image tag for rollback.
