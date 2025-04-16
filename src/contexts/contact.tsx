import * as React from "react";
import { concat, find, findIndex, indexOf, remove } from "lodash";

// Contexts & Hooks
import { useStorage } from "../hooks/useStorage";

// Libraries
import { IContact } from "../../libraries/types";

function upsert<T>(array: T[], condition: any, data: T) {
  const match = find(array, condition);
  if (match) {
    const index = indexOf(array, find(array, condition));
    array.splice(index, 1, data);
  } else {
    array.push(data);
  }
  return array;
}

export interface IContactState {
  contacts: IContact[];
  isLoading: boolean;
  addContact: (contact: IContact) => void;
  editContact: (uuid: string, contact: IContact) => void;
  deleteContact: (uuid: string) => void;
}

export const ContactContext = React.createContext<IContactState>(
  {} as IContactState
);

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [[isLoading, contacts], setContacts] =
    useStorage<IContact[]>("address-book");

  return (
    <ContactContext.Provider
      value={{
        contacts: contacts || [],
        isLoading,
        addContact(contact: IContact) {
          if (!contacts) {
            setContacts([contact]);
            return;
          }
          setContacts([...contacts, contact]);
        },
        editContact(uuid, contact) {
          if (!contacts) {
            throw new Error("Address Book is empty.");
          }
          setContacts([...upsert(contacts, { uuid }, contact)]);
        },
        deleteContact(uuid) {
          if (!contacts) {
            throw new Error("Address Book is empty.");
          }
          setContacts(remove(contacts, (item) => item.uuid !== uuid));
        },
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}
