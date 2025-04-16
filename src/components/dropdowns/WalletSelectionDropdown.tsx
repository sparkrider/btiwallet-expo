import React, { useMemo } from "react";
import { StyleSheet, ImageSourcePropType } from "react-native";
import { Image } from "expo-image";
import { FontFamily, FontSize } from "@/constants/Fonts";
import { View, Text } from "../Themed";
import useThemeColors from "@/hooks/useThemeColors";

const WalletSelectionDropdown = () => {
  const colors = useThemeColors();
  return (
    <View style={[styles.walletFlexBox]}>
      <View style={[styles.walletName, styles.walletFlexBox]}>
        <Text style={[styles.main]}>Main</Text>
      </View>
      <Image
        style={styles.selectionArrowIcon}
        contentFit="cover"
        source={require("../../../assets/images/wallet/light/selection-arrow.png")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  walletFlexBox: {
    alignItems: "center",
    flexDirection: "row",
  },
  main: {
    fontSize: FontSize.size_xl,
    letterSpacing: 0,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
    textAlign: "center",
  },
  walletName: {
    justifyContent: "center",
  },
  selectionArrowIcon: {
    width: 8,
    height: 4,
    marginLeft: 5,
  },
});

export default WalletSelectionDropdown;
