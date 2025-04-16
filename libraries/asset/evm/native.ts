import { Contract, formatEther } from "ethers";
import {
  AssetType,
  IAccount,
  IAsset,
  IAssetBalance,
  IChain,
} from "libraries/types";

export class EVMNative implements IAsset {
  type: AssetType;
  name: string;
  symbol: string;
  address: string;
  decimals: number;
  balance: number;
  balanceFormatted: number;
  logoURI: any;
  fiat: number;
  price: number = 0;
  priceChange?: number | undefined;
  priceChangePercentage?: number | undefined;
  private network: IChain;
  private account: IAccount;

  constructor(assetBalance: IAssetBalance, network: IChain, account: IAccount) {
    this.name = assetBalance.token.name;
    this.symbol = assetBalance.token.symbol;
    this.address = assetBalance.token.address[network.chainId!];
    this.balance = assetBalance.balance;
    this.decimals = assetBalance.token.decimals;
    this.balanceFormatted = assetBalance.balanceFormatted;
    this.network = network;
    this.account = account;

    this.type = AssetType.NATIVE;
    this.logoURI = assetBalance.token.logoURI;
    this.fiat = assetBalance.fiat;
    this.price = assetBalance.token.price;
    this.priceChange = assetBalance.token.priceChange;
    this.priceChangePercentage = assetBalance.token.priceChangePercentage;
  }

  public async getAllowance(address: string) {
    return 0;
  }

  public async getBalance() {
    return this.balance;
  }

  public async getTransferFee(address: string, amount: number) {
    const tx = await this.account.createTransaction(address, amount);
    return Number(formatEther(await this.account.getEstimatedFee(tx)));
  }

  public async send(address: string, amount: number) {
    let hash: string;

    const tx = await this.account.createTransaction(address, amount);

    hash = await this.account.sendTransaction(tx);

    return hash;
  }

  public async approve(address: string, amount: number) {
    return "";
  }
}
