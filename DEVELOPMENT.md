# Development Guide — praveenkumar2014/gsareamedu

## Detected Stack
Next.js, React, Tailwind CSS

## Scripts
- `dev`: `next dev apps/web -H 0.0.0.0`
- `build`: `next build apps/web`
- `start`: `next start apps/web -H 0.0.0.0`
- `typecheck`: `tsc --noEmit -p apps/web/tsconfig.json`
- `lint`: `eslint apps/web packages tests scripts --ext .ts,.tsx,.js,.mjs`
- `db:migrate`: `tsx scripts/migrate.ts`
- `db:validate`: `drizzle-kit check`
- `admin:create`: `tsx scripts/create-admin.ts`
- `test`: `node --import tsx --test tests/*.test.ts`
- `test:e2e`: `playwright test`

## Development Workflow
1. Install dependencies: `npm ci || npm install`
2. Configure local environment variables (see `ENVIRONMENT_VARIABLES.md`).
3. Start dev server: `npm run dev`
4. Run quality checks before committing (`lint`, `typecheck`, `test`, `build` where configured).
