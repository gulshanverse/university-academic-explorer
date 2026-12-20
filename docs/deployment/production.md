# Production deployment

Deploy the Next.js application to Vercel, connect a managed PostgreSQL database, and configure private S3-compatible storage (Cloudflare R2 or equivalent). Required secrets are documented in `.env.example`; never commit a real `.env` file. Before launch, enable malware/file-signature scanning, rate limiting, signed download URLs, database migrations, and an administrator bootstrap procedure.
