import Constants from "expo-constants";

export const moralisApiKey =
  Constants.expoConfig?.extra?.EXPO_PUBLIC_MORALIS_API_KEY || "";
