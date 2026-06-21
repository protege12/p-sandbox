# Protégé

A local-first **creative mentorship marketplace** connecting mentees ages 16–21 with vetted creative mentors for real, **1-on-1, in-person** sessions in Indianapolis. Fields: graphic design, illustration, photography, filmmaking, music production, writing.

This is a **sandbox/demo** build — no real payments, no real auth, no external APIs or keys, no database setup. It boots straight into a fully seeded, clickable experience.

## Run it

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**.

That's it — zero configuration. (For a production-style build instead: `npm run build && npm start`.)

## Walking the whole loop

Use the **role switcher** in the top-right (Guest / Mentee / Mentor / Admin) to move through every part of the system without logging in.

1. **Discover (Guest)** — Browse the public feed at `/`, filter by creative field. No account needed.
2. **Offering detail** — Click any card to see the full scope, deliverables, mentor profile, and credibility signals.
3. **Request (Mentee)** — Switch to **Mentee** and send a request from an offering. (You act as *Zoe Tran, 17*.)
4. **Approve (Mentor)** — Switch to **Mentor** (you act as *Maya Okonkwo*) and approve/decline incoming requests at `/requests`.
5. **Pay (Mentee)** — Back as **Mentee**, pay for an approved session at `/bookings`. The mock checkout shows the **15% split** (7.5% mentee + 7.5% mentor → platform take).
6. **Check in / out** — Complete a paid session via the check-in / check-out controls.
7. **Admin** — Switch to **Admin** and approve/reject pending mentors at `/admin`. Approved mentors publish to the discover feed.

A "How it works" page at `/about` summarizes the loop and includes a **Reset seed data** button.

## How it's built

- **Next.js 14** (App Router) · **TypeScript** · **Tailwind CSS**
- **No external DB.** All data is seeded in `lib/seed.ts` and held in a client-side store (`lib/store.tsx`) backed by `localStorage`, so your actions persist across reloads. Reset anytime from `/about`.
- **Fake auth** via the role switcher (`components/RoleSwitcher.tsx`).
- **Mock payments** computed in `lib/format.ts` (`computeSplit`) — nothing is charged.
- **Self-contained visuals** — all "artwork" and avatars are generated gradients, so there are no external image dependencies.

### Data model

`users` · `mentor_profiles` (credibility signals, portfolio links, approval status) · `offerings` (scope, duration, location, price, format, mentor ref) · `bookings` (state machine: `requested → approved → paid → completed`, plus `declined`) · `payments` (mock split records).

Seeded with 7 approved mentors across all six fields (avg offering price ≈ $92), 2 pending mentors awaiting admin review, and sample bookings spanning every state.

### Safety surface

Age verification, parental consent for under-18, public-space-only sessions, and session check-in / check-out are surfaced throughout the UI (request form, booking cards, offering pages, footer). These are **structural/visual only** — they don't perform real verification.

## Project structure

```
app/
  page.tsx                     Discover feed (public)
  offering/[id]/page.tsx       Offering detail + mentor profile
  offering/[id]/request/page.tsx  Mentee request form
  bookings/page.tsx            Mentee bookings dashboard
  requests/page.tsx            Mentor request inbox
  checkout/[bookingId]/page.tsx   Mock checkout + receipt (15% split)
  admin/page.tsx               Admin mentor-approval queue
  about/page.tsx               How it works + reset
components/                    Header, cards, safety surface, etc.
lib/
  types.ts                     Domain types
  seed.ts                      All seeded demo data
  store.tsx                    Client store (state + actions + persistence)
  format.ts                    Money, split math, formatting helpers
```
