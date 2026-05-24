import type { MatchWinner, ThemeMode } from "@/app/types/game";
import { useEffect } from "react";

type WinnerModalProps = {
  isOpen: boolean;
  matchWinner: MatchWinner;
  onClose: () => void;
  themeMode: ThemeMode;
};

export default function WinnerModal({
  isOpen,
  matchWinner,
  onClose,
  themeMode,
}: WinnerModalProps) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen || !matchWinner) {
    return null;
  }

  const isSunsetTheme = themeMode === "sunset";
  const isPlayer = matchWinner === "player";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
        onClick={onClose} 
      />
      
      {/* Modal */}
      <div
        className={`relative w-full max-w-sm transform overflow-hidden rounded-3xl border p-8 text-center shadow-2xl transition-all ${
          isSunsetTheme
            ? "border-white/80 bg-white/90 text-slate-900 backdrop-blur-xl"
            : "border-slate-700 bg-slate-900/95 text-slate-100 backdrop-blur-xl"
        }`}
      >
        <div className={`mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full text-5xl shadow-inner ${isPlayer ? "bg-emerald-100 text-emerald-600 shadow-emerald-200" : "bg-rose-100 text-rose-600 shadow-rose-200"}`}>
          {isPlayer ? "🏆" : "🤖"}
        </div>
        <h2 className="mb-2 text-3xl font-black">
          {isPlayer ? "You Win!" : "Computer Wins!"}
        </h2>
        <p className={`mb-8 text-sm ${isSunsetTheme ? "text-slate-600" : "text-slate-300"}`}>
          {isPlayer 
            ? "Congratulations! You've won the best of 5 match." 
            : "Better luck next time! The computer took this one."}
        </p>
        <button
          type="button"
          onClick={onClose}
          className={`w-full rounded-full border px-6 py-3 font-bold transition hover:scale-105 ${
            isPlayer
              ? "border-emerald-400 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
              : "border-rose-400 bg-rose-500 text-white shadow-lg shadow-rose-500/30"
          }`}
        >
          Close
        </button>
      </div>
    </div>
  );
}
