import { createContext, useContext, useMemo, useState } from "react";
import { useColorScheme } from "@/hooks/use-color-scheme";

type ThemeMode = "light" | "dark";

interface UiStoreValue {
  themeMode: ThemeMode;
  toggleTheme: () => void;
}

const UiContext = createContext<UiStoreValue | null>(null);

export function UiProvider({ children }: { children: React.ReactNode }) {
  const initialTheme = useColorScheme() === "light" ? "light" : "dark";
  const [themeMode, setThemeMode] = useState<ThemeMode>(initialTheme);

  const value = useMemo(
    () => ({
      themeMode,
      toggleTheme: () => setThemeMode((current) => (current === "dark" ? "light" : "dark")),
    }),
    [themeMode]
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUiStore() {
  const context = useContext(UiContext);
  if (!context) {
    throw new Error("useUiStore must be used within UiProvider");
  }
  return context;
}
