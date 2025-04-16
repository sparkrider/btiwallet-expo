import * as React from "react";
import { Redirect, Tabs } from "expo-router";
import { StyleSheet, TouchableOpacity } from "react-native";
import {
  Feather,
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

// Components
import Colors from "../../constants/Colors";
import CenterButton from "../../components/tabbar/CenterButton";
import { Text, View } from "../../components/Themed";

// Contexts & Hooks
import { useSession } from "../../hooks/useSession";
import { useConfig } from "@/hooks/useConfig";
import Header from "@/components/header/Header";
import NavBarButton from "@/components/navbar/NavBarButton";
import { useAccount } from "@/hooks/useAccount";
import { Image } from "expo-image";
import useThemeColors from "@/hooks/useThemeColors";
import NetworkSelectionModal from "@/components/modals/NetworkSelectionModal";

export default function ApplicationLayout() {
  const { colorScheme } = useConfig();
  const [show, setShow] = React.useState<boolean>(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const { eWallets, isLocked, isLoading } = useSession();
  const { network } = useAccount();
  const colors = useThemeColors();

  // You can keep the splash screen open, or render a loading screen like we do here.
  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  // Only require authentication within the (app) group's layout as users
  // need to be able to access the (auth) group and sign in again.
  if (!eWallets) {
    // On web, static rendering will stop here as the user is not authenticated
    // in the headless Node process that the pages are rendered in.
    return <Redirect href="/welcome" />;
  }

  if (isLocked) {
    return <Redirect href="/locked" />;
  }

  return (
    <View style={styles.main}>
      <NetworkSelectionModal show={show} onClose={handleClose} />
      <Tabs
        screenOptions={{
          tabBarShowLabel: false,
          headerShadowVisible: false,
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          tabBarStyle: [
            styles.navigationBar,
            {
              backgroundColor: Colors[colorScheme ?? "light"].background,
            },
          ],

          header: (props) => (
            <Header
              leftIcon={
                <Image
                  contentFit="cover"
                  source={network.logo}
                  style={{
                    width: 24,
                    height: 24,
                  }}
                />
              }
              rightIcon={
                <Feather name="bell" size={24} color={colors.navBarIcon} />
              }
              onPressLeft={handleShow}
              title={network.name}
            />
          ),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ color }) => (
              <NavBarButton
                homeIcon="home"
                home="Home"
                buttonStyle={{ width: 45, height: 39 }}
                iconStyle={{ width: 16, height: 18 }}
                textStyle={{}}
              />
            ),
            tabBarButton: (props) => <TouchableOpacity {...props} />,
          }}
        />
        <Tabs.Screen
          name="history"
          options={{
            tabBarIcon: () => (
              <NavBarButton
                homeIcon="back-in-time"
                home="History"
                buttonStyle={{ width: 45, height: 39 }}
                iconStyle={{ width: 16, height: 18 }}
                textStyle={{}}
              />
            ),
            tabBarButton: (props) => <TouchableOpacity {...props} />,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            tabBarIcon: ({ color }) => (
              <NavBarButton
                homeIcon="cog"
                home="Settings"
                buttonStyle={{ width: 45, height: 39 }}
                iconStyle={{ width: 16, height: 18 }}
                textStyle={{}}
              />
            ),
            tabBarButton: (props) => <TouchableOpacity {...props} />,
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    width: "100%",
    height: "100%",
  },
  navigationBar: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
