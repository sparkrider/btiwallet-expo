import React, { useMemo } from "react";
import { Image } from "expo-image";
import {
  Dimensions,
  StyleSheet,
  Touchable,
  TouchableOpacity,
} from "react-native";
import { FontFamily, FontSize } from "@/constants/Fonts";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAccount } from "@/hooks/useAccount";
import SelectNetworkMain from "@/components/modals/NetworkSwitch";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";
import { Entypo, Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type HeaderType = {
  title: string;
  leftIcon?: React.JSX.Element;
  rightIcon?: React.JSX.Element;
  onPressLeft?: () => void;
  onPressRight?: () => void;
};

const Header = ({
  title,
  leftIcon,
  rightIcon,
  onPressRight,
  onPressLeft,
}: HeaderType) => {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  const defaultLefticonClick = () => {
    router.canGoBack() ? router.back() : null;
  };

  const defaultLeftIcon = (
    <MaterialCommunityIcons
      contentFit="cover"
      name="arrow-left"
      color={colors.text}
      size={windowWidth * 0.06}
    />
  );

  const defaultRightIconClick = () => {};

  const defaultRightIcon = <></>;

  return (
    <View
      style={[
        styles.headerContainer,
        {
          paddingTop: insets.top,
        },
      ]}
    >
      <TouchableOpacity
        style={styles.leftIconButtonLayout}
        onPress={onPressLeft || defaultLefticonClick}
      >
        {leftIcon || defaultLeftIcon}
      </TouchableOpacity>
      <View>
        <Text style={[styles.headerTitleText]}>{title}</Text>
      </View>
      <TouchableOpacity
        style={styles.rightIconButtonLayout}
        onPress={onPressRight || defaultRightIconClick}
      >
        {rightIcon || defaultRightIcon}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  main: { display: "flex", flex: 1 },
  headerContainer: {
    paddingVertical: 6,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  rightIconButtonLayout: {
    marginRight: 20,
    height: 22,
    width: 22,
  },
  leftIconButtonLayout: {
    marginLeft: 20,
    height: 22,
    width: 22,
  },
  headerTitleText: {
    flex: 1,
    fontSize: FontSize.size_xl,

    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
  },
});

export default Header;
