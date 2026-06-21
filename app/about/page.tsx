"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { Role } from "@/lib/types";
import { SafetyStrip } from "@/components/Safety";

const STEPS: { n: string; title: string; body: string; role: Role; href: string }[] = [
  {
    n: "01",
    title: "Browse the discover feed",
    body: "Anyone can explore offerings by field — no account needed. Real cards show the mentor, scope, price, location, and format.",
    role: "guest",
    href: "/",
  },
  {
    n: "02",
    title: "Open an offering & request it",
    body: "As a mentee, read the full scope and the mentor's credibility signals, then send a request with what you want to work on.",
    role: "mentee",
    href: "/",
  },
  {
    n: "03",
    title: "Mentor approves or declines",
    body: "Switch to the mentor view to see incoming requests and respond. Approving moves the booking toward payment.",
    role: "mentor",
    href: "/requests",
  },
  {
    n: "04",
    title: "Pay with the mock 15% split",
    body: "Back as the mentee, pay for the approved session. The checkout simulates the 7.5% / 7.5% split and the platform take.",
    role: "mentee",
    href: "/bookings",
  },
  {
    n: "05",
    title: "Meet, check in & complete",
    body: "Sessions happen in public spaces. Both people check in and out, which moves the booking to completed.",
    role: "mentee",
    href: "/bookings",
  },
  {
    n: "06",
    title: "Admin vets new mentors",
    body: "In the admin view, approve or reject pending mentor applications. Only approved mentors appear on the public feed.",
    role: "admin",
    href: "/admin",
  },
];

const ROLE_LABEL: Record<Role, string> = {
  guest: "Guest",
  mentee: "Mentee",
  mentor: "Mentor",
  admin: "Admin",
};

export default function AboutPage() {
  const { setRole, resetData } = useStore();

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="max-w-3xl">
        <span className="chip bg-orange-100 text-orange-700">Sandbox demo</span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink lg:text-5xl">
          How Protégé works
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Protégé is a local-first marketplace for real, in-person creative mentorship in
          Indianapolis. Use the role switcher to walk the entire loop — from an anonymous browse
          all the way to a completed, paid session — with seeded data and no setup.
        </p>
      </div>

      {/* Steps */}
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.n} className="flex flex-col rounded-3xl border border-ink/[0.08] bg-white/60 p-6">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold text-orange">{s.n}</span>
              <span className="chip bg-cream-dark text-ink-soft">{ROLE_LABEL[s.role]}</span>
            </div>
            <h3 className="mt-3 text-lg font-bold text-ink">{s.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{s.body}</p>
            <Link
              href={s.href}
              onClick={() => setRole(s.role)}
              className="mt-4 text-sm font-semibold text-orange hover:text-orange-600"
            >
              Try it as {ROLE_LABEL[s.role]} →
            </Link>
          </div>
        ))}
      </div>

      {/* Safety */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight text-ink">Safety is structural</h2>
        <p className="mt-2 max-w-2xl text-ink-soft">
          These guardrails are visible throughout the product. In this sandbox they're shown for
          structure — none perform real verification.
        </p>
        <div className="mt-6">
          <SafetyStrip />
        </div>
      </section>

      {/* Reset */}
      <section className="mt-16 flex flex-col items-start justify-between gap-4 rounded-4xl border border-ink/[0.08] bg-cream-dark/50 p-8 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-ink">Reset the demo</h3>
          <p className="mt-1 text-sm text-ink-muted">
            Restore the original seed data and clear anything you changed in this browser.
          </p>
        </div>
        <button
          className="btn-dark"
          onClick={() => {
            resetData();
            if (typeof window !== "undefined") window.location.href = "/";
          }}
        >
          Reset seed data
        </button>
      </section>
    </div>
  );
}
