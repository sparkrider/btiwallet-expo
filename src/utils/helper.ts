import { Platform } from "react-native";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { checkIncomeDataBBA } from "libraries/chains/bba";
import { INCOME_TYPE } from "libraries/types";
import { checkIncomeDataETH } from "libraries/chains/evm";
import numeral from "numeral";

/**
 * @deprecated
 * @param num
 * @param sym
 * @returns
 */
export function coinFormat(num: number, sym: string = "BBA") {
  const toFixed2 = numeral(num).format("0.00a") + ` ${sym}`;
  const toFixed3 = numeral(num).format("0.000a") + ` ${sym}`;
  const toFixed4 = numeral(num).format("0.0000a") + ` ${sym}`;

  if (num < 0.001) {
    return toFixed4;
  }
  if (num < 0.01) {
    return toFixed3;
  }
  return toFixed2;
}

export function formatCrypto(num: number, sym: string): string {
  const formattedNum: string = numeral(num).format("0.00a").toUpperCase();
  return `${formattedNum} ${sym}`;
}

export function formatMoney({
  locale = "en-US",
  currency,
  value,
}: {
  locale?: Intl.LocalesArgument;
  currency: string;
  value: number;
}): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
  }).format(value);
}

export async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("Failed to get push token for push notification!");
      return;
    }
    token = await Notifications.getExpoPushTokenAsync({
      projectId: Constants.expoConfig!.extra!.eas.projectId,
    });
  } else {
    alert("Must use physical device for Push Notifications");
  }

  return token?.data;
}

export const getChainLogo = (chain: string) => {
  switch (chain) {
    case "bba":
      return require("../../assets/images/chain/BBA.png");
    case "bba_testnet":
      return require("../../assets/images/chain/BBA-testnet.png");
    case "eth":
      return require("../../assets/images/chain/ETH.png");
    case "goerli":
      return require("../../assets/images/chain/ETH-goerli.png");
    case "bsc":
      return require("../../assets/images/chain/BNB.png");
    case "bsc_testnet":
      return require("../../assets/images/chain/BNB-testnet.png");
    default:
      throw new Error("Unsupported network");
  }
};

export const verifyAddress = (chain: string, data: string) => {
  let incomeType: INCOME_TYPE;
  switch (chain) {
    case "bba":
      incomeType = checkIncomeDataBBA(data);
      return incomeType == INCOME_TYPE.PUBLIC_KEY;
    // file deepcode ignore DuplicateCaseBody: <please specify a reason of ignoring this>
    case "bba_testnet":
      incomeType = checkIncomeDataBBA(data);
      return incomeType == INCOME_TYPE.PUBLIC_KEY;
    case "eth":
      incomeType = checkIncomeDataETH(data);
      return incomeType == INCOME_TYPE.PUBLIC_KEY;
    case "goerli":
      incomeType = checkIncomeDataETH(data);
      return incomeType == INCOME_TYPE.PUBLIC_KEY;
    case "bsc":
      incomeType = checkIncomeDataETH(data);
      return incomeType == INCOME_TYPE.PUBLIC_KEY;
    case "bsc_testnet":
      incomeType = checkIncomeDataETH(data);
      return incomeType == INCOME_TYPE.PUBLIC_KEY;
    default:
      throw new Error("Unsupported network");
  }
};
