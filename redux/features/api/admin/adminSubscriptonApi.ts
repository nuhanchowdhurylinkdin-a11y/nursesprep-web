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

    // Create plan
    createPlan: builder.mutation<ApiResponse<SubscriptionPlan>, CreatePlanPayload>({
      query: (body) => ({
        url: "/subscription/create-plan",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ActivePlans"],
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
  useCreatePlanMutation,
  useGetSubscriberManagementQuery,
} = adminDashboardApi;