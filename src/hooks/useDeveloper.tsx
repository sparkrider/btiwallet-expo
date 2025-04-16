import * as React from "react";
import { DeveloperContext } from "../contexts/developer";

// This hook can be used to access the user info.
export function useDeveloper() {
  const value = React.useContext(DeveloperContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useDeveloper must be wrapped in a <DeveloperProvider />");
    }
  }

  return value;
}
