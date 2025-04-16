import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Components
import { View } from "../../components/Themed";

export default function ContactsDetailScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={[styles.container, styles.shadow]}></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  shadow: {
    // iOS
    shadowColor: "#04A300",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    // Android
    elevation: 10,
  },
  screen: {
    flex: 1,
    backgroundColor: "#F9F9F9",
  },
  container: {
    flex: 1,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
});
