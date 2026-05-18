# USQuest

Explore the 50 states — geography, history, and quizzes. Built by Sid (5th grade).

Sibling project to [GlobeQuest](https://github.com/sidhantr30/globequest) (world history).

## V1 launches with 10 western states
WA, OR, CA, NV, ID, UT, AZ, NM, CO, WY — chosen because they're all connected (Road Trip Mode works), they cover spectacular geography (Grand Canyon, Yellowstone, Rockies, Cascades), and they include 5 of Utah's "Mighty 5" national parks.

## Features
- **Interactive US map** — click any western state to explore
- **State pages** — geography, real history, famous people, 6-question quiz
- **Road Trip Mode** — pick a start and end state, get a route + 1 quiz question per stop
- **Shape Quiz** — guess the state from its silhouette (streak counter)
- **Neighbor Quiz** — pick the states that border the target
- **Progress** — visited states, quiz scores, trips, and streaks saved in your browser

## Tech Stack
- Next.js 16 (App Router) + TypeScript + Tailwind 4
- D3 + TopoJSON for the SVG map (us-atlas data)
- Hosted on Vercel
- All data static (no DB) — easy to add states by editing `src/data/`

## Design principles
- Geography-heavy, real history only — no padding trivia
- Famous people must pass the "5th-grader-today test" — strong association beats birthplace
- National Parks visual theme (cream / olive / terracotta)
- Mobile + desktop both first-class

## Run locally
```bash
npm install
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000).

## Adding a state
1. Add full content in `src/data/states.ts`
2. Add quiz bank in `src/data/quizzes.ts`
3. Add the state ID to `V1_STATES` in `src/data/config.ts`
4. (Optional) Confirm adjacency in `src/data/adjacency.ts` is correct
