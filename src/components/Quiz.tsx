"use client";

import { useEffect, useMemo, useState } from "react";
import type { V1StateId } from "@/data/config";
import { QUIZZES } from "@/data/quizzes";
import type { QuizQuestion } from "@/data/types";
import { markVisited, saveQuizScore } from "@/lib/progress";

interface Props {
  stateId: V1StateId;
}

const QUESTIONS_PER_SESSION = 6;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickSession(bank: QuizQuestion[]): QuizQuestion[] {
  // Want category mix: 2 location, 2 geography, 2 history-or-famous-person
  const loc = bank.filter((q) => q.category === "location");
  const geo = bank.filter((q) => q.category === "geography");
  const hist = bank.filter(
    (q) => q.category === "history" || q.category === "famous-person",
  );

  const targetFromEach = QUESTIONS_PER_SESSION / 3;
  const pick = (arr: QuizQuestion[], n: number) =>
    shuffle(arr).slice(0, Math.min(n, arr.length));

  let picked = [
    ...pick(loc, targetFromEach),
    ...pick(geo, targetFromEach),
    ...pick(hist, targetFromEach),
  ];

  // Top up if any category was short
  if (picked.length < QUESTIONS_PER_SESSION) {
    const remaining = bank.filter((q) => !picked.includes(q));
    picked = [...picked, ...shuffle(remaining)].slice(0, QUESTIONS_PER_SESSION);
  }

  return shuffle(picked);
}

export default function Quiz({ stateId }: Props) {
  const bank = QUIZZES[stateId] ?? [];
  const [sessionId, setSessionId] = useState(0);
  const session = useMemo(
    () => pickSession(bank),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stateId, sessionId],
  );

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    markVisited(stateId);
  }, [stateId]);

  useEffect(() => {
    if (done) {
      saveQuizScore(stateId, score);
    }
  }, [done, stateId, score]);

  if (bank.length === 0) {
    return (
      <section className="mt-10 rounded-2xl bg-cream-dark/40 p-6 text-muted">
        Quiz coming soon for this state.
      </section>
    );
  }

  const q = session[current];

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correct) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 < session.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setDone(true);
    }
  };

  const handleReplay = () => {
    setSessionId((n) => n + 1);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / session.length) * 100);
    return (
      <section className="mt-10 rounded-2xl border-2 border-olive bg-cream-dark/40 p-6 text-center">
        <h3 className="mb-2 text-3xl font-extrabold text-olive">
          You scored {score} / {session.length}
        </h3>
        <p className="mb-6 text-lg text-foreground">
          {pct >= 80
            ? "Geography champ!"
            : pct >= 50
            ? "Nice work — try again to beat it!"
            : "Practice makes perfect — give it another shot!"}
        </p>
        <button
          onClick={handleReplay}
          className="rounded-full bg-terracotta px-8 py-3 font-bold text-white shadow transition hover:bg-terracotta-dark"
        >
          Play again (new questions)
        </button>
      </section>
    );
  }

  return (
    <section className="mt-10 rounded-2xl bg-cream-dark/40 p-6">
      <div className="mb-4 flex items-center justify-between text-sm text-muted">
        <span>
          Question {current + 1} of {session.length}
        </span>
        <span>Score: {score}</span>
      </div>

      <h3 className="mb-5 text-xl font-bold text-foreground">{q.question}</h3>

      <div className="grid gap-3">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correct;
          const isSelected = selected === i;
          const showResult = selected !== null;

          let cls =
            "rounded-xl border-2 border-cream-dark bg-background px-4 py-3 text-left font-semibold transition";
          if (showResult) {
            if (isCorrect) {
              cls +=
                " border-olive bg-olive text-white";
            } else if (isSelected) {
              cls += " border-terracotta bg-terracotta/20 text-foreground";
            } else {
              cls += " opacity-60";
            }
          } else {
            cls += " hover:border-olive hover:bg-olive/10";
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              className={cls}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-5 rounded-xl bg-background p-4">
          <p className="text-sm font-semibold text-olive">
            {selected === q.correct ? "Correct!" : "Not quite."}
          </p>
          <p className="mt-1 text-sm text-foreground">{q.explanation}</p>
          <button
            onClick={handleNext}
            className="mt-4 rounded-full bg-terracotta px-6 py-2 font-bold text-white transition hover:bg-terracotta-dark"
          >
            {current + 1 < session.length ? "Next question →" : "See score"}
          </button>
        </div>
      )}
    </section>
  );
}
