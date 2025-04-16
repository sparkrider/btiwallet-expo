import React from "react";
import { StyleSheet, Linking, Dimensions } from "react-native";
import { FontFamily } from "@/constants/Fonts";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";
import { useAccount } from "@/hooks/useAccount";
import { truncate } from "lodash";
import { formatCrypto, formatMoney } from "@/utils/helper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import ErrorText from "../common/ErrorText";
import LoadingText from "../common/LoadingText";
import TransactionModal from "../modals/TransactionModal";
import { isEmptyArray } from "formik";
import { IWalletTransaction } from "libraries/types";

// Get the screen height
const windowHeight = Dimensions.get("window").height;

// Get the screen width
const windowWidth = Dimensions.get("window").width;

export type TransactionHistoryType = {
  transactions: IWalletTransaction[];
};

const TransactionHistory = ({ transactions }: TransactionHistoryType) => {
  const [show, setShow] = React.useState(false);
  const [transaction, setTransaction] = React.useState<any>({});
  const { network, error, transactionsLoaded, account } = useAccount();

  const colors = useThemeColors();

  const handleShowModal = (selectedTransaction: any) => {
    setTransaction(selectedTransaction);
    setShow(true);
  };
  const handleCloseModal = () => {
    setShow(false);
  };

  const handleOpenExplorer = () => {
    const url = `${network.explorer}/address/${account?.toAddress()}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          console.log(`Don't know how to open URL: ${url}`);
        }
      })
      .catch((err) => {
        console.error("An error occurred", err);
      });
  };
  return (
    <View
      style={[styles.transactionListContainer, styles.transactionContainer]}
    >
      <TransactionModal
        show={show}
        onClose={handleCloseModal}
        transaction={transaction}
      />
      {/* <View style={styles.headerContainer}>
        <View style={[styles.historyHeaderContainer]}>
          <Text style={[styles.historyTitle]}>Transaction History</Text>
        </View>
      </View> */}

      {!transactionsLoaded && (
        <LoadingText
          icon={
            <MaterialCommunityIcons
              name="search-web"
              size={60}
              color={colors.fiat}
            />
          }
          loading="Transactions will appear here"
        />
      )}
      {transactionsLoaded && error.transactions && (
        <ErrorText error={error.transactions} />
      )}
      {transactionsLoaded &&
        !error.transactions &&
        isEmptyArray(transactions) && (
          <LoadingText
            loading="No transactions found"
            icon={
              <MaterialCommunityIcons
                name="web"
                size={60}
                color={colors.fiat}
              />
            }
          />
        )}
      {transactionsLoaded &&
        !error.transactions &&
        transactions.map((transaction: IWalletTransaction, index: number) => {
          return (
            <View
              key={index}
              style={[styles.transactionItemContainer, styles.transactionRow]}
              onTouchEnd={() => {
                handleShowModal(transaction);
              }}
            >
              <View style={styles.transactionDateAndIconWrapper}>
                <View
                  style={[styles.dateContainer, styles.transactionContainer]}
                >
                  <Text style={[styles.transactionDateText]}>
                    {new Date(transaction?.timestamp || 0).toLocaleString()}
                  </Text>
                </View>
                <View
                  style={[
                    styles.transactionIconAndLabelContainer,
                    styles.transactionContainer,
                  ]}
                >
                  <MaterialCommunityIcons
                    name={
                      transaction.type === "sent" ? "arrow-up" : "arrow-down"
                    }
                    color={colors.fiat}
                    size={24}
                  />

                  <View style={styles.transactionDetailContainer}>
                    <View
                      style={[
                        styles.transactionLabelContainer,
                        styles.transactionContainer,
                      ]}
                    >
                      <Text style={[styles.transactionLabel]}>
                        {transaction.type === "sent" ? "Sent" : "Received"}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.transactionLabelContainer,
                        styles.transactionContainer,
                      ]}
                    >
                      <Text
                        style={[
                          styles.transactionDetail,
                          {
                            color: colors.fiat,
                          },
                        ]}
                      >
                        {transaction.type === "sent"
                          ? `To: ${truncate(transaction?.destination, {
                              length: 16,
                              omission:
                                "***" + transaction?.destination?.slice(-5),
                            })}`
                          : `From: ${truncate(transaction?.source, {
                              length: 16,
                              omission: "***" + transaction?.source.slice(-5),
                            })}`}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <View
                style={[
                  styles.transactionAmountsContainer,
                  styles.transactionAmountContainer,
                ]}
              >
                <View
                  style={[styles.dateContainer, styles.transactionContainer]}
                >
                  <Text style={[styles.transactionCryptoAmountText]}>
                    {transaction.type === "sent"
                      ? `-${formatCrypto(
                          transaction?.valueFormatted || 0,
                          transaction?.token?.symbol || network.symbol
                        )}`
                      : `+${formatCrypto(
                          transaction?.valueFormatted || 0,
                          transaction?.token?.symbol || network.symbol
                        )}`}
                  </Text>
                </View>
                <View
                  style={[
                    styles.transactionFiatAmountContainer,
                    styles.transactionContainer,
                  ]}
                >
                  <Text
                    style={[
                      styles.transactionAmount,
                      styles.transactionCryptoAmountText,
                      {
                        color: colors.fiat,
                      },
                    ]}
                  >
                    ≈
                    {formatMoney({
                      value: transaction?.fiat || 0,
                      currency: "USD",
                    })}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      <View style={[styles.transactionFooterContainer]}>
        <View style={styles.missingTransactionTextContainer}>
          <Text style={[styles.missingLabel]}>
            Can’t find your transaction?
          </Text>
        </View>
        <View
          style={[
            styles.checkExplorerContainer,
            styles.transactionAmountContainer,
          ]}
        >
          <Text
            style={[
              styles.checkExplorerText,
              {
                color: colors.colorLime_100,
              },
            ]}
            onPress={handleOpenExplorer}
          >
            Check explorer
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: "center",
  },

  historyTitle: {
    fontSize: windowWidth * 0.05,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
    textAlign: "center",
  },
  historyHeaderContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: windowHeight * 0.02,
  },
  historyImageContainer: {
    marginTop: windowHeight * 0.01,
  },
  transactionContainer: {
    alignSelf: "stretch",
    alignItems: "center",
  },
  transactionRow: {
    justifyContent: "center",
    flexDirection: "row",
    alignSelf: "stretch",
  },

  transactionAmountContainer: {
    alignItems: "center",
  },
  transactionCryptoAmountText: {
    textAlign: "right",
    fontFamily: FontFamily.interRegular,
    fontSize: windowWidth * 0.03,
    flex: 1,
  },
  transactionDateText: {
    textAlign: "left",
    fontFamily: FontFamily.interRegular,
    fontSize: windowWidth * 0.028,
    flex: 1,
  },
  missingLabel: {
    textAlign: "center",
    fontFamily: FontFamily.interRegular,
    fontSize: windowWidth * 0.03,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  dateContainer: {
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
  },
  transactionIcon: {
    width: windowWidth * 0.05,
    height: windowWidth * 0.05,
  },
  transactionLabel: {
    textAlign: "left",
    fontFamily: FontFamily.interRegular,
  },
  transactionLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  transactionDetail: {
    textAlign: "left",
    fontFamily: FontFamily.interRegular,
    fontSize: windowWidth * 0.025,
    flex: 1,
  },
  transactionDetailContainer: {
    marginLeft: windowWidth * 0.015,
    justifyContent: "center",
    flex: 1,
  },
  transactionIconAndLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  transactionDateAndIconWrapper: {
    justifyContent: "center",
    flex: 1,
  },

  transactionAmount: {
    fontSize: windowWidth * 0.015,
  },
  transactionFiatAmountContainer: {
    marginTop: windowHeight * 0.01,
    justifyContent: "flex-end",
    flexDirection: "row",
    alignItems: "center",
  },
  transactionAmountsContainer: {
    justifyContent: "flex-end",
    flex: 1,
  },
  transactionItemContainer: {
    marginTop: windowHeight * 0.02,
    alignItems: "flex-end",
    paddingHorizontal: windowWidth * 0.04,
  },
  missingTransactionTextContainer: {
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
  },
  checkExplorerText: {
    textAlign: "center",
    fontFamily: FontFamily.interRegular,
    fontSize: windowWidth * 0.03,
    flex: 1,
  },
  checkExplorerContainer: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  transactionFooterContainer: {
    width: "100%",
    marginTop: windowHeight * 0.01,
    alignItems: "center",
    marginBottom: windowHeight * 0.02,
  },
  transactionListContainer: {
    display: "flex",
    alignItems: "center",
    flex: 1,
  },
  transactionHistoryFrame: {
    borderStyle: "solid",
    borderTopWidth: 2,
    overflow: "hidden",
  },
});

export default TransactionHistory;
