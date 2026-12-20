# Academic hierarchy API

`GET /api/academic/schools?q=arts&activeOnly=true` returns searchable school records and a `meta.source` field. `GET /api/academic/schools/[slug]` returns a school with active departments. `POST /api/academic/schools` creates a school record after validating the payload with Zod.

For the current foundation, protected writes require `x-admin-api-token` matching the server-side `ADMIN_API_TOKEN` environment variable. This is a temporary backend protection layer; replace it with session-derived administrator authorization when authentication is implemented. Never expose the token to the browser.
