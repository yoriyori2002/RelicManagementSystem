import type { Artifact, ArtifactPart } from "@/types/artifact";
import type { CharacterProfile } from "@/types/character";
import type { BuildScoreLine, BuildScoreResult, StatKey } from "@/types/buildScoring";

export const CRIT_RATE_KEY = "CritRate";
export const CRIT_DMG_KEY = "CritDMG";
export const ELEMENTAL_MASTERY_KEY = "ElementalMastery";

export const ALL_PARTS: ArtifactPart[] = ["flower", "plume", "sands", "goblet", "circlet"];

export interface CalculateBuildScoreInput {
  character: CharacterProfile;
  equippedArtifacts: Partial<Record<ArtifactPart, Artifact | null>>;
  recommendedStatKey: StatKey | null;
}

function round1(value: number) {
  return Number(value.toFixed(1));
}

export function getRecommendedStatKey(character: CharacterProfile | null | undefined): StatKey | null {
  if (!character) return null;
  const keys = Object.keys(character.preferredWeights ?? {});
  return keys[0] ?? null;
}

export function getMultiplier(statKey: StatKey, recommended: StatKey | null): number | null {
  if (recommended && statKey === recommended) {
    if (statKey === ELEMENTAL_MASTERY_KEY) return 1 / 4;
    if (statKey === CRIT_RATE_KEY) return 2;
    return 1;
  }
  if (statKey === CRIT_RATE_KEY) return 2;
  if (statKey === CRIT_DMG_KEY) return 1;
  return null;
}

export interface PartScoreLine {
  statKey: StatKey;
  value: number;
  multiplier: number;
  score: number;
}

export interface PartScoreResult {
  total: number;
  lines: PartScoreLine[];
}

export function calculatePartScore(artifact: Artifact, recommended: StatKey | null): PartScoreResult {
  const lines: PartScoreLine[] = [];
  let total = 0;

  for (const sub of artifact.subStats) {
    const multiplier = getMultiplier(sub.statKey, recommended);
    if (multiplier == null) continue;
    const score = sub.value * multiplier;
    lines.push({ statKey: sub.statKey, value: sub.value, multiplier, score: round1(score) });
    total += score;
  }

  return { total: round1(total), lines };
}

export function calculateBuildScore(input: CalculateBuildScoreInput): BuildScoreResult {
  const { equippedArtifacts, recommendedStatKey } = input;

  const equipped = ALL_PARTS
    .map((part) => equippedArtifacts[part] ?? null)
    .filter((item): item is Artifact => Boolean(item));

  const missingParts = ALL_PARTS.filter((part) => !equippedArtifacts[part]);

  const valueSums: Record<StatKey, number> = {};
  const partScores: Record<ArtifactPart, number> = {
    flower: 0,
    plume: 0,
    sands: 0,
    goblet: 0,
    circlet: 0,
  };

  for (const part of ALL_PARTS) {
    const artifact = equippedArtifacts[part];
    if (!artifact) continue;

    const result = calculatePartScore(artifact, recommendedStatKey);
    partScores[part] = result.total;

    for (const sub of artifact.subStats) {
      const multiplier = getMultiplier(sub.statKey, recommendedStatKey);
      if (multiplier == null) continue;
      valueSums[sub.statKey] = (valueSums[sub.statKey] ?? 0) + sub.value;
    }
  }

  const byStat: Record<StatKey, BuildScoreLine> = {};
  let total = 0;

  for (const [statKey, valueSumRaw] of Object.entries(valueSums)) {
    const multiplier = getMultiplier(statKey, recommendedStatKey) ?? 0;
    const valueSum = round1(valueSumRaw);
    const score = round1(valueSum * multiplier);
    byStat[statKey] = { statKey, valueSum, multiplier, score };
    total += score;
  }

  const totalRounded = round1(total);

  return {
    score: totalRounded,
    breakdown: {
      total: totalRounded,
      byStat,
      equippedCount: equipped.length,
      missingParts,
      partScores,
    },
  };
}
