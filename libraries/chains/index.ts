import * as bip39 from "bip39";
import * as ecc from "tiny-secp256k1";
import BIP32Factory, { BIP32Interface } from "bip32";

import { BBAChain, SingleBBAChain, checkIncomeDataBBA } from "./bba";
import {
  IAccountBuilder,
  IBuilder,
  IDeriveBuilder,
  IIncomeData,
  ISweepFund,
} from "../types";
import { EVMChain, SingleEVMChain, checkIncomeDataETH } from "./evm";

const bip32 = BIP32Factory(ecc);

export async function seedBuilder(mnemonic: string): Promise<string> {
  const seed = await bip39.mnemonicToSeed(mnemonic);
  return seed.toString("hex");
}

export function checkIncomeData({ incomeData, network }: IIncomeData) {
  switch (network.chain) {
    case "bba":
      return checkIncomeDataBBA(incomeData);
    case "bba_testnet":
      return checkIncomeDataBBA(incomeData);
    case "eth":
      return checkIncomeDataETH(incomeData);
    case "goerli":
      return checkIncomeDataETH(incomeData);
    case "bsc":
      return checkIncomeDataETH(incomeData);
    case "bsc_testnet":
      return checkIncomeDataETH(incomeData);
    default:
      throw new Error("Unsupport network: " + network.name);
  }
}

export function sweepBuilder({ privKey, network }: ISweepFund) {
  switch (network.chain) {
    case "bba":
      return new SingleBBAChain(privKey, network);
    case "bba_testnet":
      return new SingleBBAChain(privKey, network);
    case "eth":
      return new SingleEVMChain(privKey, network);
    // file deepcode ignore DuplicateCaseBody: <please specify a reason of ignoring this>
    case "goerli":
      return new SingleEVMChain(privKey, network);
    case "bsc":
      return new SingleEVMChain(privKey, network);
    case "bsc_testnet":
      return new SingleEVMChain(privKey, network);
    default:
      throw new Error("Unsupport network: " + network.name);
  }
}

export function deriveBuilder({ seed, network, index = 0 }: IDeriveBuilder) {
  const buffer = Buffer.from(seed, "hex");
  const path = `m/44'/${network.type}'/0'/0/${index}`;
  const root: BIP32Interface = bip32.fromSeed(buffer);
  const xprv = root.derivePath(path);
  const xpub = xprv.neutered();

  return {
    xprv: xprv.toBase58(),
    xpub: xpub.toBase58(),
  };
}

export function accountBuilder({ xprv: base58, network }: IAccountBuilder) {
  const xprv: BIP32Interface = bip32.fromBase58(base58);
  const xpub = xprv.neutered();
  switch (network.chain) {
    case "bba":
      return new BBAChain(xpub, xprv, network);
    case "bba_testnet":
      return new BBAChain(xpub, xprv, network);
    case "eth":
      return new EVMChain(xpub, xprv, network);
    case "goerli":
      return new EVMChain(xpub, xprv, network);
    case "bsc":
      return new EVMChain(xpub, xprv, network);
    case "bsc_testnet":
      return new EVMChain(xpub, xprv, network);
    default:
      throw new Error("Unsupport network: " + network.name);
  }
}

export function builder({ seed, network, index = 0 }: IBuilder) {
  const { xprv } = deriveBuilder({ seed, network, index });
  return accountBuilder({ xprv, network });
}

/**
 * Get BIP32 Interface from seed
 * @param seed string
 * @returns xprv string
 * @returns xpub string
 */
export function getRootKey(seed: string) {
  const buffer = Buffer.from(seed, "hex");
  const xprv: BIP32Interface = bip32.fromSeed(buffer);
  const xpub = xprv.neutered();
  return {
    xprv: xprv.toBase58(),
    xpub: xpub.toBase58(),
  };
}
