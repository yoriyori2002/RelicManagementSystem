import { Card } from "@/components/ui/Card";
import type { Artifact } from "@/types/artifact";
import { artifactPartNames } from "@/utils/icons";
import { statLabel } from "@/utils/statLabels";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface ArtifactCardProps {
  artifact: Artifact;
  score?: number;
  onPress?: () => void;
  actionLabel?: string;
}

export function ArtifactCard({ artifact, score, onPress, actionLabel }: ArtifactCardProps) {
  const content = (
    <Card style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          <Text style={styles.name}>{artifact.name}</Text>
          <Text style={styles.subtext}>{artifact.setName} · {artifactPartNames[artifact.part] ?? artifact.part}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{artifact.rarity}★</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.mainStat}>{statLabel(artifact.mainStat)}</Text>
        <Text style={styles.level}>+{artifact.level}</Text>
      </View>

      <View style={styles.substatList}>
        {artifact.subStats.map((sub) => (
          <Text key={`${artifact.id}-${sub.id}`} style={styles.substatText}>
            {statLabel(sub.statKey)} +{sub.value}
          </Text>
        ))}
      </View>

      {score !== undefined ? (
        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>推奨スコア</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>
      ) : null}
      {actionLabel ? (
        <View style={styles.actionRow}>
          <Text style={styles.actionText}>{actionLabel}</Text>
        </View>
      ) : null}
    </Card>
  );

  if (!onPress) return content;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [pressed && styles.pressed]}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(14,18,35,0.9)",
    padding: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  left: {
    flex: 1,
  },
  name: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  subtext: {
    color: "#9fb1ff",
    marginTop: 4,
    fontSize: 12,
  },
  badge: {
    backgroundColor: "rgba(93,125,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  badgeText: {
    color: "#d7e0ff",
    fontSize: 12,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  mainStat: {
    color: "#c7d3ff",
    fontSize: 14,
  },
  level: {
    color: "#f1f7ff",
    fontSize: 14,
    fontWeight: "600",
  },
  substatList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 10,
  },
  substatText: {
    color: "#9fb1ff",
    fontSize: 12,
    marginRight: 12,
  },
  scoreRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  scoreLabel: {
    color: "#9fb1ff",
    fontSize: 12,
  },
  scoreValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  actionRow: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
  },
  actionText: {
    color: "#7c99ff",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "right",
  },
  pressed: {
    opacity: 0.9,
  },
});
