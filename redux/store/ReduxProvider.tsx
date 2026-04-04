"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import { useEffect } from "react";
import { getCookie } from "@/utils/cookie";
import { setAuth } from "../features/slice/authSlice";

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const accessToken = getCookie("accessToken");
    const userStr = localStorage.getItem("user");

    if (accessToken && userStr) {
      try {
        const user = JSON.parse(userStr);
        store.dispatch(setAuth({ accessToken, user }));
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
      }
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
