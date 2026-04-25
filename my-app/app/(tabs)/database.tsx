import { DbEntryCard } from "@/components/db/DbEntryCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getAllArtifactSets } from "@/repositories/artifactSetRepository";
import { getAllElements } from "@/repositories/elementRepository";
import { useUiStore } from "@/stores/uiStore";
import type { ArtifactSet } from "@/types/artifact";
import type { ElementDefinition } from "@/types/character";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function DatabaseScreen() {
  const insets = useSafeAreaInsets();
  const { themeMode } = useUiStore();
  const [sets, setSets] = useState<ArtifactSet[]>([]);
  const [elements, setElements] = useState<ElementDefinition[]>([]);

  useEffect(() => {
    async function loadCatalog() {
      const [setData, elementData] = await Promise.all([getAllArtifactSets(), getAllElements()]);
      setSets(setData);
      setElements(elementData);
    }
    loadCatalog().catch(console.error);
  }, []);

  const bgColor = themeMode === "dark" ? "#090d1d" : "#f8f8ff";

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor, paddingTop: insets.top }]} contentContainerStyle={styles.content}>
      <SectionHeader title="聖遺物図鑑" subtitle="セット効果や元素相性を確認できます。" />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>セット効果</Text>
        {sets.map((setInfo) => (
          <DbEntryCard key={setInfo.id} title={setInfo.setName} description={`2セット: ${setInfo.piece2}
4セット: ${setInfo.piece4}
${setInfo.setBonus}`} />
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>元素図鑑</Text>
        <FlatList
          data={elements}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <DbEntryCard title={`${item.icon} ${item.name}`} description={`属性カラー: ${item.color}`} />
          )}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    color: "#d7dcff",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },
});
