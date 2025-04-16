import * as React from "react";
import { StyleSheet, ScrollView, Dimensions } from "react-native";
import { BIP39 } from "../../../libraries";
import Button from "@/components/Button";
import { Formik } from "formik";
import * as Yup from "yup";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View, Text } from "@/components/Themed";
import { FontFamily } from "@/constants/Fonts";
import useThemeColors from "@/hooks/useThemeColors";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const ConfirmSecretPhrase = () => {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  const { phrase } = useLocalSearchParams();
  const [words, setWords] = React.useState<string[]>([]);
  const [threeWords, setThreeWords] = React.useState<string[][]>([]);

  if (!phrase) {
    router.canGoBack() ? router.back() : router.push("/(onboarding)/welcome");
  }

  React.useEffect(() => {
    setWords((phrase as string).split(" "));
    setThreeWords(
      (phrase as string)
        .split(" ")
        .map((word) =>
          [word, BIP39.getRandomWord(), BIP39.getRandomWord()].sort(
            () => Math.random() - 0.5
          )
        )
    );
  }, [phrase]);

  const initialValues = words.reduce(
    (acc, _, index) => ({ ...acc, [index]: "" }),
    {}
  );

  const validationSchema = Yup.object().shape(
    words.reduce(
      (acc, _, index) => ({
        ...acc,
        [index]: Yup.string()
          .required("Required")
          .test("match", "Invalid Word", (value) => {
            return value === words[index];
          }),
      }),
      {}
    )
  );

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        router.push("/(onboarding)/welcome");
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
        <View style={[styles.wordSelectionContainer, styles.buttonContainer]}>
          <ScrollView>
            {threeWords.map((words, index) => {
              // console.log(errors);
              return (
                <View key={index} style={styles.firstPropertySelection}>
                  <View style={styles.wordNumberContainer}>
                    <Text style={[styles.wordNumberStyle]}>
                      Word #{index + 1}
                    </Text>
                  </View>
                  {errors[index as keyof typeof values] && (
                    <View style={styles.wordNumberContainer}>
                      <Text
                        style={[
                          styles.errorText,
                          {
                            color: colors.error,
                          },
                        ]}
                      >
                        {errors[index as keyof typeof values]}
                      </Text>
                    </View>
                  )}
                  <View style={[styles.phraseButtonContainer]}>
                    {words.map((wordSecondary, i) => {
                      return (
                        <View
                          key={i}
                          style={[
                            styles.phraseContainer,
                            {
                              backgroundColor:
                                values[index as keyof typeof values] ===
                                wordSecondary
                                  ? colors.background
                                  : colors.playground,
                            },
                            {
                              borderColor:
                                !errors[index as keyof typeof values] &&
                                values[index as keyof typeof values] ===
                                  wordSecondary
                                  ? colors.success
                                  : colors.error,
                            },
                          ]}
                          onTouchEnd={() => {
                            handleChange(`${index}`)(wordSecondary);
                          }}
                        >
                          <View style={styles.phraseBox}>
                            <Text style={[styles.phraseText]}>
                              {wordSecondary}
                            </Text>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </ScrollView>
          <View style={styles.verificationButton}>
            <Button
              title="Verify"
              onPress={() => {
                handleSubmit();
              }}
              style={styles.verifyButton}
              textStyle={styles.verifyButtonText}
              disabled={Object.keys(errors).length > 0}
            />
          </View>
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  verificationButton: {
    marginVertical: windowHeight * 0.05,
  },

  buttonContainer: {
    flex: 1,
    alignSelf: "stretch",
    alignItems: "center",
    marginTop: windowHeight * 0.02,
  },
  phraseContainer: {
    paddingVertical: windowHeight * 0.01,
    paddingHorizontal: windowWidth * 0.05,
    borderWidth: 2,
    borderStyle: "solid",
    borderRadius: 9,
    alignItems: "center",
    margin: windowWidth * 0.02,
    minWidth: windowWidth * 0.25,
  },

  wordNumberStyle: {
    fontSize: 20,
    fontWeight: "500",
    fontFamily: FontFamily.interMedium,
    textAlign: "left",
    flex: 1,
  },
  errorText: {
    fontSize: 10,
    fontWeight: "100",
    fontFamily: FontFamily.interMedium,
    textAlign: "left",
    flex: 1,
  },
  wordNumberContainer: {
    flexDirection: "row",
    alignSelf: "stretch",
  },
  phraseText: {
    fontSize: 12,
    fontFamily: FontFamily.interRegular,
    textAlign: "center",
  },
  phraseBox: {
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
  },

  phraseButtonContainer: {
    marginTop: windowHeight * 0.001,
    flexDirection: "row",
    alignSelf: "center",
  },
  firstPropertySelection: {
    justifyContent: "center",
    alignSelf: "center",
  },

  wordSelectionContainer: {
    overflow: "hidden",
  },
  verifyButton: {
    height: 62,
    backgroundColor: "#04A300",
  },
  verifyButtonText: {
    color: "#F9F9F9",
    textAlign: "center",
  },
});

export default ConfirmSecretPhrase;
