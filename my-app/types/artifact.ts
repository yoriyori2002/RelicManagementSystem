export type ArtifactPart = "flower" | "plume" | "sands" | "goblet" | "circlet";

export interface ArtifactSubStat {
  id: number;
  artifactId: number;
  statKey: string;
  value: number;
}

export interface Artifact {
  id: number;
  uuid: string;
  name: string;
  part: ArtifactPart;
  mainStat: string;
  level: number;
  rarity: number;
  setId: number;
  setName: string;
  characterId: number | null;
  characterName?: string;
  element: string;
  createdAt: string;
  updatedAt: string;
  syncStatus: string;
  subStats: ArtifactSubStat[];
}

export interface ArtifactSet {
  id: number;
  setName: string;
  piece2: string;
  piece4: string;
  setBonus: string;
  createdAt: string;
}
