import React from "react";
import { Text, View } from "../Themed";
import { StyleSheet } from "react-native";
import useThemeColors from "@/hooks/useThemeColors";

export type ErrorTextType = {
  error: string;
};

const ErrorText = ({ error }: ErrorTextType) => {
  const colors = useThemeColors();
  return (
    <View style={styles.errorTextContainer}>
      <Text
        style={[
          styles.errorTextContainer,
          {
            color: colors.colorRed,
          },
        ]}
      >
        {error}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  errorTextContainer: {
    marginVertical: 10,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default ErrorText;
