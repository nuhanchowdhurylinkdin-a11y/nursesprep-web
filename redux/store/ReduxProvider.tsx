"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import { useEffect } from "react";
import { getCookie } from "@/utils/cookie";
import { setAuth } from "../features/slice/authSlice";

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const accessToken = getCookie("accessToken");

    if (accessToken) {
      try {
        store.dispatch(setAuth({ accessToken }));
      } catch (error) {
        console.error("Failed to parse token from cookies", error);
      }
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
