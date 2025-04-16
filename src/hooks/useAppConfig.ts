import * as React from "react";
import { useAppDispatch } from "@/hooks";
import { ITheme } from "@/types";

// Storage
import { changeTheme } from "@/features/appSlice";
import StorageKeys from "@/constants/StorageKeys";
import storage from "@/utils/storage";

const useAppConfig = () => {
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    storage.getItem(StorageKeys.THEME).then((theme: ITheme) => {
      if (theme) {
        dispatch(changeTheme(theme));
      }
    });
  }, [dispatch]);

  return {};
};

export default useAppConfig;
