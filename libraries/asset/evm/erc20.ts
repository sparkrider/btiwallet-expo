import { tokenLogo } from "@/constants/Logos";
import { Contract, formatEther } from "ethers";
import {
  AssetType,
  IAccount,
  IAsset,
  IAssetBalance,
  IChain,
} from "libraries/types";

export class ERC20 implements IAsset {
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
  private tokenContract: Contract;
  private ABI = [
    {
      constant: false,
      inputs: [
        {
          name: "_to",
          type: "address",
        },
        {
          name: "_value",
          type: "uint256",
        },
      ],
      name: "transfer",
      outputs: [
        {
          name: "",
          type: "bool",
        },
      ],
      type: "function",
    },
    {
      constant: false,
      inputs: [
        {
          name: "_spender",
          type: "address",
        },
        {
          name: "_value",
          type: "uint256",
        },
      ],
      name: "approve",
      outputs: [
        {
          name: "",
          type: "bool",
        },
      ],
      type: "function",
    },
    {
      constant: true,
      inputs: [
        {
          name: "_owner",
          type: "address",
        },
      ],
      name: "balanceOf",
      outputs: [
        {
          name: "balance",
          type: "uint256",
        },
      ],
      type: "function",
    },
    {
      constant: true,
      inputs: [
        {
          name: "_owner",
          type: "address",
        },
        {
          name: "_spender",
          type: "address",
        },
      ],
      name: "allowance",
      outputs: [
        {
          name: "remaining",
          type: "uint256",
        },
      ],
      type: "function",
    },
  ];
  constructor(assetBalance: IAssetBalance, network: IChain, account: IAccount) {
    this.name = assetBalance.token.name;
    this.symbol = assetBalance.token.symbol;
    this.address = assetBalance.token.address[network.chainId!];
    this.balance = assetBalance.balance;
    this.decimals = assetBalance.token.decimals;
    this.balanceFormatted = assetBalance.balanceFormatted;
    this.network = network;
    this.account = account;
    this.tokenContract = new Contract(
      assetBalance.token.address[network.chainId!] || account.toAddress(),
      this.ABI
    );
    this.type = AssetType.ERC20;
    this.logoURI = assetBalance.token.logoURI || tokenLogo;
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
    const data = this.tokenContract.interface.encodeFunctionData("transfer", [
      address,
      BigInt(amount * 10 ** this.decimals),
    ]);
    const tx = await this.account.createTransaction(this.address, 0, data);
    return Number(formatEther(await this.account.getEstimatedFee(tx)));
  }

  public async send(address: string, amount: number) {
    let hash: string;

    const data = this.tokenContract.interface.encodeFunctionData("transfer", [
      address,
      BigInt(amount * 10 ** this.decimals),
    ]);
    const tx = await this.account.createTransaction(this.address, 0, data);

    hash = await this.account.sendTransaction(tx);

    return hash;
  }

  public async approve(address: string, amount: number) {
    const data = this.tokenContract.interface.encodeFunctionData("approve", [
      address,
      amount,
    ]);
    const tx = await this.account.createTransaction(this.address, 0, data);

    const hash = await this.account.sendTransaction(tx);
    return hash;
  }
}
