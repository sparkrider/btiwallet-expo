import React from "react";
import { Image } from "expo-image";
import { Dimensions, StyleSheet, TouchableOpacity } from "react-native";
import { FontFamily, FontSize } from "@/constants/Fonts";
import { Padding } from "@/constants/Padding";
import { IAsset } from "libraries/types";
import { formatCrypto, formatMoney } from "@/utils/helper";
import { View, Text } from "../Themed";
import useThemeColors from "@/hooks/useThemeColors";
import { tokenLogo } from "@/constants/Logos";
import { useRouter } from "expo-router";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type AssetType = {
  assetIndex: number;
  asset: IAsset;
};
const Asset = ({ assetIndex, asset }: AssetType) => {
  const router = useRouter();
  const colors = useThemeColors();

  return (
    <TouchableOpacity
      style={{ flex: 1, width: "100%" }}
      onPress={() => {
        router.push({
          pathname: "/(wallet)/asset",
          params: { assetIndex: assetIndex.toString() },
        });
      }}
    >
      <View style={[styles.cryptoFlexBox, styles.style1]}>
        <View style={styles.cryptoFlexBox}>
          <Image
            style={styles.cryptoLogoIcon}
            contentFit="cover"
            source={asset.logoURI || tokenLogo}
          />
        </View>
        <View style={[styles.nameRealTimePriceSpaceBlock]}>
          <View style={styles.nameFlexBox}>
            <Text style={[styles.eth]}>{asset.symbol || ""}</Text>
          </View>
          <View style={[styles.priceChangingPercentage, styles.nameFlexBox]}>
            <Text
              style={[styles.price, styles.priceTypo, { color: colors.fiat }]}
            >
              {formatMoney({
                value: asset.price || 0,
                currency: "USD",
              })}
            </Text>
          </View>
        </View>
        <View
          style={[styles.holdAmountUsdRate, styles.nameRealTimePriceSpaceBlock]}
        >
          <Text style={[styles.cryptoAmount, styles.usdRateTypo]}>
            {formatCrypto(asset.balanceFormatted || 0, asset.symbol || "")}
          </Text>
          <Text
            style={[styles.usdRate, styles.usdRateTypo, { color: colors.fiat }]}
          >
            {formatMoney({
              value: asset.fiat || 0,
              currency: "USD",
            })}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  nameFlexBox: {
    alignSelf: "stretch",
    alignItems: "center",
    flexDirection: "row",
  },
  priceTypo: {
    flex: 1,
    fontSize: FontSize.size_2xs,
    textAlign: "left",
    fontFamily: FontFamily.istokWebRegular,
  },
  nameRealTimePriceSpaceBlock: {
    flex: 1,
    marginLeft: 16,
    width: 147,
    justifyContent: "center",
  },
  usdRateTypo: {
    textAlign: "right",
    fontFamily: FontFamily.istokWebRegular,
  },
  cryptoLogoIcon: {
    width: 40,
    height: 40,
  },
  cryptoFlexBox: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  eth: {
    width: 101,
    textAlign: "left",
    fontFamily: FontFamily.istokWebRegular,
    fontSize: FontSize.size_lgi,
  },
  price: {
    fontSize: FontSize.size_2xs,

    flex: 1,
  },
  percentage: {
    letterSpacing: -0.2,
    marginLeft: 3,
    fontSize: FontSize.size_2xs,
  },
  priceChangingPercentage: {
    paddingRight: Padding.p_13xl,
  },
  cryptoAmount: {
    width: 114,
    fontSize: FontSize.size_lgi,
    textAlign: "right",
  },
  usdRate: {
    width: 53,
    fontSize: FontSize.size_2xs,
  },
  holdAmountUsdRate: {
    alignItems: "flex-end",
  },
  style1: {
    alignSelf: "stretch",
    marginTop: windowHeight * 0.02,
  },
});

export default Asset;
