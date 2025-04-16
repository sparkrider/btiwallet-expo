import * as React from "react";
import { AccountContext } from "../contexts/account";

// This hook can be used to access the user info.
export function useAccount() {
  const value = React.useContext(AccountContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useAccount must be wrapped in a <AccountProvider />");
    }
  }

  return value;
}
