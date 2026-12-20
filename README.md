# GGV Academic Explorer

A community-driven academic resource platform for Guru Ghasidas Vishwavidyalaya. The first phase establishes a responsive discovery experience, academic directory, contribution entry point and a database-driven schema designed for moderated PYQ sharing.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Copy `.env.example` to `.env` before connecting PostgreSQL and object storage. The current UI uses verified-empty states rather than fabricated institutional data or fake paper counts.

## Quality checks

```bash
npm run typecheck
npm run build
```

## Architecture

- Next.js App Router + TypeScript
- PostgreSQL + Prisma schema in `prisma/schema.prisma`
- Private object storage integration planned through S3-compatible environment variables
- Moderation-first document lifecycle: pending → approved/rejected/correction requested
- Academic hierarchy is normalized and extensible: School → Department → Programme → Semester → Subject → PYQDocument

See `docs/architecture/overview.md`, `docs/database/schema.md`, and `docs/deployment/production.md` for the implementation plan.
