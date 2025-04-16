import * as yup from "yup";
import * as React from "react";
import { Formik } from "formik";
import { useLocalSearchParams, useRouter } from "expo-router";
import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Image } from "expo-image";

// Components
import AddressInput from "../../components/inputs/AddressInput";
import Button from "../../components/Button";
import ScanQR from "../../components/ScanQR";
import { TextInput } from "../../components/inputs";
import { Text, View } from "../../components/Themed";

// Contexts & Hooks
import { useAccount } from "../../hooks/useAccount";
import { IAsset } from "libraries/types";
import { formatCrypto, formatMoney } from "@/utils/helper";
import useThemeColors from "@/hooks/useThemeColors";
import { tokenLogo } from "@/constants/Logos";
import { Native, Token } from "libraries/asset";

export default function WalletSendScreen() {
  const colors = useThemeColors();

  const router = useRouter();
  const { address, assetIndex = "-1" } = useLocalSearchParams();
  // console.log("assetIndex", assetIndex);
  const { isReady, account, network, walletBalances, balancesLoaded, error } =
    useAccount();
  const [asset, setAsset] = React.useState<IAsset>({} as IAsset);

  const [enableScan, setEnableScan] = React.useState(false);
  const [balance, setBalance] = React.useState<number>(0);

  if (balancesLoaded && error.balances) {
    router.back();
  }

  React.useEffect(() => {
    if (isReady) {
      if (account) {
        let selectedAsset =
          assetIndex === "-1"
            ? Native(walletBalances.native, network, account)
            : Token(walletBalances.erc20[Number(assetIndex)], network, account);
        setAsset(selectedAsset);
        setBalance(Number(selectedAsset.balanceFormatted || 0));
      }
    }
  }, [isReady, account]);

  return (
    <Formik
      validationSchema={yup.object().shape({
        address: yup
          .string()
          .required("Address is required")
          .test("valid", "Must be a valid address", (val) =>
            account?.validateAddress(val.toString())
          ),
        value: yup
          .number()
          .required("Value is required")
          .moreThan(0, "Must be greater than 0")
          .max(balance, "Your balance is insufficient"),
      })}
      initialValues={{
        address: address?.toString(),
        value: "",
        assetIndex,
      }}
      onSubmit={(values) => {
        router.push({ pathname: "/confirm", params: { ...values } });
      }}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        setFieldValue,
        values,
        errors,
        touched,
        isValid,
      }) => (
        <View style={{ flex: 1 }}>
          {enableScan ? (
            <ScanQR
              onDetected={(detected: string) => {
                const addr = detected.trim();
                setFieldValue("address", addr);
                setEnableScan(false);
              }}
            />
          ) : (
            <SafeAreaView>
              <View style={[styles.sendAssetWrapper]}>
                <KeyboardAvoidingView
                  behavior={Platform.OS === "ios" ? "padding" : "height"}
                  style={styles.keyboardAvoidingView}
                >
                  <View style={[styles.sendAssetContainer]}>
                    <View style={styles.header}>
                      <View
                        style={[
                          styles.tokenNameContainer,
                          styles.nameContainer,
                        ]}
                      >
                        <Text style={[styles.headerText]}>
                          Send {asset.symbol || ""}
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.logoWrapper, styles.nameContainer]}>
                      <Image
                        style={[
                          styles.logoIcon,
                          {
                            backgroundColor: colors.playground,
                            borderRadius: 40,
                          },
                        ]}
                        contentFit="cover"
                        source={asset.logoURI || tokenLogo}
                      />
                    </View>
                    <View style={[styles.inputContainer]}>
                      <View style={[styles.addressContainer]}>
                        <View
                          style={[styles.inputOptional, styles.nameContainer]}
                        >
                          <Text style={styles.inputLabelText}>
                            Address or Domain name
                          </Text>
                        </View>
                        <AddressInput
                          value={values.address}
                          error={
                            touched.address && errors.address
                              ? errors.address
                              : ""
                          }
                          rightIcon={"qrcode-scan"}
                          onPressRight={() => setEnableScan(true)}
                          onChange={handleChange("address")}
                          onBlur={handleBlur("address")}
                        />
                      </View>
                      <View style={[styles.amountContainer]}>
                        <View
                          style={[styles.inputOptional, styles.nameContainer]}
                        >
                          <Text style={styles.inputLabelText}>Amount</Text>
                        </View>
                        <TextInput
                          value={values.value}
                          error={
                            touched.value && errors.value ? errors.value : ""
                          }
                          onChange={handleChange("value")}
                          onBlur={handleBlur("value")}
                        />
                        <View style={styles.balanceContainer}>
                          <View
                            style={[
                              styles.usdAmountContainer,
                              styles.nameContainer,
                            ]}
                          >
                            <Image
                              style={styles.equalSymbolIconWrapper}
                              contentFit="cover"
                              // source={require("../assets/equal-symbol.png")}
                              source={null}
                            />
                            <View
                              style={[
                                styles.usdAmountContainer,
                                styles.nameContainer,
                              ]}
                            >
                              <Text style={styles.inputLabelText}>
                                {formatMoney({
                                  value: asset.fiat,
                                  currency: "USD",
                                })}
                              </Text>
                            </View>
                          </View>
                          <View
                            style={[
                              styles.availbleAssetContainer,
                              styles.assetContainer,
                            ]}
                          >
                            <Text style={styles.availableEthText}>
                              Available{" "}
                              {formatCrypto(
                                Number(balance),
                                asset.symbol || ""
                              )}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>

                    <Button
                      title="Next"
                      style={[styles.button, styles.nameContainer]}
                      textStyle={[styles.nextContainer, styles.nextText]}
                      onPress={() => handleSubmit()}
                      disabled={!isValid}
                    />
                  </View>
                </KeyboardAvoidingView>
              </View>
            </SafeAreaView>
          )}
        </View>
      )}
    </Formik>
  );
}

