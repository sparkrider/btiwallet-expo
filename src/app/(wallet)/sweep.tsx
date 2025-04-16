import * as React from "react";
import { truncate } from "lodash";
import { Image, ScrollView, StyleSheet } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import ApplicationLayout from "../../components/layouts/ApplicationLayout";
import Button from "../../components/Button";
import { Text, View } from "../../components/Themed";
import { sweepBuilder } from "../../../libraries/chains";
import { TextInput } from "../../components/inputs";
import { useAccount } from "../../hooks/useAccount";

export default function WalletScanScreen() {
  const { account, network } = useAccount();
  const { privateKey } = useLocalSearchParams();

  const [isProcessing, setIsProcessing] = React.useState<boolean>(false);
  const [address, setAddress] = React.useState<string>("");
  const [balance, setBalance] = React.useState<number>(0);

  async function handleSubmit() {
    try {
      setIsProcessing(true);

      if (account) {
        const singleAccount = sweepBuilder({
          privKey: `${privateKey}`,
          network,
        });

        const max = await singleAccount.estimateMaxTransfer(
          account.toAddress()
        );

        const tx = await singleAccount.createTransaction(
          account.toAddress(),
          max
        );

        await singleAccount.sendTransaction(tx);
        router.push("/");
      }

      setIsProcessing(false);
    } catch (error) {
      console.log(error);
      setIsProcessing(false);
    }
  }

  React.useEffect(() => {
    const singleAccount = sweepBuilder({ privKey: `${privateKey}`, network });
    setAddress(singleAccount.toAddress());
    singleAccount.balance().then((value) => {
      setBalance(value);
    });
  }, [privateKey]);

  return (
    <ApplicationLayout>
      <ScrollView style={styles.container}>
        <View style={styles.headerBox}>
          <View style={[styles.headerIcon, styles.shadow]}>
            <Image
              style={{
                height: 96,
                width: 96,
              }}
              source={require("../../../assets/images/sweep.png")}
              alt="Sweeper"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Private Key</Text>
          <TextInput
            value={truncate(privateKey.toString(), {
              length: 24,
              omission: "***" + privateKey.slice(-5),
            })}
            editable={false}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Address</Text>
          <TextInput
            value={truncate(address, {
              length: 24,
              omission: "***" + address.slice(-5),
            })}
            editable={false}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Balance</Text>
          <TextInput value={`${balance}`} editable={false} />
        </View>

        <View style={styles.inputGroup}>
          <Button
            title="Withdraw"
            disabled={isProcessing}
            style={styles.button}
            textStyle={styles.buttonText}
            onPress={() => handleSubmit()}
          />
        </View>
      </ScrollView>
    </ApplicationLayout>
  );
}

const styles = StyleSheet.create({
  shadow: {
    // iOS
    shadowColor: "#04A300",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    // Android
    elevation: 10,
  },
  container: {
    // backgroundColor: "#F9F9F9",
  },
  headerBox: {
    margin: 15,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  headerIcon: {
    width: 150,
    height: 150,
    borderRadius: 100,
    // backgroundColor: "#F9F9F9",
    justifyContent: "center",
    alignItems: "center",
  },
  inputGroup: {
    gap: 10,
    justifyContent: "center",
    backgroundColor: "transparent",
    marginHorizontal: 15,
    marginVertical: 10,
  },
  inputLabel: {
    // color: "#454E62",
    fontSize: 16,
    fontWeight: "bold",
  },
  button: {
    height: 62,
    backgroundColor: "#04A300",
  },
  buttonText: {
    color: "#F9F9F9",
    textAlign: "center",
  },
});
