import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import { characterPortraits } from "@/utils/characterPortraits";

interface CharacterPortraitBackgroundProps {
  portraitUri?: string | null;
}

export function CharacterPortraitBackground({ portraitUri }: CharacterPortraitBackgroundProps) {
  const trimmed = portraitUri?.trim();
  if (!trimmed) {
    return <View style={styles.fallback} />;
  }

  const baseName = trimmed
    .replace(/^.*[\\/]/, "")
    .replace(/\.(png|jpg|jpeg|webp)$/i, "");

  const portraitAsset = characterPortraits[trimmed] ?? characterPortraits[baseName];
  const source = portraitAsset ? portraitAsset : { uri: trimmed };

  return (
    <View style={StyleSheet.absoluteFill}>
      <Image
        source={source}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={150}
        blurRadius={2}
      />
      <View style={styles.dim} />
      <View style={styles.vignette} />
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#090d1d",
  },
  dim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(9,13,29,0.72)",
  },
  vignette: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.0)",
    // simple faux-vignette via border shadow-like overlay
    borderRadius: 0,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
  },
});

