import React from "react";
import { Image } from "expo-image";
import { StyleSheet, Dimensions } from "react-native";
import { IChain } from "libraries/types";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text } from "../Themed";
import useThemeColors from "@/hooks/useThemeColors";
import { FontFamily } from "@/constants/Fonts";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type NetworkCardType = {
  network: IChain;
  selected: boolean;
  onPress: () => void;
};

const NetworkCard = ({ network, selected, onPress }: NetworkCardType) => {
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
      onTouchEnd={onPress}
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
        <Image
          style={styles.cardIconStyle}
          contentFit="cover"
          source={network.logo}
        />
        <View
          style={[
            styles.cardNameContainer,
            styles.cardContainer,
            {
              backgroundColor: colors.playground,
            },
          ]}
        >
          <Text style={styles.cardTextStyle}>{network.name}</Text>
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

export default NetworkCard;
