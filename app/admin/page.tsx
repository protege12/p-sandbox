"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store";
import { MentorProfile, fieldLabel } from "@/lib/types";
import { relativeTime } from "@/lib/format";
import { RoleGate } from "@/components/RoleGate";
import { Avatar } from "@/components/Artwork";
import { ApprovalStatusBadge } from "@/components/StatusBadge";

export default function AdminPage() {
  return (
    <RoleGate
      need="admin"
      title="Admin review queue"
      description="Switch to the Admin view to review mentor applications. Approving a mentor publishes their offerings to the discover feed."
    >
      <AdminContent />
    </RoleGate>
  );
}

function AdminContent() {
  const { state } = useStore();

  const { pending, approved, rejected } = useMemo(() => {
    return {
      pending: state.mentorProfiles.filter((m) => m.approvalStatus === "pending"),
      approved: state.mentorProfiles.filter((m) => m.approvalStatus === "approved"),
      rejected: state.mentorProfiles.filter((m) => m.approvalStatus === "rejected"),
    };
  }, [state.mentorProfiles]);

  return (
    <div className="container-page py-8 lg:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl">Review Queue</h1>
        <p className="text-ink-muted">
          Vet mentors before they reach mentees. Approved mentors appear on the public discover
          feed; rejected ones never do.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <Stat value={pending.length} label="Pending" tone="text-amber-600" />
        <Stat value={approved.length} label="Approved & live" tone="text-emerald-600" />
        <Stat value={rejected.length} label="Rejected" tone="text-red-600" />
      </div>

      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
          Pending applications
        </h2>
        {pending.length === 0 ? (
          <p className="mt-3 text-sm text-ink-faint">The queue is clear. 🎉</p>
        ) : (
          <div className="mt-3 space-y-4">
            {pending.map((m) => (
              <ApplicationCard key={m.id} mentor={m} actionable />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
          Live mentors
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {approved.map((m) => (
            <CompactRow key={m.id} mentor={m} />
          ))}
        </div>
      </section>

      {rejected.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Rejected</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {rejected.map((m) => (
              <CompactRow key={m.id} mentor={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ApplicationCard({
  mentor,
  actionable,
}: {
  mentor: MentorProfile;
  actionable?: boolean;
}) {
  const { approveMentor, rejectMentor } = useStore();
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-4 p-6 sm:flex-row">
        <Avatar name={mentor.name} colors={mentor.accent} size={56} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-ink">{mentor.name}</h3>
            <span className="chip bg-cream-dark text-ink-soft">{fieldLabel(mentor.field)}</span>
            <ApprovalStatusBadge status={mentor.approvalStatus} />
            <span className="text-xs text-ink-faint">applied {relativeTime(mentor.submittedAt)}</span>
          </div>
          <p className="mt-1 text-sm font-medium text-ink-soft">{mentor.headline}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{mentor.bio}</p>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {mentor.credibility.map((c) => (
              <div key={c.label} className="rounded-xl bg-cream-dark/50 px-3 py-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
                  {c.label}:{" "}
                </span>
                <span className="text-xs font-medium text-ink">{c.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {mentor.portfolioLinks.map((p) => (
              <span key={p.label} className="chip border border-ink/15 bg-white/70 text-ink-soft" title={p.url}>
                🔗 {p.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      {actionable && (
        <div className="flex flex-wrap items-center gap-2 border-t border-ink/[0.07] bg-cream-dark/40 px-6 py-3">
          <button className="btn-primary" onClick={() => approveMentor(mentor.id)}>
            Approve & publish
          </button>
          <button className="btn-outline" onClick={() => rejectMentor(mentor.id)}>
            Reject
          </button>
          <span className="ml-auto text-xs text-ink-faint">
            Approving makes {mentor.name.split(" ")[0]}'s offerings public.
          </span>
        </div>
      )}
    </div>
  );
}

function CompactRow({ mentor }: { mentor: MentorProfile }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-ink/[0.08] bg-white/60 p-3">
      <Avatar name={mentor.name} colors={mentor.accent} size={36} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-ink">{mentor.name}</div>
        <div className="text-xs text-ink-faint">{fieldLabel(mentor.field)}</div>
      </div>
      <ApprovalStatusBadge status={mentor.approvalStatus} />
    </div>
  );
}

function Stat({ value, label, tone }: { value: number; label: string; tone: string }) {
  return (
    <div className="rounded-2xl border border-ink/[0.08] bg-white/60 p-4">
      <div className={`text-3xl font-bold ${tone}`}>{value}</div>
      <div className="mt-1 text-xs text-ink-muted">{label}</div>
    </div>
  );
}
