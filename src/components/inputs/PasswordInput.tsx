import * as React from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  StyleSheet,
  Pressable,
  TextInput,
  NativeSyntheticEvent,
  TextInputFocusEventData,
} from "react-native";

import { Text, View } from "../Themed";
import Colors from "../../constants/Colors";
import { useConfig } from "@/hooks/useConfig";

interface IPasswordInput {
  value: string;
  error?: string;
  visibility?: boolean;
  rightIcon?: string;
  changeVisibility?: (visibility: boolean) => void;
  onChange?: (text: string) => void;
  onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
}

export default function PasswordInput(props: IPasswordInput) {
  const {
    value,
    error,
    rightIcon,
    visibility = false,
    changeVisibility,
    onChange,
    onBlur,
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
        <TextInput
          style={[
            styles.inputField,
            {
              minHeight: 60,
              color: Colors[colorScheme ?? "light"].text,
            },
          ]}
          secureTextEntry={visibility}
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={onChange}
          onBlur={onBlur}
          value={value}
        />
        {rightIcon && changeVisibility && (
          <Pressable onPress={() => changeVisibility(!visibility)}>
            <MaterialCommunityIcons
              // @ts-ignore
              name={rightIcon}
              size={22}
              color={Colors[colorScheme ?? "light"].text}
            />
          </Pressable>
        )}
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
