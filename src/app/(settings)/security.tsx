import * as React from "react";
import { Image } from "expo-image";
import { StyleSheet, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const Wallets = () => {
  return (
    <View style={[styles.wallets, styles.iconLayout]}>
      <View style={[styles.walletList, styles.headerSpaceBlock]}>
        <View style={[styles.wallet1, styles.walletFlexBox]}>
          <View style={[styles.walletNameIcon, styles.walletFlexBox]}>
            <MaterialCommunityIcons name="wallet" size={24} />

            <View style={styles.nameWalletType}>
              <View style={[styles.wallet1, styles.walletFlexBox]}>
                <Text style={[styles.name1, styles.name1FlexBox]}>Main</Text>
              </View>
              <View style={[styles.wallet1, styles.walletFlexBox]}>
                <Text style={[styles.type1, styles.name1FlexBox]}>
                  Multi-Coin Wallet
                </Text>
              </View>
            </View>
          </View>
          <Pressable style={[styles.moreVertical, styles.walletIconLayout]}>
            <MaterialCommunityIcons name="information" size={24} />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

/* fonts */
export const FontFamily = {
  mainFontSize: "Inter-Medium",
  subFontSize: "Inter-Regular",
  interBold: "Inter-Bold",
  openSansRegular: "OpenSans-Regular",
  openSansBold: "OpenSans-Bold",
};
/* font sizes */
export const FontSize = {
  mainFontSize_size: 19,
  subFontSize_size: 12,
  size_xl: 20,
  size_base: 16,
  smallFonts_size: 11,
  size_sm: 14,
};
/* Colors */
export const Color = {
  colorWhite: "#fff",
  mainGreen: "#00ff00",
  red: "#f42929",
  colorRed_100: "rgba(244, 41, 41, 0.3)",
  black: "#000",
  grayL: "#3a3a3a",
  colorLimegreen_100: "#63cf53",
  buttonColor: "#17b500",
  lightGrayL: "#e9e9e9",
  colorDarkgray: "#b3b3b3",
  colorGray_100: "#2a2a2a",
  fillColorsLightSecondary: "rgba(120, 120, 128, 0.16)",
};
/* Paddings */
export const Padding = {
  p_28xl: 47,
  p_3xs: 10,
  p_7xl: 26,
  p_sm: 14,
  p_10xs: 3,
  p_2xl: 21,
  p_162xl: 181,
  p_34xl: 53,
  p_mid: 17,
  p_9xl: 28,
  p_197xl: 216,
  p_12xl: 31,
  p_base: 16,
  p_4xs: 9,
  p_12xs_6: 1,
  p_sm_5: 14,
  p_xl: 20,
  p_4xl: 23,
};
/* border radiuses */
export const Border = {
  br_8xs: 5,
  br_10xs: 3,
  br_12xl: 31,
  br_sm: 14,
  br_3xl: 22,
  br_24xl: 43,
  br_5xs: 8,
  br_7xs: 6,
  br_4xl: 23,
  br_3xs: 10,
  br_4xs: 9,
  br_44xl_5: 64,
};

const styles = StyleSheet.create({
  iconLayout: {
    width: "100%",
    overflow: "hidden",
  },
  headerSpaceBlock: {
    paddingHorizontal: Padding.p_7xl,
    alignSelf: "stretch",
  },
  walletFlexBox: {
    alignItems: "center",
    flexDirection: "row",
  },
  walletIconLayout: {
    width: 24,
    height: 24,
  },
  name1FlexBox: {
    textAlign: "left",
    letterSpacing: 0,
    flex: 1,
  },
  icon: {
    height: "100%",
    overflow: "hidden",
  },
  arrowArrowLeftLg: {
    width: 25,
    height: 24,
  },
  name: {
    fontSize: FontSize.size_xl,
    lineHeight: 28,
    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
    color: Color.black,
    letterSpacing: 0,
    flex: 1,
  },
  pageName: {
    justifyContent: "center",
    flex: 1,
  },
  header: {
    paddingVertical: 0,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  walletIcon: {
    overflow: "hidden",
  },
  name1: {
    fontSize: FontSize.mainFontSize_size,
    lineHeight: 27,
    fontWeight: "500",
    fontFamily: FontFamily.mainFontSize,
    color: Color.black,
  },
  wallet1: {
    alignSelf: "stretch",
    flexDirection: "row",
  },
  type1: {
    fontSize: FontSize.subFontSize_size,
    lineHeight: 17,
    fontFamily: FontFamily.subFontSize,
    color: Color.grayL,
  },
  nameWalletType: {
    marginLeft: 15,
    justifyContent: "center",
    flex: 1,
  },
  walletNameIcon: {
    flex: 1,
  },
  moreVertical: {
    marginLeft: 10,
  },
  walletList: {
    borderStyle: "solid",
    borderColor: Color.buttonColor,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    height: 785,
    paddingVertical: Padding.p_3xs,
    marginTop: 19,
  },
  wallets: {
    backgroundColor: Color.colorWhite,
    paddingHorizontal: 0,
    paddingVertical: Padding.p_28xl,
    overflow: "hidden",
    flex: 1,
  },
});

export default Wallets;
