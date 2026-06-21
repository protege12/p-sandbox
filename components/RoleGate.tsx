"use client";

import { useStore } from "@/lib/store";
import { Role } from "@/lib/types";

const ROLE_LABEL: Record<Role, string> = {
  guest: "Guest",
  mentee: "Mentee",
  mentor: "Mentor",
  admin: "Admin",
};

export function RoleGate({
  need,
  children,
  title,
  description,
}: {
  need: Role;
  children: React.ReactNode;
  title: string;
  description: string;
}) {
  const { role, setRole, mounted } = useStore();

  // Avoid SSR/CSR mismatch: render nothing role-specific until hydrated.
  if (!mounted) {
    return <div className="container-page py-20 text-center text-ink-faint">Loading…</div>;
  }

  if (role !== need) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto max-w-md rounded-3xl border border-ink/[0.08] bg-white/70 p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-2xl">
            🔐
          </div>
          <h2 className="text-xl font-bold text-ink">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>
          <p className="mt-4 text-xs text-ink-faint">
            You're currently viewing as <span className="font-semibold">{ROLE_LABEL[role]}</span>.
          </p>
          <button className="btn-primary mt-4" onClick={() => setRole(need)}>
            Switch to {ROLE_LABEL[need]} view
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
