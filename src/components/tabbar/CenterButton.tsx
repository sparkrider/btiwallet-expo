import {
  GestureResponderEvent,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { View } from "../Themed";

interface ICenterButton {
  children: React.ReactNode;
  onPress?: (event: GestureResponderEvent) => void;
}

export default function CenterButton({ children, onPress }: ICenterButton) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={{
          width: 60,
          height: 60,
          borderRadius: 35,
          backgroundColor: "#04A300",
          justifyContent: "center",
          alignItems: "center",
          // marginBottom: 60,
          ...styles.shadow,
        }}
      >
        {children}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: "#04A300",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.35,
    shadowRadius: 3.5,
    elevation: 10,
  },
});
