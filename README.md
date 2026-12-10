# Trip.Console — Frontend

Trip.Console is a Next.js (App Router) frontend for planning and booking group trips across Kerala — trip creation (Basics → Destinations → Services → Itinerary → Review), hotel/restaurant/activity/vehicle booking, the Discovery Engine, pilgrimage-mode trips, operator/organizer consoles, and the Documents Center.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill it in:

```bash
cp .env.local.example .env.local
```

`.env.local` is gitignored — it is never committed, and you should never commit real values into it. It currently defines two variables (see the comments in `.env.local.example` for full detail on each):

- `NEXT_PUBLIC_API_BASE_URL` — base URL of the TripConsole backend API (e.g. `http://localhost:4000/api/v1`), used whenever demo mode (below) is off.
- `NEXT_PUBLIC_DEMO_MODE` — set to exactly `true` to run the frontend entirely against its built-in mock/demo backend (`lib/demo-backend.ts`), with no real backend, PostgreSQL, or Memurai required.

#### Demo mode (recommended for frontend-only work)

```bash
# .env.local
NEXT_PUBLIC_DEMO_MODE=true
```

With this set, every backend request is answered locally by `lib/demo-backend.ts`, the login screen gains a "Continue in Demo Mode" option, and the full set of supported mock flows (trip creation, hotel/restaurant/activity/vehicle booking, Discovery Engine, pilgrimage mode, Documents Center, operator/organizer consoles, etc.) works without any other services running.

Leaving `NEXT_PUBLIC_DEMO_MODE` unset (or set to anything other than `true`) keeps the app on the real-backend path: it will call `NEXT_PUBLIC_API_BASE_URL` directly, so a separately running TripConsole backend is required for backend-dependent features to work. Pages/flows that depend on that backend will not function correctly without one running and reachable at that URL.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Other scripts

```bash
npm run build   # production build (also used for CI/type-safety verification)
npm run start   # run a production build
npm run lint    # ESLint
```

## Notes

- This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load fonts.
- To learn more about Next.js itself: [Next.js Documentation](https://nextjs.org/docs) · [Learn Next.js](https://nextjs.org/learn).
