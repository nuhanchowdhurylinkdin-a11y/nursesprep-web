import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import {
  DashboardMetrics,
  MonthlyBreakdownItem,
  SubscriptionPlan,
  CreatePlanPayload,
  SubscriberManagementData,
  SubscriberManagementParams,
} from "@/types/admin/AdminSubscriptionTypes";

export const adminDashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // Dashboard metrics
    getDashboardMetrics: builder.query<ApiResponse<DashboardMetrics>, void>({
      query: () => "/subscription/dashboard-metrics",
    }),

    // Monthly breakdown
    getMonthlyBreakdown: builder.query<ApiResponse<MonthlyBreakdownItem[]>, void>({
      query: () => "/subscription/monthly-breakdown",
    }),

    // Active plans
    getActivePlans: builder.query<ApiResponse<SubscriptionPlan[]>, void>({
      query: () => "/subscription/active-plans",
      providesTags: ["ActivePlans"],
    }),

    // Archived plans
    getArchivedPlans: builder.query<ApiResponse<SubscriptionPlan[]>, void>({
      query: () => "/subscription/plans/archived",
      providesTags: ["ArchivedPlans"],
    }),

    // Create plan
    createPlan: builder.mutation<ApiResponse<SubscriptionPlan>, CreatePlanPayload>({
      query: (body) => ({
        url: "/subscription/create-plan",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ActivePlans"],
    }),

    // Update plan
    updatePlan: builder.mutation<ApiResponse<SubscriptionPlan>, { id: string; body: Partial<CreatePlanPayload> }>({
      query: ({ id, body }) => ({
        url: `/subscription/plans/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["ActivePlans"],
    }),

    // Archive plan
    archivePlan: builder.mutation<ApiResponse<any>, string>({
      query: (id) => ({
        url: `/subscription/plans/${id}/archive`,
        method: "DELETE",
      }),
      invalidatesTags: ["ActivePlans", "ArchivedPlans"],
    }),

    // Restore plan
    restorePlan: builder.mutation<ApiResponse<SubscriptionPlan>, string>({
      query: (id) => ({
        url: `/subscription/plans/${id}/restore`,
        method: "PATCH",
      }),
      invalidatesTags: ["ActivePlans", "ArchivedPlans"],
    }),

    // Subscriber management
    getSubscriberManagement: builder.query<ApiResponse<SubscriberManagementData>, SubscriberManagementParams>({
      query: (params) => ({
        url: "/subscription/management",
        params,
      }),
    }),

  }),
});

export const {
  useGetDashboardMetricsQuery,
  useGetMonthlyBreakdownQuery,
  useGetActivePlansQuery,
  useGetArchivedPlansQuery,
  useCreatePlanMutation,
  useUpdatePlanMutation,
  useArchivePlanMutation,
  useRestorePlanMutation,
  useGetSubscriberManagementQuery,
} = adminDashboardApi;