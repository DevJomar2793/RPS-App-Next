This is a [Next.js](https://nextjs.org) App Router project for a responsive Rock, Paper, Scissors game.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in the browser.

Core files:

- `app/page.tsx` keeps the route as a Server Component and mounts the client game shell.
- `app/components/GameClient.tsx` owns state management, localStorage persistence, timers, and match logic.
- `app/components/Header.tsx`, `ScoreBoard.tsx`, `GameAction.tsx`, and `HistoryLog.tsx` render the main UI sections.

Features included:

- Persistent scoreboard with `localStorage`
- One-second "computer thinking" delay
- Best of 5 mode with match winner announcement
- Round history log
- `canvas-confetti` celebration when the player wins a match

Useful scripts:

```bash
npm run dev
npm run lint
npm run build
```
