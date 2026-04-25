import { Card } from "@/components/ui/Card";
import type { ArtifactSet } from "@/types/artifact";
import { StyleSheet, Text } from "react-native";

interface SetCardProps {
  setInfo: ArtifactSet;
}

export function SetCard({ setInfo }: SetCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>{setInfo.setName}</Text>
      <Text style={styles.line}>2セット: {setInfo.piece2}</Text>
      <Text style={styles.line}>4セット: {setInfo.piece4}</Text>
      <Text style={styles.bonus}>{setInfo.setBonus}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(24,32,54,0.96)",
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  line: {
    color: "#a4b2ff",
    fontSize: 13,
    marginBottom: 4,
  },
  bonus: {
    color: "#d8e4ff",
    fontSize: 13,
    marginTop: 8,
  },
});
