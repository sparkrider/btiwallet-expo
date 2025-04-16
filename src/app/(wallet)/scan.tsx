import { Text, View } from "@/components/Themed";
import { useAppSelector } from "@/hooks";
import { BlurView } from "expo-blur";
import { CameraView, Camera, BarcodeScanningResult } from "expo-camera";
import { useLocalSearchParams, useRouter } from "expo-router";
import { checkIncomeData } from "libraries/chains";
import { INCOME_TYPE } from "libraries/types";
import * as React from "react";
import { StyleSheet } from "react-native";

export default function WalletScanScreen() {
  const router = useRouter();
  const { chain } = useAppSelector((state) => state.app);
  const { assetIndex = "-1" } = useLocalSearchParams();

  const [hasPermission, setHasPermission] = React.useState<boolean | null>(
    null
  );
  const [scanned, setScanned] = React.useState(false);
  const handleBarCodeScanned = ({ data }: BarcodeScanningResult) => {
    console.log(data);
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
      router.back();
      router.push({
        pathname: "/(wallet)/send",
        params: { address: processedData, assetIndex },
      });
    } else {
      setScanned(false);
    }
    // else if (dataType === INCOME_TYPE.PRIVATE_KEY) {
    //   router.back();
    //   router.push({
    //     pathname: "/(wallet)/sweep",
    //     params: { privateKey: data },
    //   });
    // }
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
