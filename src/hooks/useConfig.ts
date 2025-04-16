import ConfigContext from "@/contexts/config";
import * as React from "react";

// This hook can be used to access the user info.
export function useConfig() {
  const value = React.useContext(ConfigContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useConfig must be wrapped in a <ConfigProvider />");
    }
  }

  return value;
}
