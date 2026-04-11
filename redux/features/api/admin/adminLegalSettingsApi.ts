import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import {
  LegalContent,
  SystemHealth,
  UpdateLegalPayload,
  LegalType,
} from "@/types/admin/adminLegalSettingsTypes";

export const adminLegalSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // Get legal content (terms / privacy)
    getLegalContent: builder.query<
      ApiResponse<LegalContent>,
      LegalType
    >({
      query: (type) => `/legal-privacy/${type}`,
      providesTags: (_res, _err, type) => [
        { type: "Legal", id: type },
      ],
    }),

    // Update legal content
    updateLegalContent: builder.mutation<
      ApiResponse<LegalContent>,
      { type: LegalType; body: UpdateLegalPayload }
    >({
      query: ({ type, body }) => ({
        url: `/legal-privacy/${type}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_res, _err, { type }) => [
        { type: "Legal", id: type },
      ],
    }),

    // System health
    getSystemHealth: builder.query<
      ApiResponse<SystemHealth>,
      void
    >({
      query: () => "/legal-privacy/system-health",
      providesTags: ["SystemHealth"],
    }),

  }),
});

export const {
  useGetLegalContentQuery,
  useUpdateLegalContentMutation,
  useGetSystemHealthQuery,
} = adminLegalSettingsApi;