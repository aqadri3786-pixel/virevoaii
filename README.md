# Crayon Pro — Image + Video AI generator starter

This project is a demo starter to help you launch a Craiyon-like site with:
- Image generation via OpenAI Images (gpt-image-1)
- Video generation stub (Runway/Pika integration stub)
- Credits system (Prisma + SQLite dev)
- Stripe checkout/webhook stubs
- NextAuth integration (you must configure providers)
- AdSense placeholder

## Quickstart (local)

1. Copy `.env.example` -> `.env.local` and fill keys.
2. Install:
   ```
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   ```
3. Create a demo user in the database (for testing) or configure NextAuth.
4. Run dev:
   ```
   npm run dev
   ```
5. Open http://localhost:3000

## Deploy
- Push to GitHub and import to Vercel.
- Add environment variables on Vercel:
  - OPENAI_API_KEY, RUNWAY_API_KEY, DATABASE_URL (use Postgres in production)
  - STRIPE_* keys, NEXTAUTH_URL, GITHUB_*, EMAIL_*
- Configure Stripe webhook to `/api/stripe-webhook`.

## Notes
- The video generation route is a stub returning a sample video. Replace with a real provider call (Runway, Pika) and map costs accordingly.
- This is a starter for education and MVP use — you must harden security, add authentication checks on APIs, and add rate limiting before opening to the public.
