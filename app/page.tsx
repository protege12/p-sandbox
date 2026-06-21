"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { Field } from "@/lib/types";
import { OfferingCard } from "@/components/OfferingCard";
import { FieldFilter } from "@/components/FieldFilter";
import { SafetyStrip } from "@/components/Safety";

export default function DiscoverPage() {
  const { state, approvedMentorIds, getMentor } = useStore();
  const [field, setField] = useState<Field | "all">("all");

  // Only offerings from approved mentors appear publicly.
  const liveOfferings = useMemo(
    () => state.offerings.filter((o) => approvedMentorIds.has(o.mentorProfileId)),
    [state.offerings, approvedMentorIds],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: liveOfferings.length };
    for (const o of liveOfferings) c[o.field] = (c[o.field] ?? 0) + 1;
    return c;
  }, [liveOfferings]);

  const visible = useMemo(
    () => (field === "all" ? liveOfferings : liveOfferings.filter((o) => o.field === field)),
    [liveOfferings, field],
  );

  const mentorCount = approvedMentorIds.size;

  return (
    <div>
      {/* Hero */}
      <section className="container-page pt-12 lg:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="chip bg-orange-100 text-orange-700">Indianapolis · In-person · Ages 16–21</span>
            <h1 className="mt-4 text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Learn your craft
              <br />
              from someone who
              <br />
              <span className="text-orange">actually does it.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Protégé connects you with vetted creative mentors for real, one-on-one,
              in-person sessions around the city. Browse freely. Request when you're ready.
            </p>
          </div>
          <div className="lg:col-span-4">
            <div className="grid grid-cols-3 gap-4 lg:grid-cols-1">
              <Stat value={`${mentorCount}`} label="Vetted mentors" />
              <Stat value={`${liveOfferings.length}`} label="Live offerings" />
              <Stat value="6" label="Creative fields" />
            </div>
          </div>
        </div>
      </section>

      {/* Filter + feed */}
      <section className="container-page mt-12">
        <div className="sticky top-16 z-30 -mx-5 border-y border-ink/[0.07] bg-cream/85 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <FieldFilter active={field} onChange={setField} counts={counts} />
            <span className="text-sm text-ink-muted">
              {visible.length} {visible.length === 1 ? "offering" : "offerings"}
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((o) => {
            const mentor = getMentor(o.mentorProfileId);
            if (!mentor) return null;
            return <OfferingCard key={o.id} offering={o} mentor={mentor} />;
          })}
        </div>

        {visible.length === 0 && (
          <div className="py-20 text-center text-ink-muted">No offerings in this field yet.</div>
        )}
      </section>

      {/* Safety surface */}
      <section className="container-page mt-20">
        <div className="rounded-4xl border border-ink/[0.08] bg-cream-dark/50 p-8 lg:p-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink">Built safe by design</h2>
            <p className="mt-3 text-ink-soft">
              Mentorship for minors only works if trust is structural. Here's where our
              guardrails live across every session.
            </p>
          </div>
          <div className="mt-8">
            <SafetyStrip />
          </div>
        </div>
      </section>

      {/* How it works CTA */}
      <section className="container-page mt-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-4xl bg-ink p-8 text-cream lg:flex-row lg:items-center lg:p-12">
          <div>
            <h2 className="text-2xl font-bold lg:text-3xl">Walk the whole experience.</h2>
            <p className="mt-2 max-w-xl text-cream/70">
              Use the role switcher up top to move between Guest, Mentee, Mentor, and Admin —
              and follow a request from browse to paid to completed.
            </p>
          </div>
          <Link href="/about" className="btn-primary shrink-0">
            See how it works →
          </Link>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-ink/[0.08] bg-white/60 p-5">
      <div className="text-4xl font-bold text-ink">{value}</div>
      <div className="mt-1 text-sm text-ink-muted">{label}</div>
    </div>
  );
}
