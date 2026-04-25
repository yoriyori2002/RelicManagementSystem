export const statLabels: Record<string, string> = {
  ATK: "攻撃力",
  "ATK%": "攻撃力%",
  HP: "HP",
  "HP%": "HP%",
  DEF: "防御力",
  "DEF%": "防御力%",
  CritRate: "会心率",
  CritDMG: "会心ダメージ",
  ElementalMastery: "元素熟知",
  EnergyRecharge: "元素チャージ効率",
};

export function statLabel(statKey: string): string {
  return statLabels[statKey] ?? statKey;
}

export const recommendedStatCandidates: string[] = [
  "ATK%",
  "HP%",
  "DEF%",
  "EnergyRecharge",
  "ElementalMastery",
  "CritRate",
  "CritDMG",
];
