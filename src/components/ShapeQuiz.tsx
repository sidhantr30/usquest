"use client";

import { useEffect, useState } from "react";
import StateSilhouette from "@/components/StateSilhouette";
import { STATE_NAMES, V1_STATES, type V1StateId } from "@/data/config";
import { loadProgress, saveShapeQuizResult } from "@/lib/progress";

function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function makeRound(prev?: V1StateId) {
  const pool = V1_STATES.filter((s) => s !== prev);
  const correct = pool[Math.floor(Math.random() * pool.length)];
  const distractors = shuffle(V1_STATES.filter((s) => s !== correct)).slice(0, 3);
  const options = shuffle([correct, ...distractors]);
  return { correct, options };
}

export default function ShapeQuiz() {
  const [round, setRound] = useState(() => makeRound());
  const [selected, setSelected] = useState<V1StateId | null>(null);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    const p = loadProgress();
    setBest(p.shapeQuizBest ?? 0);
  }, []);

  const pick = (s: V1StateId) => {
    if (selected !== null) return;
    setSelected(s);
    if (s === round.correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      const newBest = Math.max(newStreak, best);
      setBest(newBest);
      saveShapeQuizResult(newStreak);
    } else {
      setStreak(0);
      saveShapeQuizResult(0);
    }
  };

  const next = () => {
    setRound(makeRound(round.correct));
    setSelected(null);
  };

  const showResult = selected !== null;
  const correct = round.correct;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-xl bg-cream-dark/40 p-3 text-sm">
        <span>
          Streak: <span className="font-bold text-terracotta">{streak}</span>
        </span>
        <span>
          Best: <span className="font-bold text-olive">{best}</span>
        </span>
      </div>

      <div className="rounded-2xl bg-cream-dark/40 p-6">
        <p className="mb-4 text-center text-sm font-bold uppercase tracking-wide text-muted">
          Which state is this?
        </p>
        <StateSilhouette stateId={correct} size={240} />

        <div className="mt-6 grid grid-cols-2 gap-3">
          {round.options.map((opt) => {
            const isCorrect = opt === correct;
            const isSelected = opt === selected;
            let cls =
              "rounded-xl border-2 border-cream-dark bg-background px-4 py-3 font-bold transition";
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
                key={opt}
                onClick={() => pick(opt)}
                disabled={showResult}
                className={cls}
              >
                {STATE_NAMES[opt]}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-5 text-center">
            <p className="text-lg font-bold text-olive">
              {selected === correct ? "Correct!" : `It was ${STATE_NAMES[correct]}.`}
            </p>
            <button
              onClick={next}
              className="mt-3 rounded-full bg-terracotta px-8 py-2 font-bold text-white shadow transition hover:bg-terracotta-dark"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
