# Database schema

The normalized Prisma schema models the full hierarchy:

`University → School → Department → Programme → AcademicYear → Semester → Subject → PYQDocument`

`ProgrammeAcademicYear` is a join model so cohorts can vary by programme. Semesters optionally reference an academic year and use a compound uniqueness rule per programme/cohort/number. Schools, departments and programmes have `isActive` soft-deletion flags, while verified records carry `isVerified` and `sourceUrl` metadata.

The first migration is in `prisma/migrations/0001_academic_foundation/migration.sql`. Apply it with `npx prisma migrate deploy` after configuring `DATABASE_URL`, or use `npm run db:migrate` during local development.
