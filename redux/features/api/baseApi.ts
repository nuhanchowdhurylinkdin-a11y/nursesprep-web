import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { RootState } from "@/redux/store/store";
import { updateToken, clearAuth } from "@/redux/features/slice/authSlice";
import { getCookie, setCookie, deleteCookie } from "@/utils/cookie";

type ApiResponse<T = unknown> = {
  success: boolean;
  message: string;
  error_code?: number;
  data: T;
};


const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token =
      (getState() as RootState).auth.accessToken ||
      getCookie("accessToken");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

const rawBaseQueryWithoutAuth = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
});


const handleLogout = (api: any) => {
  deleteCookie("refreshToken");
  deleteCookie("accessToken");
  api.dispatch(clearAuth());
  api.dispatch(baseApi.util.resetApiState());
};

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const data = result.data as ApiResponse | undefined;

  const isUnauthorized =
    (result.error && Number(result.error.status) === 401) ||
    (data?.success === false && data?.error_code === 401);

  if (isUnauthorized) {
    console.log("Access token expired. Trying refresh...");

    const refreshToken = getCookie("refreshToken");

    // if (!refreshToken) {
    //   handleLogout(api);
    //   return result;
    // }

    const refreshResult = await rawBaseQueryWithoutAuth(
      {
        url: "/auth/refresh",
        method: "POST",
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      },
      api,
      extraOptions
    );

    const refreshData = refreshResult.data as ApiResponse<{
      access_token: string;
      refresh_token?: string;
    }> | undefined;

    if (refreshData?.success && refreshData.data?.access_token) {
      const { access_token, refresh_token } = refreshData.data;

      // Save new tokens
      setCookie("accessToken", access_token);
      api.dispatch(updateToken(access_token));

      if (refresh_token) {
        setCookie("refreshToken", refresh_token);
      }

      result = await rawBaseQuery(
        {
          ...(typeof args === "string" ? { url: args } : args),
          headers: {
            ...(typeof args !== "string" ? args.headers : {}),
            Authorization: `Bearer ${access_token}`,
          },
        },
        api,
        extraOptions
      );
    } 
    // else {
    //   handleLogout(api);
    // }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Profile", "Reports", "AdminUsers", "Questions", "Exams", "Library", "ActivePlans", "AppSettings", "FeatureToggles", "Plans", "EmailTemplate", "SystemHealth", "Legal", "ArchivedPlans", "QuestionStats", "QuestionGraph", "EasiestQuestions", "ResumeSession"],
  endpoints: () => ({}),
});