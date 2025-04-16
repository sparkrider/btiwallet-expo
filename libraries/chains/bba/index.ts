import { BIP32Interface } from "bip32/types/bip32";
import {
  BBA_DALTON_UNIT,
  Connection,
  Keypair,
  ParsedInstruction,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@bbachain/web3.js";

import {
  IAccount,
  INCOME_TYPE,
  IChain,
  IWalletBalance,
  IWalletStat,
} from "../../types";
import bs58 from "bs58";
import { subtract } from "lodash";

const getBBAPrice = async (): Promise<number> => {
  try {
    const response = await fetch(
      "https://api-prod.bbachain.com/price/BBA"
    );
    const data = await response.json();
    return Number(data.price);
  } catch (e) { return 0.4; }

}

const isAddress = (text: string) => {
  try {
    return PublicKey.isOnCurve(new PublicKey(text));
  } catch (error) {
    return false;
  }
};

const isPrivate = (text: string) => {
  try {
    const secretKey = bs58.decode(text);
    return !!Keypair.fromSecretKey(secretKey);
  } catch (error) {
    return false;
  }
};

export function checkIncomeDataBBA(data: string) {
  if (isAddress(data)) {
    return INCOME_TYPE.PUBLIC_KEY;
  } else if (isPrivate(data)) {
    return INCOME_TYPE.PRIVATE_KEY;
  } else {
    return INCOME_TYPE.INVALID;
  }
}

export class SingleBBAChain implements IAccount {
  /**
   * @deprecated
   */
  xpub: BIP32Interface;
  connection: Connection;
  keypair: Keypair;
  network: IChain;

  constructor(privKey: string, network: IChain) {
    this.xpub = {} as BIP32Interface;
    this.connection = new Connection(network.rpc!, "confirmed");
    this.keypair = Keypair.fromSecretKey(bs58.decode(privKey));
    this.network = network;
  }

  public toPrivateKey() {
    return bs58.encode(this.keypair.secretKey);
  }

  public toAddress() {
    return this.keypair.publicKey.toBase58();
  }

  public validateAddress(address: string) {
    try {
      return PublicKey.isOnCurve(new PublicKey(address));
    } catch (error) {
      return false;
    }
  }

  public async balance() {
    const destAddr = this.keypair.publicKey;
    const daltonBalance = await this.connection.getBalance(destAddr);
    return daltonBalance > 0 ? daltonBalance / BBA_DALTON_UNIT : 0;
  }

  public async balances(): Promise<IWalletBalance> {
    const nativeBalance = await this.balance();
    const DEFAULT_PRICE = await getBBAPrice();
    return {
      native: {
        token: {
          name: "BBA",
          symbol: "BBA",
          address: {},
          decimals: 9,
          logoURI: this.network.logo,
          price: 0,
        },
        balance: nativeBalance * BBA_DALTON_UNIT,
        balanceFormatted: nativeBalance,
        fiat: Number((nativeBalance * DEFAULT_PRICE).toFixed(2)),
        isNative: true,
      },
      erc20: [],
    };
  }

  public async stats(): Promise<IWalletStat> {
    return {
      fiatValueNative: 0,
      fiatValueChangeNative: 0,
      fiatPercentageChangeNative: 0,
      fiatValue: 0,
      fiatValueChange: 0,
      fiatPercentageChange: 0,
    };
  }

  public async createTransaction(
    address: string,
    amount: number
  ): Promise<Transaction> {
    return new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: this.keypair.publicKey,
        toPubkey: new PublicKey(address),
        daltons: +(BBA_DALTON_UNIT * amount).toFixed(9),
      })
    );
  }

  public sendTransaction(transaction: Transaction): Promise<string> {
    return this.connection.sendTransaction(transaction, [this.keypair]);
  }

  public async getTransactions(numTx: number = 100) {
    const DEFAULT_PRICE = await getBBAPrice();
    const transactionList = await this.connection.getSignaturesForAddress(
      this.keypair.publicKey,
      { limit: numTx }
    );

    const signatureList = transactionList.map(
      (transaction) => transaction.signature
    );

    const details = await this.connection.getParsedTransactions(signatureList, {
      commitment: "confirmed",
      maxSupportedTransactionVersion: 0,
    });

    const list: any[] = [];
    transactionList.map((transaction, i) => {
      const instructions = details[i]?.transaction.message
        .instructions as ParsedInstruction[];
      instructions.map((instruction, n) => {
        const parsed = instruction.parsed;
        const info = parsed.info;

        switch (parsed.type) {
          case "transfer":
            const type = info.source === this.toAddress() ? "sent" : "received";
            const value = info.daltons;
            const valueFormatted = value > 0 ? value / BBA_DALTON_UNIT : 0;
            list.push({
              type,
              txid: transaction.signature,
              source: info.source,
              destination: info.destination,
              value,
              valueFormatted,
              fiat: (valueFormatted * DEFAULT_PRICE).toFixed(2),
              isNative: true,
              timestamp: (transaction.blockTime || 0) * 1000,
            });
            break;

          default:
            break;
        }
      });
    });

    return list.sort((a, b) => b.timestamp - a.timestamp);
  }

  public async getEstimatedFee(tx: Transaction) {
    tx.feePayer = this.keypair.publicKey;
    tx.recentBlockhash = (await this.connection.getLatestBlockhash()).blockhash;
    const estimatedFee = (await tx.getEstimatedFee(this.connection)) || 0;
    return estimatedFee / BBA_DALTON_UNIT;
  }

  public async estimateMaxTransfer(address: string) {
    const tx = await this.createTransaction(address, 0.000001);
    const fee = await this.getEstimatedFee(tx);
    const balance = await this.balance();
    const estimated =
      balance > fee
        ? subtract(balance * BBA_DALTON_UNIT, fee * BBA_DALTON_UNIT)
        : 0;
    return estimated / BBA_DALTON_UNIT;
  }
}

