import * as React from "react";
import { StyleSheet, useWindowDimensions } from "react-native";

// Components
import { Text, View } from "./Themed";
import { BarcodeScanningResult, Camera, CameraView } from "expo-camera";
import { INCOME_TYPE } from "libraries/types";
import { checkIncomeData } from "libraries/chains";
import { useAppSelector } from "@/hooks";
import { BlurView } from "expo-blur";

interface IScanQR {
  onDetected: (detected: string) => void;
}

export default function ScanQR({ onDetected }: IScanQR) {
  const { chain } = useAppSelector((state) => state.app);
  const [hasPermission, setHasPermission] = React.useState<boolean | null>(
    null
  );
  const [scanned, setScanned] = React.useState(false);

  const { width } = useWindowDimensions();

  const handleBarCodeScanned = ({ data }: BarcodeScanningResult) => {
    setScanned(true);
    let processedData = data;
    if (data.includes("ethereum:")) {
      processedData = data.replace("ethereum:", "");
    }
    const dataType = checkIncomeData({
      incomeData: processedData,
      network: chain,
    });
    if (dataType === INCOME_TYPE.PUBLIC_KEY) {
      onDetected(processedData);
    } else {
      setScanned(false);
    }
  };

  const getCameraPermissions = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === "granted");
  };

  if (hasPermission === false) {
    getCameraPermissions();
    return (
      <View style={styles.container}>
        <Text style={styles.text}>No access to camera!</Text>
      </View>
    );
  }

  if (hasPermission === null) {
    getCameraPermissions();
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Camera permission must be granted!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        style={[StyleSheet.absoluteFillObject, styles.camera]}
      />
      {/* <CameraView style={[StyleSheet.absoluteFillObject]} /> */}
      <View style={styles.overlay}>
        <View style={styles.mask} />
        <View style={[styles.cutout]}>
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />
        </View>
        <BlurView
          style={StyleSheet.absoluteFillObject}
          blurReductionFactor={90}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "transparent",
  },
  mask: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "black",
  },
  cutout: {
    position: "absolute",
    top: "27.5%",
    left: "5%",
    right: "5%",
    height: "45%",
    backgroundColor: "transparent",
  },
  corner: {
    position: "absolute",
    width: 30,
    height: 30,
    backgroundColor: "transparent",
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 10,
    borderTopColor: "white",
    borderLeftWidth: 10,
    borderLeftColor: "white",
    borderTopLeftRadius: 10,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 10,
    borderTopColor: "white",
    borderRightWidth: 10,
    borderRightColor: "white",
    borderTopRightRadius: 10,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 10,
    borderBottomColor: "white",
    borderLeftWidth: 10,
    borderLeftColor: "white",
    borderBottomLeftRadius: 10,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 10,
    borderBottomColor: "white",
    borderRightWidth: 10,
    borderRightColor: "white",
    borderBottomRightRadius: 10,
  },
  camera: {
    position: "absolute",
    top: "30%",
    left: "10%",
    right: "10%",
    height: "40%",
    zIndex: 999,
  },
  text: { fontSize: 16, fontWeight: "500", textAlign: "center" },
});
