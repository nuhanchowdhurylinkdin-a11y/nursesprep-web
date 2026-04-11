import { EmailTemplateResponse, EmailTemplateType, UpdateEmailTemplatePayload } from "@/types/admin/adminEmailSettingsTypes";
import { baseApi } from "../baseApi";


export const adminEmailSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET template by type
    getEmailTemplate: builder.query<
      EmailTemplateResponse,
      EmailTemplateType
    >({
      query: (type) => `/email-templates/${type}`,
      providesTags: (_res, _err, type) => [{ type: "EmailTemplate", id: type }],
    }),

    // UPDATE template
    updateEmailTemplate: builder.mutation<
      EmailTemplateResponse,
      { type: EmailTemplateType; body: UpdateEmailTemplatePayload }
    >({
      query: ({ type, body }) => ({
        url: `/email-templates/${type}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_res, _err, { type }) => [
        { type: "EmailTemplate", id: type },
      ],
    }),

  }),
});

export const {
  useGetEmailTemplateQuery,
  useUpdateEmailTemplateMutation,
} = adminEmailSettingsApi;