import * as React from "react";
import { StyleSheet, Dimensions } from "react-native";
import { Image } from "expo-image";
import SingleAsset from "../common/SingleAsset";
import { Border } from "@/constants/Border";
import { FontFamily, FontSize } from "@/constants/Fonts";
import { useAccount } from "@/hooks/useAccount";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";
import ErrorText from "../common/ErrorText";
import LoadingText from "../common/LoadingText";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Native, Token } from "libraries/asset";
import { IAccount, IChain, IWalletBalance } from "libraries/types";

// Get the dimensions of the window
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type AssetBalancesProps = {
  balances: IWalletBalance;
  error: string | null;
  loaded: boolean;
  network: IChain;
  account: IAccount;
};

const AssetBalances = ({
  balances,
  error,
  loaded,
  network,
  account,
}: AssetBalancesProps) => {
  const colors = useThemeColors();

  return (
    <View style={[styles.assetSectionContainer, styles.assetListContainer]}>
      <View style={styles.headerContainer}>
        <View style={[styles.assetHeaderContainer, styles.assetListContainer]}>
          <Text style={[styles.assetTitle]}>Crypto</Text>
        </View>
      </View>
      {!loaded && (
        <LoadingText
          icon={
            <MaterialCommunityIcons
              name="search-web"
              size={60}
              color={colors.fiat}
            />
          }
          loading="Balances will appear here"
        />
      )}
      {loaded && error && <ErrorText error={error!} />}
      {loaded && !error && (
        <View
          style={[
            styles.assetListContainer,
            styles.assetBalancesFrame,
            {
              borderColor: colors.border,
            },
          ]}
        >
          <SingleAsset
            assetIndex={-1}
            asset={Native(balances.native, network, account!)}
          />
          {balances.erc20.map((asset, index) => {
            return (
              <SingleAsset
                assetIndex={index}
                key={asset.token.symbol}
                asset={Token(asset, network, account!)}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  assetListContainer: {
    alignSelf: "stretch",
    alignItems: "center",
  },
  assetTitle: {
    fontSize: windowWidth * 0.05,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
    textAlign: "center",
  },
  assetHeaderContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  assetImageContainer: {
    marginTop: windowHeight * 0.01,
  },
  headerContainer: {
    alignItems: "center",
  },
  assetSectionContainer: {
    flex: 1,
    marginTop: windowHeight * 0.02,
    alignItems: "center",
  },
  assetBalancesFrame: {
    marginTop: windowHeight * 0.02,

    borderStyle: "solid",
    borderTopWidth: 2,
    overflow: "hidden",
  },
});

export default AssetBalances;
