import { Card } from "@/components/ui/Card";
import { StyleSheet, Text } from "react-native";

interface DbEntryCardProps {
  title: string;
  description: string;
}

export function DbEntryCard({ title, description }: DbEntryCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(18,26,44,0.95)",
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  description: {
    color: "#b8c4ff",
    fontSize: 13,
    lineHeight: 20,
  },
});
