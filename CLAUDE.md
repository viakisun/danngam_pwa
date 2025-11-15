# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**FarmWork Australia** is a Progressive Web App (PWA) connecting agricultural equipment operators with farming jobs across Australia. Built with Next.js 14 App Router, TypeScript, and Tailwind CSS, it's designed as a mobile-first, installable application optimized for iOS and Android.

**Key Characteristics:**
- Static-first architecture with no backend (currently)
- Entire application in a single client component ([app/page.tsx](app/page.tsx))
- 71 hardcoded agricultural jobs across 7 categories in [lib/data/jobs-data.ts](lib/data/jobs-data.ts)
- PWA-native with offline support via service workers
- Zustand installed but not yet implemented

## Common Development Commands

### Development
```bash
# Start development server (PWA disabled in dev mode)
npm run dev

# Production build (generates service worker)
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Testing PWA Locally
```bash
# Build and serve production to test PWA features
npm run build
npm start
# Visit http://localhost:3000 to test PWA installation
```

### Deployment
The app is designed for zero-config Vercel deployment:
```bash
# Push to GitHub, then import to Vercel
git push origin main
```

No environment variables are currently required for deployment.

## Architecture

### Single-Component Application

The entire UI is contained in [app/page.tsx](app/page.tsx) (241 lines). This is **intentional** for MVP simplicity:
- All state management is local `useState`
- No component extraction yet
- Business logic stubs (equipment matching, urgency calculations)
- Ready for componentization when features expand

**Component Structure:**
```
HomePage (Client Component)
├── Header (Region Selector + Actions)
├── Category Filter Pills (horizontal scroll)
├── Job Cards List (filtered by category)
│   ├── Category/Urgency/Equipment Match Badges
│   ├── Job Details (location, dates, description)
│   └── Timeline Progress Bar
└── Fixed Bottom Navigation (5 items)
```

### Data Layer

**Primary Data Source:** [lib/data/jobs-data.ts](lib/data/jobs-data.ts) (1045 lines)

**Structure:**
```typescript
interface Job {
  id: string;                    // e.g., "TL-001", "HT-003"
  title: string;
  sub_category: string;
  crop: string;
  field_type: string;
  area_ha?: number | null;
  area_acres?: number | null;
  location_example: string;      // Victorian/NSW locations
  preferred_window: string;       // Seasonal work windows
  details: string;
  price_aud?: number;
  estimated_weight_kg?: number;
  capacity_type?: string;
}

interface Category {
  category_key: string;
  category_label: string;
  sub_categories: SubCategory[];
  jobs: Job[];                   // Jobs co-located with categories
}

export const jobCategories: Category[];  // 7 categories, 71 total jobs
```

**Categories:**
1. Tillage & Leveling (10 jobs)
2. Seeding & Transplanting (10 jobs)
3. Spraying & Fertilizing (10 jobs)
4. Crop Management (10 jobs)
5. Harvesting & Transport (10 jobs)
6. Support Services (10 jobs)
7. Drying Services (11 jobs)

**Data Access Pattern:**
```typescript
import { jobCategories, type Job } from '@/lib/data/jobs-data';

// All jobs flattened
const allJobs = jobCategories.flatMap(category => category.jobs);

// Filter by category
const filteredJobs = jobCategories
  .find(cat => cat.category_label === selectedCategory)
  ?.jobs || [];
```

### PWA Configuration

**Service Worker Setup:** [next.config.js](next.config.js)
```javascript
const withPWA = require('@ducanh2912/next-pwa').default({
  dest: 'public',              // SW files generated in public/
  register: true,              // Auto-register on page load
  skipWaiting: true,           // Update SW immediately
  disable: process.env.NODE_ENV === 'development',
  sw: 'service-worker.js',
});
```

**PWA Metadata:** [app/layout.tsx](app/layout.tsx)
- Theme color: `#171717` (neutral-900)
- Viewport: `userScalable: false` (fixed mobile layout)
- Manifest: [public/manifest.json](public/manifest.json)

**Service Worker Files (Auto-generated, Git-ignored):**
- `public/sw.js`
- `public/workbox-*.js`
- `public/worker-*.js`

These are created during `npm run build` and should never be manually edited.

### Styling System

**Tailwind Configuration:** [tailwind.config.js](tailwind.config.js)

**Custom Theme:**
- **Colors:** Extended neutral scale (50-900) with `#171717` as neutral-900
- **Fonts:** SF Pro Display stack: `-apple-system, BlinkMacSystemFont, "SF Pro Display", ...`
- **Design Language:** Apple/Western-inspired with rounded-2xl cards, gradient accents

**Custom Utilities:** [app/globals.css](app/globals.css)
```css
.scrollbar-hide       /* Hide scrollbars on category pills */
.safe-area-pb         /* iOS safe area padding for bottom nav */
```

**Color Usage Conventions:**
- Neutral-900: Selected states, dark backgrounds
- Emerald-500/700: Equipment matches, positive states
- Amber/Orange: Medium urgency
- Red-500/700: Urgent jobs (≤3 days left)
- Neutral-50: Main background

### Import Path Alias

All imports use the `@/*` alias (configured in [tsconfig.json](tsconfig.json)):
```typescript
import { jobCategories } from '@/lib/data/jobs-data';
import type { Job } from '@/lib/data/jobs-data';
```

**Never use relative paths** like `../../lib/data/jobs-data`.

### State Management

