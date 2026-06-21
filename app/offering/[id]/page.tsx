"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { fieldLabel } from "@/lib/types";
import { money, durationLabel } from "@/lib/format";
import { CoverArt, Avatar } from "@/components/Artwork";
import { VerifiedMark } from "@/components/VerifiedMark";
import { SafetyStrip } from "@/components/Safety";

export default function OfferingDetailPage() {
  const params = useParams<{ id: string }>();
  const { getOffering, getMentorByOffering, state } = useStore();

  const offering = getOffering(params.id);
  const mentor = offering ? getMentorByOffering(offering.id) : undefined;

  if (!offering || !mentor) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold text-ink">Offering not found</h1>
        <Link href="/" className="btn-primary mt-6">
          ← Back to discover
        </Link>
      </div>
    );
  }

  const otherOfferings = state.offerings.filter(
    (o) => o.mentorProfileId === mentor.id && o.id !== offering.id,
  );

  return (
    <div className="container-page py-8 lg:py-12">
      <Link href="/" className="text-sm text-ink-muted hover:text-ink">
        ← Back to discover
      </Link>

      <div className="mt-4 grid gap-10 lg:grid-cols-12">
        {/* Main column */}
        <div className="lg:col-span-8">
          <CoverArt
            colors={offering.cover}
            field={offering.field}
            title={offering.title}
            className="aspect-[16/9] w-full rounded-4xl"
          />

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip bg-cream-dark text-ink-soft">{fieldLabel(offering.field)}</span>
              <span className="chip bg-cream-dark text-ink-soft capitalize">{offering.format}</span>
            </div>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink lg:text-5xl">
              {offering.title}
            </h1>
          </div>

          {/* What you'll do */}
          <section className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
              What you'll do
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">{offering.scope}</p>
          </section>

          {/* Deliverables */}
          <section className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
              You'll leave with
            </h2>
            <ul className="mt-3 space-y-2">
              {offering.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-ink-soft">
                  <span className="mt-1 text-orange">✦</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Mentor */}
          <section className="mt-12 rounded-4xl border border-ink/[0.08] bg-white/60 p-6 lg:p-8">
            <div className="flex items-start gap-4">
              <Avatar name={mentor.name} colors={mentor.accent} size={64} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-ink">{mentor.name}</h3>
                  {mentor.verified && <VerifiedMark size={18} />}
                </div>
                <p className="text-sm text-ink-muted">{mentor.headline}</p>
                <p className="mt-1 text-xs text-ink-faint">
                  {fieldLabel(mentor.field)} · {mentor.location}
                </p>
              </div>
            </div>

            <p className="mt-5 leading-relaxed text-ink-soft">{mentor.bio}</p>

            {/* Credibility signals */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                Credibility signals
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {mentor.credibility.map((c) => (
                  <div key={c.label} className="rounded-2xl bg-cream-dark/50 p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
                      {c.label}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-ink">{c.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Portfolio links */}
            <div className="mt-6 flex flex-wrap gap-2">
              {mentor.portfolioLinks.map((p) => (
                <span
                  key={p.label}
                  className="chip border border-ink/15 bg-white/70 text-ink-soft"
                  title={p.url}
                >
                  🔗 {p.label}
                </span>
              ))}
            </div>
          </section>

          {/* More from this mentor */}
          {otherOfferings.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                More from {mentor.name.split(" ")[0]}
              </h2>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {otherOfferings.map((o) => (
                  <Link
                    key={o.id}
                    href={`/offering/${o.id}`}
                    className="flex items-center justify-between rounded-2xl border border-ink/[0.08] bg-white/60 p-4 hover:border-ink/20"
                  >
                    <span className="text-sm font-semibold text-ink">{o.title}</span>
                    <span className="text-sm font-bold text-orange">{money(o.price)}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Booking sidebar */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="card p-6">
              <div className="flex items-baseline justify-between">
                <span className="text-4xl font-bold text-ink">{money(offering.price)}</span>
                <span className="text-sm text-ink-muted">{offering.format}</span>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <Row label="Duration" value={`${durationLabel(offering.durationMinutes)} · ${offering.sessions} session`} />
                <Row label="Location" value={offering.location} />
                <Row label="Field" value={fieldLabel(offering.field)} />
              </dl>

              <Link href={`/offering/${offering.id}/request`} className="btn-primary mt-6 w-full">
                Request this session
              </Link>
              <p className="mt-2 text-center text-xs text-ink-faint">
                No charge until your mentor approves.
              </p>
            </div>

            {/* Safety mini-surface */}
            <div className="mt-4 rounded-3xl border border-ink/[0.08] bg-white/50 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                Every session is protected
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-ink-soft">
                <li>🪪 Age-verified mentees (16–21)</li>
                <li>🧑‍🧑‍🧒 Parental consent for under-18</li>
                <li>📍 Public location only</li>
                <li>✅ Check-in & check-out</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Full safety strip */}
      <section className="mt-16">
        <SafetyStrip />
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-ink/[0.06] pb-3">
      <dt className="shrink-0 text-ink-faint">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
