import * as React from "react";
import { Dimensions, ScrollView, StyleSheet, TextInput } from "react-native";

import ContactCard from "./ContactCard";
import { View, Text } from "../Themed";
import SearchBar from "../common/SearchBar";
import { useContact } from "@/hooks/useContact";
import LoadingText from "../common/LoadingText";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import useThemeColors from "@/hooks/useThemeColors";
import { isEmptyArray } from "formik";
import DoubleBorderedScrollView from "../common/DoubleBorderedScrollView";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const ContactList = () => {
  const colors = useThemeColors();
  const { contacts, isLoading } = useContact();
  return (
    <View style={[styles.contactListWrapper, styles.searchBarContainer]}>
      <SearchBar
        placeholder="Search for a address"
        value="string"
        onChangeText={() => {}}
      />
      <DoubleBorderedScrollView>
        {isLoading && (
          <LoadingText
            icon={
              <MaterialCommunityIcons
                name="account-search"
                size={60}
                color={colors.fiat}
              />
            }
            loading="Addresses will appear here"
          />
        )}
        {!isLoading && !isEmptyArray(contacts) && (
          <View style={[styles.addresses, styles.searchBarContainer]}>
            {contacts?.map((contact) => {
              return <ContactCard contact={contact} key={contact.uuid} />;
            })}

            {/* <AddressFormContainer /> */}
          </View>
        )}
        {!isLoading && isEmptyArray(contacts) && (
          <View style={styles.notFound}>
            <LoadingText
              icon={
                <MaterialCommunityIcons
                  name="account"
                  size={60}
                  color={colors.fiat}
                />
              }
              loading="No address found"
            />
          </View>
        )}
      </DoubleBorderedScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  contactsScrollView: { flex: 1, width: "100%" },
  searchBarContainer: {
    alignItems: "flex-start",
    overflow: "hidden",
  },
  addresses: {
    alignItems: "flex-start",
    justifyContent: "flex-start",
    alignSelf: "stretch",
    paddingVertical: 20,
    marginVertical: 24,
    bottom: 0,
    flex: 1,
    gap: 10,
  },
  contactsContainer: {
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
  contactListWrapper: {
    flex: 1,
    width: "100%",
    paddingHorizontal: windowHeight > 800 ? 26 : 24,
    paddingVertical: windowHeight > 800 ? 47 : 45,
  },
  notFound: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "stretch",
  },
});

export default ContactList;
