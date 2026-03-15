# MABAIS Academy Web Application

This repository contains the school website frontend and the architecture package for backend implementation.

## Current Status

- Phase 1 content integration is active.
- Frontend content now reads from a centralized JSON file.
- Backend architecture, schema, API design, admin dashboard design, and deployment plan are documented.

## Phase 1: Content Configuration

Administrator-editable content source:

- [src/content/site-content.json](src/content/site-content.json)

Typed content model:

- [src/types/content.ts](src/types/content.ts)

Frontend content adapters:

- [src/lib/siteContent.ts](src/lib/siteContent.ts)
- [src/lib/data.ts](src/lib/data.ts)

## Phase 2-6 Architecture Outputs

1. System architecture diagram and technical blueprint:
- [docs/system-architecture.md](docs/system-architecture.md)

2. PostgreSQL schema:
- [docs/database-schema.sql](docs/database-schema.sql)

3. Backend scaffold and environment template:
- [backend/README.md](backend/README.md)
- [backend/.env.example](backend/.env.example)

## Run Frontend Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

## Next Backend Implementation Steps

1. Initialize NestJS in [backend](backend).
2. Implement modules based on API contracts in [docs/system-architecture.md](docs/system-architecture.md).
3. Apply schema from [docs/database-schema.sql](docs/database-schema.sql).
4. Connect frontend API calls to backend endpoints.
