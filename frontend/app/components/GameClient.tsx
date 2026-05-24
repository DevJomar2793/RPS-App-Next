"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import confetti from "canvas-confetti";
import GameAction from "@/app/components/GameAction";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import HistoryLog from "@/app/components/HistoryLog";
import ScoreBoard from "@/app/components/ScoreBoard";
import WinnerModal from "@/app/components/WinnerModal";
import type {
  Choice,
  GameOutcome,
  HistoryEntry,
  MatchWinner,
  RoundOutcome,
  ScoreState,
  ThemeMode,
} from "@/app/types/game";

const SCORE_STORAGE_KEY = "rps-score-v1";
const HISTORY_STORAGE_KEY = "rps-history-v1";
const THEME_STORAGE_KEY = "rps-theme-v1";

const choices: Choice[] = ["rock", "paper", "scissors"];

const choiceEmoji: Record<Choice, string> = {
  rock: "🪨",
  paper: "📄",
  scissors: "✂️",
};

const initialScore: ScoreState = {
  player: 0,
  computer: 0,
  draws: 0,
};

type PersistedState = {
  history: HistoryEntry[];
  score: ScoreState;
  themeMode: ThemeMode;
};

type PersistedAction =
  | { type: "hydrate"; payload: PersistedState }
  | { type: "set-history"; payload: HistoryEntry[] }
  | { type: "set-score"; payload: ScoreState }
  | { type: "set-theme"; payload: ThemeMode };

const initialPersistedState: PersistedState = {
  history: [],
  score: initialScore,
  themeMode: "sunset",
};

function getRandomChoice(): Choice {
  return choices[Math.floor(Math.random() * choices.length)];
}

function determineRoundOutcome(
  playerChoice: Choice,
  computerChoice: Choice,
): RoundOutcome {
  if (playerChoice === computerChoice) {
    return "draw";
  }

  // Standard rock-paper-scissors rules:
  // rock beats scissors, scissors beats paper, paper beats rock.
  const playerWins =
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper");

  return playerWins ? "win" : "loss";
}

function getMatchWinner(score: ScoreState, isBestOfFive: boolean): MatchWinner {
  if (!isBestOfFive) {
    return null;
  }

  if (score.player >= 5) {
    return "player";
  }

  if (score.computer >= 5) {
    return "computer";
  }

  return null;
}

function fireMatchConfetti() {
  confetti({
    angle: 90,
    spread: 80,
    startVelocity: 40,
    particleCount: 120,
    origin: { y: 0.6 },
    colors: ["#f97316", "#facc15", "#10b981", "#38bdf8", "#fb7185"],
  });
}

function persistedStateReducer(
  state: PersistedState,
  action: PersistedAction,
): PersistedState {
  switch (action.type) {
    case "hydrate":
      return action.payload;
    case "set-history":
      return { ...state, history: action.payload };
    case "set-score":
      return { ...state, score: action.payload };
    case "set-theme":
      return { ...state, themeMode: action.payload };
    default:
      return state;
  }
}

