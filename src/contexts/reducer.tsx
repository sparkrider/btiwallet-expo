import React from "react";

export type UseStateHook<T> = [[boolean, T | null], (value?: T | null) => void];

export function useAsyncState<T>(
  initialValue: [boolean, T | null] = [true, null]
): UseStateHook<T> {
  return React.useReducer(
    (state: [boolean, T | null], action: T | null = null) => [false, action],
    // @ts-ignore
    initialValue
  ) as UseStateHook<T>;
}
