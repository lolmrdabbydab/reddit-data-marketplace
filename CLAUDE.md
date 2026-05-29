# Reddit Data Marketplace — Project Overview

## Purpose
UI-only prototype for a group project presentation. Goal is **screenshots for slides**, not a production deployment. No backend, no auth, all data is hardcoded/mocked.

## What the Product Is
Self-serve marketplace where businesses (any size) can filter, preview, and purchase authenticated Reddit data — anonymized and AI-filtered. Reddit currently sells data in one-off deals; this makes it automated and accessible.

## Data Pipeline (backend context, not implemented here)
1. Ingest Reddit posts & comments
2. Anonymize PII → typed placeholders (`USERNAME_1`, `AGE_28`)
3. AI filter removes AI-generated content, keeps authentic human posts
4. Store with metadata: subreddit, upvotes, language, labels, etc.

## Customer Journey (3 pages — 2-step flow)

| Route | Page | Purpose |
|---|---|---|
| `/` | Landing | Hero + feature grid + pricing tiers |
| `/query-builder` | QueryBuilder | Filters + results/visualizations (merged) |
| `/checkout` | Checkout | Format selector + order summary + email delivery |

> `Processing.tsx` and `Results.tsx` files exist but are **dead code** — not in `routes.ts`. Content was merged into QueryBuilder.

## Navigation (`Navigation.tsx`)
- Sticky top bar, white bg, 56px height
- Brand: **DataVault** logo (Database icon, orange bg) + "DataVault" text
- Links: Home (`/`), Browse Data (`/query-builder`)
- CTA button: "Get Started" → `/query-builder`

## Page Details

### Landing (`Landing.tsx`)
- Dark hero (`#0D0D0D`, 360px height) with `#FF4500` accent, radial gradient overlay
- Hero CTAs: "Start Building Dataset" → `/query-builder`, "View Documentation" (static button)
- 6 feature cards with **lucide-react icons** (orange): Lock, Bot, Filter, Tag, BarChart2, Zap
- 3 pricing tiers in `#FFF0EB` strip: Starter $99, Professional $499 (ring-2 ring-[#FF4500] highlight), Enterprise Custom
- All "Get Started" buttons on pricing tiers → `/query-builder`

### QueryBuilder (`QueryBuilder.tsx`) — main page
**Step bar**: `[1] Search & View` → `[2] Download` (Step 2 activates when state = `done`)

**Left sidebar filters (300px):**
- **Post**: Post Type (select: All/Text/Link/Comments), Post Date (date range 2026-05-01 → 2026-05-29), Min Upvotes (default 100), Languages (custom `MultiSelect` dropdown, default: English + Spanish)
- **Subreddit**: Name (r/), Topic (default "programming"), Min Followers (default 50000), Keyword (default "programming, coding, developer")
- **User**: Gender (checkboxes: All Genders/Male/Female), Age Range (min 25, max 45), Country of Origin (custom `MultiSelect`, defaults: US/UK/CA/DE/IN)
- **Label Taxonomy**: chip list with X buttons, add via text input (Enter key), starts with Python/JavaScript/Java/C++
- **Run Query →** button at bottom; estimated record count below

**Right panel — 3 states:**
- `idle` → `PopularDatasetsPanel`: 4 cards (2×2 grid): Tech Discussions, Gaming Community, Science Q&A, Finance Talk — each with subreddits, record count, price, "Quick Preview" button (triggers loading)
- `loading` → `LoadingPanel`: spinner + progress bar (animate-pulse at 60%) + 5-step list (3s timeout → done)
- `done` → `ResultsPanel`: stat cards + 6 charts + sample table + download bar

**Charts (recharts + react-simple-maps, world-atlas local):**
- Label Distribution — Pie (Python 35%/JS 30%/Java 20%/C++ 15%) — "Skew Warning" badge
- Age Distribution — Pie (18-24 24%, 25-34 27%, 35-44 26%, 45+ 23%) — "Balanced" badge
- Gender Distribution — Pie (Male 60%/Female 35%/Other 5%)
- Top Subreddits — Horizontal BarChart (r/programming 320K, r/webdev 280K, r/learnprogramming 150K, r/java 97K)
- Language Breakdown — custom progress bars (EN 85%, ES 8%, DE 4%, FR 3%)
- Country of Origin — Choropleth map via `react-simple-maps` + `world-atlas/countries-110m.json` (local, not CDN), orange scale, `react-tooltip` on hover

**Sample Data Table columns:** User, Age, Gender, Language, Country, Subreddit, Type (POST=blue/COMMENT=purple badge), Upvotes, Labels, Post Date
- 5 hardcoded rows with realistic multilingual content (one ES post)
- Click any row → shadcn `Dialog` modal showing pretty-printed JSON (includes `content` field with full realistic post text)

**Download bar** (bottom of ResultsPanel): 847,234 records, $847.23, "API Pull" button + "Checkout" link → `/checkout`

### Checkout (`Checkout.tsx`)
- Centered card layout (max-w-2xl)
- Order summary: 847,234 records $847.23 + Semantic labeling + PII anonymization + AI filtering (included) — total $847.23
- Format selector (radio, border highlight on select): JSONL / CSV / Parquet / API Pull
- Email input + green "Confirm & Pay" button (Check icon)
- Static: no actual payment processing

## Tech Stack
- React 18 + TypeScript
- Vite 6 (dev server: `npm run dev`) + `vite-plugin-singlefile` (for single-file build)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- shadcn/ui components (Radix UI primitives) — Dialog used for row preview modal
- recharts 2.x — all chart data hardcoded
- react-simple-maps 3.x + react-tooltip 6.x — choropleth map
- world-atlas 2.x — bundled geo JSON (local import, no CDN)
- react-router v7
- lucide-react icons (used in all pages)
- @mui/material + @mui/icons-material (installed, not used in main pages)
- motion (framer-motion v12 successor, installed, not used in main pages)

## File Structure
```
src/app/
  App.tsx              — RouterProvider wrapper
  routes.ts            — 3 active routes: /, /query-builder, /checkout
  components/
    Navigation.tsx     — shared nav bar ("DataVault" brand)
    ui/                — shadcn/ui primitives
  pages/
    Landing.tsx        — ✅ active
    QueryBuilder.tsx   — ✅ active (main page)
    Checkout.tsx       — ✅ active
    Processing.tsx     — ❌ dead code (old standalone page)
    Results.tsx        — ❌ dead code (old standalone page)
```

## Design Tokens
- Background: `#F7F5F3` (warm off-white)
- Primary accent: `#FF4500` (Reddit orange)
- Hover: `#FF5722`
- Dark sections: `#0D0D0D`
- Highlight bg: `#FFF0EB`
- Input bg: `#F3F3F5`
- Cards: white with `rounded-xl`

## Running Locally
```bash
npm install
npm run dev
# Opens at http://localhost:5173
```

## Key Constraints
- All data is **hardcoded** — no API calls
- No auth, no real payments
- Focus: pixel-quality screenshots for presentation slides
- Reply style: short, bullet-point, concise even at cost of grammar
