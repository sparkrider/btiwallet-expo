import * as React from "react";
import { FontAwesome5 } from "@expo/vector-icons";
import {
  GestureResponderEvent,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Text, View } from "../Themed";
import Colors from "../../constants/Colors";
import { useConfig } from "@/hooks/useConfig";

interface IPreferenceButton {
  title: string;
  isDanger?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPress?: (event: GestureResponderEvent) => void;
}

export default function PreferenceButton(props: IPreferenceButton) {
  const { title, isDanger, leftIcon, rightIcon, onPress } = props;

  const { colorScheme } = useConfig();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        styles.shadow,
        {
          backgroundColor: Colors[colorScheme ?? "light"].playground,
        },
        isDanger && { backgroundColor: "#F33131" },
      ]}
      onPress={onPress}
    >
      {leftIcon}

      <Text
        style={[
          styles.titleCenter,
          isDanger && { color: "#FFFFFF", fontWeight: "bold" },
        ]}
      >
        {title}
      </Text>
      <View style={styles.iconRight}>
        {rightIcon ? rightIcon : <FontAwesome5 name="angle-right" size={24} />}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  shadow: {
    // iOS
    shadowColor: "#04A300",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    // Android
    elevation: 10,
  },
  container: {
    gap: 10,
    height: 66,
    marginVertical: 10,
    alignItems: "center",
    borderRadius: 15,
    flexDirection: "row",
    paddingHorizontal: 15,
  },
  titleCenter: {
    fontSize: 16,
    fontStyle: "normal",
    fontWeight: "500",
  },
  iconRight: {
    width: 30,
    height: 30,
    backgroundColor: "transparent",
    justifyContent: "center",
    borderRadius: 15,
    alignItems: "center",
    position: "absolute",
    right: 5,
  },
});
