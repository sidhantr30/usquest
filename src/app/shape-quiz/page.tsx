import Link from "next/link";
import ShapeQuiz from "@/components/ShapeQuiz";

export default function ShapeQuizPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 py-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/map" className="font-semibold text-olive hover:text-olive-dark">
          ← Map
        </Link>
        <h1 className="text-3xl font-extrabold text-olive">Shape Quiz</h1>
        <div className="w-16" />
      </div>
      <p className="mb-6 text-center text-muted">
        Guess the state from its silhouette. How long can you keep your streak?
      </p>
      <ShapeQuiz />
    </main>
  );
}
