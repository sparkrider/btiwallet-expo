import { IChain } from "../../libraries/types";

export default {
  // Mainnets
  mainnet: [
    {
      type: 829,
      name: "BBACHAIN",
      chain: "BBA",
      logo: require("../../assets/images/chain/BBA.png"),
      rpc: "https://api-mainnet.bbachain.com",
      coin: "BBA",
      explorer: "https://bbascan.com",
    },
    {
      type: 60,
      name: "Ethereum",
      chain: "ETH",
      logo: require("../../assets/images/chain/ETH.png"),
      rpc: "https://mainnet.infura.io/v3/9b25ca4508f745ce9c3272e93438d67e",
      coin: "ETH",
      chainId: "0x1",
      explorer: "https://etherscan.io",
    },
    {
      type: 60,
      name: "Binance Smart Chain",
      chain: "BSC",
      logo: require("../../assets/images/chain/BNB.png"),
      rpc: "https://binance.llamarpc.com",
      coin: "BNB",
      chainId: "0x38",
      explorer: "https://bscscan.com",
    },
  ] as IChain[],
  // Testnets
  testnet: [
    {
      type: 829,
      name: "BBACHAIN",
      chain: "BBA",
      logo: require("../../assets/images/chain/BBA-testnet.png"),
      rpc: "https://api-testnet.bbachain.com",
      coin: "BBA",
      explorer: "https://bbascan.com",
    },
    {
      type: 60,
      name: "Ethereum",
      chain: "ETH",
      logo: require("../../assets/images/chain/ETH-goerli.png"),
      rpc: "https://goerli.infura.io/v3/9b25ca4508f745ce9c3272e93438d67e",
      coin: "ETH",
      chainId: "0x5",
      explorer: "https://goerli.etherscan.io",
    },
    {
      type: 60,
      name: "Binance Smart Chain",
      chain: "BSC",
      logo: require("../../assets/images/chain/BNB-testnet.png"),
      rpc: "https://data-seed-prebsc-1-s1.bnbchain.org:8545",
      coin: "BNB",
      chainId: "0x61",
      explorer: "https://testnet.bscscan.com",
    },
  ] as IChain[],
};
