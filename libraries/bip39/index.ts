import * as bip39 from "bip39";

export function generateMnemonic(length: number = 128) {
  return bip39.generateMnemonic(length);
}

export function validateMnemonic(mnemonic: string) {
  return bip39.validateMnemonic(mnemonic);
}

export function getRandomWord() {
  return bip39.wordlists.EN[Math.floor(Math.random() * 2048)];
}
