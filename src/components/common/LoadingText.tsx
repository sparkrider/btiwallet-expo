import React from "react";
import { Text, View } from "../Themed";
import { StyleSheet } from "react-native";
import useThemeColors from "@/hooks/useThemeColors";
import { FontSize } from "@/constants/Fonts";

export type LoadingTextType = {
  icon: React.JSX.Element;
  loading: string;
};

const LoadingText = ({ icon, loading }: LoadingTextType) => {
  const colors = useThemeColors();
  return (
    <View style={styles.loadingTextContainer}>
      {icon}
      <Text
        style={[
          styles.loadingText,
          {
            color: colors.fiat,
          },
        ]}
      >
        {loading}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  loadingTextContainer: {
    marginVertical: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: FontSize.size_base,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default LoadingText;
