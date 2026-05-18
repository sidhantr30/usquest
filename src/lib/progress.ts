"use client";

export interface TripRecord {
  from: string;
  to: string;
  score: number;
  total: number;
  at: number;
}

export interface ProgressState {
  visited: string[];
  quizScores: Record<string, number>;
  trips: TripRecord[];
  shapeQuizStreak: number;
  shapeQuizBest: number;
  neighborQuizScore: { correct: number; total: number };
}

const KEY = "usquest:progress:v1";

const empty = (): ProgressState => ({
  visited: [],
  quizScores: {},
  trips: [],
  shapeQuizStreak: 0,
  shapeQuizBest: 0,
  neighborQuizScore: { correct: 0, total: 0 },
});

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

function save(state: ProgressState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function markVisited(stateId: string) {
  const s = loadProgress();
  if (!s.visited.includes(stateId)) {
    s.visited.push(stateId);
    save(s);
  }
}

export function saveQuizScore(stateId: string, score: number) {
  const s = loadProgress();
  const current = s.quizScores[stateId] ?? 0;
  if (score > current) {
    s.quizScores[stateId] = score;
    save(s);
  }
}

export function saveTrip(record: TripRecord) {
  const s = loadProgress();
  s.trips.push(record);
  save(s);
}

export function saveShapeQuizResult(streak: number) {
  const s = loadProgress();
  s.shapeQuizStreak = streak;
  if (streak > s.shapeQuizBest) s.shapeQuizBest = streak;
  save(s);
}

export function addNeighborQuizResult(correct: number, total: number) {
  const s = loadProgress();
  s.neighborQuizScore.correct += correct;
  s.neighborQuizScore.total += total;
  save(s);
}
