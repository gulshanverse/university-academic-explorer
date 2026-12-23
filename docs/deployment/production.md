# Production deployment

Deploy the Next.js application to Vercel, connect a managed PostgreSQL database, and configure private S3-compatible storage. Required secrets are documented in `.env.example`; never commit a real `.env` file.

## Academic foundation setup

1. Configure `DATABASE_URL`.
2. Run `npm run db:generate`.
3. Run `npx prisma migrate deploy`.
4. Run `npm run db:seed` to add the verified GGV school catalog.
5. Configure Auth.js with `AUTH_SECRET`, `AUTH_TRUST_HOST=true`, `AUTH_GOOGLE_ID`, and `AUTH_GOOGLE_SECRET`; register the production callback URL as `/api/auth/callback/google`.
6. Keep `AUTH_DEV_BYPASS=false` and `ALLOW_SETUP_CATALOG=false` in production.

The current academic write APIs require an authenticated `ADMIN` role. The development role adapter is intentionally disabled in production, and role values are loaded from Prisma rather than client headers. Before launch, run `npx prisma migrate deploy`, seed only against the intended database, and verify a real sign-in plus CRUD flow. This sandbox has no trusted PostgreSQL credentials, so live migration, seed, and CRUD verification have not been performed here. Also enable rate limiting, signed file URLs, malware scanning, audit logging, and an administrator bootstrap procedure.
