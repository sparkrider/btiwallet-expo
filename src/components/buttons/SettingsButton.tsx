import React, { useMemo } from "react";
import { Image } from "expo-image";
import { StyleSheet, ImageSourcePropType } from "react-native";
import { SimpleLineIcons } from "@expo/vector-icons";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";

export type SettingsButtonProps = {
  icon?: any;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  titleColor?: string;
};

const SettingsButton = ({
  icon,
  title,
  subtitle,
  onPress = () => {},
  titleColor,
}: SettingsButtonProps) => {
  const colors = useThemeColors();
  return (
    <View
      onTouchEnd={onPress}
      style={[
        styles.property1setting3,
        {
          backgroundColor: colors.playground,
        },
      ]}
    >
      <View
        style={[
          styles.settingNameIcon,
          {
            backgroundColor: colors.playground,
          },
        ]}
      >
        <SimpleLineIcons
          contentFit="cover"
          name={icon}
          size={24}
          color={titleColor ? titleColor : colors.icons}
        />
        <View
          style={[styles.settingName, { backgroundColor: colors.playground }]}
        >
          <View
            style={[
              styles.settingNameIcon,
              { backgroundColor: colors.playground },
            ]}
          >
            <Text style={[styles.wallets, styles.lockFlexBox]}>{title}</Text>
          </View>
          {subtitle && (
            <View
              style={[
                styles.settingNameIcon,
                {
                  backgroundColor: colors.playground,
                },
              ]}
            >
              <Text style={[styles.autoLockLockMethod, styles.lockFlexBox]}>
                {subtitle}
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

/* fonts */
export const FontFamily = {
  subFontSize: "Inter-Regular",
  mainFontSize: "Inter-Medium",
  interBold: "Inter-Bold",
};
/* font sizes */
export const FontSize = {
  subFontSize_size: 12,
  mainFontSize_size: 19,
  size_xl: 20,
};
/* Colors */
export const Color = {
  colorWhitesmoke: "#f4f4f4",
  grayL: "#3a3a3a",
  black: "#000",
};
/* Paddings */
export const Padding = {
  p_7xl: 26,
  p_3xs: 10,
  p_smi: 13,
};
/* border radiuses */
export const Border = {
  br_3xs: 10,
};

const styles = StyleSheet.create({
  lockFlexBox: {
    textAlign: "left",
    flex: 1,
  },
  wallets: {
    fontSize: FontSize.mainFontSize_size,
    fontWeight: "500",
    fontFamily: FontFamily.mainFontSize,
  },
  settingNameIcon: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
  },
  autoLockLockMethod: {
    fontSize: FontSize.subFontSize_size,
    fontFamily: FontFamily.subFontSize,
  },
  settingName: {
    justifyContent: "center",
    marginLeft: 14,
    flex: 1,
  },
  property1setting3: {
    borderRadius: Border.br_3xs,
    backgroundColor: Color.colorWhitesmoke,
    shadowColor: "rgba(0, 0, 0, 0.06)",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 2.5,
    elevation: 2.5,
    shadowOpacity: 1,
    paddingHorizontal: Padding.p_3xs,
    paddingVertical: Padding.p_smi,
    marginTop: 20,
    overflow: "hidden",
    alignSelf: "stretch",
  },
});

export default SettingsButton;
