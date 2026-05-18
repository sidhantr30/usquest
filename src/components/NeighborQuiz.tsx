"use client";

import { useEffect, useState } from "react";
import { ADJACENCY } from "@/data/adjacency";
import {
  STATE_NAMES,
  V1_STATES,
  type StateId,
  type V1StateId,
} from "@/data/config";
import { addNeighborQuizResult, loadProgress } from "@/lib/progress";

function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function pickTarget(prev?: V1StateId): V1StateId {
  // Pick a V1 state that has at least 1 V1-state neighbor
  const candidates = V1_STATES.filter((s) => {
    if (s === prev) return false;
    return ADJACENCY[s].some((n) => (V1_STATES as readonly string[]).includes(n));
  });
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function v1Neighbors(stateId: V1StateId): V1StateId[] {
  return ADJACENCY[stateId].filter((n) =>
    (V1_STATES as readonly string[]).includes(n),
  ) as V1StateId[];
}

export default function NeighborQuiz() {
  const [target, setTarget] = useState<V1StateId>(() => pickTarget());
  const [picked, setPicked] = useState<Set<StateId>>(new Set());
  const [checked, setChecked] = useState(false);
  const [allTimeCorrect, setAllTimeCorrect] = useState(0);
  const [allTimeTotal, setAllTimeTotal] = useState(0);

  useEffect(() => {
    const p = loadProgress();
    setAllTimeCorrect(p.neighborQuizScore?.correct ?? 0);
    setAllTimeTotal(p.neighborQuizScore?.total ?? 0);
  }, []);

  // Choices = other V1 states (not the target)
  const choices = V1_STATES.filter((s) => s !== target);
  const correctSet = new Set<StateId>(v1Neighbors(target));

  const toggle = (s: StateId) => {
    if (checked) return;
    const next = new Set(picked);
    if (next.has(s)) next.delete(s);
    else next.add(s);
    setPicked(next);
  };

  const check = () => {
    if (checked) return;
    const correctPicks = [...picked].filter((s) => correctSet.has(s)).length;
    const wrongPicks = [...picked].filter((s) => !correctSet.has(s)).length;
    const missed = [...correctSet].filter((s) => !picked.has(s)).length;
    // Score: 1 point per correct neighbor identified, -1 per wrong pick (floored at 0), denominator = total neighbors
    const score = Math.max(0, correctPicks - wrongPicks);
    addNeighborQuizResult(score, correctSet.size);
    setAllTimeCorrect((c) => c + score);
    setAllTimeTotal((t) => t + correctSet.size);
    setChecked(true);
    // Suppress unused variable warning
    void missed;
  };

  const nextRound = () => {
    setTarget(pickTarget(target));
    setPicked(new Set());
    setChecked(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-xl bg-cream-dark/40 p-3 text-sm">
        <span>
          Target: <span className="font-bold text-olive">{STATE_NAMES[target]}</span>
        </span>
        <span>
          All-time:{" "}
          <span className="font-bold text-terracotta">
            {allTimeCorrect} / {allTimeTotal}
          </span>
        </span>
      </div>

      <div className="rounded-2xl bg-cream-dark/40 p-6">
        <p className="mb-4 text-center text-foreground">
          Tap all the states that{" "}
          <span className="font-bold text-olive">border {STATE_NAMES[target]}</span>.
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {shuffle(choices).map((s) => {
            const isPicked = picked.has(s);
            const isNeighbor = correctSet.has(s);
            let cls =
              "rounded-xl border-2 px-3 py-3 font-bold transition text-sm";
            if (checked) {
              if (isNeighbor && isPicked)
                cls += " border-olive bg-olive text-white";
              else if (isNeighbor && !isPicked)
                cls += " border-terracotta bg-terracotta/20 text-foreground";
              else if (!isNeighbor && isPicked)
                cls += " border-terracotta bg-terracotta text-white";
              else cls += " border-cream-dark bg-background opacity-70";
            } else {
              cls += isPicked
                ? " border-olive bg-olive/20"
                : " border-cream-dark bg-background hover:border-olive hover:bg-olive/10";
            }
            return (
              <button
                key={s}
                onClick={() => toggle(s)}
                disabled={checked}
                className={cls}
              >
                {STATE_NAMES[s]}
              </button>
            );
          })}
        </div>

        {!checked ? (
          <button
            onClick={check}
            disabled={picked.size === 0}
            className="mt-5 w-full rounded-full bg-terracotta py-3 font-bold text-white shadow transition hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:bg-cream-dark disabled:text-muted"
          >
            Check answers
          </button>
        ) : (
          <div className="mt-5 space-y-3 text-center">
            <p className="text-sm text-foreground">
              <span className="text-olive">●</span> right ·{" "}
              <span className="text-terracotta">●</span> wrong /missed
            </p>
            <p className="text-lg font-bold text-olive">
              {STATE_NAMES[target]} borders {correctSet.size}{" "}
              {correctSet.size === 1 ? "state" : "states"} in our V1 set.
            </p>
            <button
              onClick={nextRound}
              className="rounded-full bg-terracotta px-8 py-2 font-bold text-white shadow transition hover:bg-terracotta-dark"
            >
              Next state →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
