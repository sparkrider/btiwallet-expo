import * as React from "react";
import {
  StyleSheet,
  TextInput as CoreTextInput,
  NativeSyntheticEvent,
  TextInputFocusEventData,
} from "react-native";

import { Text, View } from "../Themed";
import Colors from "../../constants/Colors";
import { useConfig } from "@/hooks/useConfig";

interface ITextInput {
  value: string;
  error?: string;
  editable?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  onChange?: (text: string) => void;
  onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
  hidden?: boolean;
}

export default function TextInput(props: ITextInput) {
  const {
    value,
    error,
    editable = true,
    multiline,
    numberOfLines,
    onChange,
    onBlur,
    hidden = false,
  } = props;
  const { colorScheme } = useConfig();

  return (
    <>
      <View
        style={[
          styles.container,
          {
            borderColor: error ? "red" : "#04A300",
          },
        ]}
      >
        <CoreTextInput
          style={[
            styles.inputField,
            {
              minHeight: multiline && numberOfLines ? numberOfLines * 20 : 60,
              color: Colors[colorScheme ?? "light"].text,
            },
          ]}
          editable={editable}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onChangeText={onChange}
          onBlur={onBlur}
          value={value}
          secureTextEntry={hidden}
        />
      </View>
      {error && <Text style={styles.inputError}>{error}</Text>}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#04A300",
  },
  inputField: {
    padding: 14,
    fontSize: 15,
    width: "90%",
  },
  inputError: {
    color: "red",
    fontSize: 16,
    fontWeight: "400",
  },
});
