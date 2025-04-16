import * as React from "react";
import { Image, StyleSheet } from "react-native";
import { View } from "../Themed";
import useThemeColors from "@/hooks/useThemeColors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface IApplicationLayout {
  children: React.ReactNode;
}

export default function ApplicationLayout(props: IApplicationLayout) {
  // const insets = useSafeAreaInsets();
  const { children } = props;

  return <View style={[styles.container]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
