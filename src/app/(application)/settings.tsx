import * as React from "react";
import { StyleSheet } from "react-native";
import { useSession } from "@/hooks/useSession";
import { router } from "expo-router";
import SettingsButton from "@/components/buttons/SettingsButton";
import useThemeColors from "@/hooks/useThemeColors";
import { View } from "@/components/Themed";
import ApplicationLayout from "@/components/layouts/ApplicationLayout";
import DefaultModal from "../../components/modals/default";
import { Margins } from "@/constants/Sizes";

const Settings = () => {
  const colors = useThemeColors();
  const { signOut, removePhrase } = useSession();

  const [modalVisible, setModalVisible] = React.useState<boolean>(false);
  const [deleteVisible, setDeleteVisible] = React.useState<boolean>(false);

  const toWallets = () => {
    router.push("/(settings)/wallets");
  };

  const toPreferences = () => {
    router.push("/(settings)/preferences");
  };

  // const toSecurity = () => {
  //   router.push("/(settings)/security");
  // };

  // const toNetworks = () => {
  //   router.push("/(settings)/networks");
  // };

  const toContacts = () => {
    router.push("/(settings)/contacts");
  };

  const toAbout = () => {
    router.push("/(settings)/abouts");
  };

  const logout = () => {
    setModalVisible(true);
  };

  const deleteAll = () => {
    setDeleteVisible(true);
  };

  return (
    <ApplicationLayout>
      <View style={styles.settingsContainer}>
        <SettingsButton
          title="Wallets"
          icon="wallet"
          onPress={toWallets}
          subtitle="Main"
        />
        <SettingsButton
          title="Preferences"
          icon="settings"
          onPress={toPreferences}
          subtitle="Currency, Language, Theme"
        />
        {/* <SettingsButton title="Networks" icon="lock" onPress={toNetworks} /> */}
        <SettingsButton
          title="Address Book"
          icon="people"
          onPress={toContacts}
        />
        <SettingsButton title="About Us" icon="question" onPress={toAbout} />
        <SettingsButton title="Logout" icon="logout" onPress={logout} />
        <SettingsButton
          title="Delete All Wallets"
          icon="minus"
          titleColor={colors.error}
          onPress={deleteAll}
        />
      </View>

      <DefaultModal
        mode="warning"
        title="Logout?"
        message="Exiting this logon session does not affect your keys."
        visible={modalVisible}
        onPress={() => {
          signOut();
        }}
        onClose={() => setModalVisible(!modalVisible)}
      />

      <DefaultModal
        mode="danger"
        title="Delete All?"
        message="This action will not be possible to restore, please consider carefully before doing it"
        visible={deleteVisible}
        onPress={() => {
          removePhrase();
          router.push("/welcome");
        }}
        onClose={() => setDeleteVisible(!deleteVisible)}
      />
    </ApplicationLayout>
  );
};

const styles = StyleSheet.create({
  settingsContainer: {
    display: "flex",
    flex: 1,
    alignItems: "center",
    alignSelf: "stretch",
    marginHorizontal: Margins.mainScreen,
  },
});

export default Settings;
