# Architecture overview

The application uses Next.js App Router for server-rendered discovery pages and route handlers for hierarchy administration. Public hierarchy pages call the Prisma-backed academic service and fall back only to a clearly labelled verified setup catalog when a database is not configured locally.

The academic model is intentionally extensible: departments, programmes, academic years, semesters and subjects are records rather than frontend constants. Mutating school records requires the constant-time-comparison protected `ADMIN_API_TOKEN` header until full session authentication lands in the next phase.

## Verified source note

The official GGV schools page currently lists 11 schools, while the product brief describes nine. The seed uses the current official page verbatim and does not invent or suppress records. See `src/lib/verified-schools.ts` for the source URL and the 11 verified school names.
