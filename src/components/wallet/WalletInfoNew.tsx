import * as React from "react";
import { StyleSheet, Dimensions } from "react-native";
import WalletBalance from "./WalletBalance";
import { View } from "../Themed";
import WalletButton from "../buttons/WalletButton";
import { router, useRouter } from "expo-router";
import { useAccount } from "@/hooks/useAccount";
import { IWalletStat } from "libraries/types";
import ScanQR from "../ScanQR";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type WalletInfoProps = {
  nativeBalance: number;
  fiatBalance: number;
  nativeToken: string;
  nativeBalanceError: string | null;
  stat: IWalletStat;
  statLoaded: boolean;
  statError: string | null;
  isDeveloper: boolean;
};

const WalletInfo = ({
  nativeBalance,
  fiatBalance,
  nativeToken,
  nativeBalanceError,
  stat,
  statLoaded,
  statError,
  isDeveloper,
}: WalletInfoProps) => {
  const [enableScanner, setEnableScanner] = React.useState(false);
  const router = useRouter();

  return (
    <View style={styles.balanceMain}>
      <WalletBalance
        nativeBalance={nativeBalance}
        nativeBalanceError={nativeBalanceError}
        fiatBalance={fiatBalance}
        nativeToken={nativeToken}
        stat={stat}
        statLoaded={statLoaded}
        statError={statError}
        isDeveloper={isDeveloper}
      />
      <View style={[styles.buttons]}>
        <WalletButton
          disabled={nativeBalance === 0 || !!nativeBalanceError}
          icon="arrow-up"
          name="Send"
          onPress={() =>
            router.push({
              pathname: "/(wallet)/send",
              params: { assetIndex: "-1" },
            })
          }
        />
        <WalletButton
          icon="arrow-down"
          name="Receive"
          onPress={() => router.push("/receive")}
        />
        <WalletButton
          icon="qrcode-scan"
          name="Scan"
          onPress={() => router.push("/scan")}
        />
        <WalletButton
          icon="contacts"
          name="Addresses"
          onPress={() => router.push("/contacts/")}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  balanceMain: {
    flex: 1,
    alignSelf: "stretch",
    alignItems: "center",
    marginTop: windowHeight * 0.02,
  },
  buttons: {
    flex: 1,
    marginTop: windowHeight * 0.02,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
});

export default WalletInfo;
