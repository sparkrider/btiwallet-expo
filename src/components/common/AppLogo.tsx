import { useConfig } from "@/hooks/useConfig";
import * as React from "react";
import { Image } from "react-native";

interface IAppLogo {
  width?: number;
  height?: number;
}

export default function AppLogo({ height = 240, width = 240 }: IAppLogo) {
  const { colorScheme } = useConfig();

  return (
    <Image
      style={{ width, height }}
      source={
        colorScheme === "dark"
          ? require("../../../assets/images/logo-dark.png")
          : require("../../../assets/images/logo.png")
      }
    />
  );
}
