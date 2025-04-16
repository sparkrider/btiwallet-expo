import React from "react";
import { Image } from "expo-image";
import { StyleSheet, Dimensions } from "react-native";
import { IAsset } from "libraries/types";
import { tokenLogo } from "@/constants/Logos";
import { formatCrypto, formatMoney } from "@/utils/helper";
import { FontFamily } from "@/constants/Fonts";
import { View, Text } from "../Themed";
import useThemeColors from "@/hooks/useThemeColors";
import WalletButton from "../buttons/WalletButton";
import { router } from "expo-router";

// Get the dimensions of the window
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type AssetBalanceType = {
  asset: IAsset;
  assetIndex: string;
};

const AssetBalance = ({ asset, assetIndex }: AssetBalanceType) => {
  const colors = useThemeColors();

  return (
    <View style={[styles.assetBalanceContainer]}>
      <View style={styles.assetLogoAndAmounts}>
        <View style={styles.assetLogoContainer}>
          <Image
            style={styles.vectorIcon}
            contentFit="cover"
            source={asset.logoURI || tokenLogo}
          />
        </View>
        <View style={styles.assetAmountAndRate}>
          <View
            style={[styles.assetAmountContainer, styles.centerAlignContainer]}
          >
            <Text
              style={[styles.assetAmountText, styles.assetAmountTextContainer]}
            >
              {formatCrypto(asset.balanceFormatted || 0, asset.symbol || "")}
            </Text>
          </View>
          <View
            style={[styles.assetAmountContainer, styles.centerAlignContainer]}
          >
            <Text
              style={[
                styles.assetRateText,
                styles.assetAmountTextContainer,
                {
                  color: colors.fiat,
                },
              ]}
            >
              ≈
              {formatMoney({
                value: asset.fiat || 0,
                currency: "USD",
              })}
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.walletActionButtons]}>
        <WalletButton
          disabled={asset.balanceFormatted === 0}
          icon="arrow-up"
          name="Send"
          onPress={() =>
            router.push({
              pathname: "/(wallet)/send",
              params: { assetIndex: assetIndex },
            })
          }
        />
        <WalletButton
          icon="arrow-down"
          name="Receive"
          onPress={() => router.push("/receive")}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  centerAlignContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  assetAmountTextContainer: {
    textAlign: "center",
    flex: 1,
  },

  vectorIcon: {
    width: windowWidth * 0.2, // 20% of the window width
    height: windowWidth * 0.2, // 20% of the window width
    zIndex: 0,
  },
  assetLogoContainer: {
    flexDirection: "row",
  },
  assetAmountText: {
    fontSize: windowWidth * 0.08, // 8% of the window width
    fontWeight: "600",
    fontFamily: FontFamily.interSemiBold,
  },
  assetAmountContainer: {
    flexDirection: "row",
    alignSelf: "stretch",
  },
  assetRateText: {
    fontSize: windowWidth * 0.04, // 4% of the window width
    fontFamily: FontFamily.interRegular,
  },
  assetAmountAndRate: {
    marginTop: windowHeight * 0.01, // 1% of the window height
    alignItems: "center",
    alignSelf: "stretch",
  },
  assetLogoAndAmounts: {
    paddingHorizontal: windowWidth * 0.01, // 1% of the window width
    paddingVertical: 0,
    alignItems: "center",
    alignSelf: "stretch",
  },
  walletActionButtons: {
    flex: 1,
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  assetBalanceContainer: {
    flex: 1,
    alignItems: "center",
    alignSelf: "stretch",
    marginTop: windowHeight * 0.02, // 2% of the window height
  },
  textWrapper: {
    alignSelf: "stretch",
    width: windowWidth * 0.15, // 15% of the window width
  },
  textStyle: {
    display: "flex",
    width: windowWidth * 0.15, // 15% of the window width
  },
  buttonIconStyle: {
    width: windowWidth * 0.05, // 5% of the window width
  },

  walletButtonStyle: {
    marginLeft: windowWidth * 0.05, // 5% of the window width
  },
});

export default AssetBalance;
