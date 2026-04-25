import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useUiStore } from "@/stores/uiStore";
import Constants from "expo-constants";
import { useMemo } from "react";
import { Alert, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { themeMode, toggleTheme } = useUiStore();

  const currentVersion = useMemo(() => {
    return Constants.expoConfig?.version ?? Constants.manifest?.version ?? "1.0.0";
  }, []);

  function checkLatestVersion() {
    Alert.alert("バージョン確認", `現在のバージョン: ${currentVersion}
最新バージョンを確認する機能は後のアップデートで追加されます。`);
  }

  const bgColor = themeMode === "dark" ? "#090d1d" : "#f8f8ff";

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor, paddingTop: insets.top }]} contentContainerStyle={styles.content}>
      <SectionHeader title="設定" subtitle="基本設定と同期確認を用意しています。" />

      <Card style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.optionTitle}>テーマ切替</Text>
            <Text style={styles.optionDescription}>ライト / ダークの表示モードを切り替えます。</Text>
          </View>
          <Switch value={themeMode === "dark"} onValueChange={toggleTheme} thumbColor="#7c99ff" trackColor={{ false: "#4f587b", true: "#6177ff" }} />
        </View>
      </Card>

      <Card style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.optionTitle}>アップデート確認</Text>
            <Text style={styles.optionDescription}>現在のアプリバージョン: {currentVersion}</Text>
          </View>
          <Text style={styles.actionText} onPress={checkLatestVersion}>確認</Text>
        </View>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.optionTitle}>将来の同期設定</Text>
        <Text style={styles.optionDescription}>Web連携と同期は次のバージョンで対応予定です。</Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "rgba(20,30,52,0.96)",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  optionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  optionDescription: {
    color: "#b7c2ff",
    marginTop: 4,
    fontSize: 13,
    lineHeight: 20,
  },
  actionText: {
    color: "#7c99ff",
    fontSize: 14,
    fontWeight: "700",
  },
});
