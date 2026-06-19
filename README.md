# Product Management Dashboard

A Persian (RTL) product management dashboard built with React 19, TypeScript, TanStack Query, and MSW. It supports server-side filtering, optimistic CRUD, async SKU validation, and Persian number/search input.

---

## Install & Run

### Prerequisites

- Node.js 20+
- npm 10+

### Setup

```bash
# Install dependencies (also sets up Husky git hooks via `prepare`)
npm install

# Start dev server — MSW mocks /api/* automatically
npm run dev
```

Open [http://localhost:5173/products](http://localhost:5173/products).

### Other commands

| Command                | Description                   |
| ---------------------- | ----------------------------- |
| `npm run build`        | Type-check + production build |
| `npm run preview`      | Preview production build      |
| `npm run test`         | Vitest unit/integration tests |
| `npm run lint`         | ESLint                        |
| `npm run format`       | Prettier — write              |
| `npm run format:check` | Prettier — check only         |

**Git hooks (Husky):** On every commit, `lint-staged` runs ESLint + Prettier on staged `*.ts` / `*.tsx` files.

---

## Folder Structure (brief)

```
src/
├── features/products/       # Product feature (self-contained domain)
│   ├── api/                 # HTTP, React Query, cache keys
│   ├── hooks/               # Logic — filters, table, forms, page state
│   ├── components/          # Feature UI — table, filters, modals
│   ├── pages/               # Route entry (ProductsPage)
│   └── schemas/             # Zod validation
├── components/              # Shared UI — ui/, table/, layout/, form/
├── routes/                  # App routing — lazy pages, Suspense fallback
├── lib/                     # App-wide — API client, query setup, Persian utils
├── mocks/                   # MSW handlers (dev + tests)
└── test/setup.ts            # Vitest + MSW bootstrap
```

**Rule of thumb:** feature code stays in `features/`; anything reusable across features lives in `components/` or `lib/`.

---

## Key Architectural Decisions

### 1. Feature-based modules

**What:** All product code lives under `src/features/products/`.

**Why:** Keeps API, types, hooks, and UI colocated so the feature can evolve or be removed without touching unrelated code. Matches how teams scale frontends beyond a single page.

### 2. UI / logic separation

**What:** Hooks own state, effects, and business rules; components render markup only. Toasts live in feature hooks (`useProductsPage`, `useProductFormModal`), not in `api/queries.ts`.

**Why:** Easier to test logic without DOM, clearer responsibilities, and reusable UI that does not entangle with data fetching.

### 3. TanStack Query + surgical cache updates

**What:** List/stats queries use granular keys; mutations update cache via `setQueryData` with optimistic create/update/delete and rollback on error.

**Why:** Avoids refetching the full list after every edit (faster UX, less network). Optimistic updates make the UI feel instant while keeping a single source of truth in the query cache.

### 4. Zod + React Hook Form

**What:** `productFormSchema` validates sync rules; async SKU uniqueness runs separately with submit guards.

**Why:** Zod gives typed, composable validation (including cross-field rules like weight required for electronics). RHF keeps forms performant; splitting async SKU checks avoids blocking the resolver on network latency.

### 5. URL-synced filters

**What:** `q`, `status`, `categories`, `page`, and `limit` sync to URL search params; search input is debounced (450 ms).

**Why:** Shareable/bookmarkable filtered views and working browser back/forward — expected behavior for admin tables.

### 6. MSW for dev and tests

**What:** Axios calls `/api/*`; MSW intercepts in dev (service worker) and Vitest (`setupServer`).

**Why:** Same API contract in dev and unit tests without a real backend. Handlers delegate to `mockDb` so behavior stays consistent.

### 7. Persian-first UX

**What:** Persian digits, `fa-IR` formatting, comma decimals (`0,5`), RTL layout, normalized search (`EL-۱۰۰۲` → `EL-1002`).

**Why:** The product targets Persian-speaking users; treating locale as a first-class concern avoids brittle Western-only inputs.

### 8. Routes module + lazy loading

**What:** Route definitions live in `src/routes/`; pages and modals load via `React.lazy` + `Suspense` (main bundle ~300 kB; form modal loads on demand).

**Why:** Keeps `App.tsx` as a thin shell, centralizes routing, and defers heavy UI (forms, dialogs) until the user needs them.

### 9. Server pagination + virtualized rows

**What:** API returns one page at a time (`page`, `limit`); `VirtualizedTable` renders only visible rows via `@tanstack/react-virtual` (supports up to 100 rows/page without 100 DOM nodes).

**Why:** Meets the “large datasets efficiently” requirement — pagination limits data in memory; virtualization limits DOM cost per page.

---

## What I Would Improve With More Time

| Area              | Improvement                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------- |
| **Backend**       | Replace `mockDb` with a real API (e.g. Node + Prisma) and keep the same DTO/mapper layer |
| **Auth**          | Login, roles, and permission-gated actions                                               |
| **Testing**       | E2E with Playwright; component visual regression                                         |
| **Performance**   | Cursor-based infinite scroll as an alternative UX                                        |
| **i18n**          | `react-i18next` for multi-language beyond Persian                                        |
| **Observability** | Error tracking (Sentry), request logging, performance metrics                            |
| **CI**            | GitHub Actions: lint, test, and build on every PR                                        |

---

## Tech Stack

React 19 · TypeScript · Vite · TanStack Query · TanStack Table · React Hook Form · Zod · MSW · Tailwind CSS · Vitest · Husky · Prettier · ESLint
