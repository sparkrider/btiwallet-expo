import useThemeColors from "@/hooks/useThemeColors";
import React from "react";
import {
  Text,
  StyleSheet,
  Pressable,
  GestureResponderEvent,
  StyleProp,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
} from "react-native";

interface IButton {
  title: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  onLongPress?: (event: GestureResponderEvent) => void;
}

export default function Button(props: IButton) {
  const { title, style, textStyle, disabled, onPress, onLongPress } = props;
  const colors = useThemeColors();

  return (
    <TouchableOpacity
      style={[
        {
          opacity: disabled ? 0.35 : 1.0,
          backgroundColor: colors.button,
        },
        styles.button,
        styles.shadow,
        style,
      ]}
      disabled={disabled}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  shadow: {
    // iOS
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 7,
    // Android
    elevation: 7,
  },
  button: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  text: {
    fontStyle: "normal",
    lineHeight: 21,
    fontWeight: "500",
    letterSpacing: 0.25,
    fontSize: 18,
    color: "#F9F9F9",
  },
});
