import * as React from "react";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { UseStateHook, useAsyncState } from "../contexts/reducer";

export async function setStorageItemAsync(key: string, value: string | null) {
  if (Platform.OS === "web") {
    try {
      if (value === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, value);
      }
    } catch (e) {
      console.error("Local storage is unavailable:", e);
    }
  } else {
    if (value == null) {
      await SecureStore.deleteItemAsync(key);
    } else {
      await SecureStore.setItemAsync(key, value);
    }
  }
}

export function useStorage<T>(key: string): UseStateHook<T> {
  // Public
  const [state, setState] = useAsyncState<T>();

  // Get
  React.useEffect(() => {
    if (Platform.OS === "web") {
      try {
        if (typeof localStorage !== "undefined") {
          const json = localStorage.getItem(key);
          const data = JSON.parse(json + "") as T;
          setState(data);
        }
      } catch (e) {
        console.error("Local storage is unavailable:", e);
        setState(null);
      }
    } else {
      SecureStore.getItemAsync(key).then((json) => {
        const data = JSON.parse(json + "") as T;
        setState(data);
      });
    }
  }, [key]);

  // Set
  const setValue = React.useCallback(
    (value: T | null | undefined) => {
      const json = JSON.stringify(value);
      setStorageItemAsync(key, json).then(() => {
        setState(value);
      });
    },
    [key]
  );

  return [state, setValue];
}
