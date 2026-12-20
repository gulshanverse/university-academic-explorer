# Architecture overview

The application uses Next.js App Router for server-rendered public discovery pages and route handlers for authenticated mutations. The domain model separates academic hierarchy from resource records so administrators can configure GGV's schools and curriculum without frontend changes.

The first feature branch intentionally ships a polished public shell with honest empty states. Authentication, storage, moderation, and database-backed search should land as separate branches from `develop`.
