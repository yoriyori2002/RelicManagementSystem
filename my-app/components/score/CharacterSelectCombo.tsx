import type { CharacterProfile } from "@/types/character";
import { useMemo, useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

interface CharacterSelectComboProps {
  characters: CharacterProfile[];
  selectedCharacterId: number | null;
  onSelect: (id: number) => void;
}

export function CharacterSelectCombo({ characters, selectedCharacterId, onSelect }: CharacterSelectComboProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = useMemo(
    () => characters.find((c) => c.id === selectedCharacterId) ?? null,
    [characters, selectedCharacterId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return characters;
    return characters.filter((c) => c.name.toLowerCase().includes(q));
  }, [characters, query]);

  return (
    <>
      <Pressable style={styles.combo} onPress={() => setOpen(true)}>
        <Text style={styles.comboLabel}>キャラクター</Text>
        <Text style={styles.comboValue}>{selected?.name ?? "選択してください"}</Text>
      </Pressable>

      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)} transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>キャラ選択</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="検索（例: 雷電）"
              placeholderTextColor="rgba(255,255,255,0.45)"
              style={styles.search}
            />

            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <Pressable
                  style={[styles.item, item.id === selectedCharacterId && styles.itemActive]}
                  onPress={() => {
                    onSelect(item.id);
                    setOpen(false);
                  }}
                >
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemMeta}>{item.element} · {item.role}</Text>
                </Pressable>
              )}
              ListEmptyComponent={<Text style={styles.empty}>該当キャラが見つかりませんでした。</Text>}
            />

            <Pressable style={styles.close} onPress={() => setOpen(false)}>
              <Text style={styles.closeText}>閉じる</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  combo: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    marginBottom: 12,
  },
  comboLabel: {
    color: "#9fb1ff",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
  },
  comboValue: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    padding: 18,
    justifyContent: "center",
  },
  modalCard: {
    maxHeight: "85%",
    borderRadius: 18,
    backgroundColor: "#0f172d",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 14,
  },
  modalTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 10,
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
  item: {
    padding: 12,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    marginBottom: 10,
  },
  itemActive: {
    backgroundColor: "rgba(93,125,255,0.25)",
    borderColor: "rgba(124,153,255,0.7)",
  },
  itemName: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "800",
  },
  itemMeta: {
    marginTop: 4,
    color: "#a9b2ff",
    fontSize: 12,
  },
  empty: {
    padding: 20,
    textAlign: "center",
    color: "#b7c1ff",
  },
  close: {
    marginTop: 8,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  closeText: {
    color: "#d7dcff",
    fontSize: 13,
    fontWeight: "800",
    textAlign: "center",
  },
});