export default function GameClient() {
  const [persistedState, dispatchPersisted] = useReducer(
    persistedStateReducer,
    initialPersistedState,
  );
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [roundOutcome, setRoundOutcome] = useState<GameOutcome | null>(null);
  const [roundMessage, setRoundMessage] = useState(
    "Pick a card to start the round.",
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [isBestOfFive, setIsBestOfFive] = useState(false);
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const score = persistedState.score;
  const history = persistedState.history;
  const themeMode = persistedState.themeMode;
  const matchWinner: MatchWinner = getMatchWinner(score, isBestOfFive);

  useEffect(() => {
    const savedScore = window.localStorage.getItem(SCORE_STORAGE_KEY);
    const savedHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    const savedThemeMode = window.localStorage.getItem(THEME_STORAGE_KEY);
    let hydratedScore = initialScore;
    let hydratedHistory: HistoryEntry[] = [];
    let hydratedThemeMode: ThemeMode = "sunset";

    try {
      if (savedScore) {
        hydratedScore = JSON.parse(savedScore) as ScoreState;
      }
    } catch {
      window.localStorage.removeItem(SCORE_STORAGE_KEY);
    }

    try {
      if (savedHistory) {
        hydratedHistory = JSON.parse(savedHistory) as HistoryEntry[];
      }
    } catch {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    }

    if (savedThemeMode === "midnight" || savedThemeMode === "sunset") {
      hydratedThemeMode = savedThemeMode;
    }

    dispatchPersisted({
      type: "hydrate",
      payload: {
        history: hydratedHistory,
        score: hydratedScore,
        themeMode: hydratedThemeMode,
      },
    });

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    window.localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(score));
  }, [score]);

  useEffect(() => {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
  }, [themeMode]);

  const handleChoice = (playerChoice: Choice) => {
    if (isProcessing || matchWinner) {
      return;
    }

    setSelectedChoice(playerChoice);
    setComputerChoice(null);
    setRoundOutcome(null);
    setRoundMessage("Computer is thinking...");
    setIsProcessing(true);

    timerRef.current = setTimeout(() => {
      const nextComputerChoice = getRandomChoice();
      const nextOutcome = determineRoundOutcome(
        playerChoice,
        nextComputerChoice,
      );

      const nextScore: ScoreState = {
        player: score.player + (nextOutcome === "win" ? 1 : 0),
        computer: score.computer + (nextOutcome === "loss" ? 1 : 0),
        draws: score.draws + (nextOutcome === "draw" ? 1 : 0),
      };

      const nextMatchWinner = getMatchWinner(nextScore, isBestOfFive);

      setComputerChoice(nextComputerChoice);
      setRoundOutcome(nextOutcome);
      dispatchPersisted({ type: "set-score", payload: nextScore });
      setRoundMessage(
        nextOutcome === "win"
          ? "You win this round."
          : nextOutcome === "loss"
            ? "Computer takes this round."
            : "This round is a draw.",
      );
      dispatchPersisted({
        type: "set-history",
        payload: [
          {
            id: crypto.randomUUID(),
            playerChoice,
            computerChoice: nextComputerChoice,
            outcome: nextOutcome,
            createdAt: new Date().toISOString(),
            summary: `${choiceEmoji[playerChoice]} ${playerChoice} vs ${choiceEmoji[nextComputerChoice]} ${nextComputerChoice}`,
          },
          ...history,
        ].slice(0, 8),
      });
      setIsProcessing(false);
      timerRef.current = null;

      if (nextMatchWinner === "player") {
        setRoundMessage("You win the best of 5 match.");
        fireMatchConfetti();
        setShowWinnerModal(true);
      } else if (nextMatchWinner === "computer") {
        setRoundMessage("Computer wins the best of 5 match.");
        setShowWinnerModal(true);
      }
    }, 1000);
  };

  const handleReset = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = null;
    setSelectedChoice(null);
    setComputerChoice(null);
    setRoundOutcome(null);
    setRoundMessage("Pick a card to start the round.");
    setIsProcessing(false);
    setShowWinnerModal(false);
    dispatchPersisted({ type: "set-score", payload: initialScore });
    dispatchPersisted({ type: "set-history", payload: [] });
    window.localStorage.removeItem(SCORE_STORAGE_KEY);
    window.localStorage.removeItem(HISTORY_STORAGE_KEY);
  };

  const handleToggleMode = () => {
    setIsBestOfFive((currentMode) => !currentMode);
  };

  const handleToggleTheme = () => {
    dispatchPersisted({
      type: "set-theme",
      payload: themeMode === "sunset" ? "midnight" : "sunset",
    });
  };

  const isSunsetTheme = themeMode === "sunset";

  return (
    <section
      className={`mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-4xl border p-4 shadow-[0_30px_90px_rgba(15,23,42,0.12)] transition-colors sm:p-6 lg:p-8 ${
        isSunsetTheme
          ? "border-white/70 bg-white/70 text-slate-900 backdrop-blur-xl"
          : "border-white/10 bg-slate-950/90 text-slate-100 backdrop-blur-xl"
      }`}
    >
      <Header
        isBestOfFive={isBestOfFive}
        onToggleBestOfFive={handleToggleMode}
        onToggleTheme={handleToggleTheme}
        themeMode={themeMode}
      />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="flex flex-col gap-6">
          <ScoreBoard
            isBestOfFive={isBestOfFive}
            matchWinner={matchWinner}
            score={score}
            themeMode={themeMode}
          />

          <GameAction
            computerChoice={computerChoice}
            isProcessing={isProcessing}
            matchWinner={matchWinner}
            onChoose={handleChoice}
            onReset={handleReset}
            playerChoice={selectedChoice}
            roundMessage={roundMessage}
            roundOutcome={roundOutcome}
            themeMode={themeMode}
          />
        </div>

        <HistoryLog history={history} themeMode={themeMode} />
      </div>

      <Footer themeMode={themeMode} />

      <WinnerModal
        isOpen={showWinnerModal}
        matchWinner={matchWinner}
        onClose={() => setShowWinnerModal(false)}
        themeMode={themeMode}
      />
    </section>
  );
}
