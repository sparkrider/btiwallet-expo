import * as React from "react";
import * as Clipboard from "expo-clipboard";
import { router } from "expo-router";
import { Image, ScrollView, StyleSheet } from "react-native";
import { Text, View } from "../../components/Themed";
import { TextInput } from "../../components/inputs";
import { useSession } from "../../hooks/useSession";
import Button from "../../components/Button";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";

export default function BackupScreen() {
  const { dWallets } = useSession();
  const [mnemonic, setMnemonic] = React.useState<string>("");
  const [copiedText, setCopiedText] = React.useState("");
  const [viewPhrase, setViewPhrase] = React.useState(false);

  React.useEffect(() => {
    if (dWallets) {
      setMnemonic(
        dWallets.mnemonic
          .split(" ")
          .map((word) => "*".repeat(word.length))
          .join(" ")
      );
    }
  }, [dWallets]);

  function handleViewPhrase() {
    if (dWallets) {
      setMnemonic(dWallets.mnemonic);
      setViewPhrase(true);
    }
  }

  async function handleCopy() {
    await Clipboard.setStringAsync(mnemonic);
    const text = await Clipboard.getStringAsync();
    setCopiedText(text);
  }

  function handleDone() {
    router.push({
      pathname: "/(onboarding)/welcome",
      params: { phrase: mnemonic },
    });
  }
  function handleVerify() {
    router.push({
      pathname: "/(onboarding)/verify",
      params: { phrase: mnemonic },
    });
  }

  return (
    <OnboardingLayout>
      <ScrollView style={{ paddingHorizontal: 15 }}>
        <View style={styles.titleBox}>
          <Text style={styles.titleMessage}>Secure Your Wallet</Text>
          <Text style={styles.warningMessage}>
            This is your seed phrase. Write it down on a paper and keep it in a
            safe place. You'll be asked to re-enter this phrase (in order) on
            the next step.
          </Text>
        </View>

        <View style={styles.inputGroup}>
          <TextInput
            value={mnemonic}
            editable={false}
            numberOfLines={5}
            multiline
            hidden={true}
          />
        </View>

        <View style={styles.actionsBox}>
          <Button
            title={!viewPhrase ? "Long Press to View" : "Copy"}
            style={styles.copyAction}
            textStyle={styles.copyActionText}
            onPress={() => handleCopy()}
            onLongPress={() => handleViewPhrase()}
          />
          <Button
            title="Verify"
            style={styles.doneAction}
            textStyle={styles.doneActionText}
            onPress={() => handleVerify()}
          />
          <Button
            title="Skip"
            style={styles.doneAction}
            textStyle={styles.doneActionText}
            onPress={() => handleDone()}
          />
        </View>
      </ScrollView>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  titleBox: {
    gap: 10,
    alignItems: "center",
  },
  titleMessage: {
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  warningMessage: {
    fontSize: 16,
  },
  // SRP
  inputGroup: {
    flex: 1,
    gap: 10,
    // justifyContent: "center",
    backgroundColor: "transparent",
    marginHorizontal: 20,
    marginVertical: 15,
  },
  // Actions
  actionsBox: {
    gap: 20,
    marginVertical: 30,
    marginHorizontal: 20,
    backgroundColor: "transparent",
  },
  copyAction: {
    height: 62,
    borderWidth: 1,
    borderColor: "#04A300",
    borderStyle: "solid",
    backgroundColor: "#FFFFFF",
  },
  copyActionText: {
    color: "#04A300",
    textAlign: "center",
  },
  doneAction: {
    height: 62,
    backgroundColor: "#04A300",
  },
  doneActionText: {
    color: "#F9F9F9",
    textAlign: "center",
  },
});
