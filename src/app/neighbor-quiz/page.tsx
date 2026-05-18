import Link from "next/link";
import NeighborQuiz from "@/components/NeighborQuiz";

export default function NeighborQuizPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 py-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/map" className="font-semibold text-olive hover:text-olive-dark">
          ← Map
        </Link>
        <h1 className="text-3xl font-extrabold text-olive">Neighbor Quiz</h1>
        <div className="w-16" />
      </div>
      <p className="mb-6 text-center text-muted">
        Pick the states that share a border with the target. (Showing only the 10 V1 western states.)
      </p>
      <NeighborQuiz />
    </main>
  );
}
