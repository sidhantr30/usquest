import Link from "next/link";
import { notFound } from "next/navigation";
import StateInfo from "@/components/StateInfo";
import Quiz from "@/components/Quiz";
import { STATES } from "@/data/states";
import { isV1State, STATE_NAMES, V1_STATES } from "@/data/config";

export function generateStaticParams() {
  return V1_STATES.map((id) => ({ id }));
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const stateId = id.toLowerCase();

  if (!isV1State(stateId)) {
    notFound();
  }

  const data = STATES[stateId];
  if (!data) {
    notFound();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-4 py-6">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/map"
          className="font-semibold text-olive hover:text-olive-dark"
        >
          ← Map
        </Link>
        <h1 className="text-4xl font-extrabold text-olive">
          {STATE_NAMES[stateId]}
        </h1>
        <div className="w-12" />
      </div>

      <StateInfo data={data} />
      <Quiz stateId={stateId} />
    </main>
  );
}
