import { tabIcons } from "@/utils/icons";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#7c99ff",
        tabBarInactiveTintColor: "#8b95b9",
        tabBarStyle: {
          backgroundColor: "#0f172d",
          borderTopColor: "#1f2a4d",
          height: 66,
          paddingBottom: 8,
        },
        tabBarIcon: ({ color, size }) => {
          const iconName = tabIcons[route.name] ?? "bar-chart";
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "スコア" }} />
      <Tabs.Screen name="bag" options={{ title: "バッグ" }} />
      <Tabs.Screen name="myset" options={{ title: "マイセット" }} />
      <Tabs.Screen name="database" options={{ title: "DB" }} />
      <Tabs.Screen name="settings" options={{ title: "設定" }} />
    </Tabs>
  );
}
