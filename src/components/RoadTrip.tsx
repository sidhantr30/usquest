"use client";

import { useState } from "react";
import { ADJACENCY } from "@/data/adjacency";
import { V1_STATES, STATE_NAMES, type V1StateId } from "@/data/config";
import { STATES } from "@/data/states";
import { QUIZZES } from "@/data/quizzes";
import type { QuizQuestion } from "@/data/types";
import { saveTrip, markVisited } from "@/lib/progress";

// BFS shortest path within V1 set
function bfsRoute(from: V1StateId, to: V1StateId): V1StateId[] | null {
  if (from === to) return [from];
  const v1 = new Set<string>(V1_STATES as readonly string[]);
  const visited = new Set<string>([from]);
  const queue: V1StateId[][] = [[from]];
  while (queue.length) {
    const path = queue.shift()!;
    const last = path[path.length - 1];
    for (const next of ADJACENCY[last]) {
      if (!v1.has(next) || visited.has(next)) continue;
      const newPath = [...path, next as V1StateId];
      if (next === to) return newPath;
      visited.add(next);
      queue.push(newPath);
    }
  }
  return null;
}

function randomQuestion(stateId: V1StateId): QuizQuestion | null {
  const bank = QUIZZES[stateId];
  if (!bank || bank.length === 0) return null;
  return bank[Math.floor(Math.random() * bank.length)];
}

