import type { Choice, GameOutcome, MatchWinner, RoundOutcome, ThemeMode } from "@/app/types/game";

type GameActionProps = {
  computerChoice: Choice | null;
  isProcessing: boolean;
  matchWinner: MatchWinner;
  onChoose: (choice: Choice) => void;
  onReset: () => void;
  playerChoice: Choice | null;
  roundMessage: string;
  roundOutcome: GameOutcome | null;
  themeMode: ThemeMode;
};

const choiceCards: Array<{ choice: Choice; emoji: string; label: string; helper: string }> = [
  { choice: "rock", emoji: "🪨", label: "Rock", helper: "Crush scissors" },
  { choice: "paper", emoji: "📄", label: "Paper", helper: "Wrap rock" },
  { choice: "scissors", emoji: "✂️", label: "Scissors", helper: "Slice paper" },
];

const outcomeStyles: Record<RoundOutcome, string> = {
  win: "border-emerald-300 bg-emerald-100 text-emerald-900",
  loss: "border-rose-300 bg-rose-100 text-rose-900",
  draw: "border-amber-300 bg-amber-100 text-amber-900",
};

export default function GameAction({
  computerChoice,
  isProcessing,
  matchWinner,
  onChoose,
  onReset,
  playerChoice,
  roundMessage,
  roundOutcome,
  themeMode,
}: GameActionProps) {
  const isSunsetTheme = themeMode === "sunset";

  return (
    <section className={`rounded-4xl border p-5 sm:p-6 ${isSunsetTheme ? "border-white/80 bg-white/75" : "border-white/10 bg-slate-900/75"}`}>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">Play a Round</h2>
            <p className={`text-sm ${isSunsetTheme ? "text-slate-600" : "text-slate-300"}`}>
              Large touch targets, clear feedback, and a one-second reveal.
            </p>
          </div>

          <button
            type="button"
            onClick={onReset}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition hover:scale-105 ${
              isSunsetTheme
                ? "border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:text-rose-600"
                : "border-slate-700 bg-slate-950 text-slate-200 hover:border-rose-500 hover:text-rose-400"
            }`}
          >
            Reset Game
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {choiceCards.map((card) => (
            <button
              key={card.choice}
              type="button"
              disabled={isProcessing || Boolean(matchWinner)}
              onClick={() => onChoose(card.choice)}
              className={`group rounded-[1.75rem] border p-5 text-left transition duration-200 hover:scale-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${
                playerChoice === card.choice
                  ? "border-orange-400 bg-orange-500 text-white shadow-xl shadow-orange-500/25"
                  : isSunsetTheme
                    ? "border-slate-200 bg-white hover:border-orange-300"
                    : "border-slate-700 bg-slate-950 hover:border-cyan-500"
              }`}
            >
              <div className="text-5xl">{card.emoji}</div>
              <p className="mt-4 text-xl font-bold">{card.label}</p>
              <p className={`mt-1 text-sm ${playerChoice === card.choice ? "text-orange-50" : isSunsetTheme ? "text-slate-500" : "text-slate-400"}`}>
                {card.helper}
              </p>
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          <article className={`rounded-3xl border p-4 ${isSunsetTheme ? "border-slate-200 bg-orange-50" : "border-slate-700 bg-slate-950"}`}>
            <p className={`text-xs font-mono uppercase tracking-[0.3em] ${isSunsetTheme ? "text-slate-500" : "text-slate-400"}`}>
              You
            </p>
            <p className="mt-3 text-3xl font-black">
              {playerChoice ? `${playerChoice} ${playerChoice === "rock" ? "🪨" : playerChoice === "paper" ? "📄" : "✂️"}` : "Waiting"}
            </p>
          </article>

          <div className={`rounded-full px-4 py-2 text-center text-sm font-bold ${roundOutcome ? outcomeStyles[roundOutcome] : isSunsetTheme ? "border border-slate-200 bg-white text-slate-700" : "border border-slate-700 bg-slate-950 text-slate-200"}`}>
            {isProcessing ? "Thinking..." : roundOutcome ? roundOutcome.toUpperCase() : "READY"}
          </div>

          <article className={`rounded-3xl border p-4 ${isSunsetTheme ? "border-slate-200 bg-sky-50" : "border-slate-700 bg-slate-950"}`}>
            <p className={`text-xs font-mono uppercase tracking-[0.3em] ${isSunsetTheme ? "text-slate-500" : "text-slate-400"}`}>
              Computer
            </p>
            <p className="mt-3 text-3xl font-black">
              {computerChoice ? `${computerChoice} ${computerChoice === "rock" ? "🪨" : computerChoice === "paper" ? "📄" : "✂️"}` : isProcessing ? "..." : "Waiting"}
            </p>
          </article>
        </div>

        <div className={`rounded-3xl border px-4 py-4 text-sm sm:text-base ${roundOutcome ? outcomeStyles[roundOutcome] : isSunsetTheme ? "border-slate-200 bg-slate-50 text-slate-700" : "border-slate-700 bg-slate-950 text-slate-200"}`}>
          {roundMessage}
        </div>
      </div>
    </section>
  );
}
