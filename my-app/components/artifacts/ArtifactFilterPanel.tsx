import { IconButton } from "@/components/ui/IconButton";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface ArtifactFilterPanelProps {
  selectedPart: string;
  selectedElement: string;
  onSelectPart: (part: string) => void;
  onSelectElement: (element: string) => void;
}

const parts = ["flower", "plume", "sands", "goblet", "circlet"];
const elements = ["炎", "水", "雷", "風", "岩", "氷"];

export function ArtifactFilterPanel({ selectedPart, selectedElement, onSelectPart, onSelectElement }: ArtifactFilterPanelProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>フィルタ</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <IconButton icon="flame-outline" label="全て" onPress={() => onSelectPart("")} active={selectedPart === ""} />
        {parts.map((part) => (
          <IconButton key={part} icon="diamond-outline" label={part} onPress={() => onSelectPart(part)} active={selectedPart === part} />
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <IconButton icon="flame-outline" label="すべて" onPress={() => onSelectElement("")} active={selectedElement === ""} />
        {elements.map((element) => (
          <IconButton key={element} icon="ellipse-outline" label={element} onPress={() => onSelectElement(element)} active={selectedElement === element} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  title: {
    color: "#d7dcff",
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "700",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
});
