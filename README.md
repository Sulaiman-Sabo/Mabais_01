# Greenfield Academy Frontend

Modern, responsive, and accessible school website UI built with Next.js, Tailwind CSS, Heroicons, Framer Motion, and Headless UI.

## 1. Complete Site Map

- /
- /about
- /academics
- /admissions
- /student-portal
- /student-portal/dashboard
- /staff-portal
- /staff-portal/dashboard
- /news-events
- /gallery
- /contact

Shared layout elements:

- Global navigation bar
- Global footer with quick links, social icons, newsletter

## 2. UI Wireframes For All Pages

### Home

- Top: Sticky navbar (logo, nav links, Apply Now)
- Hero: Tagline + intro + CTAs
- Intro block: School summary + enrollment card
- Highlights grid: Programs, achievements, news
- Latest news cards
- Footer

### About

- Header banner
- Two-column history and mission/vision cards
- Leadership team card
- Facilities list card
- Full-width campus image
- Footer

### Academics

- Header banner
- Departments card
- Courses offered card
- Academic calendar card
- Faculty highlights card
- Footer

### Admissions

- Header banner
- Requirements card
- Application process card
- Application form section
- Scholarship modal trigger
- Footer

### Student Portal (UI)

- Login screen with notice alert
- Email/password form
- Link to dashboard preview

Student Dashboard:

- Left sidebar navigation
- Main area with course materials card
- Assignments card
- Notifications panel

### Staff Portal (UI)

- Login screen with notice alert
- Email/password form
- Link to dashboard preview

Staff Dashboard:

- Left sidebar navigation
- Upload resources interface
- Student performance management table

### News and Events

- Header banner
- Blog-style news card list
- Event calendar panel
- Featured announcements panel

### Gallery

- Header banner
- Responsive photo grid
- Video gallery placeholder panel
- Activity highlights panel

### Contact

- Header banner
- Contact form
- School details card
- Embedded location map card

## 3. Component Design System

Core reusable components:

- Navbar: responsive desktop/mobile navigation with active states
- Footer: quick links, social icons, newsletter form
- Button: primary, secondary, ghost variants
- Card: reusable surface for content blocks
- FormField: consistent labels, inputs, focus states
- Modal: Headless UI dialog for admissions details
- DashboardSidebar: role-based student/staff menu
- NotificationAlert: accessible status/announcement banner
- PageHeader: consistent hero banner for inner pages

Design tokens (Tailwind theme extension):

- Brand palette: green-based educational tone
- Accent palette: warm action emphasis
- Ink palette: text and neutral surfaces
- Soft shadow and layered aura background gradients

Accessibility foundations:

- Skip-to-content link
- Semantic sections and headings
- Form labels and focus-visible states
- ARIA labels for controls and icon links
- Sufficient text/background contrast

## 4. Folder Structure For The Frontend Project

```txt
.
|-- package.json
|-- tailwind.config.ts
|-- tsconfig.json
|-- next.config.ts
|-- src
|   |-- app
|   |   |-- about/page.tsx
|   |   |-- academics/page.tsx
|   |   |-- admissions/page.tsx
|   |   |-- contact/page.tsx
|   |   |-- gallery/page.tsx
|   |   |-- news-events/page.tsx
|   |   |-- staff-portal/page.tsx
|   |   |-- staff-portal/dashboard/page.tsx
|   |   |-- student-portal/page.tsx
|   |   |-- student-portal/dashboard/page.tsx
|   |   |-- globals.css
|   |   |-- layout.tsx
|   |   |-- page.tsx
|   |-- components
|   |   |-- dashboard/DashboardSidebar.tsx
|   |   |-- layout/Footer.tsx
|   |   |-- layout/Navbar.tsx
|   |   |-- layout/PageHeader.tsx
|   |   |-- sections/AdmissionsModalCTA.tsx
|   |   |-- sections/HomeHero.tsx
|   |   |-- ui/Button.tsx
|   |   |-- ui/Card.tsx
|   |   |-- ui/FormField.tsx
|   |   |-- ui/Modal.tsx
|   |   |-- ui/NotificationAlert.tsx
|   |-- lib/data.ts
|   |-- types/index.ts
```

## 5. Implementation Code Using React/Next.js

Implemented using:

- Next.js App Router for route-based page architecture
- TypeScript for strict typing and maintainability
- Componentized UI with reusable primitives and layout blocks
- Role-based portal UIs for student/staff experiences

## 6. Styling Using Tailwind CSS

Implemented styling approach:

- Mobile-first utility classes
- Extended theme tokens in tailwind config
- Reusable component variants for consistent look and feel
- Visual hierarchy with spacing, rounded surfaces, contrast, and shadow depth

## 7. Responsive Design Implementation

Breakpoints used:

- Mobile defaults for all sections
- `sm` and `md` breakpoints for grid and typography scaling
- `lg` layouts for multi-column dashboard and content sections

Responsive behavior highlights:

- Collapsible mobile navigation
- Grid transforms from single-column to multi-column
- Dashboard layouts adapt from stacked to sidebar + content
- Media elements use fluid sizing and object-fit

## 8. Instructions For Running The Project Locally

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Start production server:

```bash
npm run start
```

## 9. Preparation For Backend API Integration

Suggested integration plan:

- Create `src/lib/api/` for fetch wrappers and endpoint modules
- Introduce environment-based config using `.env.local`:
  - `NEXT_PUBLIC_API_BASE_URL`
- Replace static data with API calls in:
  - news/events modules
  - admissions form submission
  - student/staff authentication flow
  - dashboard resources and notifications
- Add typed DTOs/interfaces in `src/types` for request/response models
- Introduce server actions or route handlers for secure form relay where needed
- Add loading, error, and empty states per page for resilient UX
- Add auth guard middleware for portal dashboards once backend auth exists

---

This frontend is production-oriented, componentized, and ready to connect with backend services.
# Mabais_01
