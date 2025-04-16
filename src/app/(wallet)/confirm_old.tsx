import * as React from "react";
import { router, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, StyleSheet } from "react-native";
import { Text, View } from "../../components/Themed";
import { useAccount } from "../../hooks/useAccount";
import Button from "../../components/Button";
import { IAsset } from "libraries/types";
import { formatCrypto } from "@/utils/helper";

import { Image } from "expo-image";
import { tokenLogo } from "@/constants/Logos";
import { Native, Token } from "libraries/asset";
import DoubleBorderedScrollView from "@/components/common/DoubleBorderedScrollView";
import useThemeColors from "@/hooks/useThemeColors";

export default function WalletConfirmScreen() {
  const colors = useThemeColors();
  const { address, value, assetIndex } = useLocalSearchParams();
  const { isReady, balancesLoaded, account, network, walletBalances, error } =
    useAccount();
  const [isProcessing, setIsProcessing] = React.useState<boolean>(false);
  const [asset, setAsset] = React.useState<IAsset>({} as IAsset);

  React.useEffect(() => {
    if (balancesLoaded)
      setAsset(
        assetIndex === "-1"
          ? Native(walletBalances.native, network, account!)
          : Token(walletBalances.erc20[Number(assetIndex)], network, account!)
      );
  }, [assetIndex]);

  if (!address || !value || error.balances) {
    return router.canGoBack() ? router.back() : router.push("/send");
  }

  async function handleSubmit() {
    try {
      if (isReady) {
        if (account) {
          setIsProcessing(true);
          // console.log(asset);
          const tx = await asset.send(address as string, Number(value));

          setIsProcessing(false);
        }
      }
      router.push("/");
    } catch (error) {
      setIsProcessing(false);
      console.log(error);
    }
  }

  return (
    <DoubleBorderedScrollView>
      <View style={[styles.txDetailContainer]}>
        <View style={styles.assetLogoWrapper}>
          <Image
            style={styles.assetLogo}
            contentFit="cover"
            source={asset.logoURI || tokenLogo}
          />
        </View>
        <Text style={[styles.valueText]}>
          {formatCrypto(Number(value), asset.symbol || "")}
        </Text>
        <Text style={[styles.destinationLabelText]}>To</Text>
        <Text
          style={[
            styles.destinationText,
            {
              color: colors.fiat,
            },
          ]}
        >
          {address}
        </Text>
      </View>
      <View style={styles.txDetailContainer}>
        {!isProcessing && (
          <Button
            title="Confirm & Send"
            disabled={isProcessing}
            style={[styles.confirmButton]}
            textStyle={[styles.confirmButtonText]}
            onPress={() => handleSubmit()}
          />
        )}
        <ActivityIndicator
          style={styles.activityIndicator}
          animating={isProcessing}
          size="large"
          color="#02ab08"
        />
      </View>
    </DoubleBorderedScrollView>
  );
}

/* fonts */
export const FontFamily = {
  istokWebRegular: "IstokWeb-Regular",
  interMedium: "Inter-Medium",
  istokWebBold: "IstokWeb-Bold",
  interRegular: "Inter-Regular",
  interSemiBold: "Inter-SemiBold",
};
/* font sizes */
export const FontSize = {
  size_base: 16,
  size_3xs: 10,
  size_lg: 18,
  size_sm: 14,
  size_xs: 12,
  size_5xl: 24,
  size_9xl: 28,
};
/* Colors */
export const Color = {
  colorWhite: "#fff",
  colorBlack: "#000",
  colorGray_100: "#918a8a",
  colorGray_200: "#1e1e1e",
  colorLimegreen: "#02ab08",
};
/* Paddings */
export const Padding = {
  p_lg: 18,
  p_4xs: 9,
  p_12xl: 31,
  p_mini: 15,
  p_3xs: 10,
  p_base: 16,
};
/* border radiuses */
export const Border = {
  br_5xs: 8,
  br_17xl: 36,
};

const styles = StyleSheet.create({
  main: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",
  },
  confirmTxWrapper: {
    width: "100%",
    height: "100%",
    paddingHorizontal: 18,
    paddingVertical: 9,
    flexDirection: "row",
    overflow: "hidden",
  },
  confirmTxContainer: {
    paddingHorizontal: 0,
    paddingVertical: 31,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  headerContainer: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  headerTextContainer: {
    zIndex: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "500",
    textAlign: "center",
    flex: 1,
    fontFamily: FontFamily.interRegular,
  },
  txDetailContainer: {
    marginTop: 20,
    flex: 1,
    alignSelf: "stretch",
    alignItems: "center",
  },
  assetLogoWrapper: {
    width: 136,
    height: 136,
    flexDirection: "row",
  },
  assetLogo: {
    maxWidth: "100%",
    maxHeight: "100%",
    width: "100%",
    flex: 1,
    alignSelf: "stretch",
    overflow: "hidden",
  },
  sendLabelContainer: {
    marginTop: 19,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  sendLabelText: {
    fontSize: 24,
    flex: 1,
    textAlign: "center",
  },
  valueContainer: {
    marginTop: 19,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  valueText: {
    fontSize: 25,
    fontWeight: "500",
    textAlign: "center",
    flex: 1,
    fontFamily: FontFamily.interRegular,
  },
  destinationLabelContainer: {
    marginTop: 19,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  destinationLabelText: {
    fontSize: 24,
    alignSelf: "stretch",
    textAlign: "center",
  },
  destinationContainer: {
    marginTop: 19,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  destinationText: {
    fontSize: 14,
    flex: 1,
    textAlign: "center",
  },

  confirmButton: {
    borderRadius: 36,
    shadowColor: "rgba(0, 0, 0, 0.4)",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 8.3,
    elevation: 8.3,
    shadowOpacity: 1,
    width: 209,
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 9,
    flexDirection: "row",
    overflow: "hidden",
    marginTop: 67,
    alignItems: "center",
  },

  confirmButtonText: {
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
    flex: 1,
  },

  activityIndicator: {
    width: 20,
    marginLeft: 10,
  },
});
