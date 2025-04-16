import React from "react";
import { StyleSheet, Dimensions } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text } from "../Themed";
import useThemeColors from "@/hooks/useThemeColors";
import { useConfig } from "@/hooks/useConfig";
import { ILanguage } from "@/types";
import { FontFamily } from "@/constants/Fonts";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type LanguageCardType = {
  name: string;
  code: ILanguage;
  selected: boolean;
};

const LanguageCard = ({ name, code, selected }: LanguageCardType) => {
  const { toggleLanguage } = useConfig();

  const colors = useThemeColors();
  return (
    <View
      style={[
        styles.cardMainContainer,
        styles.cardContainer,
        {
          backgroundColor: colors.playground,
        },
      ]}
      onTouchEnd={() => {
        toggleLanguage(code);
      }}
    >
      <View
        style={[
          styles.cardIconContainer,
          styles.cardContainer,
          {
            backgroundColor: colors.playground,
          },
        ]}
      >
        <View
          style={[
            styles.cardNameContainer,
            styles.cardContainer,
            {
              backgroundColor: colors.playground,
            },
          ]}
        >
          <Text style={styles.cardTextStyle}>{name}</Text>
        </View>
      </View>
      {selected && (
        <MaterialCommunityIcons name="check" color={colors.button} size={24} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    alignItems: "center",
    flexDirection: "row",
  },
  cardIconStyle: {
    width: 30,
    height: 30,
  },
  cardTextStyle: {
    fontSize: 19,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
    textAlign: "left",
    flex: 1,
  },
  cardNameContainer: {
    marginLeft: windowWidth * 0.05,
    alignSelf: "stretch",
    flexDirection: "row",
  },
  cardIconContainer: {
    flex: 1,
  },

  cardMainContainer: {
    paddingHorizontal: windowWidth * 0.06,
    paddingVertical: 0,
    marginTop: windowHeight * 0.025,
    alignSelf: "stretch",
    flexDirection: "row",
  },
});

export default LanguageCard;
