import React from "react";

import { Redirect, router } from "expo-router";
import { Image, StyleSheet } from "react-native";

// Components
import Button from "../../components/Button";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Text, View } from "../../components/Themed";

// Contexts & Hooks
import { useSession } from "../../hooks/useSession";

export default function WelcomeScreen() {
  const { eWallets } = useSession();

  if (eWallets) {
    return <Redirect href="/" />;
  }

  return (
    <OnboardingLayout>
      <View style={styles.titleBox}>
        <Text style={styles.titleMessage}>
          Explorer Web3 With Trusted People
        </Text>
        <Text style={styles.warningMessage}>
          Track your complete portfolio across and manage all your private key
          in one app wallet. Turn your phone into Web3 Mission Control with a
          wallet build for humans.
        </Text>
      </View>

      <View style={styles.actionsBox}>
        <Button
          title="Get Started"
          style={styles.button}
          textStyle={styles.buttonText}
          onPress={() => {
            router.push("/connect");
          }}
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
    // color: "#454E62",
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  warningMessage: {
    // color: "#454E62",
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
  button: {
    height: 62,
    // backgroundColor: "#04A300",
    paddingHorizontal: 100,
  },
  buttonText: {
    // color: "#FFFFFF",
  },
});
