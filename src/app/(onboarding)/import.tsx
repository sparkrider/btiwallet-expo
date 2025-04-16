import * as React from "react";
import * as yup from "yup";
import { Formik } from "formik";
import { router } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import BouncyCheckbox from "react-native-bouncy-checkbox";

// Components
import Button from "../../components/Button";
import { Text, View } from "../../components/Themed";
import { PasswordInput, TextInput } from "../../components/inputs";

// Context & Hooks
import { useSession } from "../../hooks/useSession";
import { useToggleVisibility } from "../../hooks/useToggleVisibility";

// Libraries
import { BIP39 } from "../../../libraries";

interface IInputType {
  phrase: string;
  password: string;
  confirmPassword: string;
  accepted: boolean;
}

export default function ImportScreen() {
  const { importPhrase } = useSession();
  const { visibility, rightIcon, handleVisibility } = useToggleVisibility();

  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const validationSchema = yup.object().shape({
    phrase: yup
      .string()
      .test("valid-check", "Secret recovery phrase Invalid", function (value) {
        return BIP39.validateMnemonic(value || "");
      })
      .required("Recovery phrase is required"),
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

  const handleImport = ({ phrase, password }: IInputType) => {
    setIsLoading(true);
    importPhrase(`${phrase}`, `${password}`)
      .then((isSuccess) => {
        router.push("/welcome");
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <Formik<IInputType>
      validationSchema={validationSchema}
      initialValues={{
        phrase: "",
        password: "",
        confirmPassword: "",
        accepted: false,
      }}
      onSubmit={(values) => handleImport(values)}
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
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Secret recovery phrase</Text>
            <TextInput
              value={values.phrase}
              error={touched.phrase && errors.phrase ? errors.phrase : ""}
              onChange={handleChange("phrase")}
              onBlur={handleBlur("phrase")}
              numberOfLines={5}
              multiline
            />
          </View>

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
              title="Import"
              style={styles.button}
              textStyle={styles.buttonText}
              onPress={() => handleSubmit()}
              disabled={!isValid || isLoading}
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
});
