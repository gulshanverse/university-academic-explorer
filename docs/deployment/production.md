# Production deployment

Deploy the Next.js application to Vercel, connect a managed PostgreSQL database, and configure private S3-compatible storage. Required secrets are documented in `.env.example`; never commit a real `.env` file.

## Academic foundation setup

1. Configure `DATABASE_URL`.
2. Run `npm run db:generate`.
3. Run `npx prisma migrate deploy`.
4. Run `npm run db:seed` to add the verified GGV school catalog.
5. Configure the future authentication provider so `getAuthContext` returns trusted server-side sessions.
6. Keep `AUTH_DEV_BYPASS=false` and `ALLOW_SETUP_CATALOG=false` in production.

The current academic write APIs require an authenticated ADMIN role. The development role adapter is intentionally disabled in production. Before launch, also enable rate limiting, signed file URLs, malware scanning, audit logging and an administrator bootstrap procedure.
