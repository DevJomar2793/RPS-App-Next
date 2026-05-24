import type { MatchWinner, ScoreState, ThemeMode } from "@/app/types/game";

type ScoreBoardProps = {
  isBestOfFive: boolean;
  matchWinner: MatchWinner;
  score: ScoreState;
  themeMode: ThemeMode;
};

const statCards = [
  { key: "player", label: "Player Wins", accent: "from-emerald-500 to-lime-400" },
  { key: "computer", label: "Computer Wins", accent: "from-rose-500 to-orange-400" },
  { key: "draws", label: "Draws", accent: "from-amber-400 to-yellow-300" },
] as const;

export default function ScoreBoard({
  isBestOfFive,
  matchWinner,
  score,
  themeMode,
}: ScoreBoardProps) {
  const isSunsetTheme = themeMode === "sunset";

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Scoreboard</h2>
          <p className={`text-sm ${isSunsetTheme ? "text-slate-600" : "text-slate-300"}`}>
            {isBestOfFive
              ? "First to 3 wins the match."
              : "Track every round across refreshes with localStorage."}
          </p>
        </div>

        {matchWinner ? (
          <div className={`rounded-full px-4 py-2 text-sm font-bold ${matchWinner === "player" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>
            Match Winner: {matchWinner === "player" ? "Player" : "Computer"}
          </div>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {statCards.map((card) => (
          <article
            key={card.key}
            className={`rounded-3xl border p-4 ${
              isSunsetTheme ? "border-white/80 bg-white/80" : "border-white/10 bg-slate-900/70"
            }`}
          >
            <div className={`h-2 rounded-full bg-linear-to-r ${card.accent}`} />
            <p className={`mt-4 text-sm ${isSunsetTheme ? "text-slate-500" : "text-slate-400"}`}>
              {card.label}
            </p>
            <p className="mt-2 text-4xl font-black">
              {score[card.key]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
