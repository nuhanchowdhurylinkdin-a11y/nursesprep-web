import type { LibraryHomeResponse } from "@/types/library";
import { baseApi } from "../baseApi";

export const libraryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserLibraryHome: builder.query<LibraryHomeResponse, void>({
      query: () => ({
        url: "/library/user/home",
        method: "GET",
      }),
    }),
  }),
});

export const { useGetUserLibraryHomeQuery } = libraryApi;
