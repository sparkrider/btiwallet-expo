import * as React from "react";
import { View } from "@/components/Themed";
import useThemeColors from "@/hooks/useThemeColors";
import AssetBalance from "@/components/asset/AssetBalance";
import { router, useLocalSearchParams } from "expo-router";
import { useAccount } from "@/hooks/useAccount";
import TransactionHistory from "@/components/asset/TransactionHistory";
import AssetBottom from "@/components/asset/AssetBottom";
import Header from "@/components/header/Header";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Dimensions, RefreshControl, StyleSheet } from "react-native";
import { Native, Token } from "libraries/asset";
import DoubleBorderedScrollView from "@/components/common/DoubleBorderedScrollView";

// Get the screen height
const windowHeight = Dimensions.get("window").height;

// Get the screen width
const windowWidth = Dimensions.get("window").width;

const TokenDetails = () => {
  const { assetIndex = "-1" } = useLocalSearchParams();
  const {
    walletBalances,
    network,
    account,
    walletTransactions,
    error,
    getTransactions,
  } = useAccount();
  let asset: any;
  let transactions: any = [];

  const onRefresh = async () => {
    setRefreshing(true);
    await getTransactions();
    setRefreshing(false);
  };
  const [refreshing, setRefreshing] = React.useState(false);

  React.useEffect(() => {
    onRefresh();
  }, [account]);

  if (assetIndex !== "-1") {
    error.balances
      ? router.back()
      : (asset = Token(
          walletBalances.erc20[Number(assetIndex)],
          network,
          account!
        ));
    error.transactions
      ? (transactions = [])
      : (transactions = walletTransactions.filter(
          (transaction: any) => transaction?.token?.symbol == asset.symbol
        ));
  }

  if (assetIndex === "-1") {
    error.nativeBalance
      ? router.back()
      : (asset = Native(walletBalances.native, network, account!));
    error.transactions
      ? (transactions = [])
      : (transactions = walletTransactions.filter(
          (transaction: any) => transaction.isNative
        ));
  }

  const colors = useThemeColors();
  return (
    <>
      <Header title={asset.symbol} />

      <View style={styles.assetDetailsContainer}>
        <AssetBalance asset={asset} assetIndex={assetIndex.toString()} />
        <DoubleBorderedScrollView
          style={styles.txHistoryContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <TransactionHistory transactions={transactions} />
        </DoubleBorderedScrollView>
        <AssetBottom asset={asset} />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  assetDetailsContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 0,
    paddingVertical: windowHeight * 0.05,
  },
  txHistoryContainer: { borderBottomWidth: 1, marginBottom: 0 },
});

export default TokenDetails;