export const FontSize = {
  size_base: 16,
  size_3xs: 10,
  size_lg: 18,
  size_sm: 14,
  size_xs: 12,
  size_5xl: 24,
  size_9xl: 28,
};
/* Colors */
export const Color = {
  colorWhite: "#fff",
  colorBlack: "#000",
  colorGray_100: "#918a8a",
  colorGray_200: "#1e1e1e",
  colorLimegreen: "#02ab08",
};
/* Paddings */
export const Padding = {
  p_lg: 18,
  p_4xs: 9,
  p_12xl: 31,
  p_mini: 15,
  p_3xs: 10,
  p_base: 16,
};
/* border radiuses */
export const Border = {
  br_5xs: 8,
  br_17xl: 36,
};

const styles = StyleSheet.create({
  sendAssetWrapper: {
    width: "100%",
    height: "100%",
    paddingHorizontal: 18,
    alignItems: "center",
    paddingVertical: 9,
    overflow: "hidden",
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  sendAssetContainer: {
    paddingHorizontal: 0,
    paddingVertical: Padding.p_12xl,
    flex: 1,
    alignSelf: "stretch",
    alignItems: "center",
  },

  header: {
    justifyContent: "center",
    alignSelf: "stretch",
    alignItems: "center",
  },
  tokenNameContainer: {
    zIndex: 0,
    justifyContent: "center",
    alignSelf: "stretch",
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  headerText: {
    textAlign: "center",
    flex: 1,
    fontSize: 18,
    fontWeight: "500",
  },

  logoWrapper: {
    width: 79,
    height: 79,
    marginTop: 18,
  },

  logoIcon: {
    maxWidth: "100%",
    maxHeight: "100%",
    width: "100%",
    flex: 1,
    alignSelf: "stretch",
    overflow: "hidden",
  },

  inputContainer: {
    marginTop: 18,
    flex: 1,
    alignSelf: "stretch",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  addressContainer: {
    alignSelf: "stretch",
  },

  inputOptional: {
    alignSelf: "stretch",
  },

  inputLabelText: {
    textAlign: "left",
    fontSize: 12,
    fontWeight: "500",
    flex: 1,
  },

  amountContainer: {
    marginTop: 18,
    alignSelf: "stretch",
  },

  balanceContainer: {
    marginTop: 5,
    flexDirection: "row",
    justifyContent: "center",
    alignSelf: "stretch",
    alignItems: "center",
  },

  usdAmountContainer: {
    justifyContent: "center",
    flex: 1,
  },

  equalSymbolIconWrapper: {
    width: 10,
    height: 6,
  },

  availableEthText: {
    textAlign: "right",
    fontSize: 12,
    fontWeight: "500",
    flex: 1,
  },

  availbleAssetContainer: {
    marginLeft: -1,
    flexDirection: "row",
    alignItems: "center",
  },

  assetContainer: {
    justifyContent: "flex-end",
    flex: 1,
  },

  nextContainer: {
    textAlign: "center",
    flex: 1,
  },

  nextText: {
    fontSize: 14,
    fontWeight: "700",
  },
  button: {
    borderRadius: 36,
    backgroundColor: "#02ab08",
    shadowColor: "rgba(0, 0, 0, 0.4)",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 8.3,
    elevation: 8.3,
    shadowOpacity: 1,
    width: 211,
    justifyContent: "space-between",
    paddingHorizontal: 15,
    marginTop: 18,
    paddingVertical: 9,
    overflow: "hidden",
  },
});

// const styles = StyleSheet.create({
//   shadow: {
//     // iOS
//     shadowColor: "#04A300",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 10,
//     // Android
//     elevation: 10,
//   },
//   screen: {
//     flex: 1,
//     // backgroundColor: "#F9F9F9",
//   },
//   container: {
//     top: 10,
//     flex: 1,
//     borderTopLeftRadius: 40,
//     borderTopRightRadius: 40,
//     // backgroundColor: "#FFF",
//   },
//   inputGroup: {
//     gap: 10,
//     justifyContent: "center",
//     backgroundColor: "transparent",
//     marginHorizontal: 20,
//     marginVertical: 15,
//   },
//   inputLabel: {
//     // color: "#454E62",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   button: {
//     height: 62,
//     backgroundColor: "#04A300",
//   },
//   buttonText: {
//     color: "#F9F9F9",
//     textAlign: "center",
//   },
// });
