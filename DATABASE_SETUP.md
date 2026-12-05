# Database Setup — praveenkumar2014/gsareamedu

## Detected Database / ORM Technologies
Drizzle ORM, PostgreSQL

## Setup & Migrations
- Configure connection strings via `.env` (e.g. `DATABASE_URL`, `SUPABASE_URL`, `CONVEX_DEPLOYMENT`) — never commit real credentials.
- Run project-specific schema push / migration commands (e.g., `npx prisma migrate deploy`, `npx drizzle-kit push`, `supabase db push`, or `npx convex deploy`).
- Never run destructive resets against production databases.
