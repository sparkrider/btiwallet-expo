import * as React from "react";
import { SessionContext } from "../contexts/session";

// This hook can be used to access the user info.
export function useSession() {
  const value = React.useContext(SessionContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useSession must be wrapped in a <SessionProvider />");
    }
  }

  return value;
}
