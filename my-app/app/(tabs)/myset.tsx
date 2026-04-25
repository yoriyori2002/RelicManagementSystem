import { SetCard } from "@/components/sets/SetCard";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getAllArtifactSets } from "@/repositories/artifactSetRepository";
import { getAllCharacters } from "@/repositories/characterRepository";
import { useUiStore } from "@/stores/uiStore";
import type { ArtifactSet } from "@/types/artifact";
import type { CharacterProfile } from "@/types/character";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function MySetScreen() {
  const insets = useSafeAreaInsets();
  const { themeMode } = useUiStore();
  const [characters, setCharacters] = useState<CharacterProfile[]>([]);
  const [sets, setSets] = useState<ArtifactSet[]>([]);

  useEffect(() => {
    async function loadInitial() {
      const [characterData, setData] = await Promise.all([getAllCharacters(), getAllArtifactSets()]);
      setCharacters(characterData);
      setSets(setData);
    }
    loadInitial().catch(console.error);
  }, []);

  const bgColor = themeMode === "dark" ? "#090d1d" : "#f8f8ff";

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor, paddingTop: insets.top }]} contentContainerStyle={styles.content}>
      <SectionHeader title="マイセット" subtitle="キャラごとの装備セットを管理できます。" />
      <Card style={styles.infoCard}>
        <Text style={styles.infoTitle}>キャラ別セット管理</Text>
        <Text style={styles.infoText}>フィールド上で選択した聖遺物をキャラに割り当てることを想定したUIです。</Text>
      </Card>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>登録キャラ</Text>
        {characters.map((character) => (
          <Card key={character.id} style={styles.characterCard}>
            <Text style={styles.characterName}>{character.name}</Text>
            <Text style={styles.characterMeta}>{character.element} · {character.role}</Text>
          </Card>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>セット候補</Text>
        {sets.map((setInfo) => (
          <SetCard key={setInfo.id} setInfo={setInfo} />
        ))}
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
  infoCard: {
    marginBottom: 18,
    backgroundColor: "rgba(22,34,61,0.96)",
  },
  infoTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 8,
  },
  infoText: {
    color: "#b7c2ff",
    fontSize: 13,
    lineHeight: 20,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#d7dcff",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 10,
  },
  characterCard: {
    marginBottom: 12,
    backgroundColor: "rgba(20,33,55,0.95)",
  },
  characterName: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  characterMeta: {
    color: "#a9b2ff",
    marginTop: 4,
    fontSize: 13,
  },
});
