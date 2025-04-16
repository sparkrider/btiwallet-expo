import * as React from "react";
import { Image } from "expo-image";
import { StyleSheet, Pressable, Settings, Dimensions } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import DoubleBorderedScrollView from "@/components/common/DoubleBorderedScrollView";
import { View, Text } from "@/components/Themed";
import SettingsButton from "@/components/buttons/SettingsButton";
import { router } from "expo-router";
import { Paddings } from "@/constants/Sizes";

const windowWidth = Dimensions.get("window").width;

const Wallets = () => {
  return (
    <View style={styles.wallets}>
      <DoubleBorderedScrollView>
        <SettingsButton
          icon="wallet"
          title="Main"
          subtitle="Multicoin Wallet"
          onPress={() => {
            router.push("/backup");
          }}
        />
      </DoubleBorderedScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wallets: {
    flex: 1,
    paddingHorizontal: Paddings.subSettingScreens,
  },
});

export default Wallets;