**Current: Local State Only**
```typescript
const [selectedCategory, setSelectedCategory] = useState('All Jobs');
const [selectedRegion, setSelectedRegion] = useState('Greater Melbourne');
```

**Future: Zustand**
- `zustand@^4.5.0` is installed but unused
- No store files exist yet
- When implementing, create stores in `lib/stores/`

### TypeScript Configuration

**Strict Mode Enabled:** [tsconfig.json](tsconfig.json)
- All types must be explicit
- No `any` types allowed
- Types are defined inline in [lib/data/jobs-data.ts](lib/data/jobs-data.ts)
- No separate `lib/types/` files currently

## Key Patterns & Conventions

### Client Components
All interactivity requires `'use client'` directive at the top of the file:
```typescript
'use client';

export default function Page() {
  const [state, setState] = useState();
  // ...
}
```

### Stub Functions for Future Features
Several functions contain placeholder logic marked with comments:
```typescript
// In app/page.tsx
const calculateMatchRate = (job: Job): number => {
  // Simplified matching logic - can be enhanced
  const baseRate = Math.floor(Math.random() * 30) + 70;
  return baseRate;
};

const checkEquipmentMatch = (): boolean => {
  return Math.random() > 0.3;  // 70% chance
};
```

**These are intentional stubs** demonstrating intended architecture. When implementing real equipment matching:
1. Create equipment profile in Zustand store
2. Match job requirements against user equipment
3. Replace stub logic with real calculations

### Conditional Rendering Patterns
```typescript
{equipmentMatch && (
  <span className="...">Your Equipment Match</span>
)}

{daysLeft <= 3 && (
  <span className="...">Urgent</span>
)}
```

### Australian Localization
- All locations are Victorian/NSW regions: Melbourne, Griffith, Bendigo, Mildura, etc.
- Currency: AUD (`price_aud` field)
- Measurements: Both hectares and acres provided
- Seasons: Australian seasonal windows (e.g., "October to December")

## File Structure

```
farmwork-au/
├── app/
│   ├── layout.tsx          # Root layout, PWA metadata, SEO
│   ├── page.tsx            # Entire application (241 lines)
│   └── globals.css         # Tailwind + custom utilities
├── lib/
│   ├── data/
│   │   └── jobs-data.ts    # Complete job database (1045 lines)
│   └── types/              # Empty (types in jobs-data.ts)
├── components/             # Empty (no shared components yet)
├── public/
│   ├── manifest.json       # PWA manifest
│   ├── icon-192.png        # App icon (192x192)
│   └── icon-512.png        # App icon (512x512)
├── next.config.js          # Next.js + PWA config
├── tailwind.config.js      # Custom neutral theme
├── tsconfig.json           # TypeScript strict mode
└── package.json            # Dependencies
```

## Migration to Backend (Future)

**Current State:** No database, no API routes, no authentication

**Documented Migration Path** (see [DEPLOYMENT.md](DEPLOYMENT.md)):

### 1. Database Integration (Supabase Recommended)
```bash
npm install @supabase/supabase-js
```

**Create:** `lib/supabase.ts`
```typescript
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

**Create API Routes:** `app/api/jobs/route.ts`
```typescript
export async function GET() {
  const { data: jobs } = await supabase
    .from('jobs')
    .select('*')
    .eq('status', 'active');

  return Response.json(jobs);
}
```

**Schema:** Use existing Job interface from [lib/data/jobs-data.ts](lib/data/jobs-data.ts) as schema specification

### 2. Component Extraction
When app grows, extract:
- `components/JobCard.tsx`
- `components/CategoryPill.tsx`
- `components/BottomNav.tsx`
- `components/badges/` (Urgency, Equipment, Category)

### 3. State Management (Zustand)
**Create:** `lib/stores/equipment-store.ts`
```typescript
import { create } from 'zustand';

interface EquipmentStore {
  userEquipment: string[];
  addEquipment: (item: string) => void;
}

export const useEquipmentStore = create<EquipmentStore>((set) => ({
  userEquipment: [],
  addEquipment: (item) => set((state) => ({
    userEquipment: [...state.userEquipment, item]
  })),
}));
```

### 4. Authentication (NextAuth.js or Supabase Auth)
**Option A: NextAuth.js**
```bash
npm install next-auth
```
Create: `app/api/auth/[...nextauth]/route.ts`

**Option B: Supabase Auth** (easier integration)
```bash
npm install @supabase/auth-helpers-nextjs
```

## Important Notes

### Do NOT Create
- Generic documentation files unless explicitly requested
- Test files (no testing framework configured)
- Additional markdown files in root (already have README, DEPLOYMENT, CLAUDE.md)

### Build Process
- **Development:** Service worker is **disabled** (`NODE_ENV === 'development'`)
- **Production:** Service worker auto-generated in `public/` during `npm run build`
- Never manually edit SW files

### Git Workflow
- No git repository initialized yet
- See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment setup

### No Environment Variables
- No `.env.local` file currently
- No `process.env` usage in code
- When adding DB/auth, create `.env.local` and update [.gitignore](.gitignore)

## Design Philosophy

This codebase prioritizes:
1. **Rapid iteration** over architectural purity
2. **Deployment simplicity** over feature completeness
3. **Mobile experience** over desktop
4. **Offline capability** over real-time data
5. **Clear migration path** documented in code and docs

The flat structure is **intentional** - complexity will be added incrementally as features are proven and user feedback is gathered.
