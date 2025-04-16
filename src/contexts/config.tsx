/* context/ThemeContext.js */

import React, { createContext, useState, useEffect } from "react";
import { useStorage } from "@/hooks/useStorage";
import { IAppState, ILanguage, ITheme } from "@/types";
import { set } from "lodash";
import { useColorScheme } from "react-native";

interface ConfigState {
  toggleTheme: (theme: ITheme) => void;
  toggleLanguage: (language: ILanguage) => void;
  isLoadingTheme: boolean;
  isLoadingLanguage: boolean;
  theme: ITheme;
  colorScheme: "light" | "dark";
  language: ILanguage;
  currency: string;
}

export const ConfigContext = React.createContext<ConfigState>(
  {} as ConfigState
);

export const ConfigProvider = (props: { children: React.ReactNode }) => {
  const [[isLoadingTheme, theme], setTheme] = useStorage<ITheme>("theme");
  const [[isLoadingLanguage, language], setLanguage] =
    useStorage<ILanguage>("language");
  const systemColorScheme = useColorScheme();

  useEffect(() => {
    if (!theme && !isLoadingTheme) {
      setTheme("light");
    }
  }, [isLoadingTheme]);
  useEffect(() => {
    if (!language && !isLoadingLanguage) {
      setLanguage("en");
    }
  }, [isLoadingLanguage]);

  const toggleTheme = (newTheme: ITheme) => {
    setTheme(newTheme);
  };
  const toggleLanguage = (newLanguage: ILanguage) => {
    setLanguage(newLanguage);
  };

  return (
    <ConfigContext.Provider
      value={{
        colorScheme:
          theme === "system" ? systemColorScheme || "light" : theme || "light",
        theme: theme || "light",
        language: language || "en",
        toggleTheme,
        toggleLanguage,
        isLoadingTheme,
        isLoadingLanguage,
        currency: "USD",
      }}
    >
      {props.children}
    </ConfigContext.Provider>
  );
};
export default ConfigContext;
