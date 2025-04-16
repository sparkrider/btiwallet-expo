import * as React from "react";
import { ContactContext } from "../contexts/contact";

// This hook can be used to access the user info.
export function useContact() {
  const value = React.useContext(ContactContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useContact must be wrapped in a <ContactProvider />");
    }
  }

  return value;
}
