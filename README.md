# The Builder House

A premium landing page and waitlist system for validating demand for an affordable hostel + coworking space in Hyderabad.

**Live. Work. Build.**

## Tech Stack

- **Frontend:** Next.js 16 + TypeScript + Tailwind CSS v4 + Framer Motion
- **Backend:** Supabase (PostgreSQL)
- **Deployment:** Vercel

## Pages

| Route | Description |
|-------|-------------|
| `/` | Hero landing page |
| `/about` | Why we're building this |
| `/features` | Stay, Workspace, Community |
| `/pricing` | Founding member pricing |
| `/location` | Map + location info |
| `/vision` | Today vs Tomorrow |
| `/waitlist` | Waitlist signup form |
| `/admin` | Admin dashboard (password protected) |
| `/success` | Post-signup confirmation |

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

Create the `waitlist` table in your Supabase SQL Editor:

```sql
create table waitlist (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  email text not null unique,
  phone text not null,
  city text not null,
  occupation text not null,
  interested_in text[] not null,
  stay_duration text not null,
  pricing_interest text not null,
  additional_comments text,
  created_at timestamp with time zone default now()
);

create index idx_waitlist_created_at on waitlist (created_at);

alter table waitlist enable row level security;

create policy "Allow public inserts" on waitlist
  for insert with check (true);

create policy "Allow public reads" on waitlist
  for select using (true);

grant all on public.waitlist to service_role;
grant select, insert on public.waitlist to anon;
```

### 3. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your Supabase keys:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin Dashboard

Visit `/admin` to access the waitlist dashboard.

- **Password:** `builderhouse2026`
- Change it in `src/app/admin/page.tsx`

Features: search, filter by occupation/interest, export CSV.

## Deployment (Vercel)

1. Push to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Add environment variables in **Settings > Environment Variables**
4. Deploy

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Hero landing page
│   ├── about/page.tsx        # About page
│   ├── features/page.tsx     # Features page
│   ├── pricing/page.tsx      # Pricing page
│   ├── location/page.tsx     # Location page
│   ├── vision/page.tsx       # Vision page
│   ├── waitlist/page.tsx     # Waitlist form page
│   ├── success/page.tsx      # Post-signup confetti page
│   ├── admin/page.tsx        # Password-protected admin dashboard
│   └── api/waitlist/route.ts # Waitlist API endpoint
├── components/
│   ├── Navbar.tsx            # Responsive nav with mobile menu
│   ├── Hero.tsx              # Hero section
│   ├── Footer.tsx            # Footer with links
│   ├── WaitlistForm.tsx      # 9-field waitlist form
│   ├── AnimatedSection.tsx   # Scroll-triggered animations
│   └── PageTransition.tsx    # Page transition wrapper
└── lib/
    ├── supabase.ts           # Supabase client
    └── analytics.ts          # Event tracking (localStorage)
```
