import React from "react";
import { StyleSheet } from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, TextInput } from "../Themed";
import useThemeColors from "@/hooks/useThemeColors";

export type SearchBarType = {
  value: string;
  onChangeText: (query: string) => void;
  placeholder?: string;
};

const getStyleValue = (key: string, value: string | number | undefined) => {
  if (value === undefined) return;
  return { [key]: value === "unset" ? undefined : value };
};
const SearchBar = ({
  value,
  onChangeText,
  placeholder = "Search...",
}: SearchBarType) => {
  const colors = useThemeColors();
  return (
    <View
      style={[
        styles.searchBar,
        styles.searchBarFlexBox,
        {
          backgroundColor: colors.playground,
        },
      ]}
    >
      <MaterialCommunityIcons name="magnify" />
      <TextInput
        style={[
          styles.placeholderLabel,
          styles.searchBarFlexBox2,
          {
            backgroundColor: colors.playground,
          },
        ]}
        placeholder={placeholder}
      />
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
  size_mid: 17,
  size_xl: 20,
};
/* Colors */
export const Color = {
  black: "#000",
  colorSilver: "#c6c2c2",
  colorWhite: "#fff",
  darkGrayN: "#232323",
  lightGrayL: "#e9e9e9",
};
/* Paddings */
export const Padding = {
  p_7xl: 26,
  p_mini: 15,
  p_5xs: 8,
};
/* border radiuses */
export const Border = {
  br_7xs: 6,
  br_9xs: 4,
  br_3xs: 10,
};

const styles = StyleSheet.create({
  searchBarFlexBox: {
    alignItems: "center",
    flexDirection: "row",
  },
  searchBarFlexBox2: {
    alignItems: "center",
    flex: 1,
  },
  searchMagnifyingGlassIcon: {
    width: 18,
    height: 18,
    overflow: "hidden",
  },
  placeholderLabel: {
    fontFamily: FontFamily.subFontSize,
    fontSize: FontSize.size_mid,
    marginHorizontal: 9,
  },
  searchBar: {
    alignSelf: "stretch",
    borderRadius: Border.br_3xs,

    paddingHorizontal: Padding.p_mini,
    paddingVertical: Padding.p_5xs,
  },
});

export default SearchBar;
