import React from "react";
import { Dimensions, StyleSheet } from "react-native";
import { FontFamily, FontSize } from "@/constants/Fonts";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";
import ErrorText from "../common/ErrorText";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { IWalletStat } from "libraries/types";
import { formatMoney } from "@/utils/helper";

// Get the screen width
const windowWidth = Dimensions.get("window").width;

// Get the screen height
const windowHeight = Dimensions.get("window").height;

export type BalanceChangeProps = {
  stat: IWalletStat;
  error: string | null;
  loaded: boolean;
  isDeveloper: boolean;
};

const BalanceChange = ({
  stat,
  error,
  loaded,
  isDeveloper,
}: BalanceChangeProps) => {
  const colors = useThemeColors();
  const fiatValueUp: boolean = (stat.fiatValueChange || 0) >= 0 ? true : false;
  const fiatValueChange: number = stat.fiatValueChange || 0;
  const fiatPercentageChange: number = stat.fiatPercentageChange || 0;

  if (loaded && error && !isDeveloper) {
    return <ErrorText error={error} />;
  }
  if (loaded && error && isDeveloper) {
    return <ErrorText error={"WALLET STATS UNAVAILABLE FOR TEST NETWORKS"} />;
  }

  return (
    <View style={[styles.balanceChangeContainer]}>
      <View style={styles.amountContainer}>
        <Text
          style={[
            styles.amountText,
            {
              color: fiatValueUp ? colors.success : colors.error,
            },
          ]}
        >
          {fiatValueUp ? "+" : ""}
          {formatMoney({
            value: fiatValueChange,
            currency: "USD",
          })}
        </Text>
      </View>
      <View style={[styles.percentageContainer]}>
        <Text
          style={[
            styles.percentageText,
            {
              color: fiatValueUp ? colors.success : colors.error,
            },
          ]}
        >
          {fiatValueUp ? "+" : ""}
          {fiatPercentageChange.toFixed(2)}%
        </Text>
        <MaterialCommunityIcons
          color={fiatValueUp ? colors.success : colors.error}
          style={styles.netWorthChangeIcon}
          size={windowWidth * 0.04}
          contentFit="cover"
          name={fiatValueUp ? "arrow-up" : "arrow-down"}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  netWorthChangeIcon: {
    width: windowWidth * 0.04,
    height: windowWidth * 0.04,
  },
  amountText: {
    flex: 1,
    fontSize: FontSize.size_base,
    letterSpacing: 0,
    fontFamily: FontFamily.interRegular,

    textAlign: "center",
  },
  amountContainer: {
    width: 92,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  balanceChangeContainer: {
    flexDirection: "row",
    marginTop: 10,
  },
  percentageText: {
    fontSize: FontSize.size_base,
    letterSpacing: -0.3,
    fontFamily: FontFamily.interRegular,

    textAlign: "left",
  },
  arrowIcon: {
    width: 7,
    height: 9,
    marginLeft: 5,
  },
  percentageContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 30,
  },
});

export default BalanceChange;
