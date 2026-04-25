import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";

import { initDatabase } from "@/db/schema";
import { UiProvider, useUiStore } from "@/stores/uiStore";

export const unstable_settings = {
  anchor: "(tabs)",
};

function ThemeResolver() {
  const { themeMode } = useUiStore();
  const theme = themeMode === "dark" ? DarkTheme : DefaultTheme;

  useEffect(() => {
    initDatabase().catch(console.error);
  }, []);

  return (
    <ThemeProvider value={theme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: "modal", title: "Modal" }} />
      </Stack>
      <StatusBar style={themeMode === "dark" ? "light" : "dark"} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <UiProvider>
      <ThemeResolver />
    </UiProvider>
  );
}
