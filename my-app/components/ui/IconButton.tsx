import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface IconButtonProps {
  icon: string;
  label?: string;
  onPress?: () => void;
  active?: boolean;
}

export function IconButton({ icon, label, onPress, active = false }: IconButtonProps) {
  return (
    <Pressable onPress={onPress} style={[styles.button, active && styles.active]}>
      <View style={styles.iconBox}>
        <Ionicons name={icon as any} size={18} color={active ? "#fff" : "#b3bffd"} />
      </View>
      {label ? <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    marginRight: 10,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  active: {
    backgroundColor: "#5d7dff",
    borderColor: "rgba(93,125,255,0.8)",
  },
  iconBox: {
    width: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: "#c6d0ff",
    marginLeft: 8,
    fontSize: 13,
  },
  activeLabel: {
    color: "#fff",
  },
});
