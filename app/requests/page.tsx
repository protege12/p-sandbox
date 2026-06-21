"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { DEMO_IDENTITY } from "@/lib/seed";
import { RoleGate } from "@/components/RoleGate";
import { BookingDetailCard } from "@/components/BookingDetailCard";

export default function RequestsPage() {
  return (
    <RoleGate
      need="mentor"
      title="The mentor inbox"
      description="Switch to the Mentor view (you'll act as Maya Okonkwo) to see incoming requests and approve or decline them."
    >
      <RequestsContent />
    </RoleGate>
  );
}

function RequestsContent() {
  const { state } = useStore();

  // Resolve the acting mentor's profile from the demo identity.
  const mentorProfile = state.mentorProfiles.find((m) => m.userId === DEMO_IDENTITY.mentor);

  const myBookings = useMemo(() => {
    if (!mentorProfile) return [];
    const myOfferingIds = new Set(
      state.offerings.filter((o) => o.mentorProfileId === mentorProfile.id).map((o) => o.id),
    );
    return state.bookings.filter((b) => myOfferingIds.has(b.offeringId));
  }, [state.bookings, state.offerings, mentorProfile]);

  const groups = {
    requested: myBookings.filter((b) => b.status === "requested"),
    approved: myBookings.filter((b) => b.status === "approved"),
    active: myBookings.filter((b) => b.status === "paid"),
    done: myBookings.filter((b) => b.status === "completed" || b.status === "declined"),
  };

  const stats = [
    { label: "Need response", value: groups.requested.length, tone: "text-orange" },
    { label: "Awaiting payment", value: groups.approved.length, tone: "text-blue-600" },
    { label: "Scheduled", value: groups.active.length, tone: "text-emerald-600" },
    { label: "Completed", value: groups.done.filter((b) => b.status === "completed").length, tone: "text-ink" },
  ];

  return (
    <div className="container-page py-8 lg:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl">
          Incoming Requests
        </h1>
        <p className="text-ink-muted">
          You're acting as <span className="font-semibold text-ink">{mentorProfile?.name}</span>.
          Approve a request to move it toward payment.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-ink/[0.08] bg-white/60 p-4">
            <div className={`text-3xl font-bold ${s.tone}`}>{s.value}</div>
            <div className="mt-1 text-xs text-ink-muted">{s.label}</div>
          </div>
        ))}
      </div>

      <Section title="Needs your response" bookings={groups.requested} emptyText="No new requests right now." />
      <Section title="Approved · awaiting payment" bookings={groups.approved} />
      <Section title="Scheduled sessions" bookings={groups.active} />
      <Section title="History" bookings={groups.done} />
    </div>
  );
}

function Section({
  title,
  bookings,
  emptyText,
}: {
  title: string;
  bookings: { id: string }[];
  emptyText?: string;
}) {
  if (bookings.length === 0 && !emptyText) return null;
  return (
    <section className="mt-10">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">{title}</h2>
      {bookings.length === 0 ? (
        <p className="mt-3 text-sm text-ink-faint">{emptyText}</p>
      ) : (
        <div className="mt-3 space-y-4">
          {bookings.map((b) => (
            <BookingDetailCard key={b.id} bookingId={b.id} perspective="mentor" />
          ))}
        </div>
      )}
    </section>
  );
}
