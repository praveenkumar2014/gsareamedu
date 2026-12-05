# Troubleshooting — praveenkumar2014/gsareamedu

## Common Issues
1. **Missing dependencies (`node_modules` not found)**: Run `npm ci || npm install`.
2. **Missing environment variables**: Compare `.env` against `.env.example` and `ENVIRONMENT_VARIABLES.md`.
   - Missing in `.env.example` per static scan: ADMIN_EMAIL, ADMIN_NAME, ADMIN_PASSWORD, CHROMIUM_PATH, NODE_ENV, PREVIEW_MODE, TEST_ADMIN_EMAIL, TEST_ADMIN_PASSWORD, TEST_BASE_URL
3. **Port `3000` already in use**: Check with `lsof -i :3000` and stop conflicting processes or override `PORT`.
4. **Build status from last audit**: `NOT_INSTALLED` (node_modules not present; dependencies not installed).
