export type MissionControlFactCheck = {
  key: string;
  question: string;
  currentAnswer: string;
  impact: string;
};

export type MissionControlNavigationMode = "board-centric" | "operator-centric" | "hybrid";