function cleanFact(text: string): string {
  // Strip parenthetical clarifications for shorter trip-stop facts
  return text.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

function stopFact(stateId: V1StateId): string {
  const data = STATES[stateId];
  const choices: string[] = [];
  if (data.geography.highestPeak) {
    choices.push(
      `The highest peak in ${data.name} is ${cleanFact(data.geography.highestPeak.name)} at ${cleanFact(data.geography.highestPeak.height)}.`,
    );
  }
  if (data.geography.nationalParks.length > 0) {
    choices.push(
      `${data.name} is home to ${cleanFact(data.geography.nationalParks[0])}.`,
    );
  }
  if (data.geography.rivers.length > 0) {
    choices.push(`A major river in ${data.name}: ${cleanFact(data.geography.rivers[0])}.`);
  }
  if (data.geography.knownFor.length > 0) {
    choices.push(`${data.name} is known for ${cleanFact(data.geography.knownFor[0])}.`);
  }
  return choices[Math.floor(Math.random() * choices.length)];
}

type Phase = "select" | "traveling" | "done";

export default function RoadTrip() {
  const [start, setStart] = useState<V1StateId | "">("");
  const [end, setEnd] = useState<V1StateId | "">("");
  const [phase, setPhase] = useState<Phase>("select");
  const [route, setRoute] = useState<V1StateId[]>([]);
  const [stopIdx, setStopIdx] = useState(0);
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [tripSaved, setTripSaved] = useState(false);

  const endOptions = V1_STATES.filter((s) => s !== start);

  const beginTrip = () => {
    if (!start || !end) return;
    const r = bfsRoute(start as V1StateId, end as V1StateId);
    if (!r) return;
    setRoute(r);
    setStopIdx(0);
    setQuestion(randomQuestion(r[0]));
    setSelected(null);
    setScore(0);
    setTripSaved(false);
    setPhase("traveling");
    markVisited(r[0]);
  };

  const answer = (i: number) => {
    if (selected !== null || !question) return;
    setSelected(i);
    if (i === question.correct) setScore((s) => s + 1);
  };

  const nextStop = () => {
    if (stopIdx + 1 < route.length) {
      const nextIdx = stopIdx + 1;
      setStopIdx(nextIdx);
      setQuestion(randomQuestion(route[nextIdx]));
      setSelected(null);
      markVisited(route[nextIdx]);
    } else {
      if (!tripSaved) {
        saveTrip({
          from: start as string,
          to: end as string,
          score,
          total: route.length,
          at: Date.now(),
        });
        setTripSaved(true);
      }
      setPhase("done");
    }
  };

  const reset = () => {
    setPhase("select");
    setStart("");
    setEnd("");
    setRoute([]);
    setStopIdx(0);
    setQuestion(null);
    setSelected(null);
    setScore(0);
    setTripSaved(false);
  };

  // SELECT phase
  if (phase === "select") {
    return (
      <div className="space-y-6 rounded-2xl bg-cream-dark/40 p-6">
        <p className="text-foreground">
          Pick a start and end state. We&apos;ll plot a route through bordering
          states. At each stop, you&apos;ll see a fact and answer one quiz
          question.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold uppercase tracking-wide text-muted">
              From
            </span>
            <select
              value={start}
              onChange={(e) => setStart(e.target.value as V1StateId | "")}
              className="rounded-xl border-2 border-cream-dark bg-background px-4 py-3 font-semibold outline-none focus:border-olive"
            >
              <option value="">— select state —</option>
              {V1_STATES.map((s) => (
                <option key={s} value={s}>
                  {STATE_NAMES[s]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold uppercase tracking-wide text-muted">
              To
            </span>
            <select
              value={end}
              onChange={(e) => setEnd(e.target.value as V1StateId | "")}
              className="rounded-xl border-2 border-cream-dark bg-background px-4 py-3 font-semibold outline-none focus:border-olive"
            >
              <option value="">— select state —</option>
              {endOptions.map((s) => (
                <option key={s} value={s}>
                  {STATE_NAMES[s]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          onClick={beginTrip}
          disabled={!start || !end || start === end}
          className="rounded-full bg-terracotta px-8 py-3 font-bold text-white shadow transition hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:bg-cream-dark disabled:text-muted"
        >
          Start the road trip →
        </button>
      </div>
    );
  }

  // DONE phase
  if (phase === "done") {
    return (
      <div className="space-y-5 rounded-2xl border-2 border-olive bg-cream-dark/40 p-6 text-center">
        <h3 className="text-3xl font-extrabold text-olive">Trip complete!</h3>
        <p className="text-lg text-foreground">
          You traveled through {route.length} states and scored{" "}
          <span className="font-bold text-terracotta">
            {score} / {route.length}
          </span>
          .
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {route.map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              <span className="rounded-full bg-olive px-3 py-1 text-sm font-bold text-white">
                {STATE_NAMES[s]}
              </span>
              {i < route.length - 1 && (
                <span className="text-terracotta">→</span>
              )}
            </span>
          ))}
        </div>
        <button
          onClick={reset}
          className="mt-2 rounded-full bg-terracotta px-8 py-3 font-bold text-white shadow transition hover:bg-terracotta-dark"
        >
          Start a new trip
        </button>
      </div>
    );
  }

  // TRAVELING phase
  const currentState = route[stopIdx];
  const fact = stopFact(currentState);

  return (
    <div className="space-y-6">
      {/* Route progress strip */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl bg-cream-dark/40 p-3">
        {route.map((s, i) => {
          const isPast = i < stopIdx;
          const isCurrent = i === stopIdx;
          return (
            <span key={s} className="flex items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  isCurrent
                    ? "bg-terracotta text-white"
                    : isPast
                      ? "bg-olive text-white"
                      : "bg-background text-muted"
                }`}
              >
                {STATE_NAMES[s]}
              </span>
              {i < route.length - 1 && (
                <span className={isPast ? "text-olive" : "text-muted"}>→</span>
              )}
            </span>
          );
        })}
      </div>

      {/* Stop card */}
      <div className="rounded-2xl bg-cream-dark/40 p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-muted">
          Stop {stopIdx + 1} of {route.length}
        </p>
        <h3 className="mb-2 mt-1 text-3xl font-extrabold text-olive">
          {STATE_NAMES[currentState]}
        </h3>
        <p className="mb-5 text-foreground">{fact}</p>

        {question && (
          <div className="rounded-xl bg-background p-4">
            <p className="mb-3 font-bold text-foreground">{question.question}</p>
            <div className="grid gap-2">
              {question.options.map((opt, i) => {
                const isCorrect = i === question.correct;
                const isSelected = selected === i;
                const showResult = selected !== null;
                let cls =
                  "rounded-lg border-2 border-cream-dark px-3 py-2 text-left text-sm font-semibold transition";
                if (showResult) {
                  if (isCorrect) cls += " border-olive bg-olive text-white";
                  else if (isSelected)
                    cls += " border-terracotta bg-terracotta/20";
                  else cls += " opacity-60";
                } else {
                  cls += " hover:border-olive hover:bg-olive/10";
                }
                return (
                  <button
                    key={i}
                    onClick={() => answer(i)}
                    disabled={selected !== null}
                    className={cls}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className="mt-4">
                <p className="text-sm">
                  <span className="font-bold text-olive">
                    {selected === question.correct ? "Correct!" : "Not quite."}
                  </span>{" "}
                  {question.explanation}
                </p>
                <button
                  onClick={nextStop}
                  className="mt-3 rounded-full bg-terracotta px-6 py-2 font-bold text-white transition hover:bg-terracotta-dark"
                >
                  {stopIdx + 1 < route.length ? "Next stop →" : "Finish trip"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
