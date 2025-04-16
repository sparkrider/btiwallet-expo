import * as React from "react";
import {
  Dimensions,
  ScrollView,
  ScrollViewProps,
  StyleSheet,
} from "react-native";

import { View } from "../Themed";

import useThemeColors from "@/hooks/useThemeColors";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const DoubleBorderedScrollView = (props: ScrollViewProps) => {
  const { children, style, refreshControl } = props;
  const colors = useThemeColors();
  return (
    <View style={[styles.main]}>
      <View
        style={[
          styles.container,
          {
            borderColor: colors.border,
          },
          style,
        ]}
      >
        <ScrollView
          style={[styles.scrollView, style]}
          refreshControl={refreshControl}
        >
          {children}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    display: "flex",
    flex: 1,
    width: "100%",
  },

  scrollView: { flex: 1, width: "100%" },

  container: {
    alignItems: "flex-start",
    justifyContent: "flex-start",
    alignSelf: "stretch",
    borderRadius: 5,
    borderStyle: "solid",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginVertical: windowHeight > 800 ? 24 : 22,
    flex: 1,
  },
});

export default DoubleBorderedScrollView;
