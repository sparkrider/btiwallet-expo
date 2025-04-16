import { BytesLike, HDNodeWallet, TransactionRequest, ethers } from "ethers";
import { BIP32Interface } from "bip32/types/bip32";
import {
  IAccount,
  INCOME_TYPE,
  IChain,
  IWalletBalance,
  IWalletStat,
} from "../../types";
import Moralis from "moralis";
import { EvmChain, EvmNetWorthResultJSON } from "@moralisweb3/common-evm-utils";
import { apiUrl } from "@/constants/URLs";
import { moralisApiKey } from "@/constants/Keys";

const isPrivate = (text: string) => {
  try {
    return true;
  } catch (error) {
    return false;
  }
};

export function checkIncomeDataETH(data: string) {
  if (ethers.isAddress(data)) {
    return INCOME_TYPE.PUBLIC_KEY;
  } else if (isPrivate(data)) {
    return INCOME_TYPE.PRIVATE_KEY;
  } else {
    return INCOME_TYPE.INVALID;
  }
}

export class SingleEVMChain implements IAccount {
  private provider: ethers.JsonRpcProvider;
  private wallet: ethers.Wallet;
  private network: IChain;
  /**
   * @deprecated
   */
  xpub: BIP32Interface;

  constructor(privateKey: string, network: IChain) {
    this.xpub = {} as BIP32Interface;
    this.provider = new ethers.JsonRpcProvider(network.rpc);
    this.wallet = new ethers.Wallet(privateKey, this.provider);
    this.network = network;
  }

  public toPrivateKey() {
    return this.wallet.privateKey;
  }

  public toAddress() {
    return this.wallet.address;
  }

  public validateAddress(address: string) {
    try {
      return ethers.isAddress(address);
    } catch (error) {
      return false;
    }
  }

  public async balance() {
    const balance = await this.provider.getBalance(this.wallet.address);
    return Number(ethers.formatEther(balance));
  }

  public async balances() {
    let balances: IWalletBalance = {} as IWalletBalance;
    try {
      const response = await fetch(
        `${apiUrl!}/wallet/evm/balances/${this.wallet.address}/${
          this.network.chainId
        }`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          } as HeadersInit, // Cast headers to HeadersInit
        }
      );
      const result = await response.json();
      balances = result;
    } catch (error: any) {
      throw new Error("Error fetching balances");
    }
    if (balances.native == null) {
      const nativeBalanceFormatted = await this.balance();
      balances.native = {
        balance: Number(ethers.parseEther(nativeBalanceFormatted.toString())),
        balanceFormatted: nativeBalanceFormatted,
        fiat: 0,
        token: {
          address: {},
          decimals: 18,
          logoURI: this.network.logo,
          name: this.network.name,
          symbol: this.network.symbol || "",
          price: 0,
        },
        isNative: true,
      };
    }

    return {
      ...balances,
      ...{ erc20: balances.erc20.filter((token: any) => !token.isNative) },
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
    amount: number,
    data: string | null = null
  ) {
    const tx = {
      from: this.wallet.address,
      to: address,
      value: ethers.parseEther(amount.toString()),
      data,
    };
    return tx;
  }

  public async sendTransaction(transaction: any) {
    const txResponse = await this.wallet.sendTransaction(transaction);
    await txResponse.wait();
    return txResponse.hash;
  }

  public async getTransactions(numTx: number = 100) {
    return [];
  }

  public async getEstimatedFee(tx: any) {
    const gas = await this.provider.estimateGas(tx);
    const gasPrice = (await this.provider.getFeeData()).gasPrice!;
    //console.log(gas, gasPrice);

    return gas * gasPrice;
  }

  public async estimateMaxTransfer(address: string) {
    const balance = await this.balance();
    const estimatedFee = await this.getEstimatedFee(
      await this.createTransaction(address, parseFloat(balance.toString()))
    );
    return (
      parseFloat(balance.toString()) -
      parseFloat(ethers.formatEther(estimatedFee))
    );
  }
}
export class EVMChain implements IAccount {
  private provider: ethers.JsonRpcProvider;
  private wallet: HDNodeWallet;
  private network: IChain;
  /**
   * @deprecated
   */
  xpub: BIP32Interface;

