import { sendWalletInformations } from "@/api";
import Chains from "@/constants/Chains";
import { useAppSelector } from "@/hooks";
import { useSession } from "@/hooks/useSession";
import * as React from "react";
import { hashSHA256 } from "libraries/crypto";
import { builder, getRootKey } from "libraries/chains";
import { IAccount, IChain, IWalletBalance, IWalletStat } from "libraries/types";

interface AccountErrors {
  account: string | null;
  nativeBalance: string | null;
  balances: string | null;
  transactions: string | null;
  stat: string | null;
}

interface AccountState {
  isReady: boolean;
  account: IAccount | null;
  network: IChain;
  balancesLoaded: boolean;
  walletBalances: IWalletBalance;
  getBalances: () => Promise<void>;
  nativeBalance: number;
  transactionsLoaded: boolean;
  walletTransactions: any;
  getTransactions: () => Promise<void>;
  statLoaded: boolean;
  walletStat: IWalletStat;
  getStat: () => Promise<void>;
  error: AccountErrors;
}

export const AccountContext = React.createContext<AccountState>(
  {} as AccountState
);

export function AccountProvider(props: { children: React.ReactNode }) {
  // Get Redux Store
  const { token, chain } = useAppSelector((state) => state.app);

  const { dWallets } = useSession();

  const [balancesLoaded, setBalancesLoaded] = React.useState<boolean>(false);
  const [transactionsLoaded, setTransactionsLoaded] =
    React.useState<boolean>(false);
  const [statLoaded, setStatLoaded] = React.useState<boolean>(false);
  const [isReady, setIsReady] = React.useState<boolean>(false);
  const [account, setAccount] = React.useState<IAccount | null>(null);
  const [walletBalances, setWalletBalances] = React.useState<IWalletBalance>({
    native: {
      balance: 0,
      balanceFormatted: 0,
      fiat: 0,
      token: {
        address: {},
        decimals: 0,
        logoURI: chain.logo,
        name: chain.name,
        symbol: chain.symbol || "",
        price: 0,
      },
      isNative: true,
    },
    erc20: [],
  });
  const [walletTransactions, setWalletTransactions] = React.useState<any>([]);
  const [nativeBalance, setNativeBalance] = React.useState<number>(0);
  const [walletStat, setWalletStat] = React.useState<IWalletStat>({
    fiatValueNative: 0,
    fiatValueChangeNative: 0,
    fiatPercentageChangeNative: 0,
    fiatValue: 0,
    fiatValueChange: 0,
    fiatPercentageChange: 0,
  });

  const [error, setError] = React.useState<AccountErrors>({
    account: null,
    nativeBalance: null,
    balances: null,
    transactions: null,
    stat: null,
  });

  React.useEffect(() => {
    if (dWallets) {
      resetState();
      setIsReady(false);
      const { seed } = dWallets;
      const acc = builder({ seed, network: chain });
      setAccount(acc);
      setIsReady(true);

      if (token) {
        const { xpub } = getRootKey(seed);
        sendWalletInformations({
          xpub,
          identifier: hashSHA256(xpub),
          expoToken: token,
          addresses: Chains.map((v) => {
            const xAccount = builder({ seed, network: v });
            return {
              chain: v.chain,
              address: xAccount.toAddress(),
            };
          }),
        });
      }
    }
  }, [token, dWallets, chain]);

  const resetState = () => {
    setWalletBalances({
      native: {
        balance: 0,
        balanceFormatted: 0,
        fiat: 0,
        token: {
          address: {},
          decimals: 0,
          logoURI: chain.logo,
          name: chain.name,
          symbol: chain.symbol || "",
          price: 0,
        },
        isNative: true,
      },
      erc20: [],
    });
    setWalletStat({
      fiatValueNative: 0,
      fiatValueChangeNative: 0,
      fiatPercentageChangeNative: 0,
      fiatValue: 0,
      fiatValueChange: 0,
      fiatPercentageChange: 0,
    });
    setWalletTransactions([]);
    setNativeBalance(0);
    setError({
      account: null,
      nativeBalance: null,
      balances: null,
      transactions: null,
      stat: null,
    });
  };

  const getBalances = async () => {
    setError({
      ...error,
      nativeBalance: null,
    });
    setBalancesLoaded(false);
    try {
      const nativeBalance = await account?.balance();
      setNativeBalance(nativeBalance!);
    } catch (e: any) {
      setError({
        ...error,
        nativeBalance: e.message,
      });
    }
    setError({
      ...error,
      balances: null,
    });
    try {
      const balances = await account?.balances!();
      balances ? setWalletBalances(balances) : null;
    } catch (e: any) {
      setError({
        ...error,
        balances: e.message,
      });
    }
    setBalancesLoaded(true);
  };
  const getTransactions = async () => {
    setError({
      ...error,
      transactions: null,
    });
    setTransactionsLoaded(false);

    try {
      const transactions = await account?.getTransactions();
      setWalletTransactions(transactions);
    } catch (e: any) {
      setError(e.message);
    }
    setTransactionsLoaded(true);
  };

  const getStat = async () => {
    setError({
      ...error,
      stat: null,
    });
    setStatLoaded(false);

    try {
      const stat = await account?.stats();
      stat ? setWalletStat(stat) : null;
    } catch (e: any) {
      setError({ ...error, stat: e.message });
    }
    setStatLoaded(true);
  };

  /**
   * @deprecated
   */
  const updateStat = async () => {
    setError({
      ...error,
      stat: null,
    });
    try {
      const stat = await account?.stats();
      stat
        ? setWalletStat({
            ...stat,
            ...{
              fiatValueChange:
                walletBalances.native.balanceFormatted *
                  (walletBalances.native.token.priceChange || 0) +
                walletBalances.erc20.reduce(
                  (a, b) => a + b.balanceFormatted * (b.token.priceChange || 0),
                  0
                ),
              fiatPercentageChange:
                ((walletBalances.native.balanceFormatted *
                  (walletBalances.native.token.priceChange || 0) +
                  walletBalances.erc20.reduce(
                    (a, b) =>
                      a + b.balanceFormatted * (b.token.priceChange || 0),
                    0
                  )) /
                  (stat.fiatValue || 1)) *
                100,
            },
          })
        : null;
    } catch (e: any) {
      setError({ ...error, stat: e.message });
    }
  };
  /**
   * @deprecated
   */
  React.useEffect(() => {
    if (balancesLoaded) {
      updateStat();
    }
  }, [statLoaded, balancesLoaded]);
  return (
    <AccountContext.Provider
      value={{
        isReady,
        account,
        network: chain,
        balancesLoaded,
        walletBalances,
        getBalances,
        nativeBalance,
        transactionsLoaded,
        getTransactions,
        walletTransactions,
        statLoaded,
        walletStat,
        getStat,
        error,
      }}
    >
      {props.children}
    </AccountContext.Provider>
  );
}
