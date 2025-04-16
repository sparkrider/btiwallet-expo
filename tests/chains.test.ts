// FILEPATH: /Users/ireshmadhusankha/Projects/Crypto/BBA/bbawallet/tests/chains.test.ts
import * as bip39 from "bip39";
import {
  seedBuilder,
  sweepBuilder,
  accountBuilder,
  builder,
} from "../libraries/chains/index";
import { BBAChain, SingleBBAChain } from "../libraries/chains/bba"; // Import these from their actual locations
import { EVMChain } from "../libraries/chains/evm"; // Import these from their actual locations
import BIP32Factory from "bip32";
import * as ecc from "tiny-secp256k1";

import Networks from "@/constants/Chains";

const bip32 = BIP32Factory(ecc);

describe("seedBuilder", () => {
  it("should return a seed from a mnemonic", async () => {
    const mnemonic = bip39.generateMnemonic();
    const seed = await seedBuilder(mnemonic);
    expect(seed).toBeDefined();
  });
});

describe("sweepBuilder", () => {
  it("should return a SingleBBAChain instance for BBA network", () => {
    const result = sweepBuilder({
      privKey: "yourPrivateKey",
      network: Networks.filter((n) => !n.isTestnet)[0],
    });
    expect(result).toBeInstanceOf(SingleBBAChain);
  });
});

describe("accountBuilder", () => {
  it("should return a BBAChain instance for BBA network", () => {
    const xprv = bip32.fromSeed(Buffer.from("yourSeed", "hex")).toBase58();
    const result = accountBuilder({
      xprv,
      network: Networks.filter((n) => !n.isTestnet)[0],
    });
    expect(result).toBeInstanceOf(BBAChain);
  });

  it("should return an EVMChain instance for ETH network", () => {
    const xprv = bip32.fromSeed(Buffer.from("yourSeed", "hex")).toBase58();
    const result = accountBuilder({
      xprv,
      network: Networks.filter((n) => !n.isTestnet)[1],
    });
    expect(result).toBeInstanceOf(EVMChain);
  });

  it("should throw an error for unsupported networks", () => {
    const xprv = bip32.fromSeed(Buffer.from("yourSeed", "hex")).toBase58();
    expect(() =>
      accountBuilder({
        xprv,
        network: Networks.filter((n) => !n.isTestnet)[2],
      })
    ).toThrow("Unsupport network: Unsupported Network");
  });
});

describe("builder", () => {
  it("should return a BBAChain instance for BBA network", () => {
    const seed = "yourSeed";
    const result = builder({
      seed,
      network: Networks.filter((n) => !n.isTestnet)[0],
      index: 0,
    });
    expect(result).toBeInstanceOf(BBAChain);
  });
});
