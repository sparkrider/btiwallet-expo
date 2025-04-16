import React from "react";
import SelectionModal from "@/components/common/DefaultSelectionModal";
import Themes from "@/constants/Themes";
import ThemeCard from "../common/ThemeCard";
import { useConfig } from "@/hooks/useConfig";

export type ThemeSelectionModalProps = {
  onClose: () => void;
  show: boolean;
};

const ThemeSelectionModal = ({ onClose, show }: ThemeSelectionModalProps) => {
  const { colorScheme, theme } = useConfig();
  return (
    <SelectionModal
      title="Select Theme"
      show={show}
      onClose={onClose}
      children={Themes.map((themeItem) => (
        <ThemeCard
          name={themeItem.name}
          code={themeItem.value}
          key={themeItem.name}
          selected={theme === themeItem.value}
        />
      ))}
    />
  );
};

export default ThemeSelectionModal;
