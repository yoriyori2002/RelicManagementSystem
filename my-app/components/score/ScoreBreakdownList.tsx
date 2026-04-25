import { Card } from "@/components/ui/Card";
import type { BuildScoreResult } from "@/types/buildScoring";
import { statLabel } from "@/utils/statLabels";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

interface ScoreBreakdownListProps {
  score: BuildScoreResult;
}

export function ScoreBreakdownList({ score }: ScoreBreakdownListProps) {
  const rows = useMemo(() => {
    return Object.values(score.breakdown.byStat).sort((l, r) => r.score - l.score);
  }, [score]);

  return (
    <Card style={styles.card}>
      <Text style={styles.title}>内訳</Text>
      {rows.length === 0 ? (
        <Text style={styles.empty}>対象ステータスがないか、装備が未選択です。</Text>
      ) : (
        <View style={styles.list}>
          {rows.map((row) => (
            <View key={row.statKey} style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.key}>{statLabel(row.statKey)}</Text>
                <Text style={styles.detail}>
                  合計 {row.valueSum} × {row.multiplier}
                </Text>
              </View>
              <Text style={styles.value}>{row.score}</Text>
            </View>
          ))}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(14,18,35,0.9)",
  },
  title: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 10,
  },
  empty: {
    color: "#b7c1ff",
    fontSize: 12,
  },
  list: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  key: {
    color: "#d7dcff",
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 4,
  },
  detail: {
    color: "#9fb1ff",
    fontSize: 12,
  },
  value: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900",
  },
});

