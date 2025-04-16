import React from "react";
import { Modal, StyleSheet, Linking } from "react-native";
import { Feather } from "@expo/vector-icons";
import { formatCrypto, formatMoney } from "@/utils/helper";
import { Text, View } from "../Themed";
import { BlurView } from "expo-blur";
import { truncate } from "lodash";
import { Image } from "expo-image";
import { useAccount } from "@/hooks/useAccount";
import useThemeColors from "@/hooks/useThemeColors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TransactionModal = ({
  transaction,
  show,
  onClose,
}: {
  transaction: any;
  show: boolean;
  onClose: () => void;
}) => {
  const insets = useSafeAreaInsets();

  const { network } = useAccount();
  const colors = useThemeColors();

  const handleTxIdPress = () => {
    const url = `${network.explorer}/${transaction?.txid}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          console.log(`Don't know how to open URL: ${url}`);
        }
      })
      .catch((err) => console.error("An error occurred", err));
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={show}
      onRequestClose={onClose}
    >
      <BlurView
        style={{ flex: 1 }}
        experimentalBlurMethod="dimezisBlurView"
        intensity={80}
        onTouchEnd={onClose}
      >
        <View
          style={[
            styles.txModalWrapper,
            {
              backgroundColor: colors.playground,
              marginTop: insets.top + 5,
            },
          ]}
        >
          <Feather name="x" size={24} color="#04A300" onPress={onClose} />

          <View
            style={[
              styles.txDetailsContainer,
              { backgroundColor: colors.playground },
            ]}
          >
            <View
              style={[
                styles.typeContainer,
                { backgroundColor: colors.playground },
              ]}
            >
              <Text style={[styles.typeLabelText]}>Type</Text>
              <Text style={[styles.typeText]}>
                {transaction?.type === "sent" ? "Sent" : "Received"}
              </Text>
            </View>
            <View
              style={[
                styles.routeContainer,
                styles.txInfoContainer,
                { backgroundColor: colors.playground },
              ]}
            >
              <View
                style={[
                  styles.sourceContainer,
                  { backgroundColor: colors.playground },
                ]}
              >
                <Text style={[styles.sourceLabelText]}>From</Text>
                <Text style={[styles.sourceText]}>
                  {truncate(transaction?.source, {
                    length: 10,
                    omission: "***" + transaction?.source?.slice(-3),
                  })}
                </Text>
              </View>
              <Feather name="arrow-right" size={24} color="#04A300" />

              <View
                style={[
                  styles.destinationContainer,
                  { backgroundColor: colors.playground },
                ]}
              >
                <Text style={[styles.destinationLabelText]}>To</Text>

                <Text style={[styles.destinationText]}>
                  {truncate(transaction?.destination, {
                    length: 10,
                    omission: "***" + transaction?.destination?.slice(-3),
                  })}
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.txIdContainer,
                styles.txInfoContainer,
                { backgroundColor: colors.playground },
              ]}
            >
              <Text style={[styles.txIdLabelText]}>Transaction ID</Text>
              <Text style={[styles.txIdText]}>
                {truncate(transaction?.txid, {
                  length: 16,
                  omission: "***" + transaction?.txid?.slice(-5),
                })}
              </Text>
            </View>
            <View
              style={[
                styles.txIdContainer,
                styles.txInfoContainer,
                { backgroundColor: colors.playground },
              ]}
            >
              <Text style={[styles.valueLabelText]}>Value</Text>
              <Text style={[styles.valueText]}>
                {formatCrypto(
                  transaction?.valueFormatted || 0,
                  transaction?.token?.symbol || network.symbol
                )}
              </Text>
            </View>
            <View
              style={[
                styles.txIdContainer,
                styles.txInfoContainer,
                { backgroundColor: colors.playground },
              ]}
            >
              <Text style={[styles.fiatLabelText]}>Fiat</Text>
              <Text style={[styles.fiatText]}>
                {formatMoney({
                  value: transaction?.fiat || 0,
                  currency: "USD",
                })}
              </Text>
            </View>
            <View
              style={[
                styles.explorerContainer,
                styles.txInfoContainer,
                { backgroundColor: colors.playground },
              ]}
            >
              <Text style={[styles.explorerText]} onPress={handleTxIdPress}>
                Open in Explorer
              </Text>
            </View>
          </View>
          <Image
            style={[styles.greenLineStrokeContainer]}
            contentFit="cover"
            source={require("../../../assets/images/wallet/green-line.png")}
          />
        </View>
      </BlurView>
    </Modal>
  );
};

/* Colors */
const styles = StyleSheet.create({
  txModalWrapper: {
    maxWidth: "100%",
    overflow: "hidden",
    borderRadius: 15,
    shadowColor: "rgba(0, 0, 0, 0.4)",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 44.4,
    elevation: 44.4,
    shadowOpacity: 1,
    width: "96%",
    paddingHorizontal: 14,
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "flex-end",
    alignSelf: "center",
  },
  txDetailsContainer: {
    paddingHorizontal: 23,
    paddingTop: 20,
    paddingBottom: 6,
    alignItems: "center",
    alignSelf: "stretch",
    justifyContent: "center",
    overflow: "hidden",
  },
  txInfoContainer: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  typeContainer: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
  },
  typeLabelText: { textAlign: "left", flex: 1, fontWeight: "700" },
  typeText: {
    marginLeft: 9,
    textAlign: "right",
    flex: 1,
    color: "#02ab08",
  },
  routeContainer: {
    alignSelf: "stretch",
    justifyContent: "center",
  },
  sourceContainer: {
    flex: 1,
  },
  sourceLabelText: {
    textAlign: "left",
    fontWeight: "700",
  },
  sourceText: {
    marginTop: 9,
    alignSelf: "stretch",
    textAlign: "left",
  },
  destinationContainer: {
    alignItems: "flex-end",
    justifyContent: "center",
    marginLeft: 29,
    flex: 1,
  },
  destinationLabelText: {
    fontWeight: "700",
    textAlign: "right",
  },
  destinationText: {
    textAlign: "right",
    marginTop: 9,
    alignSelf: "stretch",
  },
  txIdContainer: {
    alignSelf: "stretch",
  },
  txIdLabelText: {
    textAlign: "left",
    flex: 1,
    fontWeight: "700",
  },
  txIdText: {
    marginLeft: 9,
    textAlign: "right",
    flex: 1,
  },
  valueLabelText: {
    textAlign: "left",
    flex: 1,
    fontWeight: "700",
  },
  valueText: {
    marginLeft: 9,
    textAlign: "right",
    flex: 1,
  },
  fiatLabelText: {
    textAlign: "left",
    flex: 1,
    fontWeight: "700",
  },
  fiatText: {
    marginLeft: 9,
    textAlign: "right",
    flex: 1,
  },
  explorerContainer: {
    width: 157,
    paddingTop: 5,
    paddingBottom: 11,
    justifyContent: "center",
  },
  explorerText: {
    flex: 1,
    color: "#42acf8",
    textAlign: "center",
  },
  greenLineStrokeContainer: {
    borderRadius: 3,
    height: 3,
    width: "100%",
    alignSelf: "stretch",
    maxWidth: "100%",
    overflow: "hidden",
  },
});
export default TransactionModal;
