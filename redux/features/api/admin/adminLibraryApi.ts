import { baseApi } from "../baseApi";
import type { ApiResponse } from "@/types/response";
import type {
  AdminLibraryOverviewData,
  AdminLibraryMaterialDetail,
  AdminLibraryResponse,
} from "@/types/admin/adminLibraryTypes";

const adminLibraryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminLibraryMaterials: builder.query<
      AdminLibraryResponse,
      {
        page?: number;
        limit?: number;
        search?: string;
        license_type?: string;
        category_id?: string;
        topic_id?: string;
        status?: "true" | "false";
        sort_by?: string;
        sort_order?: "ASC" | "DESC";
      }
    >({
      query: ({
        page = 1,
        limit = 10,
        search = "",
        license_type,
        category_id,
        topic_id,
        status,
        sort_by = "upload_date",
        sort_order = "DESC",
      }) => {
        const params = new URLSearchParams();
        params.set("page", String(page));
        params.set("limit", String(limit));
        params.set("search", search);
        params.set("sort_by", sort_by);
        params.set("sort_order", sort_order);

        if (license_type) {
          params.set("license_type", license_type);
        }
        if (category_id) {
          params.set("category_id", category_id);
        }
        if (topic_id) {
          params.set("topic_id", topic_id);
        }
        if (status) {
          params.set("status", status);
        }

        return {
          url: `/library?${params.toString()}`,
          method: "GET",
        };
      },
    }),

    getAdminLibraryOverview: builder.query<ApiResponse<AdminLibraryOverviewData>, void>({
      query: () => ({
        url: "/library/analytics/overview",
        method: "GET",
      }),
    }),

    getAdminLibraryMaterialById: builder.query<
      ApiResponse<AdminLibraryMaterialDetail>,
      string
    >({
      query: (id) => ({
        url: `/library/${id}`,
        method: "GET",
      }),
    }),

    updateAdminLibraryMaterialStatus: builder.mutation<
      ApiResponse<unknown>,
      { id: string; is_active: boolean }
    >({
      query: ({ id, is_active }) => ({
        url: `/library/${id}/status`,
        method: "PATCH",
        body: { is_active: Boolean(is_active) },
      }),
    }),

    deleteAdminLibraryMaterial: builder.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({
        url: `/library/${id}`,
        method: "DELETE",
      }),
    }),

    uploadAdminLibraryMaterial: builder.mutation<ApiResponse<unknown>, FormData>({
      query: (body) => ({
        url: "/library/upload",
        method: "POST",
        body,
      }),
    }),

    replaceAdminLibraryMaterialVersion: builder.mutation<
      ApiResponse<unknown>,
      { id: string; body: FormData }
    >({
      query: ({ id, body }) => ({
        url: `/library/${id}/replace`,
        method: "POST",
        body,
      }),
    }),

    restoreAdminLibraryMaterialVersion: builder.mutation<
      ApiResponse<unknown>,
      { libraryId: string; versionId: string }
    >({
      query: ({ libraryId, versionId }) => ({
        url: `/library/${libraryId}/versions/${versionId}/restore`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  useGetAdminLibraryMaterialsQuery,
  useGetAdminLibraryOverviewQuery,
  useGetAdminLibraryMaterialByIdQuery,
  useUpdateAdminLibraryMaterialStatusMutation,
  useDeleteAdminLibraryMaterialMutation,
  useUploadAdminLibraryMaterialMutation,
  useReplaceAdminLibraryMaterialVersionMutation,
  useRestoreAdminLibraryMaterialVersionMutation,
} = adminLibraryApi;
