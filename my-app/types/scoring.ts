export interface ScoreDetail {
  statKey: string;
  value: number;
  weight: number;
  score: number;
}

export interface ScoreBreakdown {
  baseScore: number;
  subStatScore: number;
  mainStatBonus: number;
  total: number;
  details: ScoreDetail[];
}

export interface ScoreResult {
  score: number;
  breakdown: ScoreBreakdown;
}
