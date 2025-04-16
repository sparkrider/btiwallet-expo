import * as React from "react";
import * as Clipboard from "expo-clipboard";
import { truncate } from "lodash";
import { StyleSheet, TouchableOpacity } from "react-native";

// Components
import Shadow from "../../components/common/Shadow";
import CustomQRCode from "../../components/common/CustomQRCode";
import { Text, View } from "../../components/Themed";

// Hooks
import { useAccount } from "../../hooks/useAccount";
import { MaterialIcons } from "@expo/vector-icons";

export default function WalletReceiveScreen() {
  const { isReady, account, network } = useAccount();

  const [address, setAddress] = React.useState<string>("address");

  async function handleCopy() {
    await Clipboard.setStringAsync(address);
  }

  React.useEffect(() => {
    if (isReady) {
      if (account) {
        setAddress(account.toAddress());
      }
    }
  }, [isReady, account, network]);

  return (
    <View style={styles.container}>
      <Shadow title="Scan address">
        <CustomQRCode text={address} logo={network.logo} />
      </Shadow>

      <View style={styles.addressBox}>
        <Text style={styles.addressTitle} numberOfLines={1}>
          {truncate(address, {
            length: 24,
            omission: "***" + address.slice(-5),
          })}
        </Text>

        <TouchableOpacity
          style={styles.copyAddress}
          onPress={() => handleCopy()}
        >
          <MaterialIcons name="content-copy" size={24} color="#04A300" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  addressBox: {
    height: 62,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#04A300",
    borderRadius: 15,
    paddingHorizontal: 50,
    justifyContent: "center",
    flexDirection: "row",
  },
  addressTitle: {
    fontWeight: "bold",
  },
  copyAddress: {
    right: 15,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
});
