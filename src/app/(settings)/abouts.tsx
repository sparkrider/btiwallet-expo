import * as React from "react";
import * as Updates from "expo-updates";
import { Image } from "expo-image";
import { StyleSheet } from "react-native";
import DoubleBorderedScrollView from "@/components/common/DoubleBorderedScrollView";
import SettingsButton from "@/components/buttons/SettingsButton";
import { View, Text } from "@/components/Themed";
import { useConfig } from "@/hooks/useConfig";
import { expo } from "../../../app.json";
import useThemeColors from "@/hooks/useThemeColors";
import { Paddings } from "@/constants/Sizes";

const About = () => {
  const { colorScheme } = useConfig();
  const colors = useThemeColors();
  const [isUpdating, setIsUpdating] = React.useState(false);

  async function onFetchUpdateAsync() {
    try {
      const update = await Updates.checkForUpdateAsync();

      if (update.isAvailable) {
        setIsUpdating(true);
        const { isNew } = await Updates.fetchUpdateAsync();
        await Updates.reloadAsync();

        setIsUpdating(false);

        if (isNew) {
          alert("A new version updated");
        } else {
          alert("No available updates");
        }
      }
    } catch (error) {
      alert(error);
      setIsUpdating(false);
    }
  }

  return (
    <View style={styles.main}>
      <DoubleBorderedScrollView>
        <View style={styles.appInformation}>
          <View style={styles.appLogo}>
            <Image
              style={{ width: 72, height: 72 }}
              source={
                colorScheme === "dark"
                  ? require("../../../assets/images/logo-dark.png")
                  : require("../../../assets/images/logo.png")
              }
            />
          </View>
          <View style={styles.appTitle}>
            <Text style={styles.appName}>{expo.name}</Text>
            <Text
              style={[
                styles.appVersion,
                {
                  color: colors.fiat,
                },
              ]}
            >
              {expo.version}
            </Text>
          </View>
        </View>
        <SettingsButton title="Privacy Policy" icon="doc" />
        <SettingsButton title="Terms of Service" icon="docs" />
        <SettingsButton
          title={isUpdating ? "Updating" : "Check for Updates"}
          subtitle={expo.version}
          icon={isUpdating ? "refresh" : "reload"}
          onPress={isUpdating ? undefined : onFetchUpdateAsync}
        />
      </DoubleBorderedScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingHorizontal: Paddings.subSettingScreens,
  },
  appInformation: {
    justifyContent: "center",
    // backgroundColor: "#FFFFFF",
    flexDirection: "row",
    borderRadius: 15,
  },
  appLogo: {
    height: 72,
    width: 72,
    backgroundColor: "transparent",
    justifyContent: "center",
  },

  appTitle: {
    backgroundColor: "transparent",
    justifyContent: "center",
  },
  appName: {
    fontSize: 20,
    fontWeight: "bold",
  },
  appVersion: {
    fontSize: 18,
  },
});

export default About;
