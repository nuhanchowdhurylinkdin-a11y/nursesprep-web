import type {
  LibraryCategoryMaterialsResponse,
  LibraryHomeResponse,
} from "@/types/library";
import { baseApi } from "../baseApi";

export const libraryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserLibraryHome: builder.query<LibraryHomeResponse, void>({
      query: () => ({
        url: "/library/user/home",
        method: "GET",
      }),
    }),

    getUserLibraryCategoryMaterials: builder.query<
      LibraryCategoryMaterialsResponse,
      string
    >({
      query: (categoryId) => ({
        url: `/library/user/categories/${categoryId}/materials`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetUserLibraryHomeQuery,
  useGetUserLibraryCategoryMaterialsQuery,
} = libraryApi;
