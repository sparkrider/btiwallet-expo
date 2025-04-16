import { setChain, setToken } from "@/features/appSlice";
import { useAppDispatch } from "@/hooks";
import { FontAwesome } from "@expo/vector-icons";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { Stack } from "expo-router";
import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import * as Notifications from "expo-notifications";

// Contexts & Hooks
import { AccountProvider } from "@/contexts/account";
import { ContactProvider } from "@/contexts/contact";
import { DeveloperProvider } from "@/contexts/developer";
import { SessionProvider } from "@/contexts/session";

// Constants
import { useConfig } from "@/hooks/useConfig";
import { ConfigProvider } from "@/contexts/config";
import { sendDeviceInformations } from "@/api";
import { registerForPushNotificationsAsync } from "@/utils/helper";
import Header from "@/components/header/Header";
import { useStorage } from "@/hooks/useStorage";
import { IChain } from "libraries/types";

export const unstable_settings = {
  initialRouteName: "(application)",
};

// Catch any errors thrown by the Layout component.
export { ErrorBoundary } from "expo-router";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

// Setup Notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../../assets/fonts/SpaceMono-Regular.ttf"),
    "Inter-Regular": require("../../assets/fonts/Inter-Regular.ttf"),
    "Inter-Medium": require("../../assets/fonts/Inter-Medium.ttf"),
    "Inter-Bold": require("../../assets/fonts/Inter-Bold.ttf"),
    "IstokWeb-Regular": require("../../assets/fonts/IstokWeb-Regular.ttf"),
    "Inter-SemiBold": require("../../assets/fonts/Inter-SemiBold.ttf"),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <ConfigProvider>
        <RootLayoutNav />
      </ConfigProvider>
    </Provider>
  );
}

function RootLayoutNav() {
  const dispatch = useAppDispatch();
  const { colorScheme } = useConfig();
  const [[isLoading, chainStorage], setChainStorage] =
    useStorage<IChain>("chain");

  useEffect(() => {
    registerForPushNotificationsAsync()
      .then((token: string | undefined) => {
        if (token) {
          sendDeviceInformations(token);
          dispatch(setToken(token));
        }
      })
      .catch((error) => {
        console.log("Error while registering for push notifications: ", error);
      });
  }, []);

  React.useEffect(() => {
    if (chainStorage) {
      dispatch(setChain(chainStorage));
    }
  }, [chainStorage]);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <DeveloperProvider>
        <SessionProvider>
          <AccountProvider>
            <ContactProvider>
              <Stack>
                {/* Application */}
                <Stack.Screen
                  name="(application)"
                  options={{ headerShown: false }}
                />

                {/* Onboarding */}
                <Stack.Screen
                  name="(onboarding)/welcome"
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="(onboarding)/connect"
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="(onboarding)/import"
                  options={{
                    title: "Import from seed",
                    header: () => <Header title="Import from seed" />,
                  }}
                />
                <Stack.Screen
                  name="(onboarding)/create"
                  options={{
                    title: "Create a new wallet",
                    header: () => <Header title="Create a new wallet" />,
                  }}
                />
                <Stack.Screen
                  name="(onboarding)/remind"
                  options={{
                    title: "Secure your wallet",
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="(onboarding)/backup"
                  options={{
                    title: "Backup Your Phrase",
                    headerShown: false,
                  }}
                />

                <Stack.Screen
                  name="(onboarding)/verify"
                  options={{
                    title: "Verify Your Phrase",
                    header: () => <Header title="Verify Your Phrase" />,
                  }}
                />

                {/* Security */}
                <Stack.Screen
                  name="(security)/locked"
                  options={{
                    title: "Unlock your wallet",
                    headerShown: false,
                  }}
                />

                {/* Wallet */}
                <Stack.Screen
                  name="(wallet)/send"
                  options={{
                    title: "Send",
                    header: () => <Header title="Send" />,
                  }}
                />

                <Stack.Screen
                  name="(wallet)/confirm"
                  options={{
                    title: "Confirm Transaction",
                    header: () => <Header title="Confirm Transaction" />,
                  }}
                />
                <Stack.Screen
                  name="(wallet)/scan"
                  options={{
                    title: "Scan QR code",
                    header: () => <Header title="Scan QR Code" />,
                    presentation: "modal",
                  }}
                />
                <Stack.Screen
                  name="(wallet)/sweep"
                  options={{
                    title: "Sweep your funds",
                    header: () => <Header title="Sweep your funds" />,
                    presentation: "modal",
                  }}
                />
                <Stack.Screen
                  name="(wallet)/receive"
                  options={{
                    title: "Receive",
                    header: () => <Header title="Receive" />,
                    presentation: "modal",
                  }}
                />
                <Stack.Screen
                  name="(wallet)/asset"
                  options={{
                    title: "Asset",
                    headerShown: false,
                  }}
                />

                {/* Settings */}
                <Stack.Screen
                  name="(settings)/wallets"
                  options={{
                    header: () => <Header title="Wallets" />,
                  }}
                />
                <Stack.Screen
                  name="(settings)/preferences"
                  options={{
                    title: "Preferences",
                    header: () => <Header title="Preferences" />,
                  }}
                />

                <Stack.Screen
                  name="(settings)/security"
                  options={{
                    title: "Security",
                    header: () => <Header title="Security" />,
                  }}
                />

                <Stack.Screen
                  name="(settings)/contacts"
                  options={{
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="contacts/create"
                  options={{
                    title: "Create Contact",
                    header: () => <Header title="Create Contact" />,
                    // presentation: "modal",
                  }}
                />
                <Stack.Screen
                  name="contacts/[uuid]"
                  options={{
                    title: "Contact Detail",
                    header: () => <Header title="Contact Detail" />,
                    // presentation: "modal",
                  }}
                />
                <Stack.Screen
                  name="(settings)/networks"
                  options={{
                    title: "Developer Mode",
                    header: () => <Header title="Networks" />,
                  }}
                />
                <Stack.Screen
                  name="(settings)/abouts"
                  options={{
                    title: "About Us",
                    header: () => <Header title="About Us" />,
                  }}
                />
              </Stack>
            </ContactProvider>
          </AccountProvider>
        </SessionProvider>
      </DeveloperProvider>
    </ThemeProvider>
  );
}
