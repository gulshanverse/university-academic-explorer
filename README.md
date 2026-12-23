# GGV Academic Explorer

A centralized academic resource platform for Guru Ghasidas Vishwavidyalaya, providing Previous Year Question Papers (PYQs), syllabi, study notes and academic resources to help students access, explore and prepare smarter.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Copy `.env.example` to `.env` before connecting PostgreSQL and object storage. For authenticated local testing, set `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` for a Google OAuth client and use callback URL `http://localhost:3000/api/auth/callback/google`. The optional `AUTH_DEV_BYPASS=true` adapter is development-only and must remain `false` in production. The UI uses verified-empty states rather than fabricated academic records or paper counts.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Architecture

- Next.js App Router + TypeScript
- PostgreSQL + Prisma schema in `prisma/schema.prisma`
- Private object storage planned through S3-compatible environment variables
- Moderation-first document lifecycle: pending → approved/rejected/correction requested
- Extensible academic hierarchy: University → School → Department → Programme → Academic Year → Semester → Subject → PYQDocument

See `docs/architecture/overview.md`, `docs/database/schema.md`, `docs/api/README.md` and `docs/deployment/production.md` for implementation details.
