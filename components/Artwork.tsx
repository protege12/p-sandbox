import { fieldLabel, Field } from "@/lib/types";
import { initials } from "@/lib/format";

// Self-contained, offline "artwork": deterministic gradients + geometry.
// Stands in for portfolio imagery without any external assets.

export function CoverArt({
  colors,
  field,
  title,
  className = "",
}: {
  colors: [string, string];
  field: Field;
  title: string;
  className?: string;
}) {
  const [a, b] = colors;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${a} 0%, ${b} 100%)` }}
      aria-hidden
    >
      <div
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-25"
        style={{ background: "rgba(255,255,255,0.6)" }}
      />
      <div
        className="absolute -bottom-14 -left-6 h-40 w-40 rotate-12 rounded-3xl opacity-20"
        style={{ background: "rgba(255,255,255,0.5)" }}
      />
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
          {fieldLabel(field)}
        </span>
        <span className="mt-1 line-clamp-2 text-lg font-bold leading-tight text-white drop-shadow-sm">
          {title}
        </span>
      </div>
    </div>
  );
}

export function Avatar({
  name,
  colors,
  size = 48,
  ring = false,
}: {
  name: string;
  colors: [string, string];
  size?: number;
  ring?: boolean;
}) {
  const [a, b] = colors;
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-bold text-white ${
        ring ? "ring-2 ring-white" : ""
      }`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `linear-gradient(135deg, ${a} 0%, ${b} 100%)`,
      }}
      aria-hidden
    >
      {initials(name)}
    </div>
  );
}
