import { IAccount, IAsset, IAssetBalance, IChain } from "libraries/types";
import { BBANative } from "./bba/native";
import { EVMNative } from "./evm/native";
import { ERC20 } from "./evm/erc20";

export function Native(
  walletBalances: IAssetBalance,
  network: IChain,
  account: IAccount
): IAsset {
  switch (network.chain) {
    case "bba":
      return new BBANative(walletBalances, network, account);
    // file deepcode ignore DuplicateCaseBody: <please specify a reason of ignoring this>
    case "bba_testnet":
      return new BBANative(walletBalances, network, account);
    case "bsc":
      return new EVMNative(walletBalances, network, account);
    case "bsc_testnet":
      return new EVMNative(walletBalances, network, account);
    case "eth":
      return new EVMNative(walletBalances, network, account);
    case "goerli":
      return new EVMNative(walletBalances, network, account);
    default:
      return new EVMNative(walletBalances, network, account);
  }
}

export function Token(
  walletBalances: IAssetBalance,
  network: IChain,
  account: IAccount
): IAsset {
  switch (network.chain) {
    case "bba":
      return new ERC20(walletBalances, network, account);
    case "bba_testnet":
      return new ERC20(walletBalances, network, account);
    case "eth":
      return new ERC20(walletBalances, network, account);
    case "goerli":
      return new ERC20(walletBalances, network, account);
    case "bsc":
      return new ERC20(walletBalances, network, account);
    case "bsc_testnet":
      return new ERC20(walletBalances, network, account);
    default:
      return new ERC20(walletBalances, network, account);
  }
}
