import type { ReactNode } from "react";
import { useMemo, useRef } from "react";
import { Animated, Pressable, type GestureResponderEvent, type StyleProp, type ViewStyle } from "react-native";

interface AnimatedPressableProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: (event: GestureResponderEvent) => void;
}

export function AnimatedPressable({ children, style, onPress }: AnimatedPressableProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animatedStyle = useMemo(
    () => [
      {
        transform: [{ scale }],
      },
      style,
    ],
    [scale, style]
  );

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => Animated.spring(scale, { toValue: 0.96, useNativeDriver: true }).start()}
      onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()}
      style={{ alignSelf: "stretch" }}
    >
      <Animated.View style={animatedStyle}>{children}</Animated.View>
    </Pressable>
  );
}
