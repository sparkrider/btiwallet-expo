import * as React from "react";
import { StyleSheet, Switch } from "react-native";

// Components
import { Text, View } from "../../components/Themed";

// Contexts & Hooks
import { useDeveloper } from "../../hooks/useDeveloper";

export default function SettingsDeveloperScreen() {
  const { developer, toggleTestnet } = useDeveloper();
  const toggleSwitch = () => toggleTestnet();

  return (
    <View style={[styles.container, styles.shadow]}>
      <View style={styles.itemContainer}>
        <View style={styles.itemTitle}>
          <Text style={styles.itemTitleText}>Testnet Mode</Text>
          <Text style={styles.itemTitleDesc} numberOfLines={2}>
            Functionality for developers
          </Text>
        </View>

        <View style={styles.itemSwitch}>
          <Switch onValueChange={toggleSwitch} value={!!developer?.isTestnet} />
        </View>
      </View>
    </View>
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
    flex: 1,
    padding: 15,
  },
  itemContainer: {
    gap: 10,
    height: 60,
    alignItems: "center",
    flexDirection: "row",
    marginHorizontal: 15,
    paddingHorizontal: 15,
  },
  itemTitle: {
    flexDirection: "column",
    backgroundColor: "transparent",
  },
  itemTitleText: {
    fontSize: 16,
    fontWeight: "500",
  },
  itemTitleDesc: {
    width: "80%",
    fontSize: 14,
  },
  itemSwitch: {
    right: 15,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
});
