import * as React from "react";
import {
  Image,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";

// Components
import { Text, View } from "./Themed";

// Contexts & Hooks
import { useAccount } from "../hooks/useAccount";
import { truncate } from "lodash";
import { useDeveloper } from "../hooks/useDeveloper";
import Colors from "../constants/Colors";
import SelectNetworkMain from "./modals/NetworkSwitch";
import { useConfig } from "@/hooks/useConfig";

interface IDefaultHeader {
  style?: StyleProp<ViewStyle>;
}

export default function DefaultHeader(props: IDefaultHeader) {
  const insets = useSafeAreaInsets();
  const { colorScheme } = useConfig();

  const { developer } = useDeveloper();
  const { isReady, account, network } = useAccount();

  const [address, setAddress] = React.useState<string>("");

  const [show, setShow] = React.useState<boolean>(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  React.useEffect(() => {
    if (isReady) {
      if (account) {
        setAddress(account.toAddress());
      }
    }
  }, [isReady, account, network]);

  return (
    <View
      style={[
        styles.container,
        styles.shadow,
        props.style,
        {
          marginTop: insets.top + 5,
          backgroundColor: Colors[colorScheme ?? "light"].playground,
        },
      ]}
    >
      <SelectNetworkMain show={show} onClose={handleClose} />
      <View style={styles.avatarContainer}>
        <MaterialIcons name="account-circle" size={32} color="#04A300" />
      </View>

      <TouchableOpacity style={styles.accountContainer}>
        <View
          style={{
            alignItems: "center",
            flexDirection: "row",
            backgroundColor: "transparent",
          }}
        >
          <Text style={styles.accountTitle}>{network.name} </Text>
          {/* {developer.isTestnet && (
            <View
              style={{
                paddingHorizontal: 2,
                backgroundColor: "orange",
                borderRadius: 6,
                borderWidth: 1,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              >
                Testnet
              </Text>
            </View>
          )} */}
        </View>
        <Text style={styles.accountAddress}>
          {truncate(address, {
            length: 16,
            omission: "***" + address.slice(-5),
          })}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.networkContainer} onPress={handleShow}>
        <Image source={network.logo} style={styles.networkLogo} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    // iOS
    shadowColor: "#04A300",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    // Android
    elevation: 10,
  },
  container: {
    alignItems: "center",
    marginHorizontal: 15,
    flexDirection: "row",
    borderRadius: 15,
    padding: 6,
    gap: 10,
  },

  // Avatar
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 50,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },

  // Accounts
  accountContainer: {
    height: 40,
    backgroundColor: "transparent",
  },
  accountTitle: {
    fontSize: 18,
    fontStyle: "normal",
    fontWeight: "500",
  },
  accountAddress: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
  },

  // Networks
  networkContainer: {
    right: 6,
    width: 56,
    height: 56,
    position: "absolute",
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  networkLogo: {
    width: 32,
    height: 32,
  },
});
