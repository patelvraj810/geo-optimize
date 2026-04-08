# GEO Tool — Generative Engine Optimization

Analyze and improve your brand's visibility in AI-generated search results (ChatGPT, Gemini, Perplexity, etc.).

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 14 (App Router) |
| Database | Supabase (PostgreSQL + Auth) |
| Payments | Stripe (subscriptions + webhooks) |
| UI | shadcn/ui + Tailwind CSS |
| Deployment | Vercel |

## Project Structure

```
src/
├── app/
│   ├── (app)/              # Protected app routes (sidebar layout)
│   │   ├── dashboard/      # Main dashboard, analyze, reports, settings
│   │   └── layout.tsx      # App shell with sidebar
│   ├── (auth)/             # Public auth routes (centered layout)
│   │   ├── login/          # Sign in page
│   │   └── signup/         # Sign up page
│   ├── (marketing)/        # Public marketing pages
│   │   └── pricing/        # Pricing page
│   ├── api/
│   │   ├── analyze/        # POST — run GEO analysis
│   │   ├── analyses/       # GET — list analyses, DELETE — remove analysis
│   │   ├── health/         # GET — health check
│   │   ├── stripe/
│   │   │   ├── checkout/   # POST — create Stripe checkout session
│   │   │   └── webhook/    # POST — handle Stripe webhooks
│   │   └── auth/callback/  # GET — Supabase auth callback
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── components/
│   ├── dashboard/          # Sidebar, dashboard content, results display
│   ├── ui/                 # shadcn/ui components
│   └── theme-provider.tsx
├── lib/
│   ├── geo-engine.ts       # GEO analysis + scoring engine
│   ├── stripe.ts           # Stripe helpers (checkout, customer creation)
│   ├── supabase/           # Client, server, middleware Supabase clients
│   └── utils.ts            # cn() utility
├── types/
│   └── index.ts            # All TypeScript types + plan limits
└── env.d.ts                # Environment variable types
```

## API Routes

| Route | Method | Auth | Description |
|-------|--------|------|-------------|
| `/api/analyze` | POST | ✅ | Run a GEO analysis (checks plan limits) |
| `/api/analyses` | GET | ✅ | List user's analyses (paginated) |
| `/api/analyses` | DELETE | ✅ | Delete an analysis by ID |
| `/api/stripe/checkout` | POST | ✅ | Create a Stripe checkout session |
| `/api/stripe/webhook` | POST | ❌ | Handle Stripe webhooks (signature verified) |
| `/api/health` | GET | ❌ | Health check endpoint |
| `/auth/callback` | GET | ❌ | Supabase OAuth callback |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

```bash
# Link to your Supabase project
npx supabase link --project-ref your-project-ref

# Push the schema
npx supabase db push
```

### 3. Configure environment variables

Copy `.env.local` and fill in your keys:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run dev server

```bash
npm run dev
```

## GEO Scoring

The GEO score is a weighted average:

- **Visibility** (40%) — Does the brand appear in AI search results?
- **Content Quality** (35%) — Readability, structured data, author attribution, freshness
- **Citations** (25%) — Backlinks, authoritative sources, citation ratio

## Plan Limits

| | Free | Pro ($29/mo) | Enterprise |
|--|------|-------------|------------|
| Analyses/month | 3 | 50 | Unlimited |
| Queries/analysis | 5 | 25 | 100 |

## Deployment

Deploy to Vercel:

```bash
npx vercel
```

Set all environment variables in the Vercel dashboard. Configure Stripe webhook endpoint to point to `/api/stripe/webhook`.

## License

Private