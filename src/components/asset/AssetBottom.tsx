import React from "react";
import { StyleSheet, Dimensions } from "react-native";
import { FontFamily } from "@/constants/Fonts";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";
import { IAsset } from "libraries/types";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { formatMoney } from "@/utils/helper";

// Get the screen width
const windowWidth = Dimensions.get("window").width;

// Get the screen height
const windowHeight = Dimensions.get("window").height;

export type BottomFrameType = {
  asset: IAsset;
};

const AssetBottom = ({ asset }: BottomFrameType) => {
  const colors = useThemeColors();
  const priceUp: boolean = (asset.priceChange || 0) >= 0 ? true : false;

  const priceChange: number = asset.priceChange || 0;
  const priceChangePercentage: number = asset.priceChangePercentage || 0;

  return (
    <View
      style={[
        styles.assetDetailsFrame,
        styles.assetDetailsContainer,
        { borderColor: colors.border },
      ]}
    >
      <View style={styles.assetDetailsContainer}>
        <View
          style={[styles.assetTitleContainer, styles.assetDetailsContainer]}
        >
          <Text style={[styles.assetTitleText, { color: colors.fiat }]}>
            {asset.symbol} Stats
          </Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={[styles.assetPriceText]}>
            {formatMoney({
              value: asset.price,
              currency: "USD",
            })}
          </Text>
        </View>
        <View style={styles.priceContainer}>
          <Text
            style={[
              styles.assetPriceChangeText,
              {
                color: priceUp ? colors.success : colors.error,
              },
            ]}
          >
            {priceUp ? "+" : ""}
            {formatMoney({
              value: priceChange,
              currency: "USD",
            })}
          </Text>

          <Text
            style={[
              styles.assetPriceChangePercentageText,
              {
                color: priceUp ? colors.success : colors.error,
              },
            ]}
          >
            {priceUp ? "+" : ""}
            {priceChangePercentage.toFixed(2)}%
          </Text>
          <MaterialCommunityIcons
            color={priceUp ? colors.success : colors.error}
            style={styles.priceChangeIcon}
            size={windowWidth * 0.04}
            contentFit="cover"
            name={priceUp ? "arrow-up" : "arrow-down"}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  assetDetailsContainer: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  assetPriceText: {
    textAlign: "center",
    fontSize: windowWidth * 0.035,
    fontFamily: FontFamily.interRegular,
    fontWeight: "500",
  },
  assetPriceChangeText: {
    textAlign: "center",
    fontSize: windowWidth * 0.03,
    fontFamily: FontFamily.interRegular,
  },
  assetPriceChangePercentageText: {
    textAlign: "center",
    fontSize: windowWidth * 0.03,
    fontFamily: FontFamily.interRegular,
  },

  assetTitleText: {
    fontSize: windowWidth * 0.03,
    textAlign: "center",
    fontFamily: FontFamily.interRegular,
    flex: 1,
  },
  assetTitleContainer: {
    flexDirection: "row",
  },

  priceChangeIcon: {
    width: windowWidth * 0.04,
    height: windowWidth * 0.04,
  },

  priceContainer: {
    gap: windowWidth * 0.02, // 1% of screen width
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  assetDetailsFrame: {
    borderStyle: "solid",
    borderTopWidth: 2,
    overflow: "hidden",
    paddingHorizontal: windowWidth * 0.05, // 5% of screen width
    paddingVertical: windowHeight * 0.01, // 1% of screen height
  },
});

export default AssetBottom;
