import * as React from "react";
import { Formik } from "formik";
import * as yup from "yup";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import BouncyCheckbox from "react-native-bouncy-checkbox";
import SelectDropdown from "react-native-select-dropdown";

// Components
import Button from "../../components/Button";
import { Text, View } from "../../components/Themed";
import { PasswordInput } from "../../components/inputs";

// Contexts & Hooks
import { useToggleVisibility } from "../../hooks/useToggleVisibility";
import Colors from "../../constants/Colors";
import { useConfig } from "@/hooks/useConfig";
import LengthSelectionModal from "@/components/modals/LengthSelectionModal";
import useThemeColors from "@/hooks/useThemeColors";

interface IInputType {
  length: number;
  password: string;
  confirmPassword: string;
  accepted: boolean;
}

export const keyLengths = [
  { label: "12 words", value: 128 },
  { label: "15 words", value: 160 },
  { label: "18 words", value: 192 },
  { label: "21 words", value: 224 },
  { label: "24 words", value: 256 },
];

export default function CreateScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [show, setShow] = React.useState<boolean>(false);
  const { visibility, rightIcon, handleVisibility } = useToggleVisibility();

  const validationSchema = yup.object().shape({
    length: yup
      .number()
      .oneOf(
        [128, 160, 192, 224, 256],
        "The recovery phrase length must be selected"
      ),
    password: yup
      .string()
      .min(8, ({ min }) => `Password must be at least ${min} characters`)
      .required("Password is required"),
    confirmPassword: yup
      .string()
      .required("Confirm password is required")
      .test("passwords-match", "Passwords must match", function (value) {
        return this.parent.password === value;
      }),
    accepted: yup
      .boolean()
      .oneOf([true], "You must accept the Terms and Conditions"),
  });

  return (
    <Formik<IInputType>
      validationSchema={validationSchema}
      initialValues={{
        length: keyLengths[0].value,
        password: "",
        confirmPassword: "",
        accepted: false,
      }}
      onSubmit={({ length, password }) => {
        router.push({ pathname: "/remind", params: { length, password } });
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
        <ScrollView style={styles.container}>
          <LengthSelectionModal
            show={show}
            length={values.length}
            onPress={(length) => setFieldValue("length", length)}
            onClose={() => setShow(false)}
          />
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Enter password</Text>
            <PasswordInput
              value={values.password}
              error={touched.password && errors.password ? errors.password : ""}
              rightIcon={rightIcon}
              visibility={visibility}
              changeVisibility={handleVisibility}
              onChange={handleChange("password")}
              onBlur={handleBlur("password")}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Confirm password</Text>
            <PasswordInput
              value={values.confirmPassword}
              error={
                touched.confirmPassword && errors.confirmPassword
                  ? errors.confirmPassword
                  : ""
              }
              rightIcon={rightIcon}
              visibility={visibility}
              changeVisibility={handleVisibility}
              onChange={handleChange("confirmPassword")}
              onBlur={handleBlur("confirmPassword")}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Choose phrase length</Text>
            <Button
              title={
                keyLengths.find((k) => k.value === values.length)?.label ||
                "Select Length"
              }
              style={[
                styles.buttonStyle,
                {
                  borderColor: errors.length ? "red" : "#04A300",
                  backgroundColor: colors.background,
                },
              ]}
              textStyle={{
                color: colors.text,
              }}
              onPress={() => setShow(true)}
            />
            {/* <SelectDropdown
              data={keyLengths}
              buttonStyle={{
                width: "100%",
                borderRadius: 15,
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1,
                borderColor: errors.length ? "red" : "#04A300",
                backgroundColor: Colors[colorScheme ?? "light"].background,
              }}
              buttonTextStyle={{
                color: Colors[colorScheme ?? "light"].text,
                padding: 14,
                fontSize: 15,
                width: "90%",
              }}
              defaultValue={keyLengths[0]}
              onSelect={({ value }) => {
                setFieldValue("length", value);
              }}
              buttonTextAfterSelection={({ label }) => {
                return label;
              }}
              rowTextForSelection={({ label }) => {
                return label;
              }}
            /> */}
            {errors.length && (
              <Text style={styles.inputError}>{errors.length}</Text>
            )}
          </View>

          <View style={styles.inputGroup}>
            <BouncyCheckbox
              text={
                errors.accepted
                  ? errors.accepted
                  : "I understand that BTI Wallet cannot recover this password"
              }
              textStyle={{
                color: errors.accepted ? "red" : "#4969FE",
                fontSize: 16,
                fontWeight: "400",
                textDecorationLine: "none",
                marginRight: 20,
              }}
              isChecked={values.accepted}
              onPress={(isChecked: boolean) => {
                setFieldValue("accepted", isChecked);
              }}
            />
          </View>

          <View style={styles.inputGroup}>
            <Button
              title="Create password"
              style={styles.button}
              textStyle={styles.buttonText}
              onPress={() => handleSubmit()}
              disabled={!isValid}
            />
          </View>
        </ScrollView>
      )}
    </Formik>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 10,
    marginTop: 15,
  },
  inputGroup: {
    flex: 1,
    gap: 10,
    // justifyContent: "center",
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
    // color: "#F9F9F9",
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
