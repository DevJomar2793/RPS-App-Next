import type { ThemeMode } from "@/app/types/game";

type HeaderProps = {
  isBestOfFive: boolean;
  onToggleBestOfFive: () => void;
  onToggleTheme: () => void;
  themeMode: ThemeMode;
};

export default function Header({
  isBestOfFive,
  onToggleBestOfFive,
  onToggleTheme,
  themeMode,
}: HeaderProps) {
  const isSunsetTheme = themeMode === "sunset";

  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-3">
        {/* <p className={`text-xs font-mono uppercase tracking-[0.35em] ${isSunsetTheme ? "text-orange-600" : "text-cyan-300"}`}>
          Next.js App Router Demo
        </p> */}
        <div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            Rock. Paper. Scissors.
          </h1>
          <p
            className={`mt-2 max-w-2xl text-sm sm:text-base ${isSunsetTheme ? "text-slate-600" : "text-slate-300"}`}
          >
            Mobile-first, stateful, and persistent. Pick a move, wait one second
            for the reveal, and chase the first-to-three match win when best of
            5 is enabled.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onToggleBestOfFive}
          className={`rounded-full border px-4 py-3 text-sm font-semibold transition hover:scale-105 ${
            isBestOfFive
              ? "border-emerald-400 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
              : isSunsetTheme
                ? "border-slate-200 bg-white text-slate-700 hover:border-orange-300"
                : "border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-500"
          }`}
        >
          Best of 5 {isBestOfFive ? "On" : "Off"}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className={`rounded-full border px-4 py-3 text-sm font-semibold transition hover:scale-105 ${
            isSunsetTheme
              ? "border-slate-200 bg-white text-slate-700 hover:border-orange-300"
              : "border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-500"
          }`}
        >
          Theme: {isSunsetTheme ? "Sunset" : "Midnight"}
        </button>
      </div>
    </header>
  );
}
