# Local Development & Connectivity — praveenkumar2014/gsareamedu

## Local URLs & Ports
- **Default App Port**: `3000` (`http://localhost:3000`)
- **Databases**: Drizzle ORM, PostgreSQL

## Step-by-Step Local Setup
1. Copy `.env.example` to `.env` (or `.env.local`) if environment variables are required.
2. Start local database / Docker services if applicable (`docker compose up -d`).
3. Install packages: `npm ci || npm install`
4. Start the application: `npm run dev`

## Build & Test Commands
- Build: `npm run build`
- Test: `npm run test`
- Lint: `npm run lint`
