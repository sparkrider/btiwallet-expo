import * as React from "react";
import { Image } from "expo-image";
import { ActivityIndicator, StyleSheet } from "react-native";
import { FontFamily } from "@/constants/Fonts";
import { View, Text } from "@/components/Themed";
import useThemeColors from "@/hooks/useThemeColors";
import Button from "@/components/Button";
import { router, useLocalSearchParams } from "expo-router";
import { useAccount } from "@/hooks/useAccount";
import { AssetType, IAsset } from "libraries/types";
import { Native, Token } from "libraries/asset";
import LoadingText from "@/components/common/LoadingText";
import { SimpleLineIcons } from "@expo/vector-icons";
import { formatCrypto, formatMoney } from "@/utils/helper";
import { truncate } from "lodash";

const ConfirmScreen = () => {
  const colors = useThemeColors();
  const { address, value, assetIndex } = useLocalSearchParams();
  const { balancesLoaded, account, network, walletBalances, error, isReady } =
    useAccount();
  const [isProcessing, setIsProcessing] = React.useState<boolean>(false);
  const [asset, setAsset] = React.useState<IAsset | null>(null);
  const [nativeAsset, setNativeAsset] = React.useState<IAsset>({} as IAsset);

  const [transferFee, setTransferFee] = React.useState<number>(0);

  React.useEffect(() => {
    if (balancesLoaded)
      setAsset(
        assetIndex === "-1"
          ? Native(walletBalances.native, network, account!)
          : Token(walletBalances.erc20[Number(assetIndex)], network, account!)
      );
    setNativeAsset(Native(walletBalances.native, network, account!));
  }, [assetIndex]);

  React.useEffect(() => {
    if (asset && address && value)
      asset.getTransferFee!(String(address), Number(value)).then((fee) => {
        setTransferFee(fee);
      });
  }, [asset]);

  if (!address || !value || error.balances) {
    return router.canGoBack() ? router.back() : router.push("/send");
  }

  if (asset === null) {
    return (
      <View style={styles.transactionContainer}>
        <LoadingText
          loading="Transaction is Loading!"
          icon={
            <SimpleLineIcons name="wallet" size={60} color={colors.primary} />
          }
        />
      </View>
    );
  }

  async function handleSubmit() {
    try {
      if (isReady && asset) {
        if (account) {
          setIsProcessing(true);
          // console.log(asset);
          const tx = await asset?.send(address as string, Number(value));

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
    <View style={styles.transactionContainer}>
      <View style={[styles.logoAndAmountContainer]}>
        <Image
          style={styles.cryptocurrencyLogo}
          contentFit="cover"
          source={asset.logoURI}
        />
        <View style={styles.transferAmountContainer}>
          <View style={styles.cryptocurrencyAmountContainer}>
            <Text
              style={[
                styles.cryptocurrencyAmountStyle,
                styles.usdRate1Position,
              ]}
            >
              {formatCrypto(Number(value), asset.symbol || "")}
            </Text>
          </View>
          <View style={styles.usdRateContainer}>
            <Text
              style={[
                styles.usdRateStyle,
                styles.usdRate1Position,
                {
                  color: colors.fiat,
                },
              ]}
            >
              ≈
              {formatMoney({
                value: Number(value) * asset.fiat || 0,
                currency: "USD",
              })}
            </Text>
          </View>
        </View>
      </View>
      <View
        style={[
          styles.transactionDetailsContainer,
          { backgroundColor: colors.playground },
        ]}
      >
        <View
          style={[
            styles.fromRowContainer,
            { backgroundColor: colors.playground },
          ]}
        >
          <Text
            style={[
              styles.fromContainer,
              styles.fromTextStyle,
              { color: colors.fiat },
            ]}
          >
            From
          </Text>
          <Text style={[styles.addressStyle, styles.transactionIdSpacing]}>
            {truncate(account?.toAddress(), {
              length: 16,
              omission: "***" + account?.toAddress()?.slice(-5),
            })}
          </Text>
        </View>
        <View
          style={[
            styles.fromRowContainer,
            { backgroundColor: colors.playground },
          ]}
        >
          <Text
            style={[
              styles.fromContainer,
              styles.fromTextStyle,
              { color: colors.fiat },
            ]}
          >{`To `}</Text>
          <Text style={[styles.addressContainer, styles.addressTextStyle]}>
            {truncate(String(address), {
              length: 16,
              omission: "***" + String(address)?.slice(-5),
            })}
          </Text>
        </View>

        <View
          style={[
            styles.fromRowContainer,
            { backgroundColor: colors.playground },
          ]}
        >
          <Text
            style={[
              styles.transactionIdStyle,
              styles.fromTextStyle,
              { color: colors.fiat },
            ]}
          >
            Network Fee
          </Text>
          <View
            style={[
              styles.valueContainer,
              styles.transactionIdSpacing,
              { backgroundColor: colors.playground },
            ]}
          >
            <Text style={[styles.cryptoAmountStyle, styles.addressTextStyle]}>
              {formatCrypto(transferFee, network.symbol || "")}
            </Text>
            <Text
              style={[
                styles.usdRateTextStyle,
                styles.addressTextStyle,
                {
                  color: colors.fiat,
                },
              ]}
            >
              ≈
              {formatMoney({
                value: transferFee * nativeAsset.fiat || 0,
                currency: "USD",
              })}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.fromRowContainer,
            { backgroundColor: colors.playground },
          ]}
        >
          <Text
            style={[
              styles.transactionIdStyle,
              styles.fromTextStyle,
              { color: colors.fiat },
            ]}
          >
            Total
          </Text>
          <View
            style={[
              styles.valueContainer,
              styles.transactionIdSpacing,
              { backgroundColor: colors.playground },
            ]}
          >
            <Text style={[styles.cryptoAmountStyle, styles.addressTextStyle]}>
              {asset.type === AssetType.NATIVE
                ? formatCrypto(Number(value) + transferFee, asset.symbol || "")
                : formatCrypto(Number(value), asset.symbol || "") +
                  " + " +
                  formatCrypto(transferFee, network.symbol || "")}
            </Text>
            <Text
              style={[
                styles.usdRateTextStyle,
                styles.addressTextStyle,
                {
                  color: colors.fiat,
                },
              ]}
            >
              ≈
              {formatMoney({
                value:
                  Number(value) * asset.fiat + transferFee * nativeAsset.fiat ||
                  0,
                currency: "USD",
              })}
            </Text>
          </View>
        </View>
      </View>

      {!isProcessing && (
        <Button
          title="Confirm"
          style={[styles.confirmButtonStyle]}
          textStyle={styles.buttonTextStyle}
          onPress={() => {
            handleSubmit();
          }}
        />
      )}
      <ActivityIndicator
        style={styles.activityIndicator}
        animating={isProcessing}
        size="large"
        color="#02ab08"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  activityIndicator: {
    marginVertical: 20,
    width: 20,
  },
  transactionContainer: {
    alignSelf: "stretch",
    alignItems: "center",
    paddingVertical: 10,
    marginTop: 23,
    paddingHorizontal: 30,
  },
  usdRate1Position: {
    textAlign: "center",
    width: "100%",
    position: "absolute",
  },
  cryptocurrencyLogo: {
    width: 98,
    height: 98,
  },
  cryptocurrencyAmountStyle: {
    fontSize: 26,
    fontWeight: "600",
    fontFamily: FontFamily.interSemiBold,
  },
  cryptocurrencyAmountContainer: {
    height: 31,
    width: 216,
  },
  usdRateStyle: {
    fontSize: 13,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
  },
  usdRateContainer: {
    height: 16,
    width: 216,
  },
  transferAmountContainer: {
    height: 51,
    justifyContent: "center",
    marginTop: 13,
    width: 216,
    alignItems: "center",
  },
  logoAndAmountContainer: {
    alignItems: "center",
    alignSelf: "stretch",
  },
  fromTextStyle: {
    textAlign: "left",
    fontFamily: FontFamily.interRegular,
    fontSize: 13,
  },
  transactionIdSpacing: {
    marginLeft: 9,
    flex: 1,
  },

  addressTextStyle: {
    textAlign: "right",
    fontFamily: FontFamily.interRegular,
  },
  fromContainer: {
    width: 96,
  },
  addressStyle: {
    textAlign: "right",
    fontFamily: FontFamily.interRegular,
    fontSize: 13,
    textTransform: "lowercase",
  },
  fromRowContainer: {
    flexDirection: "row",
    alignSelf: "stretch",
    paddingVertical: 5,
  },
  addressContainer: {
    marginLeft: 1,
    textAlign: "right",
    fontSize: 13,
    textTransform: "lowercase",
    flex: 1,
  },

  transactionIdStyle: {
    flex: 1,
  },
  transactionIdTextStyle: {
    textAlign: "right",
    fontFamily: FontFamily.interRegular,
    fontSize: 13,
  },
  cryptoAmountStyle: {
    textAlign: "right",
    fontSize: 13,
    alignSelf: "stretch",
  },
  usdRateTextStyle: {
    fontSize: 9,
    textAlign: "right",
    alignSelf: "stretch",
  },
  valueContainer: {
    alignItems: "center",
  },

  transactionDetailsContainer: {
    borderRadius: 10,
    overflow: "hidden",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
    marginTop: 39,
  },
  buttonTextStyle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
  },

  confirmButtonStyle: {
    borderRadius: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 55,
    paddingVertical: 10,
    alignSelf: "stretch",
    marginTop: 23,
    fontSize: 16,
    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
  },
});

export default ConfirmScreen;
