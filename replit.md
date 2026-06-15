# Maa Caterers & Wedding Planner

Premium luxury catering & wedding planning website for Ravindra Mohan Soni, based in Jabalpur, India. Black & gold (#0B0B0B, #D4AF37) luxury theme. Pure vegetarian. 20+ years in business.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080, path `/api`)
- `pnpm --filter @workspace/maa-caterers run dev` — run the frontend (port 19866, path `/`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — express-session secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5 (port 8080, path prefix `/api`)
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Frontend: React + Vite + TailwindCSS v4 + shadcn/ui
- Routing: wouter v3 (FLAT routes — no nested Switch)
- State: TanStack Query, CartContext, LanguageContext

## Where things live

- `lib/api-spec/openapi.yaml` — source of truth for all API contracts
- `lib/db/src/schema/` — Drizzle ORM schemas (bookings, menu, gallery, testimonials)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/maa-caterers/src/pages/` — All frontend pages
- `artifacts/maa-caterers/src/contexts/` — LanguageContext (EN/HI), CartContext
- `artifacts/maa-caterers/public/images/` — Hero and service images
- `attached_assets/` — Logo & brand assets (accessed via `@assets/` Vite alias)

## Architecture decisions

- **Flat Wouter routing**: Nested `Switch` inside a catch-all `/:rest*` route causes Wouter v3 to silently skip rendering. Always use flat routes in the top-level Switch.
- **Google Fonts in index.html**: Tailwind v4's PostCSS pipeline errors on `@import url(...)` inside CSS files; move font imports to `<link>` tags in index.html.
- **Admin auth**: Session-based via `express-session`. Admin credentials from env vars `ADMIN_USERNAME`/`ADMIN_PASSWORD` (defaults: `admin`/`MaaCaterers@2024`).
- **Menu seeding**: 148 menu items across 21 categories pre-seeded into PostgreSQL. Re-seed by running the seed script.
- **API base path `/api`**: All API routes prefixed with `/api`. Frontend uses relative URLs — the shared proxy routes `/api/*` to the API server and `/` to the Vite dev server.

## Product

- **Public site**: Home, Services, Menu (individual checkbox selector), Book Event (multi-step form + PDF + WhatsApp), Gallery, About, Contact
- **Language switcher**: EN ↔ हिंदी (localStorage-persisted)
- **PDF generation**: jsPDF + jspdf-autotable (booking summary in English & Hindi)
- **WhatsApp integration**: Pre-filled message to +91 8827947091
- **Admin dashboard**: Login-protected. Manage bookings (status updates), menu items (CRUD), view stats.

## User preferences

- Owner: Ravindra Mohan Soni
- Phone: +91 8120327181, +91 8827947091 (WhatsApp)
- Location: Amkhera, Kudwari, Near Khermai Mandir, Ward No. 74, Jabalpur MP 482004
- Colors: Background #0B0B0B, Gold #D4AF37
- Pure vegetarian only

## Gotchas

- **Never use nested Switch in Wouter** — causes silent blank page. Use flat route list.
- **@assets/ alias** points to `../../attached_assets` (monorepo root), NOT to `public/images/`. Use `/images/filename.png` for public assets.
- Run `pnpm --filter @workspace/api-spec run codegen` after any OpenAPI spec change before editing route handlers.
- `pnpm --filter @workspace/db run push` for schema changes (dev only).

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
