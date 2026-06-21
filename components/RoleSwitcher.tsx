"use client";

import { useStore } from "@/lib/store";
import { Role } from "@/lib/types";

const ROLES: { id: Role; label: string; hint: string }[] = [
  { id: "guest", label: "Guest", hint: "Browse only" },
  { id: "mentee", label: "Mentee", hint: "Zoe Tran, 17" },
  { id: "mentor", label: "Mentor", hint: "Maya Okonkwo" },
  { id: "admin", label: "Admin", hint: "Review queue" },
];

export function RoleSwitcher({ compact = false }: { compact?: boolean }) {
  const { role, setRole, mounted } = useStore();
  const active = mounted ? role : "guest";

  return (
    <div className={compact ? "w-full" : ""}>
      {!compact && (
        <span className="mr-3 hidden text-[11px] font-semibold uppercase tracking-wider text-ink-faint lg:inline">
          Viewing as
        </span>
      )}
      <div
        className={`inline-flex rounded-full border border-ink/10 bg-cream-dark p-1 ${
          compact ? "w-full" : ""
        }`}
        role="group"
        aria-label="Switch role"
      >
        {ROLES.map((r) => {
          const isActive = active === r.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              title={r.hint}
              className={`relative flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-ink text-cream shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