/**
 * @deprecated until version 0.1.0
 */
export class BBAChain implements IAccount {
  xpub: BIP32Interface;
  xprv: BIP32Interface;
  connection: Connection;
  keypair: Keypair;
  network: IChain;

  constructor(xpub: BIP32Interface, xprv: BIP32Interface, network: IChain) {
    this.xpub = xpub;
    this.xprv = xprv;
    this.connection = new Connection(network.rpc!, "confirmed");
    this.keypair = Keypair.fromSeed(this.xprv.privateKey as Uint8Array);
    this.network = network;
  }

  public toPrivateKey() {
    return bs58.encode(this.keypair.secretKey);
  }

  public toAddress() {
    return this.keypair.publicKey.toBase58();
  }

  public validateAddress(address: string) {
    try {
      return PublicKey.isOnCurve(new PublicKey(address));
    } catch (error) {
      return false;
    }
  }

  public async balance() {
    const destAddr = this.keypair.publicKey;
    const daltonBalance = await this.connection.getBalance(destAddr);
    return daltonBalance > 0 ? daltonBalance / BBA_DALTON_UNIT : 0;
  }

  public async balances(): Promise<IWalletBalance> {
    const nativeBalance = await this.balance();
    const DEFAULT_PRICE = await getBBAPrice();
    return {
      native: {
        token: {
          name: "BBA",
          symbol: "BBA",
          address: {},
          decimals: 9,
          logoURI: this.network.logo,
          price: 0,
        },
        balance: nativeBalance * BBA_DALTON_UNIT,
        balanceFormatted: nativeBalance,
        fiat: Number((nativeBalance * DEFAULT_PRICE).toFixed(2)),
        isNative: true,
      },
      erc20: [],
    };
  }

  public async stats(): Promise<IWalletStat> {
    return {
      fiatValueNative: 0,
      fiatValueChangeNative: 0,
      fiatPercentageChangeNative: 0,
      fiatValue: 0,
      fiatValueChange: 0,
      fiatPercentageChange: 0,
    };
  }

  public async createTransaction(
    address: string,
    amount: number
  ): Promise<Transaction> {
    return new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: this.keypair.publicKey,
        toPubkey: new PublicKey(address),
        daltons: BBA_DALTON_UNIT * amount,
      })
    );
  }

  public sendTransaction(transaction: Transaction): Promise<string> {
    return this.connection.sendTransaction(transaction, [this.keypair]);
  }

  public async getTransactions(numTx: number = 100) {
    const DEFAULT_PRICE = await getBBAPrice();
    const transactionList = await this.connection.getSignaturesForAddress(
      this.keypair.publicKey,
      { limit: numTx }
    );

    const signatureList = transactionList.map(
      (transaction) => transaction.signature
    );

    const details = await this.connection.getParsedTransactions(signatureList, {
      commitment: "confirmed",
      maxSupportedTransactionVersion: 0,
    });

    const list: any[] = [];
    transactionList.map((transaction, i) => {
      const instructions = details[i]?.transaction.message
        .instructions as ParsedInstruction[];
      instructions.map((instruction, n) => {
        const parsed = instruction.parsed;
        const info = parsed.info;

        switch (parsed.type) {
          case "transfer":
            const type = info.source === this.toAddress() ? "sent" : "received";
            const value = info.daltons;
            const valueFormatted = value > 0 ? value / BBA_DALTON_UNIT : 0;
            list.push({
              type,
              txid: transaction.signature,
              source: info.source,
              destination: info.destination,
              value,
              valueFormatted,
              fiat: (valueFormatted * DEFAULT_PRICE).toFixed(2),
              isNative: true,
              timestamp: (transaction.blockTime || 0) * 1000,
            });
            break;

          default:
            break;
        }
      });
    });

    return list.sort((a, b) => b.timestamp - a.timestamp);
  }

  public async getEstimatedFee(tx: Transaction) {
    tx.feePayer = this.keypair.publicKey;
    tx.recentBlockhash = (await this.connection.getLatestBlockhash()).blockhash;
    const estimatedFee = (await tx.getEstimatedFee(this.connection)) || 0;
    return estimatedFee / BBA_DALTON_UNIT;
  }

  public async estimateMaxTransfer(address: string) {
    const tx = await this.createTransaction(address, 0.000001);
    const fee = await this.getEstimatedFee(tx);
    const balance = await this.balance();
    const estimated =
      balance > fee
        ? subtract(balance * BBA_DALTON_UNIT, fee * BBA_DALTON_UNIT)
        : 0;
    return estimated / BBA_DALTON_UNIT;
  }
}
