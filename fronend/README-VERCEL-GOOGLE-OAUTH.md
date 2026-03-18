Google OAuth with NextAuth and Prisma - Vercel Deployment Guide

Overview
- This guide describes deploying Google OAuth with NextAuth and Prisma on Vercel.

Prerequisites
- Next.js + NextAuth + Prisma configured (User/Account/Session/VerificationToken)
- Google Cloud OAuth 2.0 Client ID/Secret
- Production DATABASE_URL accessible to Vercel

1) Google OAuth in production
- Create or reuse GCP project
- Create OAuth 2.0 Client ID (Web application)
- Authorized origins: https://<your-project>.vercel.app
- Redirect URIs: https://<your-project>.vercel.app/api/auth/callback/google
- Save Client ID/Secret; add to Vercel as env vars: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET

2) Environment variables in Vercel
- NEXTAUTH_URL=https://<your-project>.vercel.app
- NEXTAUTH_SECRET=long-random-secret
- GOOGLE_CLIENT_ID=...
- GOOGLE_CLIENT_SECRET=...
- DATABASE_URL=postgres://....
- Optional: NEXT_PUBLIC_GOOGLE_ONLY_SIGNIN=true to enable Google-only

3) Prisma migrations in production
- Run: npx prisma migrate deploy
- Ensure that the database schema matches Prisma schema
- If using CI/CD, ensure migrations run before or during deploy

4) Deployment steps
- Push changes to your main branch (or open a PR) to trigger Vercel build
- Confirm environment variables are set for Production
- After deployment, test:
  - Credentials sign-in at /login
  - Google sign-in at /auth/signin or /login depending on flow

5) Validation
- Check that User/Account/Session rows are created for Google sign-ins
- Validate production flow by signing in and ensuring a session is created

Security notes
- Use a strong NEXTAUTH_SECRET
- Restrict Google sign-ins if needed via signIn callback
- Verify that DATABASE_URL is secure and not leaked

Sample production env (for reference)
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=... (long random string)
DATABASE_URL=postgres://user:pass@host:port/db
