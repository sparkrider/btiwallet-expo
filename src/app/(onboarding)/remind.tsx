import * as React from "react";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet } from "react-native";

// Components
import Button from "../../components/Button";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Text, View } from "../../components/Themed";

// Contexts & Hooks
import { useSession } from "../../hooks/useSession";

// Libraries
import { BIP39 } from "../../../libraries";

export default function RemindScreen() {
  const { importPhrase } = useSession();
  const { length, password } = useLocalSearchParams();

  const [phrase, setPhrase] = React.useState<string>();
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const handleSkip = () => {
    setIsLoading(true);
    importPhrase(`${phrase}`, `${password}`)
      .then((isSuccess) => {
        router.push("/welcome");
      })
      .finally(() => setIsLoading(false));
  };

  const handleStart = () => {
    setIsLoading(true);
    importPhrase(`${phrase}`, `${password}`)
      .then((isSuccess) => {
        router.push("/backup");
      })
      .finally(() => setIsLoading(false));
  };

  React.useEffect(() => {
    if (length && password) {
      setPhrase(BIP39.generateMnemonic(+length));
    }
  }, [length]);

  return (
    <OnboardingLayout>
      <View style={styles.titleBox}>
        <Text style={styles.titleMessage}>Secure Your Wallet</Text>
        <Text style={styles.warningMessage}>
          Don't risk losing your funds. Protect your wallet by saving your Seed
          phrase in a place you trust.
        </Text>
        <Text style={styles.warningMessage}>
          It's the only way to recover your wallet if you get locked out of the
          app or get a new device.
        </Text>
      </View>

      <View style={styles.actionsBox}>
        <Button
          title="Skip"
          disabled={!phrase || isLoading}
          style={styles.skipButton}
          textStyle={styles.skipButtonText}
          onPress={() => handleSkip()}
        />
        <Button
          title="Start"
          style={styles.startButton}
          textStyle={styles.startButtonText}
          disabled={!phrase || isLoading}
          onPress={() => handleStart()}
        />
      </View>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  titleBox: {
    gap: 10,
    margin: 30,
    alignItems: "center",
  },
  titleMessage: {
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  warningMessage: {
    fontSize: 16,
    textAlign: "center",
  },
  // Actions
  actionsBox: {
    gap: 20,
    left: 30,
    right: 30,
    bottom: 120,
    position: "absolute",
    backgroundColor: "transparent",
  },
  skipButton: {
    height: 62,
    borderWidth: 1,
    borderColor: "#04A300",
    borderStyle: "solid",
    backgroundColor: "#FFFFFF",
  },
  skipButtonText: {
    color: "#04A300",
    textAlign: "center",
  },
  startButton: {
    height: 62,
    backgroundColor: "#04A300",
  },
  startButtonText: {
    color: "#F9F9F9",
    textAlign: "center",
  },
});