  constructor(xpub: BIP32Interface, xprv: BIP32Interface, network: IChain) {
    this.xpub = xpub;
    this.provider = new ethers.JsonRpcProvider(network.rpc);
    this.wallet = ethers.HDNodeWallet.fromExtendedKey(xprv.toBase58()).connect(
      this.provider
    ) as HDNodeWallet;
    this.network = network;
  }

  public toPrivateKey() {
    return this.wallet.privateKey;
  }

  public toAddress() {
    return this.wallet.address;
  }

  public validateAddress(address: string) {
    try {
      return ethers.isAddress(address);
    } catch (error) {
      return false;
    }
  }

  public async balance() {
    const balance = await this.provider.getBalance(this.wallet.address);
    return Number(ethers.formatEther(balance));
  }

  public async balances() {
    let balances: IWalletBalance = {} as IWalletBalance;
    try {
      const response = await fetch(
        `${apiUrl!}/wallet/evm/balances/${this.wallet.address.toLocaleLowerCase()}/${
          this.network.chainId
        }`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          } as HeadersInit, // Cast headers to HeadersInit
        }
      );
      const result = await response.json();

      balances = result;
    } catch (error: any) {
      throw new Error("Error fetching balances");
    }
    if (balances.native == null) {
      const nativeBalanceFormatted = await this.balance();
      balances.native = {
        balance: Number(ethers.parseEther(nativeBalanceFormatted.toString())),
        balanceFormatted: nativeBalanceFormatted,
        fiat: 0,
        token: {
          address: {},
          decimals: 18,
          logoURI: this.network.logo,
          name: this.network.name,
          symbol: this.network.symbol || "",
          price: 0,
        },
        isNative: true,
      };
    }

    return await this.formatBalances({
      ...balances,
      ...{ erc20: balances.erc20.filter((token: any) => !token.isNative) },
    });
  }

  public async stats(): Promise<IWalletStat> {
    try {
      await Moralis.start({
        apiKey: moralisApiKey,
      });
    } catch (e) {}
    let networth: EvmNetWorthResultJSON = {} as EvmNetWorthResultJSON;
    try {
      networth = (
        await Moralis.EvmApi.wallets.getWalletNetWorth({
          excludeSpam: true,
          excludeUnverifiedContracts: true,
          address: this.wallet.address.toLocaleLowerCase(),
          chains: [this.network.chainId!],
        })
      ).toJSON();
    } catch (e) {
      throw new Error("Error fetching stats");
    }
    return {
      fiatValueNative: Number(networth.chains[0].native_balance_usd),
      fiatValueChangeNative: 0,
      fiatPercentageChangeNative: 0,
      fiatValueTokens: Number(networth.chains[0].token_balance_usd),
      fiatValueChangeTokens: 0,
      fiatPercentageChangeTokens: 0,
      fiatValue: Number(networth.chains[0].networth_usd),
      fiatValueChange: 0,
      fiatPercentageChange: 0,
    };
  }

  public async createTransaction(
    address: string,
    amount: number,
    data: string | null = null
  ) {
    const tx = {
      from: this.wallet.address,
      to: address,
      value: ethers.parseEther(amount.toString()),
      data,
    };
    return tx;
  }

  public async sendTransaction(transaction: any) {
    const txResponse = await this.wallet.sendTransaction(
      transaction as TransactionRequest
    );
    await txResponse.wait();
    return txResponse.hash;
  }

  // public async getTransactions(numTx: number = 100) {
  //   let txs: any[] = [];
  //   try {
  //     const response = await fetch(
  //       `https://deep-index.moralis.io/api/v2.2/${this.wallet.address}/verbose?chain=${this.network.chainId}&order=DESC&limit=${numTx}`,
  //       {
  //         method: "GET",
  //         headers: {
  //           Accept: "application/json",
  //           "X-API-Key":
  //             "DDOoO5qW0xl6Y1sDE5yKJ1FhvSksfjATVYnClCMK6kJycuOOIE8r1ljCUEFWrN2U",
  //         } as HeadersInit, // Cast headers to HeadersInit
  //       }
  //     );

  //     const result = (await response.json()).result;
  //     const nativeTxs = result.filter((tx: any) => {
  //       return Number(tx.value) > 0 && tx.input === "0x";
  //     });
  //     const erc20Transfers = result
  //       .filter((tx: any) => tx.decoded_call !== null)
  //       .filter((tx: any) => tx.decoded_call.label === "transfer");
  //     txs = nativeTxs.map((tx: any) => {
  //       return {
  //         type:
  //           tx.from_address === this.wallet.address.toLocaleLowerCase()
  //             ? "sent"
  //             : "received",
  //         txid: tx.hash,
  //         source: tx.from_address,
  //         destination: tx.to_address,
  //         value: Number(ethers.formatUnits(tx.value, "ether")),
  //         fiat: 0,
  //       };
  //     });
  //     console.log(txs);
  //   } catch (error: any) {
  //     console.log(error);
  //   }

  //   return txs;
  // }

  public async getTransactions(numTx: number = 100) {
    let txs: any[] = [];
    try {
      const response = await fetch(
        `${apiUrl!}/wallet/evm/transfers/${this.wallet.address.toLocaleLowerCase()}/${
          this.network.chainId
        }`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          } as HeadersInit, // Cast headers to HeadersInit
        }
      );

      const result = await response.json();

      const nativeTransfers = result.native;
      const erc20Transfers = result.erc20;
      const erc721Transfers = result.erc721;
      const erc1155Transfers = result.erc1155;

      txs = nativeTransfers
        .map((tx: any) => {
          return { ...tx, ...{ txid: tx.txId } };
        })
        .concat(
          erc20Transfers.map((tx: any) => {
            return { ...tx, ...{ txid: tx.txId } };
          })
        );
    } catch (error: any) {
      throw new Error("Error fetching transactions");
    }
    //shoult be sort by timestamp
    return txs.sort((a, b) => {
      return b.timestamp - a.timestamp;
    });
  }

  public async getEstimatedFee(tx: any) {
    const gas = await this.provider.estimateGas(tx);
    const gasPrice = (await this.provider.getFeeData()).gasPrice!;
    //console.log(gas, gasPrice);

    return gas * gasPrice;
  }

  public async estimateMaxTransfer(address: string) {
    const balance = await this.balance();
    const estimatedFee = await this.getEstimatedFee(
      await this.createTransaction(address, balance)
    );
    return balance - parseFloat(ethers.formatEther(estimatedFee));
  }

  /**
   * @deprecated
   */
  public async formatBalances(balances: any) {
    const WETH: {
      [key: string]: string;
    } = {
      "0x1": "0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2",
      "0x38": "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",
    };
    try {
      await Moralis.start({ apiKey: moralisApiKey });
    } catch (e) {}
    try {
      const responseERC20 = await Moralis.EvmApi.token.getMultipleTokenPrices(
        {
          chain: this.network.chainId,
          include: "percent_change",
        },
        {
          tokens: [
            ...balances.erc20.map((balance: any) => {
              return {
                tokenAddress: balance.token.address[this.network.chainId!],
              };
            }),
            ...[{ tokenAddress: WETH[this.network.chainId!] }],
          ],
        }
      );

      return {
        native: {
          ...balances.native,
          ...{
            token: {
              ...balances.native.token,
              ...{
                priceChange:
                  (Number(
                    responseERC20.toJSON()[balances.erc20.length][
                      "24hrPercentChange"
                    ]
                  ) *
                    balances.native.token.price) /
                  100,
                priceChangePercentage: Number(
                  responseERC20.toJSON()[balances.erc20.length][
                    "24hrPercentChange"
                  ]
                ),
              },
            },
          },
        },
        erc20: balances.erc20.map((balance: any, index: number) => {
          return {
            ...balance,
            ...{
              token: {
                ...balance.token,
                ...{
                  priceChange:
                    (Number(
                      responseERC20.toJSON()[index]["24hrPercentChange"]
                    ) *
                      balance.token.token.price) /
                    100,
                  priceChangePercentage: Number(
                    responseERC20.toJSON()[index]["24hrPercentChange"]
                  ),
                },
              },
            },
          };
        }),
      };
    } catch (e) {
      return {
        native: {
          ...balances.native,
          ...{
            token: {
              ...balances.native.token,
              ...{
                priceChange: 0,
                priceChangePercentage: 0,
              },
            },
          },
        },
        erc20: balances.erc20.map((balance: any) => {
          return {
            ...balance,
            ...{
              token: {
                ...balance.token,
                ...{
                  priceChange: 0,
                  priceChangePercentage: 0,
                },
              },
            },
          };
        }),
      };
    }
  }
}
