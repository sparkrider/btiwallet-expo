import { IChain } from "libraries/types";

export type ITheme = "light" | "dark" | "system";
export type ILanguage = "en" | "es";
export type ICurrency = "usd" | "eur" | "gbp";

export interface IAppState {
  theme: ITheme;
  language: ILanguage;
  currency: ICurrency;
  token: string;
  chain: IChain;
}
