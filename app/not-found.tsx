import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <Wordmark size="text-3xl" />
      <h1 className="mt-6 text-5xl font-bold text-ink">404</h1>
      <p className="mt-2 text-ink-muted">We couldn't find that page.</p>
      <Link href="/" className="btn-primary mt-6">
        ← Back to discover
      </Link>
    </div>
  );
}
