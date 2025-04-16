import React from "react";
import { StyleSheet, Dimensions } from "react-native";
import WalletSelectionDropdown from "../dropdowns/WalletSelectionDropdown";
import { FontFamily } from "@/constants/Fonts";
import BalanceChange from "./BalanceChange";

import { formatCrypto, formatMoney } from "@/utils/helper";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";
import { IWalletStat } from "libraries/types";
import ErrorText from "../common/ErrorText";

const windowWidth = Dimensions.get("window").width;

export type WalletBalanceProps = {
  nativeToken: string;
  nativeBalance: number;
  fiatBalance: number;
  stat: IWalletStat;
  statLoaded: boolean;
  nativeBalanceError: string | null;
  statError: string | null;
  isDeveloper: boolean;
};

const WalletBalance = ({
  nativeToken,
  nativeBalance,
  fiatBalance,
  stat,
  statLoaded,
  nativeBalanceError,
  statError,
  isDeveloper,
}: WalletBalanceProps) => {
  const colors = useThemeColors();

  return (
    <View style={[styles.balanceSection]}>
      <WalletSelectionDropdown />
      <View style={styles.mainBalance}>
        {!nativeBalanceError && (
          <Text
            style={[
              styles.coinText,
              {
                color: nativeBalanceError ? colors.colorRed : colors.text,
              },
            ]}
          >
            {formatCrypto(nativeBalance, nativeToken)}
          </Text>
        )}
        {nativeBalanceError && <ErrorText error={nativeBalanceError} />}
      </View>
      <View style={styles.mainBalance}>
        <Text style={[styles.fiatText, { color: colors.fiat }]}>
          {formatMoney({
            value: fiatBalance,
            currency: "USD",
          })}
        </Text>
      </View>
      <BalanceChange
        stat={stat}
        error={statError}
        loaded={statLoaded}
        isDeveloper={isDeveloper}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  coinText: {
    fontSize: windowWidth * 0.12,
    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
  },
  fiatText: {
    fontSize: windowWidth * 0.05,
    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
  },
  mainBalance: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 1,
    alignItems: "center",
  },
  balanceSection: {
    flex: 1,
    alignItems: "center",
  },
});

export default WalletBalance;
