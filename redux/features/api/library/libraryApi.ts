import type {
  LibraryCategoryMaterialsResponse,
  LibraryHomeResponse,
  LibraryMaterialDetailResponse,
  LibrarySearchResponse,
  LibrarySavedMaterialsListResponse,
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

    searchUserLibrary: builder.query<LibrarySearchResponse, string>({
      query: (query) => ({
        url: `/library/user/search?query=${encodeURIComponent(query)}`,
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

    getUserLibrarySavedMaterials: builder.query<LibrarySavedMaterialsListResponse, void>({
      query: () => ({
        url: "/library/user/saved-materials",
        method: "GET",
      }),
    }),

    getUserLibraryMaterialById: builder.query<LibraryMaterialDetailResponse, string>({
      query: (materialId) => ({
        url: `/library/user/materials/${materialId}`,
        method: "GET",
      }),
    }),

    completeMaterial: builder.mutation<void, string>({
      query: (materialId) => ({
        url: `/library/user/materials/${materialId}/complete`,
        method: "PATCH",
      }),
    }),

    bookmarkMaterial: builder.mutation<void, string>({
      query: (materialId) => ({
        url: `/library/user/materials/${materialId}/bookmark`,
        method: "POST",
      }),
    }),

    removeBookmarkMaterial: builder.mutation<void, string>({
      query: (materialId) => ({
        url: `/library/user/materials/${materialId}/bookmark/remove`,
        method: "PATCH",
      }),
    }),
  }),
});

export const {
  useGetUserLibraryHomeQuery,
  useSearchUserLibraryQuery,
  useGetUserLibraryCategoryMaterialsQuery,
  useGetUserLibrarySavedMaterialsQuery,
  useGetUserLibraryMaterialByIdQuery,
  useCompleteMaterialMutation,
  useBookmarkMaterialMutation,
  useRemoveBookmarkMaterialMutation,
} = libraryApi;
