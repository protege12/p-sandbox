"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { fieldLabel } from "@/lib/types";
import { money, durationLabel } from "@/lib/format";
import { RoleGate } from "@/components/RoleGate";
import { ConsentRow, SafetyNote } from "@/components/Safety";
import { Avatar } from "@/components/Artwork";

export default function RequestPage() {
  return (
    <RoleGate
      need="mentee"
      title="Requesting is for mentees"
      description="Browsing is open to everyone, but to send a request you'll act as a mentee. Switch your view to continue."
    >
      <RequestForm />
    </RoleGate>
  );
}

function RequestForm() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { getOffering, getMentorByOffering, currentUser, createBooking } = useStore();

  const offering = getOffering(params.id);
  const mentor = offering ? getMentorByOffering(offering.id) : undefined;

  const [message, setMessage] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [ageOk, setAgeOk] = useState(false);
  const [publicOk, setPublicOk] = useState(false);
  const [consentOk, setConsentOk] = useState(false);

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

  const isMinor = (currentUser?.age ?? 99) < 18;
  const canSubmit =
    message.trim().length > 0 &&
    preferredTime.trim().length > 0 &&
    ageOk &&
    publicOk &&
    (!isMinor || consentOk);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit || !offering) return;
    createBooking({
      offeringId: offering.id,
      message: message.trim(),
      preferredTime: preferredTime.trim(),
      consentAcknowledged: true,
    });
    router.push("/bookings?new=1");
  }

  return (
    <div className="container-page py-8 lg:py-12">
      <Link href={`/offering/${offering.id}`} className="text-sm text-ink-muted hover:text-ink">
        ← Back to offering
      </Link>

      <div className="mt-4 grid gap-10 lg:grid-cols-12">
        <form onSubmit={submit} className="lg:col-span-7">
          <h1 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl">
            Request this session
          </h1>
          <p className="mt-2 text-ink-muted">
            Tell {mentor.name.split(" ")[0]} what you're working on. You won't be charged until
            they approve.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <label className="field-label" htmlFor="message">
                What do you want to work on?
              </label>
              <textarea
                id="message"
                className="input min-h-32 resize-y"
                placeholder="Share your project, your level, and what you're hoping to get out of the session…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div>
              <label className="field-label" htmlFor="time">
                Preferred timing
              </label>
              <input
                id="time"
                className="input"
                placeholder="e.g. Saturday afternoons, weekday evenings"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
              />
            </div>
          </div>

          {/* Safety surface — structural acknowledgements */}
          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
              Safety acknowledgements
            </h2>
            <div className="mt-3 space-y-3">
              <ConsentRow
                checked={ageOk}
                onChange={setAgeOk}
                label="I'm between 16 and 21"
                sublabel={`Age on file: ${currentUser?.age ?? "—"} · verified ✓ (demo)`}
              />
              <ConsentRow
                checked={publicOk}
                onChange={setPublicOk}
                label="I'll meet in the listed public location"
                sublabel="All Protégé sessions happen in vetted public spaces only."
              />
              {isMinor && (
                <ConsentRow
                  checked={consentOk}
                  onChange={setConsentOk}
                  label="My parent/guardian consents to this session"
                  sublabel="Required for mentees under 18. A consent link would be emailed to your guardian."
                />
              )}
            </div>

            <div className="mt-4">
              <SafetyNote>
                This is a sandbox demo — nothing here performs real verification. These controls
                show where age checks, parental consent, and public-space rules live in the flow.
              </SafetyNote>
            </div>
          </div>

          <button type="submit" className="btn-primary mt-8 w-full sm:w-auto" disabled={!canSubmit}>
            Send request to {mentor.name.split(" ")[0]} →
          </button>
          {!canSubmit && (
            <p className="mt-2 text-xs text-ink-faint">
              Add a message, a preferred time, and confirm the acknowledgements to send.
            </p>
          )}
        </form>

        {/* Summary */}
        <aside className="lg:col-span-5">
          <div className="card p-6 lg:sticky lg:top-24">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
              You're requesting
            </h3>
            <div className="mt-3 flex items-start gap-3">
              <div
                className="h-14 w-14 shrink-0 rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, ${offering.cover[0]}, ${offering.cover[1]})`,
                }}
                aria-hidden
              />
              <div>
                <p className="font-bold text-ink">{offering.title}</p>
                <p className="text-sm text-ink-muted">{fieldLabel(offering.field)}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-ink/[0.07] pt-4">
              <Avatar name={mentor.name} colors={mentor.accent} size={32} />
              <span className="text-sm text-ink-soft">
                with <span className="font-semibold text-ink">{mentor.name}</span>
              </span>
            </div>

            <dl className="mt-4 space-y-2 text-sm">
              <SummaryRow label="Duration" value={durationLabel(offering.durationMinutes)} />
              <SummaryRow label="Location" value={offering.location} />
              <SummaryRow label="Session price" value={money(offering.price)} />
            </dl>

            <p className="mt-4 rounded-2xl bg-cream-dark/60 p-3 text-xs text-ink-muted">
              You'll only pay after {mentor.name.split(" ")[0]} approves your request.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-ink-faint">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
