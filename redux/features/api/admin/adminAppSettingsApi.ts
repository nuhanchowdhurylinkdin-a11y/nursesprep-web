import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import {
  AppSettingsData,
  FeatureToggles,
  TrialManagement,
  CurrencySettings,
  PricingPlanPaginatedResponse,
  UpdateTrialPayload,
  UpdateCurrencyPayload,
  UpdateFeatureTogglesPayload,
} from "@/types/admin/adminAppSettingsTypes";

export const adminAppSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // Full settings
    getAppSettings: builder.query<ApiResponse<AppSettingsData>, void>({
      query: () => "/app-settings",
      providesTags: ["AppSettings", "FeatureToggles", "Plans"],
    }),

    // Feature toggles
    getFeatureToggles: builder.query<ApiResponse<FeatureToggles>, void>({
      query: () => "/app-settings/feature-toggles",
      providesTags: ["FeatureToggles"],
    }),

    // Trial + currency
    getTrialAndCurrency: builder.query<
      ApiResponse<{
        trial_management: TrialManagement;
        currency_settings: CurrencySettings;
      }>,
      void
    >({
      query: () => "/app-settings/trial-and-currency",
      providesTags: ["AppSettings"],
    }),

    // Paginated plans
    getPricingPlans: builder.query<
      PricingPlanPaginatedResponse,
      { page?: number; limit?: number }
    >({
      query: ({ page = 1, limit = 5 }) =>
        `/app-settings/pricing-plan-snapshot?page=${page}&limit=${limit}`,
      providesTags: ["Plans"],
    }),

    // Update trial
    updateTrial: builder.mutation<
      ApiResponse<TrialManagement>,
      UpdateTrialPayload
    >({
      query: (body) => ({
        url: "/app-settings/trial-management",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AppSettings"],
    }),

    // Update currency
    updateCurrency: builder.mutation<
      ApiResponse<CurrencySettings>,
      UpdateCurrencyPayload
    >({
      query: (body) => ({
        url: "/app-settings/currency-settings",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AppSettings"],
    }),

    // Update feature toggles (partial)
    updateFeatureToggles: builder.mutation<
      ApiResponse<FeatureToggles>,
      UpdateFeatureTogglesPayload
    >({
      query: (body) => ({
        url: "/app-settings/feature-toggles",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["FeatureToggles"],
    }),

  }),
});

export const {
  useGetAppSettingsQuery,
  useGetFeatureTogglesQuery,
  useGetTrialAndCurrencyQuery,
  useGetPricingPlansQuery,
  useUpdateTrialMutation,
  useUpdateCurrencyMutation,
  useUpdateFeatureTogglesMutation,
} = adminAppSettingsApi;