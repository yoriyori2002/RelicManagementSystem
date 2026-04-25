import { Card } from "@/components/ui/Card";
import type { Artifact, ArtifactPart } from "@/types/artifact";
import { artifactPartNames } from "@/utils/icons";
import { statLabel } from "@/utils/statLabels";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface EquippedArtifactsPanelProps {
  equipped: Partial<Record<ArtifactPart, Artifact | null>>;
  partScores: Record<ArtifactPart, number>;
  onChangePart: (part: ArtifactPart) => void;
  onClearPart: (part: ArtifactPart) => void;
  onClearAll: () => void;
}

const parts: ArtifactPart[] = ["flower", "plume", "sands", "goblet", "circlet"];

export function EquippedArtifactsPanel({
  equipped,
  partScores,
  onChangePart,
  onClearPart,
  onClearAll,
}: EquippedArtifactsPanelProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>装備（5部位）</Text>
          <Text style={styles.subtitle}>部位をタップしてバッグから装備できます。</Text>
        </View>
        <Pressable onPress={onClearAll} style={styles.clearAll}>
          <Text style={styles.clearAllText}>全解除</Text>
        </Pressable>
      </View>

      <View style={styles.grid}>
        {parts.map((part) => {
          const artifact = equipped[part] ?? null;
          const score = partScores[part] ?? 0;
          return (
            <Pressable key={part} style={styles.slot} onPress={() => onChangePart(part)}>
              <View style={styles.slotMain}>
                <View style={styles.slotInfo}>
                  <View style={styles.slotTopRow}>
                    <Text style={styles.part}>{artifactPartNames[part] ?? part}</Text>
                    {artifact ? (
                      <Pressable onPress={() => onClearPart(part)} style={styles.clearOne}>
                        <Text style={styles.clearOneText}>解除</Text>
                      </Pressable>
                    ) : null}
                  </View>
                  <Text style={styles.name} numberOfLines={1}>
                    {artifact ? artifact.name : "未装備"}
                  </Text>
                  <Text style={styles.meta} numberOfLines={1}>
                    {artifact
                      ? `${artifact.setName} · ${artifact.rarity}★ +${artifact.level}`
                      : "タップして選択"}
                  </Text>
                  {artifact ? (
                    <View style={styles.mainStatRow}>
                      <Text style={styles.mainStatLabel}>メイン</Text>
                      <Text style={styles.mainStatValue}>{statLabel(artifact.mainStat)}</Text>
                    </View>
                  ) : null}
                  {artifact ? (
                    <View style={styles.subStats}>
                      {artifact.subStats.map((sub) => (
                        <Text key={`${artifact.id}-${sub.id}`} style={styles.subStatText}>
                          {statLabel(sub.statKey)} +{sub.value}
                        </Text>
                      ))}
                    </View>
                  ) : null}
                </View>

                <View style={styles.scoreBox}>
                  <Text style={styles.scoreLabel}>スコア</Text>
                  <Text style={styles.scoreValue}>{artifact ? score : "-"}</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(20,33,55,0.95)",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  title: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 6,
  },
  subtitle: {
    color: "#b7c1ff",
    fontSize: 12,
    lineHeight: 18,
  },
  clearAll: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  clearAllText: {
    color: "#d7dcff",
    fontSize: 12,
    fontWeight: "800",
  },
  grid: {
    gap: 10,
  },
  slot: {
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  slotMain: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  slotInfo: {
    flex: 1,
  },
  slotTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  part: {
    color: "#9fb1ff",
    fontSize: 12,
    fontWeight: "900",
  },
  clearOne: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "rgba(93,125,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(124,153,255,0.35)",
  },
  clearOneText: {
    color: "#cfe0ff",
    fontSize: 11,
    fontWeight: "800",
  },
  name: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 4,
  },
  meta: {
    color: "#b7c1ff",
    fontSize: 12,
  },
  mainStatRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  mainStatLabel: {
    color: "#9fb1ff",
    fontSize: 11,
    fontWeight: "800",
  },
  mainStatValue: {
    color: "#e1e8ff",
    fontSize: 12,
    fontWeight: "700",
  },
  subStats: {
    marginTop: 8,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  subStatText: {
    color: "#9fb1ff",
    fontSize: 12,
    fontWeight: "700",
    marginRight: 10,
  },
  scoreBox: {
    minWidth: 72,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "rgba(124,153,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(124,153,255,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  scoreLabel: {
    color: "#cfe0ff",
    fontSize: 11,
    fontWeight: "800",
    marginBottom: 4,
  },
  scoreValue: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
  },
});
