import * as React from "react";
import { StyleSheet, Dimensions, Modal, TouchableOpacity } from "react-native";
import { View, Text } from "../Themed";

import useThemeColors from "@/hooks/useThemeColors";
import { useConfig } from "@/hooks/useConfig";
import { ILanguage } from "@/types";
import Languages from "@/constants/Languages";
import LanguageCard from "../common/LanguageCard";
import SelectionModal from "../common/DefaultSelectionModal";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type LanguageSelectionModalProps = {
  show: boolean;
  showSelection?: boolean;
  onClose: () => void;
};

const LanguageSelectionModal = ({
  show,
  onClose,
  showSelection = true,
}: LanguageSelectionModalProps) => {
  const { language } = useConfig();
  const colors = useThemeColors();
  return (
    <SelectionModal
      title="Select Language"
      show={show}
      onClose={onClose}
      children={Languages.map((languageItem, index) => {
        return (
          <LanguageCard
            key={index}
            name={languageItem.name}
            code={languageItem.value}
            selected={languageItem.value === language && showSelection}
          />
        );
      })}
    />
  );
};

/* fonts */
export const FontFamily = {
  mainFontSize: "Inter-Medium",
  interBold: "Inter-Bold",
};
/* font sizes */
export const FontSize = {
  mainFontSize_size: 19,
  size_xl: 20,
};
/* Colors */
export const Color = {
  black: "#000",
};
/* Paddings */
export const Padding = {
  p_7xl: 26,
  p_3xs: 10,
  p_162xl: 181,
};
/* border radiuses */
export const Border = {
  br_12xl: 31,
};

const styles = StyleSheet.create({
  languagesFlexBox: {
    overflow: "hidden",
    flex: 1,
  },
  languages: {
    alignSelf: "stretch",
    borderRadius: 5,
    paddingHorizontal: 0,
    paddingVertical: 20,
    marginTop: 16,
  },
  languageSelectionPopup: {
    borderTopLeftRadius: Border.br_12xl,
    borderTopRightRadius: Border.br_12xl,
    shadowOffset: {
      width: 0,
      height: -6,
    },
    shadowRadius: 10.9,
    elevation: 10.9,
    shadowOpacity: 1,
    height: 830,
    alignItems: "center",
    paddingTop: 14,
    paddingBottom: 70,
    flex: 1,
  },
  selectlanguage: {
    width: "100%",
    flexDirection: "row",
    paddingTop: 94,
  },
  greenLineStroke: {
    flex: 1,
    maxHeight: "100%",
    width: 67,
  },
  line: {
    height: 4,
    alignItems: "center",
    paddingHorizontal: Padding.p_162xl,
    paddingVertical: 0,
  },
  yourAddress: {
    flex: 1,
    fontSize: FontSize.size_xl,
    letterSpacing: 0,
    lineHeight: 28,
    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
  },
  headerName: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Padding.p_3xs,
    marginTop: 16,
  },
  topGreenLine: {
    marginTop: 10,
    width: windowWidth * 0.25,
    height: StyleSheet.hairlineWidth * 4,
    ...StyleSheet.absoluteFillObject,

    flex: 1,
    left: windowWidth * 0.375,
    right: windowWidth * 0.375,
  },
});

export default LanguageSelectionModal;
