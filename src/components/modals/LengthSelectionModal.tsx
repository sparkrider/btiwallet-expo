import React from "react";
import SelectionModal from "@/components/common/DefaultSelectionModal";

import LengthCard from "../common/LengthCard";

const keyLengths = [
  { label: "12 words", value: 128 },
  { label: "15 words", value: 160 },
  { label: "18 words", value: 192 },
  { label: "21 words", value: 224 },
  { label: "24 words", value: 256 },
];
export type LengthSelectionModalProps = {
  onClose: () => void;
  show: boolean;
  length: number;
  onPress: (length: number) => void;
};

const LengthSelectionModal = ({
  onClose,
  show,
  length,
  onPress,
}: LengthSelectionModalProps) => {
  return (
    <SelectionModal
      title="Select Phrase Length"
      show={show}
      onClose={onClose}
      children={keyLengths.map((keyLength, index) => (
        <LengthCard
          name={keyLength.label}
          code={keyLength.value}
          key={index}
          selected={length === keyLength.value}
          onPress={onPress}
        />
      ))}
    />
  );
};

export default LengthSelectionModal;
