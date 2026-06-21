import { ReactNode } from "react";

// ---------------------------------------------------------------------------
// Safety surface — STRUCTURAL / VISUAL ONLY.
// None of these perform real verification. They show where Protégé's trust &
// safety guardrails live in the product.
// ---------------------------------------------------------------------------

const PILLARS: { icon: string; title: string; body: string }[] = [
  {
    icon: "🪪",
    title: "Age verification",
    body: "Mentees verify they're 16–21 before requesting. Mentors are ID-checked during review.",
  },
  {
    icon: "🧑‍🧑‍🧒",
    title: "Parental consent",
    body: "Mentees under 18 need a parent/guardian to sign off before a session is confirmed.",
  },
  {
    icon: "📍",
    title: "Public spaces only",
    body: "Every session happens in a vetted public location — libraries, cafés, museums.",
  },
  {
    icon: "✅",
    title: "Check-in / check-out",
    body: "Both people check in at the start and out at the end so sessions are accounted for.",
  },
];

export function SafetyStrip() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {PILLARS.map((p) => (
        <div key={p.title} className="rounded-2xl border border-ink/[0.08] bg-white/60 p-4">
          <div className="text-xl" aria-hidden>
            {p.icon}
          </div>
          <h4 className="mt-2 text-sm font-semibold text-ink">{p.title}</h4>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">{p.body}</p>
        </div>
      ))}
    </div>
  );
}

export function SafetyNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-2xl border border-orange/20 bg-orange-50 p-3 text-xs leading-relaxed text-orange-800">
      <span aria-hidden className="mt-0.5">
        🛡️
      </span>
      <span>{children}</span>
    </div>
  );
}

// Inline labeled toggle row used on the request form (structural only).
export function ConsentRow({
  checked,
  onChange,
  label,
  sublabel,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  sublabel: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-ink/12 bg-white/70 p-4 transition-colors hover:border-ink/25">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-orange"
      />
      <span>
        <span className="block text-sm font-semibold text-ink">{label}</span>
        <span className="mt-0.5 block text-xs text-ink-muted">{sublabel}</span>
      </span>
    </label>
  );
}
