# RAWAJ Marketing OS

Premium e-commerce business operating system for Moroccan businesses.

---

## Quick Start

### 1. Install Node.js
Download from **https://nodejs.org** (LTS version).

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Supabase
1. Go to **https://supabase.com** and create a free project
2. In the SQL editor, run `supabase/schema.sql`
3. Copy your project URL and anon key

### 4. Configure Environment
```bash
cp .env.local.example .env.local
```
Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 5. Run the App
```bash
npm run dev
```
Open **http://localhost:3000**

---

## Architecture

```
src/
├── app/
│   ├── (auth)/login/        # Login page
│   └── (dashboard)/
│       ├── dashboard/        # Main dashboard + KPIs
│       ├── products/         # Product catalog
│       ├── advertising/      # Campaign tracking
│       ├── orders/           # Daily order metrics
│       ├── stock/            # Inventory management
│       ├── expenses/         # Cost tracking
│       ├── employees/        # Team management
│       └── analytics/        # Business analytics
├── components/
│   ├── ui/                   # Shadcn base components
│   ├── layout/               # Sidebar, TopBar
│   ├── dashboard/            # Charts, AI Insights, Score
│   └── shared/               # Reusable components
├── lib/
│   ├── supabase/             # Client & server Supabase
│   ├── utils.ts              # Business calculations
│   └── constants.ts          # App constants
└── types/                    # TypeScript types
```

## Database Tables

| Table | Description |
|-------|-------------|
| `profiles` | User profiles + roles |
| `products` | Product catalog |
| `daily_orders` | Daily order metrics |
| `campaigns` | Ad campaign tracking |
| `expenses` | Business expenses |
| `employees` | Team management |
| `stock_movements` | Stock history |

## Roles & Permissions

| Role | Access |
|------|--------|
| Admin | Full access to all modules |
| Manager | Business data, no user management |
| Employee | Dashboard view + orders/stock |

## Deploy to Vercel

```bash
npm run build   # verify build
```
Then connect your GitHub repo to Vercel and add the env vars.

---

Built with Next.js 15 · Supabase · TypeScript · TailwindCSS · Framer Motion
