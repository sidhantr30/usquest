import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <svg
        className="w-24 h-24 mb-6 text-olive"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M8 82 L28 42 L44 64 L60 28 L82 58 L92 82 Z" />
        <line x1="0" y1="82" x2="100" y2="82" />
        <circle cx="72" cy="22" r="5" fill="currentColor" stroke="none" />
      </svg>

      <h1 className="text-7xl font-extrabold mb-3 tracking-tight text-olive">
        USQuest
      </h1>
      <p className="text-2xl font-semibold mb-2 text-terracotta">
        Explore the 50 States
      </p>
      <p className="text-base text-muted mb-10 max-w-md">
        Click states, take quizzes, and take a road trip across America.
      </p>

      <Link
        href="/map"
        className="px-10 py-4 bg-terracotta text-white text-xl font-bold rounded-full hover:bg-terracotta-dark transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
      >
        Start Exploring
      </Link>

      <p className="text-sm text-muted mt-12">
        Currently exploring 10 western states · More coming soon
      </p>
    </main>
  );
}
