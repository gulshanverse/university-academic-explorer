# Academic hierarchy API

Public reads include `GET /api/academic/schools?q=arts&activeOnly=true`, `GET /api/academic/schools/[slug]`, and collection reads for departments, programmes, academic years, programme-year links, semesters and subjects.

Protected writes support `POST`, `PATCH`, `DELETE` or safe deactivation across the hierarchy. Every body is validated with Zod. Administrative writes require a trusted server-side session with `role=ADMIN`; unauthenticated requests return `401`, insufficient roles return `403`, duplicates return `409`, and referenced records cannot be destructively deleted.

Authentication is provided by Auth.js with Google OAuth and JWT sessions. A successful sign-in upserts the email into the Prisma `User` table as `STUDENT` by default; the role is hydrated from that server-side row on each JWT callback. The browser must not send or control a role header. The optional `AUTH_DEV_BYPASS=true` adapter is server-only, intended for local tests, and is rejected whenever `NODE_ENV=production`.
