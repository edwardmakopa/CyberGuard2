# cyberguardNRC

cyberguardNRC is a complete Next.js + Prisma + PostgreSQL web system for the NRC cybersecurity awareness training concept. It is mobile-first, low-bandwidth friendly, and includes Better Auth, Google OAuth, SMTP email verification, rate limiting, a student learning route, pre/post/retention assessments, admin analytics, CSV export, and Python research analysis tooling.

## Local setup

1. Copy `.env.example` to `.env` and fill in `DATABASE_URL` and `BETTER_AUTH_SECRET` first. Add Google OAuth and SMTP variables when those services are ready.
2. Install dependencies with `npm install`.
3. Generate the Prisma client with `npm run db:generate`.
4. Apply the schema with `npm run db:push` for a first connection, or create/deploy migrations with `npm run db:migrate` and `npm run db:deploy` for a controlled environment.
5. Seed the six NRC modules and optional admin account with `npm run db:seed`.
6. Start the app with `npm run dev` and open `http://localhost:3000`.

The deployment health check is `GET /api/health`. It returns `database: ok` once PostgreSQL is reachable. The public landing page and fallback training content render even before the database is seeded, but accounts, progress, assessments, and admin analytics need the database.

## Environment variables

`DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` are required. Google OAuth uses `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. Email verification uses the SMTP variables; Gmail requires an app password when two-step verification is enabled. Upstash Redis is optional. Without it, the app uses a bounded in-memory limiter for development; use Redis for multiple production instances.

For Google OAuth, set the callback URL to `${BETTER_AUTH_URL}/api/auth/callback/google` in Google Cloud Console.

## Research workflow

The student route is: register and consent → pre-test → six modules with scenarios and quizzes → post-test → delayed retention test → SUS and acceptance survey. Individual scores are private to the participant record. Admin CSV exports use participant codes rather than names or emails.

## Analysis

Install the analysis dependencies with `python3 -m pip install -r requirements-analytics.txt`, then run `npm run analysis -- path/to/assessments.csv` after downloading an admin CSV. The Python script reports stage summaries, paired pre/post and post/retention comparisons, a normality check, a paired t-test or Wilcoxon signed-rank test, and effect-size information when the sample permits.

## Safety boundary

All examples are fictional and remain inside the platform. Do not use the system to send real phishing messages or collect real credentials. Obtain institutional permissions and ethical clearance before collecting pilot data.
