/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "@/redux/store/store";
import { updateToken, clearAuth } from "@/redux/features/slice/authSlice";
import { getCookie, setCookie, deleteCookie } from "@/utils/cookie";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
 
  prepareHeaders: (headers, { getState }) => {
    // Priority: Redux state > Cookie
    const token = (getState() as RootState).auth.accessToken || getCookie("accessToken");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    headers.set("Content-Type", "application/json");

    return headers;
  },
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    console.log("Access token expired. Trying refresh...");

    const refreshToken = getCookie("refreshToken");

    if (!refreshToken) {
      api.dispatch(clearAuth());
      deleteCookie("refreshToken");
      deleteCookie("accessToken");
      return result;
    }

    // Attempt to refresh
    const refreshResult: any = await rawBaseQuery(
      {
        url: "/auth/refresh",
        method: "POST",
        body: {
          refresh_token: refreshToken,
        },
      },
      api,
      extraOptions,
    );

    if (refreshResult.data && refreshResult.data.success) {
      // Typically refresh endpoint returns access_token and refresh_token
      const { access_token, refresh_token } = refreshResult.data.data;

      if (access_token) {
        setCookie("accessToken", access_token);
        api.dispatch(updateToken(access_token));
        
        if (refresh_token) {
          setCookie("refreshToken", refresh_token);
        }

        // Retry the original request
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        // No access token in refresh result? Bad.
        deleteCookie("refreshToken");
        deleteCookie("accessToken");
        api.dispatch(clearAuth());
      }
    } else {
      // Refresh failed (invalid/expired refresh token)
      deleteCookie("refreshToken");
      deleteCookie("accessToken");
      api.dispatch(clearAuth());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
});
