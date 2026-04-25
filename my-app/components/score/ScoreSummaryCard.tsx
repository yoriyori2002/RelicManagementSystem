import { Card } from "@/components/ui/Card";
import type { BuildScoreResult } from "@/types/buildScoring";
import { artifactPartNames as partLabels } from "@/utils/icons";
import { StyleSheet, Text, View } from "react-native";

interface ScoreSummaryCardProps {
  score: BuildScoreResult;
}

export function ScoreSummaryCard({ score }: ScoreSummaryCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>合計スコア</Text>
      <Text style={styles.total}>{score.score}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>装備: {score.breakdown.equippedCount}/5</Text>
        <Text style={styles.meta}>対象ステ: {Object.keys(score.breakdown.byStat).length}</Text>
      </View>
      {score.breakdown.missingParts.length ? (
        <Text style={styles.missing}>
          未装備: {score.breakdown.missingParts.map((p) => partLabels[p] ?? p).join(", ")}
        </Text>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(22,34,61,0.95)",
  },
  title: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 10,
  },
  total: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  meta: {
    color: "#b7c1ff",
    fontSize: 12,
    fontWeight: "700",
  },
  missing: {
    marginTop: 8,
    color: "#9fb1ff",
    fontSize: 12,
  },
});

