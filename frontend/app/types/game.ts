export type Choice = "rock" | "paper" | "scissors";

export type RoundOutcome = "win" | "loss" | "draw";

export type GameOutcome = RoundOutcome | null;

export type MatchWinner = "player" | "computer" | null;

export type ThemeMode = "sunset" | "midnight";

export type ScoreState = {
  player: number;
  computer: number;
  draws: number;
};

export type HistoryEntry = {
  id: string;
  playerChoice: Choice;
  computerChoice: Choice;
  outcome: RoundOutcome;
  createdAt: string;
  summary: string;
};
