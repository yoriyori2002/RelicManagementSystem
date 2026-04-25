import type { ArtifactPart } from "@/types/artifact";

export type StatKey = string;

export interface BuildScoreLine {
  statKey: StatKey;
  valueSum: number;
  multiplier: number;
  score: number;
}

export interface BuildScoreBreakdown {
  total: number;
  byStat: Record<StatKey, BuildScoreLine>;
  equippedCount: number;
  missingParts: ArtifactPart[];
  partScores: Record<ArtifactPart, number>;
}

export interface BuildScoreResult {
  score: number;
  breakdown: BuildScoreBreakdown;
}
