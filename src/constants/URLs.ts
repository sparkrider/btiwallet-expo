import Constants from "expo-constants";

export const apiUrl =
  Constants.expoConfig?.extra?.EXPO_PUBLIC_API_URL ||
  "https://api.wallet.btigroup.ee";

export const moralisApiKeys =
  Constants.expoConfig?.extra?.EXPO_PUBLIC_MORALIS_API_KEY || "";
