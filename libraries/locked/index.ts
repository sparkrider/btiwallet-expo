import * as CRYPTO from "../crypto";
import { IDecryptWallet, IEncryptWallet } from "../types";

export function lock(wallet: IDecryptWallet, password: string): IEncryptWallet {
  const salt = CRYPTO.generateSalt().toString();
  const eKey = CRYPTO.generateKey(password, salt).toString();
  const encrypted = CRYPTO.encryption(wallet, eKey);
  return {
    encrypted,
    salt,
  };
}

export function unlock(
  wallet: IEncryptWallet,
  password: string
): IDecryptWallet {
  try {
    const eKey = CRYPTO.generateKey(password, wallet.salt).toString();
    return CRYPTO.decryption(wallet.encrypted, eKey);
  } catch (error) {
    throw Error("Incorrect password");
  }
}
