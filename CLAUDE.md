@AGENTS.md

# Dashboard Template

## Project Phases
Build every dashboard in this order:
1. **Data extraction** — Parse raw files (Excel/PDF/Word) into structured JSON using `src/scripts/ingest.ts`
2. **Core UI + navigation** — Build pages and components from the JSON data
3. **Authentication** — Configure Google OAuth domains/emails in env vars
4. **Deploy to Vercel** — Run pre-flight checklist, then deploy

## Stack
- Next.js + TypeScript + Tailwind CSS v4
- NextAuth.js v4 with Google OAuth, JWT sessions
- Static JSON data in `public/data/` (move behind API routes if sensitive)
- Vercel deployment with `@vercel/analytics`

## Auth Configuration
- `ALLOWED_DOMAINS` env var: comma-separated domain suffixes (e.g., `@techolution.com,@google.com`)
- `ALLOWED_EMAILS` env var: comma-separated individual emails for external access
- Both configurable via Vercel env vars without code changes

## Pre-flight Deployment Checklist
Before every deployment, verify:
1. `next build` passes with no errors
2. All nav links work via client-side routing
3. OAuth redirect URIs match the deployment URL
4. Environment variables are set on Vercel
5. Git status is clean
6. Static data files are valid JSON

## Error Handling
- Diagnose root causes (missing env vars, wrong credentials) rather than suggesting re-runs
- For 500 errors, check data integrity (broken slugs, missing files) before assuming code issues
