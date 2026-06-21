"use client";

import { FIELDS, Field } from "@/lib/types";

export function FieldFilter({
  active,
  onChange,
  counts,
}: {
  active: Field | "all";
  onChange: (f: Field | "all") => void;
  counts: Record<string, number>;
}) {
  const options: { id: Field | "all"; label: string }[] = [
    { id: "all", label: "All fields" },
    ...FIELDS.map((f) => ({ id: f.id as Field | "all", label: f.label })),
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const isActive = active === opt.id;
        const count = opt.id === "all" ? counts.all : counts[opt.id];
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`chip border px-4 py-2 text-sm transition-all ${
              isActive
                ? "border-ink bg-ink text-cream"
                : "border-ink/15 bg-white/60 text-ink-soft hover:border-ink/30"
            }`}
          >
            {opt.label}
            <span className={isActive ? "text-cream/70" : "text-ink-faint"}>{count ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
}
