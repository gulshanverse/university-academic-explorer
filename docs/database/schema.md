# Database schema

`prisma/schema.prisma` contains the normalized starting model. Academic hierarchy records are soft-deactivatable and use slugs for stable URLs. `PYQDocument` is separated from `UploadSubmission` so moderation state and resource metadata can evolve independently. Bookmarks use a composite primary key to prevent duplicates.
