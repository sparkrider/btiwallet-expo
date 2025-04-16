import { BIP32Interface } from "bip32";
import { BytesLike } from "ethers";
import { ImageSourcePropType } from "react-native";

export enum ChainType {
  MULTI = "MULTI",
  BBA = "BBA",
  ETH = "ETH",
  BSC = "BSC",
}

export enum AssetType {
  NATIVE = "NATIVE",
  ERC20 = "ERC20",
  ERC721 = "ERC721",
  ERC1155 = "ERC1155",
}

export interface IEncryptWallet {
  encrypted: string;
  salt: string;
}

export interface IDecryptWallet {
  /**
   * @deprecated
   */
  phrase: string;
  mnemonic: string;
  seed: string;
}

/**
 * @deprecated
 */
export interface INetwork {
  /**
   * The coin type of Network used for the derive path
   */
  type: number;

  name: string;
  chain: string;
  logo: ImageSourcePropType;
  rpc: string;
  explorer?: string;
  coin?: string;
  chainId?: `0x${string}`;
}

export interface IChain {
  /**
   * The coin type of Network used for the derive path
   */
  type: number;

  name: string;
  logo: ImageSourcePropType;
  chain: string;
  chainId?: `0x${string}`;
  symbol: string;
  isTestnet?: boolean;
  isEVM?: boolean;
  rpc?: string;
  ws?: string;

  explorer?: string;
  coin?: string;
}

export interface IContact {
  uuid: string;
  name: string;
  chain: string;
  address: string;
}

export interface IDeveloper {
  isTestnet: boolean;
}

export interface IDeriveBuilder {
  seed: string;
  network: IChain;
  index?: number;
}

export interface IAccountBuilder {
  xprv: string;
  network: IChain;
}

export interface IBuilder {
  seed: string;
  network: IChain;
  index?: number;
}

export enum INCOME_TYPE {
  INVALID = 0,
  PUBLIC_KEY = 1,
  PRIVATE_KEY = 2,
}

export interface IIncomeData {
  incomeData: string;
  network: IChain;
}

export interface ISweepFund {
  privKey: string;
  network: IChain;
}

export interface IAccount {
  xpub: BIP32Interface;
  xprv?: BIP32Interface;

  /**
   * Get account private key
   */
  toPrivateKey: () => string;

  /**
   * Get account address
   */
  toAddress: () => string;

  /**
   * Validate address
   */
  validateAddress: (address: string) => boolean;

  /**
   * Get account balance
   */
  balance: () => Promise<number>;

  /**
   * Get account balances
   */
  balances: () => Promise<IWalletBalance>;

  /**
   * Get account stats
   */
  stats: () => Promise<IWalletStat>;

  /**
   * Create raw transaction
   * @returns any
   */
  createTransaction: (
    address: string,
    amount: number,
    data?: string | null
  ) => Promise<any>;

  /**
   * Sign and send a transaction to the network.
   *
   * @param transaction
   * @returns
   */
  sendTransaction: (transaction: any) => Promise<string>;

  /**
   *
   */
  getTransactions: (numTx?: number) => Promise<any>;

  /**
   * Get estimated fee
   */

  getEstimatedFee: (tx: any) => Promise<number | bigint>;

  /**
   * Estimate max amounnt to transfer
   *
   * @param address
   * @returns number
   */
  estimateMaxTransfer: (address: string) => Promise<number>;
}

export interface IAsset {
  type: AssetType;
  name: string;
  symbol: string;
  address: string;
  decimals?: number;
  logoURI: any;
  price: number;
  priceChange?: number;
  priceChangePercentage?: number;
  balance: number;
  balanceFormatted?: number;
  fiat: number;
  fiatChange?: number;
  fiatChangePercentage?: number;
  getBalance: () => Promise<number>;
  getAllowance: (address: string) => Promise<number>;
  getTransferFee?: (address: string, amount: number) => Promise<number>;
  send: (address: string, amount: number) => Promise<string>;
  getApprovalFee?: () => Promise<number>;
  approve: (address: string, amount: number) => Promise<string>;
}

export interface IERC20Token {
  name: string;
  symbol: string;
  address: {
    [chain: string]: string;
  };
  decimals: number;
  logoURI: any;
  price: number;
  priceChange?: number;
  priceChangePercentage?: number;
}

export interface IAssetBalance {
  type?: AssetType;
  token: IERC20Token;
  balance: number;
  balanceFormatted: number;
  allowance?: number;
  fiat: number;
  isNative: boolean;
}

export interface IWalletBalance {
  native: IAssetBalance;
  erc20: IAssetBalance[];
}
export interface IWalletTransaction {
  transactionType: AssetType;
  token: IERC20Token;
  timestamp: number;
  hash: string;
  type: "sent" | "received";
  source: string;
  destination: string;
  value: number;
  valueFormatted: number;
  fiat: number;
  fee?: number;
}
export interface IWalletStat {
  fiatValueNative?: number;
  fiatValueChangeNative?: number;
  fiatPercentageChangeNative?: number;
  fiatValueTokens?: number;
  fiatValueChangeTokens?: number;
  fiatPercentageChangeTokens?: number;
  fiatValue: number;
  fiatValueChange?: number;
  fiatPercentageChange?: number;
}
export interface IDevice {
  address: string;

  expoPushTokens: string[];

  chain: ChainType;
}
