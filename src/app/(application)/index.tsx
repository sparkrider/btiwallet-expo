import * as React from "react";
import { RefreshControl, ScrollView, StyleSheet } from "react-native";

// Components
import ApplicationLayout from "../../components/layouts/ApplicationLayout";

// Context & Hooks
import { useAccount } from "../../hooks/useAccount";
import WalletInfo from "@/components/wallet/WalletInfoNew";
import AssetBalances from "@/components/wallet/AssetBalances";
import useThemeColors from "@/hooks/useThemeColors";
import { useDeveloper } from "@/hooks/useDeveloper";

export default function WalletScreen() {
  const colors = useThemeColors();

  const [refreshing, setRefreshing] = React.useState(false);

  const {
    account,
    getStat,
    getBalances,
    nativeBalance,
    walletBalances,
    balancesLoaded,
    walletStat,
    statLoaded,
    error,
    network,
  } = useAccount();

  const { developer } = useDeveloper();

  const onRefresh = async () => {
    if (account) {
      setRefreshing(true);
      await getBalances();
      await getStat();
      setRefreshing(false);
    }
  };

  React.useEffect(() => {
    onRefresh();
  }, [account]);

  return (
    <ApplicationLayout>
      <ScrollView
        contentContainerStyle={[
          styles.scrollView,
          { backgroundColor: colors.background },
        ]}
        refreshControl={
          <RefreshControl
            tintColor={colors.tint}
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >
        <WalletInfo
          nativeBalance={nativeBalance}
          nativeBalanceError={error.nativeBalance}
          fiatBalance={error.balances ? 0 : walletBalances.native.fiat}
          nativeToken={network.symbol!}
          stat={walletStat}
          statLoaded={statLoaded}
          statError={error.stat}
          isDeveloper={developer.isTestnet}
        />

        <AssetBalances
          balances={walletBalances}
          error={error.balances}
          loaded={balancesLoaded}
          network={network}
          account={account!}
        />
      </ScrollView>
    </ApplicationLayout>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    padding: 15,
  },
});
