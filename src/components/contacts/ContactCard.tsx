import React from "react";
import { Image } from "expo-image";
import { Dimensions, StyleSheet, TouchableOpacity } from "react-native";
import { IContact } from "libraries/types";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text } from "../Themed";
import { getChainLogo } from "@/utils/helper";
import useThemeColors from "@/hooks/useThemeColors";
import * as Clipboard from "expo-clipboard";
import { FontFamily } from "@/constants/Fonts";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type ContactCardProps = {
  contact: IContact;
};

const ContactCard = ({ contact }: ContactCardProps) => {
  const colors = useThemeColors();
  async function handleCopy() {
    await Clipboard.setStringAsync(contact.address);
  }
  return (
    <View style={[styles.contactCardContainer, styles.rowCenterAlign]}>
      <View style={[styles.contactInfoWithLogo, styles.rowCenterAlign]}>
        <Image
          style={[styles.chainLogo]}
          contentFit="cover"
          source={getChainLogo(contact.chain)}
        />
        <View style={styles.contactInfoContainer}>
          <View style={[styles.rowStretchAlign, styles.rowCenterAlign]}>
            <Text style={[styles.contactName, styles.leftAlignText]}>
              {contact.name}
            </Text>
          </View>
          <View style={[styles.rowStretchAlign, styles.rowCenterAlign]}>
            <Text
              style={[
                styles.contactAddress,
                styles.leftAlignText,
                {
                  color: colors.contactAddress,
                },
              ]}
            >
              {contact.address}
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        onPress={() => {
          handleCopy();
        }}
      >
        <MaterialCommunityIcons
          name="content-copy"
          size={windowWidth > 400 ? 24 : 20}
          color={colors.contactAddress}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  rowCenterAlign: {
    alignItems: "center",
    flexDirection: "row",
  },
  leftAlignText: {
    textAlign: "left",
    flex: 1,
  },
  chainLogo: {
    width: windowWidth > 400 ? 30 : 24,
    height: windowWidth > 400 ? 30 : 24,
  },
  contactName: {
    fontSize: windowWidth > 400 ? 20 : 16,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
  },
  rowStretchAlign: {
    alignSelf: "stretch",
    flexDirection: "row",
  },
  contactAddress: {
    fontSize: windowWidth > 400 ? 12 : 10,
    fontFamily: FontFamily.interRegular,
  },
  contactInfoContainer: {
    justifyContent: "center",
    marginLeft: windowWidth > 400 ? 10 : 8,
    flex: 1,
  },
  contactInfoWithLogo: {
    flex: 1,
  },
  contactCardContainer: {
    alignSelf: "stretch",
    flexDirection: "row",
  },
});

export default ContactCard;
