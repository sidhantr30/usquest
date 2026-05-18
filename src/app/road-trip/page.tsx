import Link from "next/link";
import RoadTrip from "@/components/RoadTrip";

export default function RoadTripPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-6">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/map"
          className="font-semibold text-olive hover:text-olive-dark"
        >
          ← Map
        </Link>
        <h1 className="text-3xl font-extrabold text-olive">Road Trip Mode</h1>
        <div className="w-16" />
      </div>

      <RoadTrip />
    </main>
  );
}
