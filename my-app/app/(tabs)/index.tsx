import { ArtifactPickerModal } from "@/components/score/ArtifactPickerModal";
import { CharacterSelectCombo } from "@/components/score/CharacterSelectCombo";
import { CharacterPortraitBackground } from "@/components/score/CharacterPortraitBackground";
import { EquippedArtifactsPanel } from "@/components/score/EquippedArtifactsPanel";
import { RecommendedStatCombo } from "@/components/score/RecommendedStatCombo";
import { ScoreBreakdownList } from "@/components/score/ScoreBreakdownList";
import { ScoreSummaryCard } from "@/components/score/ScoreSummaryCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getAllArtifacts } from "@/repositories/artifactRepository";
import { getAllCharacters } from "@/repositories/characterRepository";
import { calculateBuildScore, getRecommendedStatKey } from "@/services/buildScoring";
import { ScoreBuildProvider, useScoreBuildStore } from "@/stores/scoreBuildStore";
import { useUiStore } from "@/stores/uiStore";
import type { Artifact, ArtifactPart } from "@/types/artifact";
import type { CharacterProfile } from "@/types/character";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function ScoreScreenInner() {
  const insets = useSafeAreaInsets();
  const { themeMode } = useUiStore();
  const {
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
    equipArtifact,
    clearAllEquipped,
  } = useScoreBuildStore();

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerPart, setPickerPart] = useState<ArtifactPart>("flower");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [artifactData, characterData] = await Promise.all([getAllArtifacts(), getAllCharacters()]);
      setArtifacts(artifactData);
      setCharacters(characterData);
      setSelectedCharacterId((current) => current ?? characterData[0]?.id ?? null);
      setLoading(false);
    }

    loadData().catch(console.error);
  }, [setArtifacts, setCharacters, setLoading, setSelectedCharacterId]);

  const selectedCharacter = useMemo<CharacterProfile | undefined>(
    () => characters.find((character) => character.id === selectedCharacterId) ?? characters[0],
    [characters, selectedCharacterId]
  );

  useEffect(() => {
    if (!selectedCharacter) return;
    setRecommendedStatKey(getRecommendedStatKey(selectedCharacter));
    clearAllEquipped();
  }, [clearAllEquipped, selectedCharacter, selectedCharacterId, setRecommendedStatKey]);

  const equippedArtifacts = useMemo(() => {
    const byId = new Map<number, Artifact>();
    artifacts.forEach((a) => byId.set(a.id, a));
    return {
      flower: equippedByPart.flower ? byId.get(equippedByPart.flower) ?? null : null,
      plume: equippedByPart.plume ? byId.get(equippedByPart.plume) ?? null : null,
      sands: equippedByPart.sands ? byId.get(equippedByPart.sands) ?? null : null,
      goblet: equippedByPart.goblet ? byId.get(equippedByPart.goblet) ?? null : null,
      circlet: equippedByPart.circlet ? byId.get(equippedByPart.circlet) ?? null : null,
    };
  }, [artifacts, equippedByPart]);

  const buildScore = useMemo(() => {
    if (!selectedCharacter) {
      return calculateBuildScore({
        character: characters[0] as CharacterProfile,
        equippedArtifacts: {},
        recommendedStatKey,
      });
    }
    return calculateBuildScore({
      character: selectedCharacter,
      equippedArtifacts,
      recommendedStatKey,
    });
  }, [characters, selectedCharacter, equippedArtifacts, recommendedStatKey]);

  const equippedIds = useMemo(() => {
    return Object.values(equippedByPart).filter((v): v is number => typeof v === "number");
  }, [equippedByPart]);

  const bgColor = themeMode === "dark" ? "#090d1d" : "#f8f8ff";
  const textColor = themeMode === "dark" ? "#f6f7ff" : "#10122b";

  return (
    <View style={[styles.container, { backgroundColor: bgColor, paddingTop: insets.top }]}>
      <CharacterPortraitBackground portraitUri={selectedCharacter?.portraitUri} />
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#7c99ff" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <SectionHeader title="スコア" subtitle="キャラと推奨ステータスを選び、5部位のスコアを確認します。" />

          <CharacterSelectCombo
            characters={characters}
            selectedCharacterId={selectedCharacter?.id ?? null}
            onSelect={(id) => setSelectedCharacterId(id)}
          />

          <RecommendedStatCombo
            recommendedStatKey={recommendedStatKey}
            onSelect={(statKey) => setRecommendedStatKey(statKey)}
          />

          <EquippedArtifactsPanel
            equipped={equippedArtifacts}
            partScores={buildScore.breakdown.partScores}
            onChangePart={(part) => {
              setPickerPart(part);
              setPickerOpen(true);
            }}
            onClearPart={(part) => equipArtifact(part, null)}
            onClearAll={clearAllEquipped}
          />

          <ScoreSummaryCard score={buildScore} />
          <ScoreBreakdownList score={buildScore} />

          <Text style={[styles.hint, { color: textColor }]}>
            キャラ・推奨・装備の変更はリアルタイムで反映されます。
          </Text>
        </ScrollView>
      )}

      <ArtifactPickerModal
        visible={pickerOpen}
        part={pickerPart}
        artifacts={artifacts}
        equippedIds={equippedIds}
        onSelect={(artifactId) => {
          equipArtifact(pickerPart, artifactId);
          setPickerOpen(false);
        }}
        onUnequip={() => {
          equipArtifact(pickerPart, null);
          setPickerOpen(false);
        }}
        onClose={() => setPickerOpen(false)}
      />
    </View>
  );
}

export default function ScoreScreen() {
  return (
    <ScoreBuildProvider>
      <ScoreScreenInner />
    </ScoreBuildProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  content: {
    paddingBottom: 140,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  hint: {
    marginTop: 8,
    fontSize: 12,
    opacity: 0.75,
    textAlign: "center",
  },
});
