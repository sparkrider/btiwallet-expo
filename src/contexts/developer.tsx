import * as React from "react";
import { useStorage } from "../hooks/useStorage";
import { LOCKED } from "../../libraries";
import { IDeveloper } from "../../libraries/types";

interface DeveloperState {
  developer: IDeveloper;
  isLoading: boolean;
  toggleTestnet: () => void;
}

export const DeveloperContext = React.createContext<DeveloperState>(
  {} as DeveloperState
);

export function DeveloperProvider(props: { children: React.ReactNode }) {
  const [[isLoading, developer], setDeveloper] =
    useStorage<IDeveloper>("developer");

  return (
    <DeveloperContext.Provider
      value={{
        developer: developer || { isTestnet: false },
        isLoading,
        toggleTestnet() {
          setDeveloper({
            ...developer,
            isTestnet: !developer?.isTestnet || false,
          });
        },
      }}
    >
      {props.children}
    </DeveloperContext.Provider>
  );
}
