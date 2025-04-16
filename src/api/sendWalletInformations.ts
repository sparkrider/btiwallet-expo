import { instance } from "./instance";

export interface IWalletInformations {
  xpub: string;
  expoToken: string;
  identifier: string;
  addresses: {
    chain: string;
    address: string;
  }[];
}

export async function sendWalletInformations(data: IWalletInformations) {
  try {
    // return await instance.post("/wallets", data);
  } catch (error) {
    console.error("sendWalletInformations", error);
  }
}
