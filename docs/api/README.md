# Academic hierarchy API

Public reads include `GET /api/academic/schools?q=arts&activeOnly=true`, `GET /api/academic/schools/[slug]`, and collection reads for departments, programmes, academic years, programme-year links, semesters and subjects.

Protected writes support `POST`, `PATCH`, `DELETE` or safe deactivation across the hierarchy. Every body is validated with Zod. Administrative writes require a trusted server-side session with `role=ADMIN`; unauthenticated requests return `401`, insufficient roles return `403`, duplicates return `409`, and referenced records cannot be destructively deleted.

`AUTH_DEV_BYPASS=true` is a development-only adapter for local UI testing using `x-development-role: ADMIN`. It is disabled in production and does not represent production authentication.
