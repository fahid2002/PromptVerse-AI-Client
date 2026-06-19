# PromptGrid AI — Client Side

Frontend for **PromptGrid AI**, an AI Prompt Sharing & Marketplace Platform built with Next.js App Router, Tailwind CSS, NextAuth.js, Stripe, and Framer Motion.

## Live URL

`https://your-project.vercel.app` *(replace after deploying to Vercel)*

## Key Features

- Next.js 14 App Router with full SSR/CSR split
- Dark / Light theme toggle (persisted in localStorage)
- **Auth:** NextAuth.js with Google OAuth + Credentials provider; on sign-in, a backend JWT is minted and stored in the session — every API call sends it as `Authorization: Bearer <token>` so the Express server can independently verify it
- **Home page:** animated hero with live search, trending category tags drawn from DB, Framer Motion throughout
- **Featured Prompts:** 6 prompts fetched with MongoDB `.limit(6)` via `/prompts/featured`
- **All Prompts:** server-side search (title/tags/AI tool), category/tool/difficulty filters, sort (latest/popular/copied), paginated (9 per page)
- **Prompt Details (private route):** copy to clipboard, bookmark toggle, review & rating, report modal; premium prompts blur content and redirect to pricing
- **Pricing / Payment:** Stripe Elements one-time $5 payment with server-side confirmation before granting Premium
- **User Dashboard:** Add Prompt (3-prompt limit for free users), My Prompts with edit/delete/analytics, Saved Prompts, My Reviews, Profile
- **Creator Dashboard:** Analytics home (Recharts bar + growth charts), Add Prompt, My Prompts
- **Admin Dashboard:** All Users (role change, delete, pagination), All Prompts (approve/reject with feedback/delete/feature, pagination), All Payments table, Reported Prompts (remove/warn/dismiss), Analytics (bar + pie charts)
- Loading skeletons and error boundaries on every data-fetching page
- Fully responsive — mobile sidebar, responsive grid layouts

## NPM Packages Used

| Package | Purpose |
|---|---|
| next | App framework (App Router) |
| react, react-dom | UI library |
| next-auth | Auth (Google + Credentials + JWT session) |
| axios | HTTP client (with auth interceptor) |
| @stripe/react-stripe-js, @stripe/stripe-js | Stripe payment elements |
| framer-motion | Animations (banner, cards, sections) |
| recharts | Charts (admin + creator analytics) |
| react-hot-toast | Toast notifications |
| lucide-react | Icon library |
| tailwindcss | Utility-first CSS |

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```
NEXT_PUBLIC_API_URL=https://your-server.onrender.com
NEXTAUTH_SECRET=
NEXTAUTH_URL=https://your-project.vercel.app
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## Run Locally

```bash
npm install
npm run dev
```

## Deployment (Vercel)

1. Push to GitHub
2. Import repo in Vercel
3. Set all environment variables in Vercel dashboard
4. Deploy — Vercel handles the build automatically

## Folder Structure

```
src/
├── app/
│   ├── api/auth/[...nextauth]/   # NextAuth route handler
│   ├── (auth) → login/, register/
│   ├── all-prompts/
│   ├── prompt/[id]/
│   ├── pricing/
│   ├── dashboard/
│   │   ├── page.js               # Dashboard home (role-aware)
│   │   ├── add-prompt/
│   │   ├── my-prompts/
│   │   ├── saved-prompts/
│   │   ├── my-reviews/
│   │   ├── profile/
│   │   ├── all-users/            # Admin
│   │   ├── all-prompts/          # Admin
│   │   ├── all-payments/         # Admin
│   │   ├── reported-prompts/     # Admin
│   │   └── analytics/            # Admin
│   ├── not-found.js
│   ├── error.js
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── components/
│   ├── auth/
│   ├── dashboard/
│   ├── home/
│   ├── payment/
│   ├── prompts/
│   └── shared/
├── data/                         # Static config (categories, AI tools, nav links)
└── libs/                         # api.js, authOptions.js, useAuth.js
```
