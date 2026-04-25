import type { Artifact, ArtifactPart } from "@/types/artifact";
import type { StatKey } from "@/types/buildScoring";
import type { CharacterProfile } from "@/types/character";
import { createContext, useContext, useMemo, useState } from "react";

export type EquippedByPart = Record<ArtifactPart, number | null>;

interface ScoreBuildStoreValue {
  artifacts: Artifact[];
  characters: CharacterProfile[];
  loading: boolean;

  selectedCharacterId: number | null;
  equippedByPart: EquippedByPart;
  recommendedStatKey: StatKey | null;

  setLoading: (value: boolean) => void;
  setArtifacts: (items: Artifact[]) => void;
  setCharacters: (items: CharacterProfile[]) => void;

  setSelectedCharacterId: React.Dispatch<React.SetStateAction<number | null>>;
  setRecommendedStatKey: (statKey: StatKey | null) => void;

  equipArtifact: (part: ArtifactPart, artifactId: number | null) => void;
  clearAllEquipped: () => void;
}

const ScoreBuildContext = createContext<ScoreBuildStoreValue | null>(null);

const emptyEquipped: EquippedByPart = {
  flower: null,
  plume: null,
  sands: null,
  goblet: null,
  circlet: null,
};

export function ScoreBuildProvider({ children }: { children: React.ReactNode }) {
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [characters, setCharacters] = useState<CharacterProfile[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [equippedByPart, setEquippedByPart] = useState<EquippedByPart>(emptyEquipped);
  const [recommendedStatKey, setRecommendedStatKey] = useState<StatKey | null>(null);

  const value = useMemo<ScoreBuildStoreValue>(
    () => ({
      artifacts,
      characters,
      loading,
      selectedCharacterId,
      equippedByPart,
      recommendedStatKey,

      setLoading,
      setArtifacts,
      setCharacters,

      setSelectedCharacterId,
      setRecommendedStatKey,

      equipArtifact: (part, artifactId) => {
        setEquippedByPart((current) => {
          const next: EquippedByPart = { ...current, [part]: artifactId };
          if (artifactId == null) return next;

          (Object.keys(next) as ArtifactPart[]).forEach((key) => {
            if (key !== part && next[key] === artifactId) {
              next[key] = null;
            }
          });
          return next;
        });
      },
      clearAllEquipped: () => setEquippedByPart(emptyEquipped),
    }),
    [artifacts, characters, loading, selectedCharacterId, equippedByPart, recommendedStatKey]
  );

  return <ScoreBuildContext.Provider value={value}>{children}</ScoreBuildContext.Provider>;
}

export function useScoreBuildStore() {
  const context = useContext(ScoreBuildContext);
  if (!context) {
    throw new Error("useScoreBuildStore must be used within ScoreBuildProvider");
  }
  return context;
}
