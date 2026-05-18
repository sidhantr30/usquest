import Link from "next/link";
import USMap from "@/components/USMap";

export default function MapPage() {
  return (
    <main className="flex min-h-screen w-full flex-col px-4 py-6 mx-auto max-w-6xl">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="font-semibold text-olive hover:text-olive-dark"
        >
          ← Home
        </Link>
        <h1 className="text-3xl font-extrabold text-olive">Pick a State</h1>
        <div className="w-16" />
      </div>

      <p className="mb-4 text-center text-muted">
        Click any{" "}
        <span className="font-semibold text-olive">green state</span> to
        explore. Gray states are coming soon.
      </p>

      <USMap />

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/road-trip"
          className="rounded-full bg-olive px-6 py-3 font-bold text-white shadow transition hover:bg-olive-dark"
        >
          Road Trip Mode
        </Link>
        <Link
          href="/shape-quiz"
          className="rounded-full bg-cream-dark px-6 py-3 font-bold text-foreground transition hover:bg-terracotta hover:text-white"
        >
          Shape Quiz
        </Link>
        <Link
          href="/neighbor-quiz"
          className="rounded-full bg-cream-dark px-6 py-3 font-bold text-foreground transition hover:bg-terracotta hover:text-white"
        >
          Neighbor Quiz
        </Link>
      </div>
    </main>
  );
}
