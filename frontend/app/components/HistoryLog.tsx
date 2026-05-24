import type { HistoryEntry, ThemeMode } from "@/app/types/game";

type HistoryLogProps = {
  history: HistoryEntry[];
  themeMode: ThemeMode;
};

const outcomeBadgeStyles = {
  win: "bg-emerald-500 text-white",
  loss: "bg-rose-500 text-white",
  draw: "bg-amber-400 text-slate-900",
};

export default function HistoryLog({ history, themeMode }: HistoryLogProps) {
  const isSunsetTheme = themeMode === "sunset";

  return (
    <aside className={`rounded-4xl border p-5 sm:p-6 ${isSunsetTheme ? "border-white/80 bg-white/75" : "border-white/10 bg-slate-900/75"}`}>
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-xl font-bold">History</h2>
          <p className={`text-sm ${isSunsetTheme ? "text-slate-600" : "text-slate-300"}`}>
            The latest eight rounds stay visible after refresh.
          </p>
        </div>
        <p className={`text-xs font-mono uppercase tracking-[0.3em] ${isSunsetTheme ? "text-slate-500" : "text-slate-400"}`}>
          Recent
        </p>
      </div>

      <div className="mt-5 space-y-3">
        {history.length === 0 ? (
          <div className={`rounded-3xl border border-dashed p-5 text-sm ${isSunsetTheme ? "border-slate-200 text-slate-500" : "border-slate-700 text-slate-400"}`}>
            No rounds played yet. Start with rock, paper, or scissors.
          </div>
        ) : (
          history.map((entry, index) => (
            <article
              key={entry.id}
              className={`rounded-3xl border p-4 ${isSunsetTheme ? "border-slate-200 bg-slate-50" : "border-slate-700 bg-slate-950"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold">Round {history.length - index}</p>
                <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${outcomeBadgeStyles[entry.outcome]}`}>
                  {entry.outcome}
                </span>
              </div>
              <p className="mt-3 text-sm">{entry.summary}</p>
            </article>
          ))
        )}
      </div>
    </aside>
  );
}
