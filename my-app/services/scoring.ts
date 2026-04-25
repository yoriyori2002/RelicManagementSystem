import type { Artifact } from "@/types/artifact";
import type { CharacterProfile } from "@/types/character";
import type { ScoreDetail, ScoreResult } from "@/types/scoring";

const baseStatWeights: Record<string, number> = {
  ATK: 1.0,
  "ATK%": 1.3,
  CritRate: 2.8,
  CritDMG: 2.4,
  ElementalMastery: 1.2,
  EnergyRecharge: 0.9,
  HP: 0.35,
  "HP%": 0.6,
  DEF: 0.3,
  "DEF%": 0.6,
  ElectroDMGBonus: 1.5,
  PyroDMGBonus: 1.5,
  HydroDMGBonus: 1.5,
  AnemoDMGBonus: 1.3,
  GeoDMGBonus: 1.2,
  CryoDMGBonus: 1.4,
  DendroDMGBonus: 1.2,
};

const mainStatBonuses: Record<string, number> = {
  HP: 4,
  ATK: 5,
  "ATK%": 10,
  ElementalMastery: 8,
  EnergyRecharge: 6,
  CritRate: 12,
  CritDMG: 11,
  ElectroDMGBonus: 9,
  PyroDMGBonus: 9,
  HydroDMGBonus: 9,
  AnemoDMGBonus: 8,
  GeoDMGBonus: 7,
  CryoDMGBonus: 8,
  DendroDMGBonus: 7,
};

function getMainStatBonus(mainStat: string): number {
  return mainStatBonuses[mainStat] ?? 4;
}

function getStatWeight(statKey: string, character?: CharacterProfile): number {
  const base = baseStatWeights[statKey] ?? 0.5;
  if (!character) {
    return base;
  }
  return base * (character.preferredWeights[statKey] ?? 1.0);
}

export function calculateArtifactBaseScore(artifact: Artifact): number {
  const subStatScore = artifact.subStats.reduce((sum, item) => {
    const weight = getStatWeight(item.statKey);
    return sum + item.value * weight;
  }, 0);

  const mainStatBonus = getMainStatBonus(artifact.mainStat);
  const total = subStatScore + mainStatBonus;

  return Number(total.toFixed(1));
}

export function calculateArtifactScoreForCharacter(
  artifact: Artifact,
  character: CharacterProfile
): ScoreResult {
  const details: ScoreDetail[] = artifact.subStats.map((item) => {
    const weight = getStatWeight(item.statKey, character);
    return {
      statKey: item.statKey,
      value: item.value,
      weight,
      score: Number((item.value * weight).toFixed(1)),
    };
  });

  const subStatScore = details.reduce((sum, item) => sum + item.score, 0);
  const mainStatBonus = getMainStatBonus(artifact.mainStat) * (character.preferredWeights[artifact.mainStat] ?? 1.0);
  const total = Number((subStatScore + mainStatBonus).toFixed(1));

  return {
    score: total,
    breakdown: {
      baseScore: calculateArtifactBaseScore(artifact),
      subStatScore: Number(subStatScore.toFixed(1)),
      mainStatBonus: Number(mainStatBonus.toFixed(1)),
      total,
      details,
    },
  };
}
