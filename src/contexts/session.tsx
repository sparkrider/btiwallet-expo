import * as React from "react";

// Hooks
import { useStorage } from "../hooks/useStorage";

// Libraries
import { Chains, LOCKED } from "../../libraries";
import { IDecryptWallet, IEncryptWallet } from "../../libraries/types";

interface SessionState {
  eWallets: IEncryptWallet | null;
  dWallets: IDecryptWallet | null;
  isLocked: boolean;
  isLoading: boolean;
  signIn: (password: string) => void;
  signOut: () => void;
  importPhrase: (phrase: string, password: string) => Promise<boolean>;
  removePhrase: () => void;
}

export const SessionContext = React.createContext<SessionState>(
  {} as SessionState
);

export function SessionProvider(props: { children: React.ReactNode }) {
  const [[isWalletsLoading, eWallets], setEWallets] =
    useStorage<IEncryptWallet>("wallets");

  const [dWallets, setDWallets] = React.useState<IDecryptWallet | null>(null);

  async function importMnemonic(mnemonic: string, password: string) {
    try {
      const seedHex = await Chains.seedBuilder(mnemonic);
      const wallet = {
        phrase: mnemonic,
        mnemonic,
        seed: seedHex,
      } as IDecryptWallet;
      setDWallets(wallet);
      const encrypted = LOCKED.lock(wallet, password);
      setEWallets(encrypted);
      return true;
    } catch (error) {
      return false;
    }
  }

  return (
    <SessionContext.Provider
      value={{
        eWallets,
        dWallets,
        isLocked: !!eWallets && !dWallets,
        isLoading: !!isWalletsLoading,
        signIn(pass) {
          if (eWallets) {
            const decrypted = LOCKED.unlock(eWallets, pass);
            setDWallets(decrypted);
            return true;
          }
          return false;
        },
        signOut() {
          setDWallets(null);
        },
        importPhrase: importMnemonic,
        removePhrase() {
          setEWallets(null);
        },
      }}
    >
      {props.children}
    </SessionContext.Provider>
  );
}
