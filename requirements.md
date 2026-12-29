# cyberguardNRC requirements

## Product purpose
cyberguardNRC is a mobile-first, low-bandwidth cybersecurity awareness and research evaluation platform for Natural Resources College (NRC), LUANAR students.

## Required user journeys
- Public landing page explaining the purpose, safety boundary, and NRC context.
- Student sign-up/sign-in with email/password and Google OAuth through Better Auth.
- Email verification through SMTP before research participation.
- Electronic consent and age confirmation for participants aged 18+.
- Pre-test, learning modules, scenario-based exercises, quizzes, post-test, delayed retention test, SUS, and acceptance survey.
- Student progress dashboard with completion, score, streak, and recommended next step.
- Training topics: password hygiene; phishing and fake messages; social-media and mobile-money scams; safe use of shared computers, public Wi-Fi, and mobile devices; malware and updates; incident reporting.
- Admin role with content management, participant metrics, assessment analytics, CSV export, and research notes.
- Pseudonymised participant codes and aggregate reporting; no real credentials, no live phishing, no public ranking.

## Technical requirements
- Next.js App Router + TypeScript.
- PostgreSQL via Prisma ORM.
- Better Auth with email/password, Google provider, email verification, role-aware sessions, and preview-safe cookies.
- SMTP delivery for verification emails.
- Rate limiting for authentication, assessment submissions, and sensitive admin exports; Redis-compatible extension point with an in-memory fallback for development.
- Input validation and secure server-side authorization.
- Responsive, low-bandwidth UI with no video dependency and lightweight assets.
- Research-ready data model for pre/post/delayed scores, SUS, acceptance, module progress, and pseudonymised users.
- Data-analysis tooling in Python using pandas and SciPy, including an export workflow and an analysis script for normality checks, paired tests, effect sizes, retention, and SUS.
- Easy environment setup, database migration, seed, and deployment documentation.

## Safety and privacy constraints
- Training simulations remain inside the platform and use fictional examples.
- Do not request or store real passwords, banking details, or external account credentials.
- Participation is voluntary and can be withdrawn.
- Report learning outcomes in aggregate only.
