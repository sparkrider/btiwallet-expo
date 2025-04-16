import ApplicationLayout from "@/components/layouts/ApplicationLayout";
import TransactionHistory from "@/components/asset/TransactionHistory";
import { useAccount } from "@/hooks/useAccount";
import * as React from "react";
import { RefreshControl, ScrollView, StyleSheet } from "react-native";

const TYPE = {
  SENT: "sent",
  RECEIVED: "received",
};

export default function HistoryScreen() {
  const { walletTransactions, getTransactions, account } = useAccount();

  const onRefresh = async () => {
    setRefreshing(true);
    await getTransactions();
    setRefreshing(false);
  };
  const [refreshing, setRefreshing] = React.useState(false);

  React.useEffect(() => {
    onRefresh();
  }, [account]);

  return (
    <ApplicationLayout>
      <ScrollView
        style={styles.transactionHistoryContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <TransactionHistory transactions={walletTransactions} />
      </ScrollView>
    </ApplicationLayout>
  );
}

const styles = StyleSheet.create({
  transactionHistoryContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
});
