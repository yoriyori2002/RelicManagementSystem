import { ArtifactFilterPanel } from "@/components/artifacts/ArtifactFilterPanel";
import { ArtifactList } from "@/components/artifacts/ArtifactList";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getAllArtifacts } from "@/repositories/artifactRepository";
import { useUiStore } from "@/stores/uiStore";
import type { Artifact } from "@/types/artifact";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function BagScreen() {
  const insets = useSafeAreaInsets();
  const { themeMode } = useUiStore();
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [selectedPart, setSelectedPart] = useState("");
  const [selectedElement, setSelectedElement] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadArtifacts() {
      setLoading(true);
      const data = await getAllArtifacts();
      setArtifacts(data);
      setLoading(false);
    }
    loadArtifacts().catch(console.error);
  }, []);

  const filteredItems = useMemo(() => {
    return artifacts.filter((artifact) => {
      const partMatch = selectedPart ? artifact.part === selectedPart : true;
      const elementMatch = selectedElement ? artifact.element === selectedElement : true;
      return partMatch && elementMatch;
    });
  }, [artifacts, selectedPart, selectedElement]);

  const bgColor = themeMode === "dark" ? "#090d1d" : "#f8f8ff";

  return (
    <View style={[styles.container, { backgroundColor: bgColor, paddingTop: insets.top }]}>
      <SectionHeader title="バッグ" subtitle="所持聖遺物を絞り込み、探索できます。" />
      <ArtifactFilterPanel
        selectedPart={selectedPart}
        selectedElement={selectedElement}
        onSelectPart={setSelectedPart}
        onSelectElement={setSelectedElement}
      />

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#7c99ff" />
        </View>
      ) : filteredItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>条件に一致する聖遺物が見つかりませんでした。</Text>
        </View>
      ) : (
        <ArtifactList artifacts={filteredItems} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    padding: 30,
    alignItems: "center",
  },
  emptyText: {
    color: "#b7c1ff",
    fontSize: 14,
  },
});
