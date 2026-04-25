import { ArtifactCard } from "@/components/artifacts/ArtifactCard";
import type { Artifact, ArtifactPart } from "@/types/artifact";
import { artifactPartNames } from "@/utils/icons";
import { useMemo, useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface ArtifactPickerModalProps {
  visible: boolean;
  part: ArtifactPart;
  artifacts: Artifact[];
  equippedIds: number[];
  onSelect: (artifactId: number) => void;
  onUnequip: () => void;
  onClose: () => void;
}

export function ArtifactPickerModal({
  visible,
  part,
  artifacts,
  equippedIds,
  onSelect,
  onUnequip,
  onClose,
}: ArtifactPickerModalProps) {
  const [query, setQuery] = useState("");

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return artifacts
      .filter((a) => a.part === part)
      .filter((a) => (q ? `${a.name} ${a.setName}`.toLowerCase().includes(q) : true))
      .slice()
      .sort((l, r) => (r.rarity - l.rarity) || (r.level - l.level));
  }, [artifacts, part, query]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose} transparent>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>装備選択（{artifactPartNames[part] ?? part}）</Text>
              <Text style={styles.subtitle}>バッグから選んで装備します。</Text>
            </View>
            <Pressable onPress={onClose} style={styles.close}>
              <Text style={styles.closeText}>閉じる</Text>
            </Pressable>
          </View>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="検索（名前/セット）"
            placeholderTextColor="rgba(255,255,255,0.45)"
            style={styles.search}
          />

          <Pressable onPress={onUnequip} style={styles.unequip}>
            <Text style={styles.unequipText}>この部位を未装備にする</Text>
          </Pressable>

          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => {
              const alreadyEquipped = equippedIds.includes(item.id);
              return (
                <ArtifactCard
                  artifact={item}
                  onPress={() => onSelect(item.id)}
                  actionLabel={alreadyEquipped ? "装備中（別部位から移動）" : "タップで装備"}
                />
              );
            }}
            ListEmptyComponent={<Text style={styles.empty}>該当する聖遺物がありません。</Text>}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 14,
    paddingTop: 40,
  },
  card: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: "#0f172d",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 14,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  title: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 4,
  },
  subtitle: {
    color: "#b7c1ff",
    fontSize: 12,
  },
  close: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  closeText: {
    color: "#d7dcff",
    fontSize: 12,
    fontWeight: "800",
  },
  search: {
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    color: "#fff",
    marginBottom: 10,
  },
  unequip: {
    paddingVertical: 10,
    borderRadius: 14,
    marginBottom: 10,
    backgroundColor: "rgba(93,125,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(124,153,255,0.28)",
  },
  unequipText: {
    color: "#cfe0ff",
    fontSize: 12,
    fontWeight: "900",
    textAlign: "center",
  },
  empty: {
    padding: 20,
    textAlign: "center",
    color: "#b7c1ff",
  },
});

