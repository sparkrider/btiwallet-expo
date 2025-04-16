import * as React from "react";
import { StyleSheet, Dimensions, Modal, TouchableOpacity } from "react-native";
import { View, Text } from "../Themed";
import useThemeColors from "@/hooks/useThemeColors";
import { FontFamily } from "@/constants/Fonts";

const windowWidth = Dimensions.get("window").width;

export type SelectionModalProps = {
  title: string;
  show: boolean;
  onClose: () => void;
  children: React.JSX.Element[];
};

const SelectionModal = ({
  title,
  show,
  onClose,
  children,
}: SelectionModalProps) => {
  const colors = useThemeColors();
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={show}
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={{ flex: 1 }}
        activeOpacity={1}
        onPressOut={onClose}
      >
        <View style={[styles.modalBackground, styles.flexBoxContainer]}>
          <View
            style={[
              styles.modalContainer,
              {
                backgroundColor: colors.playground,
                shadowColor: colors.shadow,
              },
            ]}
          >
            <View
              style={[
                {
                  backgroundColor: colors.border,
                },
                styles.topLine,
              ]}
            />
            <View
              style={[
                styles.headerContainer,
                {
                  backgroundColor: colors.playground,
                },
              ]}
            >
              <Text style={styles.titleText}>{title}</Text>
            </View>
            <View
              style={[
                styles.contentContainer,
                styles.flexBoxContainer,
                { backgroundColor: colors.playground },
              ]}
            >
              {children}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  flexBoxContainer: {
    overflow: "hidden",
    flex: 1,
  },
  contentContainer: {
    alignSelf: "stretch",
    borderRadius: 5,
    paddingHorizontal: 0,
    paddingVertical: 20,
    marginTop: 16,
  },
  modalContainer: {
    borderTopLeftRadius: 31,
    borderTopRightRadius: 31,
    shadowOffset: {
      width: 0,
      height: -6,
    },
    shadowRadius: 10.9,
    elevation: 10.9,
    shadowOpacity: 1,
    alignItems: "center",
    paddingTop: 14,
    paddingBottom: 70,
    flex: 1,
  },
  modalBackground: {
    backgroundColor: "transparent",
    width: "100%",
    flexDirection: "row",
    paddingTop: 94,
  },

  titleText: {
    flex: 1,
    fontSize: windowWidth > 375 ? 20 : 18,
    letterSpacing: 0,
    lineHeight: 28,
    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
  },
  headerContainer: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: windowWidth > 375 ? 10 : 8,
  },
  topLine: {
    marginTop: 10,
    width: windowWidth * 0.25,
    height: StyleSheet.hairlineWidth * 4,
    ...StyleSheet.absoluteFillObject,

    flex: 1,
    left: windowWidth * 0.375,
    right: windowWidth * 0.375,
  },
});

export default SelectionModal;
