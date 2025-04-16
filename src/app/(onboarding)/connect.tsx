import React from "react";

import { router } from "expo-router";
import { StyleSheet } from "react-native";
import { Text, View } from "../../components/Themed";
import Button from "../../components/Button";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";

export default function ConnectScreen() {
  return (
    <OnboardingLayout>
      <View style={styles.titleBox}>
        <Text style={styles.titleMessage}>
          All in One for cryptocurrency space
        </Text>
        <Text style={styles.warningMessage}>
          This project support for BBA, ETH and BSC wallets. Multiple
          blockchains for cryptocurrency space.
        </Text>
      </View>

      <View style={styles.actionsBox}>
        <Button
          title="Import seed phrase"
          style={styles.importButton}
          textStyle={styles.importButtonText}
          onPress={() => {
            router.push("/import");
          }}
        />
        <Button
          title="Create a new wallet"
          style={styles.createButton}
          textStyle={styles.createButtonText}
          onPress={() => {
            router.push("/create");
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
  importButton: {
    height: 62,
    borderWidth: 1,
    borderColor: "#04A300",
    borderStyle: "solid",
    backgroundColor: "#FFFFFF",
  },
  importButtonText: {
    color: "#04A300",
    textAlign: "center",
  },
  createButton: {
    height: 62,
    backgroundColor: "#04A300",
  },
  createButtonText: {
    color: "#F9F9F9",
    textAlign: "center",
  },
});
