# cyberguardNRC architecture and design

## Architecture
- **Frontend:** Next.js App Router, TypeScript, server-rendered public and authenticated pages, progressive enhancement for low-bandwidth devices.
- **Application layer:** Better Auth route handler, authenticated server helpers, Zod validation, rate-limited API routes, module/scenario/assessment scoring.
- **Data layer:** PostgreSQL through Prisma. Better Auth tables coexist with users, modules, scenarios, quiz questions, progress, assessment attempts, survey responses, and audit logs.
- **Analysis layer:** CSV export from admin routes plus `analytics/analyze_assessments.py` using pandas/SciPy. The web dashboard uses Recharts for lightweight summary charts.
- **Deployment:** container-ready Next.js app. Runtime secrets are supplied through environment variables; no credentials are committed.

## Design direction
Three possible movements considered:
1. **Field Manual / Signal Green** — an editorial security field guide with graphite, mineral green, and warning amber (0.48).
2. **Campus Control Room** — dense operational panels and electric cyan (0.18).
3. **Soft Academic Utility** — bright, friendly study cards with blue and coral accents (0.07).

Chosen: **Field Manual / Signal Green**.

### Design movement
A modern African field manual: calm, practical, and legible under imperfect connectivity. It combines a rugged editorial layout with precise security instrumentation.

### Core principles
1. **Trust before theatrics:** clear consent, sources, and safety boundaries.
2. **Scan-friendly learning:** short sections, strong hierarchy, and useful defaults.
3. **Action over abstraction:** every concept ends with a decision, check, or practice.
4. **Aggregate dignity:** progress is personal; analytics are anonymous and non-competitive.

### Color philosophy
Graphite and paper keep the experience grounded and readable. Signal green marks safe, verified progress. Amber is reserved for caution and decision moments. A restrained coral red appears only for meaningful risk states, never as decoration.

### Layout paradigm
A split field-notebook layout: a compact left rail for orientation and a flexible reading/work surface. On phones, the rail collapses into a persistent top bar and a single-column flow. Dashboard pages use offset panels and dense summary bands rather than generic centered cards.

### Signature elements
- A small “signal marker” square paired with all section labels.
- Tactile paper-like panels with thin graphite rules and corner labels.
- Progress shown as a route line with checkpoints, not just a percentage ring.

### Interaction and animation
Interactions should feel deliberate: 120–180ms fades and 2–4px lifts for cards, no bouncing. Assessment feedback appears inline at the exact decision point. Respect reduced motion and keep transitions CSS-only.

### Typography
Use `Inter` as the functional sans-serif and `Space Grotesk` for display labels. Uppercase micro-labels use 0.12em tracking. Body text is 15–17px with generous line height for mobile reading.

### Brand essence
A quiet, practical security coach for NRC students: local, useful, evidence-minded. Personality: grounded, encouraging, vigilant.

### Brand voice
Headlines are direct and purposeful. CTAs describe the next action.
- “Build your everyday security reflex.”
- “Check the sender before you trust the message.”

### Wordmark and logo
The wordmark uses a compact `cyberguard` lower-case wordmark with a square signal marker before `NRC`; the mark resembles a shield made from two offset brackets, suggesting protection without militaristic imagery.

### Signature brand color
Signal green `#B7E36D` on graphite `#101515`.
