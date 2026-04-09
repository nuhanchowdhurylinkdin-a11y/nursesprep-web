import { baseApi } from "../baseApi";
import type { AdminLibraryResponse } from "@/types/admin/adminLibraryTypes";

const adminLibraryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminLibraryMaterials: builder.query<
      AdminLibraryResponse,
      { page?: number; limit?: number; search?: string }
    >({
      query: ({ page = 1, limit = 10, search = "" }) => {
        const params = new URLSearchParams();
        params.append("page", page.toString());
        params.append("limit", limit.toString());
        if (search) {
          params.append("search", search);
        }

        return {
          url: `/library?${params.toString()}`,
          method: "GET",
        };
      },
    }),
  }),
});

export const { useGetAdminLibraryMaterialsQuery } = adminLibraryApi;
