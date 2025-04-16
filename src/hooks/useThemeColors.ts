// hooks/useThemeColors.ts
import Colors from "@/constants/Colors";
import { useConfig } from "./useConfig";

const useThemeColors = () => {
  const { colorScheme } = useConfig();
  const colors = Colors[colorScheme ? colorScheme : "light"];

  return colors;
};

export default useThemeColors;
