import React from "react";
import { Dimensions, StyleSheet, TouchableOpacity } from "react-native";
import { Border } from "@/constants/Border";
import { Padding } from "@/constants/Padding";
import { FontFamily, FontSize } from "@/constants/Fonts";
import useThemeColors from "@/hooks/useThemeColors";
import { View, Text } from "../Themed";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const windowWidth = Dimensions.get("window").width;

export type WalletButtonProps = {
  icon?: "arrow-down" | "arrow-up" | "qrcode-scan" | "contacts";
  name?: string;

  onPress?: () => void;
  disabled?: boolean;
};

const WalletButton = ({
  icon,
  name,

  onPress = () => {},
  disabled = false,
}: WalletButtonProps) => {
  const color = useThemeColors();

  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <View style={[styles.buttonWrapper]}>
        <View
          style={[
            styles.buttonContainer,
            styles.centeredRow,
            {
              backgroundColor: color.walletButton,
              borderColor: color.border,
            },
          ]}
        >
          <MaterialCommunityIcons
            name={icon}
            size={windowWidth * 0.07}
            color={color.fiat}
            style={{
              opacity: disabled ? 0.3 : 1,
            }}
          />
        </View>
        <View style={[styles.buttonTextContainer, styles.centeredRow]}>
          <Text
            style={[
              styles.buttonText,

              {
                color: color.fiat,
                opacity: disabled ? 0.3 : 1,
              },
            ]}
          >
            {name}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  centeredRow: {
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
  },

  buttonContainer: {
    borderRadius: windowWidth * 0.04,
    borderStyle: "solid",
    borderBottomWidth: windowWidth * 0.005,
    width: windowWidth * 0.14,
    height: windowWidth * 0.14,
  },
  buttonText: {
    flex: 1,
    fontSize: windowWidth * 0.035,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
    textAlign: "center",
  },
  buttonTextContainer: {
    alignSelf: "center",
    marginTop: windowWidth * 0.015,
  },
  buttonWrapper: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: windowWidth * 0.02,
    minWidth: windowWidth * 0.2,
  },
});

export default WalletButton;
