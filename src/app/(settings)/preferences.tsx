import * as React from "react";
import { StyleSheet, Pressable, Dimensions } from "react-native";
import useThemeColors from "@/hooks/useThemeColors";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text } from "@/components/Themed";
import DoubleBorderedScrollView from "@/components/common/DoubleBorderedScrollView";
import SettingsButton from "@/components/buttons/SettingsButton";
import { useConfig } from "@/hooks/useConfig";
import LanguageSelectionModal from "@/components/modals/LanguageSelectionModal";
import ThemeSelectionModal from "@/components/modals/ThemeSelectionModal";
import { Paddings } from "@/constants/Sizes";
import Themes from "@/constants/Themes";
import Languages from "@/constants/Languages";

const windowWidth = Dimensions.get("window").width;

const Preferences = () => {
  const [languageModalVisible, setLanguageModalVisible] = React.useState(false);
  const [themeModalVisible, setThemeModalVisible] = React.useState(false);
  const { theme, language, currency } = useConfig();
  const colors = useThemeColors();
  return (
    <View style={styles.main}>
      <DoubleBorderedScrollView>
        <LanguageSelectionModal
          show={languageModalVisible}
          onClose={() => {
            setLanguageModalVisible(false);
          }}
        />
        <ThemeSelectionModal
          show={themeModalVisible}
          onClose={() => {
            setThemeModalVisible(false);
          }}
        />
        <View style={[styles.preferences, styles.pageNameFlexBox]}>
          <View style={[styles.preferences1, styles.preferences1FlexBox]}>
            <SettingsButton
              title="Currency"
              subtitle={currency || "USD"}
              icon="credit-card"
            />
            <SettingsButton
              title="App Language"
              subtitle={
                Languages.find((l) => l.value === language)?.name || "English"
              }
              onPress={() => {
                //setLanguageModalVisible(true);
              }}
              icon="globe"
            />
            <SettingsButton
              title="Theme"
              subtitle={Themes.find((t) => t.value === theme)?.name || "Light"}
              onPress={() => {
                setThemeModalVisible(true);
              }}
              icon="eye"
            />
          </View>
        </View>
      </DoubleBorderedScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingHorizontal: Paddings.subSettingScreens,
  },
  pageNameFlexBox: {
    alignItems: "center",
    flex: 1,
  },

  preferences1FlexBox: {
    alignSelf: "stretch",
    alignItems: "center",
  },

  preferences1: {
    paddingHorizontal: 10,
    overflow: "hidden",
  },
  preferences: {
    overflow: "hidden",
  },
});

export default Preferences;
