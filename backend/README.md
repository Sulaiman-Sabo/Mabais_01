# Backend Blueprint (Phase 2+)

This folder contains the backend architecture scaffold for the dynamic MABAIS website.

## Recommended Stack

- Runtime: Node.js
- Framework: NestJS (preferred) or Express
- Database: PostgreSQL
- Auth: JWT (access + refresh tokens)
- Cache/Rate Limiting: Redis
- Storage: S3-compatible object storage

## Module Ownership

- auth: login, refresh, role guards
- school-info: school profile and leadership management
- news: article CRUD and publishing
- events: events CRUD and scheduling
- gallery: media upload and asset metadata
- admissions: application intake and workflow status
- newsletter: subscribe/unsubscribe and admin export

## Next Implementation Steps

1. Initialize NestJS project files in this folder.
2. Configure TypeORM or Prisma with PostgreSQL.
3. Implement entities based on [docs/database-schema.sql](../docs/database-schema.sql).
4. Implement API contracts from [docs/system-architecture.md](../docs/system-architecture.md).
5. Add automated tests and CI workflow.
