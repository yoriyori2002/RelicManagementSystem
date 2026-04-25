import { ArtifactCard } from "@/components/artifacts/ArtifactCard";
import type { Artifact } from "@/types/artifact";
import type { ScoreResult } from "@/types/scoring";
import { FlatList } from "react-native";

interface ArtifactListProps {
  artifacts: Artifact[];
  scores?: Record<number, ScoreResult>;
}

export function ArtifactList({ artifacts, scores }: ArtifactListProps) {
  return (
    <FlatList
      data={artifacts}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ paddingBottom: 120 }}
      renderItem={({ item }) => <ArtifactCard artifact={item} score={scores?.[item.id]?.score} />}
    />
  );
}
