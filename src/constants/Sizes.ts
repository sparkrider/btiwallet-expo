import { Dimensions } from "react-native";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export const Paddings = {
  subSettingScreens: windowWidth * 0.04,
};

export const Margins = {
  mainScreen: windowWidth > 800 ? 20 : 15,
};

export const Borders = {};

export const FontSizes = {};

export const IconSizes = {};
