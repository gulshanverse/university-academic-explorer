# API plan

Planned route groups include `/api/auth`, `/api/academic`, `/api/pyqs`, `/api/uploads`, `/api/bookmarks`, `/api/reports`, and `/api/admin`. All write routes must validate payloads server-side, derive the user role from the session, and record moderation-sensitive activity in an audit log.
