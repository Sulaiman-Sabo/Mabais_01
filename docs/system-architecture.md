# MABAIS Dynamic Web Application Architecture

## 1. System Architecture Diagram

```mermaid
flowchart LR
    A[Public Users\nStudents Parents Visitors] --> B[Next.js Frontend\nVercel Hosting]
    C[Admin Users] --> D[Admin Dashboard\nNext.js Protected Routes]
    B --> E[API Gateway Layer\nExpress or NestJS]
    D --> E
    E --> F[(PostgreSQL)]
    E --> G[Object Storage\nS3 or Cloudinary]
    E --> H[Email Provider\nSMTP or SendGrid]
    E --> I[Redis\nRate limiting cache]
    J[WAF + HTTPS + CDN] --> B
    J --> E
```

### Runtime architecture

- Frontend: Next.js App Router with ISR/SSR for public pages and protected admin routes.
- Backend: Node.js API service (recommended NestJS for modular architecture).
- Database: PostgreSQL.
- File storage: S3-compatible bucket for gallery and media uploads.
- Cache/security: Redis for rate limits, token revocation list, and request throttling.

## 2. Database Schema

The SQL DDL is in [docs/database-schema.sql](docs/database-schema.sql).

Core entities:

- users
- roles
- user_roles
- school_info
- leadership_members
- academic_programs
- facilities
- news_articles
- events
- gallery_assets
- admission_applications
- newsletter_subscribers
- audit_logs

## 3. API Endpoint Structure

Base URL: /api/v1

### School Information API

- GET /school-info
- PUT /school-info (admin)
- GET /leadership
- POST /leadership (admin)
- PUT /leadership/:id (admin)
- DELETE /leadership/:id (admin)

### News and Events API

- GET /news
- GET /news/:slug
- POST /news (admin)
- PUT /news/:id (admin)
- DELETE /news/:id (admin)
- GET /events
- POST /events (admin)
- PUT /events/:id (admin)
- DELETE /events/:id (admin)

### Gallery API

- GET /gallery
- POST /gallery/upload (admin)
- PUT /gallery/:id (admin)
- DELETE /gallery/:id (admin)

### Admissions API

- POST /admissions/apply
- GET /admissions/applications (admin)
- GET /admissions/applications/:id (admin)
- PATCH /admissions/applications/:id/status (admin)

### Newsletter API

- POST /newsletter/subscribe
- POST /newsletter/unsubscribe
- GET /newsletter/subscribers (admin)

### Auth API

- POST /auth/login
- POST /auth/refresh
- POST /auth/logout
- POST /auth/change-password

## 4. Backend Folder Structure

Recommended NestJS structure:

```txt
backend/
|-- src/
|   |-- main.ts
|   |-- app.module.ts
|   |-- config/
|   |   |-- env.validation.ts
|   |   |-- configuration.ts
|   |-- common/
|   |   |-- guards/
|   |   |-- decorators/
|   |   |-- filters/
|   |   |-- interceptors/
|   |   |-- pipes/
|   |-- modules/
|   |   |-- auth/
|   |   |-- users/
|   |   |-- school-info/
|   |   |-- leadership/
|   |   |-- academics/
|   |   |-- facilities/
|   |   |-- news/
|   |   |-- events/
|   |   |-- gallery/
|   |   |-- admissions/
|   |   |-- newsletter/
|   |   |-- audit/
|   |-- database/
|   |   |-- entities/
|   |   |-- migrations/
|   |   |-- seeds/
|-- test/
|-- package.json
|-- Dockerfile
|-- .env.example
```

## 5. Admin Dashboard Design

### Pages

- /admin/login
- /admin/dashboard
- /admin/school-info
- /admin/leadership
- /admin/academics
- /admin/facilities
- /admin/news
- /admin/events
- /admin/gallery
- /admin/admissions
- /admin/newsletter
- /admin/settings

### UX modules

- Rich text editor for mission/history/news content.
- Media upload manager with image preview and compression.
- Data tables with filters for admissions and newsletter records.
- Audit timeline showing who changed what and when.

### Roles

- super_admin: full system control.
- content_admin: content and media management.
- admissions_officer: admissions pipeline only.

## 6. Cybersecurity Design

- Input validation: class-validator or Zod validation at every endpoint.
- Rate limiting: IP and user-based throttles using Redis.
- CSRF protection: SameSite cookies + CSRF token for session-based admin actions.
- Secure auth: short-lived access JWT + rotating refresh tokens.
- RBAC: role guard on all admin endpoints.
- Password security: Argon2 hashing, password policy, and lockout after failed attempts.
- Security headers: HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy.
- Upload security: MIME allowlist, max size limits, malware scan hooks.
- HTTPS enforcement: TLS everywhere and secure cookies in production.

## 7. Deployment Plan

### Environment variables

- NEXT_PUBLIC_API_BASE_URL
- API_PORT
- DATABASE_URL
- JWT_ACCESS_SECRET
- JWT_REFRESH_SECRET
- REDIS_URL
- STORAGE_BUCKET
- STORAGE_REGION
- STORAGE_ACCESS_KEY
- STORAGE_SECRET_KEY
- SMTP_HOST
- SMTP_USER
- SMTP_PASS

### Deployment targets

- Frontend: Vercel with custom domain and automatic preview deployments.
- Backend: AWS ECS Fargate or Render/Fly.io managed container service.
- Database: AWS RDS PostgreSQL.
- Cache: AWS ElastiCache Redis.
- Storage: S3 + CloudFront CDN.

### CI/CD pipeline

- Lint + test + type-check on pull requests.
- Build frontend and backend artifacts.
- Run DB migrations before backend rollout.
- Blue/green or rolling deployment for backend service.

### Production hardening checklist

- Enforce HTTPS redirect.
- Rotate secrets regularly.
- Configure WAF rules and bot filtering.
- Enable centralized logs, metrics, and alerts.
- Enable DB backups and point-in-time recovery.
- Add uptime checks and incident response runbook.
