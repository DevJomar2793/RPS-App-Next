import type { ThemeMode } from "@/app/types/game";

type FooterProps = {
  themeMode: ThemeMode;
};

export default function Footer({ themeMode }: FooterProps) {
  const isSunsetTheme = themeMode === "sunset";
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`mt-4 border-t pt-6 text-center text-sm ${isSunsetTheme ? "border-slate-200/50 text-slate-500" : "border-slate-800/50 text-slate-400"}`}>
      <p>
        Created by <span className="font-semibold">DevJMR</span> &copy; {currentYear}
      </p>
    </footer>
  );
}
