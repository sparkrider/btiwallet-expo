import * as React from "react";
import QRCodeStyled from "react-native-qrcode-styled";
import { ImageSourcePropType, StyleSheet } from "react-native";
import { Text, View } from "../Themed";

export default function CustomQRCode({ text,logo }: { text: string,logo:string | ImageSourcePropType }) {
  return (
    <View style={styles.root}>
      <QRCodeStyled
        data={text}
        style={styles.svg}
        padding={20}
        pieceSize={8}
        color={"#000"}
        innerEyesOptions={{
          borderRadius: 12,
          color: "#000",
        }}
        outerEyesOptions={{
          borderRadius: 12,
          color: "#04A300",
        }}
        logo={{
          href: logo,
          padding: 4,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  svg: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
  },
  logoContainer: {
    position: "absolute",
    width: 88,
    height: 88,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: "90%",
    height: "90%",
    top: -2,
  },
});
