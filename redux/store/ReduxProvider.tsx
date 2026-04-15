"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import { useEffect } from "react";
import { getCookie, setCookie } from "@/utils/cookie";
import { setAuth } from "../features/slice/authSlice";

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const accessToken = getCookie("accessToken");

    if (accessToken) {
      try {
        // Normalize cookie attributes for production stability (SameSite/Secure).
        setCookie("accessToken", accessToken);
        store.dispatch(setAuth({ accessToken }));
      } catch (error) {
        console.error("Failed to parse token from cookies", error);
      }
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
