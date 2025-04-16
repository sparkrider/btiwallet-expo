import React, { useMemo } from "react";
import { Image } from "expo-image";
import { StyleSheet, ImageSourcePropType } from "react-native";
import { FontFamily, FontSize } from "@/constants/Fonts";
import { Padding } from "@/constants/Padding";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";
import { Entypo, Feather } from "@expo/vector-icons";

export type NavBarButtonProp = {
  homeIcon?: "home" | "back-in-time" | "user" | "cog";
  home?: string;
  buttonStyle?: {};
  iconStyle?: {};
  textStyle?: {};
};

const getStyleValue = (key: string, value: string | number | undefined) => {
  if (value === undefined) return;
  return { [key]: value === "unset" ? undefined : value };
};
const NavBarButton = ({
  homeIcon,
  home,
  buttonStyle = {},
  iconStyle = {},
  textStyle = {},
}: NavBarButtonProp) => {
  const colors = useThemeColors();

  return (
    <View style={[styles.button, buttonStyle]}>
      <Entypo name={homeIcon} size={24} color={colors.navBarIcon} />
      <Text style={[styles.home, { color: colors.navBarIcon }, textStyle]}>
        {home}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  homeIcon: {
    width: 21,
    height: 17,
  },
  home: {
    fontSize: FontSize.size_3xs,
    letterSpacing: -0.2,
    fontFamily: FontFamily.interRegular,
    textAlign: "center",
    marginTop: 2,
  },
  button: {
    alignItems: "center",
    padding: Padding.p_10xs,
  },
});

export default NavBarButton;
