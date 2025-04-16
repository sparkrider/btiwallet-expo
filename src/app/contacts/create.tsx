import * as yup from "yup";
import * as React from "react";
import * as Crypto from "expo-crypto";
import { Formik } from "formik";
import { router } from "expo-router";
import { StyleSheet } from "react-native";
import SelectDropdown from "react-native-select-dropdown";

// Components
import Button from "../../components/Button";
import { TextInput } from "../../components/inputs";
import { Text, View } from "../../components/Themed";

// Contexts & Hooks
import { useContact } from "../../hooks/useContact";
import { useDeveloper } from "../../hooks/useDeveloper";

// Constants
import Networks from "../../constants/Chains";
import { IChain } from "../../../libraries/types";
import Colors from "../../constants/Colors";

import { useConfig } from "@/hooks/useConfig";
import NetworkSelectionModal from "@/components/modals/NetworkSelectionModal";
import useThemeColors from "@/hooks/useThemeColors";
import { verifyAddress } from "@/utils/helper";

interface IInputType {
  name: string;
  chain: string;
  address: string;
}

export default function ContactsCreateScreen() {
  const { addContact } = useContact();
  const { developer } = useDeveloper();
  const colors = useThemeColors();
  const [selectedChain, setSelectedChain] = React.useState<string>("bba");
  const [show, setShow] = React.useState<boolean>(false);
  const [listNets, setListNets] = React.useState<IChain[]>(
    !developer.isTestnet
      ? Networks.filter((n) => !n.isTestnet)
      : Networks.filter((n) => n.isTestnet)
  );

  const handleShow = () => {
    setShow(!show);
  };

  const validationSchema = yup.object().shape({
    name: yup.string().required("Name is required"),
    chain: yup.string().required("Chain is required"),
    address: yup
      .string()
      .required("Address is required")
      .test("valid", "Must be a valid address", (val) =>
        verifyAddress(selectedChain, val)
      ),
  });

  React.useEffect(() => {
    setListNets(
      !developer.isTestnet
        ? Networks.filter((n) => !n.isTestnet)
        : Networks.filter((n) => n.isTestnet)
    );
  }, [developer]);

  return (
    <Formik<IInputType>
      validationSchema={validationSchema}
      initialValues={{
        name: "",
        chain: "",
        address: "",
      }}
      onSubmit={(values) => {
        addContact({
          ...values,
          uuid: Crypto.randomUUID(),
        });
        router.back();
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
        <View style={[styles.container, styles.shadow]}>
          <NetworkSelectionModal
            show={show}
            showSelection={false}
            onClose={handleShow}
            onPress={(network) => {
              setFieldValue("chain", network.chain);
              setSelectedChain(network.chain);
            }}
          />

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Enter Name</Text>
            <TextInput
              value={values.name}
              error={touched.name && errors.name ? errors.name : ""}
              onChange={handleChange("name")}
              onBlur={handleBlur("name")}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Choose Network</Text>
            <Button
              title={
                listNets.find((n) => (n.chain = values.chain))?.name ||
                "Select network"
              }
              style={[
                styles.buttonStyle,
                {
                  borderColor: errors.chain ? "red" : "#04A300",
                  backgroundColor: colors.background,
                },
              ]}
              textStyle={{
                color: colors.text,
              }}
              onPress={handleShow}
            />

            {errors.chain && (
              <Text style={styles.inputError}>{errors.chain}</Text>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Enter Address</Text>
            <TextInput
              value={values.address}
              error={
                touched.address || touched.chain || errors.address
                  ? errors.address
                  : ""
              }
              onChange={handleChange("address")}
              onBlur={handleBlur("address")}
            />
          </View>

          <View style={styles.inputGroup}>
            <Button
              title="Create"
              style={styles.button}
              textStyle={styles.buttonText}
              onPress={() => handleSubmit()}
              disabled={!isValid}
            />
          </View>
        </View>
      )}
    </Formik>
  );
}

const styles = StyleSheet.create({
  shadow: {
    // iOS
    shadowColor: "#04A300",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    // Android
    elevation: 10,
  },
  container: {
    flex: 1,
  },
  inputGroup: {
    gap: 10,
    justifyContent: "center",
    backgroundColor: "transparent",
    marginHorizontal: 20,
    marginVertical: 15,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "bold",
  },
  button: {
    height: 62,
    backgroundColor: "#04A300",
  },
  buttonText: {
    textAlign: "center",
  },
  inputError: {
    color: "red",
    fontSize: 16,
    fontWeight: "400",
  },

  buttonStyle: {
    width: "100%",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
  },
});
