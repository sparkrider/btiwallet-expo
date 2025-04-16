import * as yup from "yup";
import * as React from "react";
import { Formik } from "formik";
import { router } from "expo-router";
import { Image, StyleSheet } from "react-native";

import Button from "../../components/Button";
import DefaultModal from "../../components/modals/default";
import { Text, View } from "../../components/Themed";
import { PasswordInput } from "../../components/inputs";

// Contexts & Hooks
import { useSession } from "../../hooks/useSession";
import { useToggleVisibility } from "../../hooks/useToggleVisibility";
import AppLogo from "../../components/common/AppLogo";

export default function LockedScreen() {
  const { signIn, removePhrase } = useSession();
  const { visibility, rightIcon, handleVisibility } = useToggleVisibility();

  const [signInError, setSignInError] = React.useState<string>("");
  const [modalVisible, setModalVisible] = React.useState<boolean>(false);

  const validationSchema = yup.object().shape({
    password: yup
      .string()
      .min(8, ({ min }) => `Password must be at least ${min} characters`)
      .required("Password is required"),
  });

  const handleSignIn = (values: { password: string }) => {
    try {
      signIn(values.password);
      router.push("/");
    } catch (error: any) {
      setSignInError(error.message);
    }
  };

  return (
    <Formik
      validationSchema={validationSchema}
      initialValues={{
        password: "",
      }}
      onSubmit={handleSignIn}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
        isValid,
      }) => (
        <View style={styles.container}>
          <View
            style={{
              backgroundColor: "transparent",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <AppLogo />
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
            {signInError && (
              <Text style={styles.inputError}>{signInError}</Text>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Button
              title="Unlock"
              style={styles.button}
              textStyle={styles.buttonText}
              onPress={() => handleSubmit()}
              disabled={!isValid}
            />

            <View style={{ alignItems: "center", marginVertical: 10 }}>
              <Text
                style={styles.inputLabel}
                onPress={() => setModalVisible(true)}
              >
                Forgot Password?
              </Text>
              <DefaultModal
                mode="danger"
                title="Reset All Encrypted?"
                message="This action will not be possible to restore, please consider carefully before doing it"
                visible={modalVisible}
                onPress={() => {
                  removePhrase();
                  router.push("/welcome");
                }}
                onClose={() => setModalVisible(!modalVisible)}
              />
            </View>
          </View>
        </View>
      )}
    </Formik>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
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
    color: "#F9F9F9",
    textAlign: "center",
  },
  inputError: {
    color: "red",
    fontSize: 16,
    fontWeight: "400",
  },
});
