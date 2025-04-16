import * as React from "react";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Dimensions, StyleSheet } from "react-native";

// Components
import { View } from "../../components/Themed";

// Contexts & Hooks
import ContactList from "@/components/contacts/ContactList";
import Header from "@/components/header/Header";
import useThemeColors from "@/hooks/useThemeColors";
import { Link } from "expo-router";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const truncate = (input: string, length: number = 24) =>
  input?.length > length ? `${input.substring(0, length - 1)}...` : input;

export default function SettingsContactsScreen() {
  const colors = useThemeColors();

  return (
    <View style={styles.contactsWrapper}>
      <Header
        title="Address Book"
        rightIcon={
          <Link href="/contacts/create" asChild>
            <MaterialCommunityIcons
              name="plus"
              size={windowWidth < 400 ? 24 : 28}
              color={colors.text}
            />
          </Link>
        }
      />
      <ContactList />
    </View>
  );
}

const styles = StyleSheet.create({
  contactsWrapper: {
    flex: 1,
  },
});
