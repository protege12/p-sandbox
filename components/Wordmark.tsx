import Link from "next/link";

export function Wordmark({
  className = "",
  size = "text-xl",
}: {
  className?: string;
  size?: string;
}) {
  return (
    <Link
      href="/"
      className={`wordmark font-bold tracking-tight text-ink ${size} ${className}`}
    >
      Prot<span className="text-orange">é</span>g<span className="text-orange">é</span>
    </Link>
  );
}
