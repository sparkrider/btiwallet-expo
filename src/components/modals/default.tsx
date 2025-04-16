import * as React from "react";
import { BlurView } from "expo-blur";
import { MaterialIcons } from "@expo/vector-icons";
import { Modal, StyleSheet, Pressable } from "react-native";

import { Text, View } from "../Themed";
import Button from "../Button";

interface IDefaultModal {
  mode?: "default" | "danger" | "warning";
  title: string;
  message: string;
  visible: boolean;
  onPress: () => void;
  onClose: () => void;
}

export default function DefaultModal({
  mode = "default",
  title,
  message,
  visible = false,
  onPress,
  onClose,
}: IDefaultModal) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={() => {
        onClose();
      }}
    >
      <BlurView intensity={35} style={styles.container}>
        <View style={[styles.modalView, { gap: 20 }, styles.shadow]}>
          <View style={{ flexDirection: "column" }}>
            <Text style={styles.modalTitle}>{title}</Text>
            <Text style={styles.modalMessage}>{message}</Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              gap: 10,
            }}
          >
            <Button
              style={[
                mode == "danger" && {
                  backgroundColor: "red",
                },
                mode == "warning" && {
                  backgroundColor: "orange",
                },
              ]}
              title="Confirm"
              onPress={() => {
                onPress();
                onClose();
              }}
            />

            <Button
              style={{
                backgroundColor: "gray",
              }}
              title="Cancel"
              onPress={() => {
                onClose();
              }}
            />
          </View>
        </View>
      </BlurView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  shadow: {
    // iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    // Android
    elevation: 10,
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  modalView: {
    margin: 20,
    borderRadius: 20,
    padding: 35,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  modalMessage: {
    fontSize: 16,
  },
});
