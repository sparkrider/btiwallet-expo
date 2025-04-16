import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { IAppState } from "@/types";
import Default from "@/constants/Default";
import { IChain } from "libraries/types";

// const initialState: Partial<IAppState> = {
const initialState: IAppState = {
  theme: Default.THEME as any,
  language: Default.LANGUAGE as any,
  currency: "usd",
  chain: Default.CHAIN,
  token: "",
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    // changeTheme: (state, action: PayloadAction<ITheme>) => {
    //   state.theme = action.payload;
    // },
    setChain: (state, action: PayloadAction<IChain>) => {
      state.chain = action.payload;
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
  },
});

export const { setChain, setToken } = appSlice.actions;

export default appSlice.reducer;
