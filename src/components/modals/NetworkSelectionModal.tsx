import Chains from "@/constants/Chains";
import { setChain } from "@/features/appSlice";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { useStorage } from "@/hooks/useStorage";
import * as React from "react";
import { StyleSheet, Dimensions } from "react-native";
import { IChain } from "libraries/types";
import SelectionModal from "../common/DefaultSelectionModal";
import NetworkCard from "../common/NetworkCard";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export type NetworkSelectionModalProps = {
  show: boolean;
  showSelection?: boolean;
  onClose: () => void;
  onPress?: (network: IChain) => void;
};

const NetworkSelectionModal = ({
  show,
  onClose,
  onPress,
  showSelection = true,
}: NetworkSelectionModalProps) => {
  const dispatch = useAppDispatch();
  const [[isLoading, chainStorage], setChainStorage] =
    useStorage<IChain>("chain");
  const { chain } = useAppSelector((state) => state.app);

  function changeNetwork(networkItem: IChain) {
    setChainStorage(networkItem);
    dispatch(setChain(networkItem));
  }

  return (
    <SelectionModal
      title="Select Network"
      show={show}
      onClose={onClose}
      children={Chains.map((networkItem, index) => {
        return (
          <NetworkCard
            onPress={() => {
              onPress ? onPress(networkItem) : changeNetwork(networkItem);
            }}
            key={index}
            network={networkItem}
            selected={networkItem.chain === chain.chain && showSelection}
          />
        );
      })}
    />
  );
};

/* fonts */
export const FontFamily = {
  mainFontSize: "Inter-Medium",
  interBold: "Inter-Bold",
};
/* font sizes */
export const FontSize = {
  mainFontSize_size: 19,
  size_xl: 20,
};
/* Colors */
export const Color = {
  black: "#000",
};
/* Paddings */
export const Padding = {
  p_7xl: 26,
  p_3xs: 10,
  p_162xl: 181,
};
/* border radiuses */
export const Border = {
  br_12xl: 31,
};

const styles = StyleSheet.create({
  networksFlexBox: {
    overflow: "hidden",
    flex: 1,
  },
  networks: {
    alignSelf: "stretch",
    borderRadius: 5,
    paddingHorizontal: 0,
    paddingVertical: 20,
    marginTop: 16,
  },
  networkSelectionPopup: {
    borderTopLeftRadius: Border.br_12xl,
    borderTopRightRadius: Border.br_12xl,
    shadowOffset: {
      width: 0,
      height: -6,
    },
    shadowRadius: 10.9,
    elevation: 10.9,
    shadowOpacity: 1,
    height: 830,
    alignItems: "center",
    paddingTop: 14,
    paddingBottom: 70,
    flex: 1,
  },
  selectNetwork: {
    width: "100%",
    flexDirection: "row",
    paddingTop: 94,
  },
  greenLineStroke: {
    flex: 1,
    maxHeight: "100%",
    width: 67,
  },
  line: {
    height: 4,
    alignItems: "center",
    paddingHorizontal: Padding.p_162xl,
    paddingVertical: 0,
  },
  yourAddress: {
    flex: 1,
    fontSize: FontSize.size_xl,
    letterSpacing: 0,
    lineHeight: 28,
    fontWeight: "700",
    fontFamily: FontFamily.interBold,
    textAlign: "center",
  },
  headerName: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Padding.p_3xs,
    marginTop: 16,
  },
  topGreenLine: {
    marginTop: 10,
    width: windowWidth * 0.25,
    height: StyleSheet.hairlineWidth * 4,
    ...StyleSheet.absoluteFillObject,

    flex: 1,
    left: windowWidth * 0.375,
    right: windowWidth * 0.375,
  },
});

export default NetworkSelectionModal;
