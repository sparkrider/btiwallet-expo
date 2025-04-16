import * as React from "react";
import { StyleSheet } from "react-native";
import { View } from "../Themed";
import AppLogo from "../common/AppLogo";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface IOnboardingLayout {
  children: React.ReactNode;
}

export default function OnboardingLayout(props: IOnboardingLayout) {
  const insets = useSafeAreaInsets();
  const { children } = props;

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: insets.top,
        },
      ]}
    >
      <View style={[styles.container]}>
        <View style={styles.headerBox}>
          <AppLogo />
        </View>

        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  headerBox: {
    margin: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
});
