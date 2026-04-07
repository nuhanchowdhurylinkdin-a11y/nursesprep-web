import {
  ApiResponse,
  TotalUsersData,
  ActiveSubscriptionsData,
  FreeTrialSubscriptionsData,
  RevenueData,
  RecentUsersResponse,
  OverallPassRateData,
  ChartDataResponse,
  RevenueOverTimeResponse,
} from "@/types/admin/AdminDashboardTypes";



import { baseApi } from "../baseApi";

export const adminDashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // recent users
    getRecentUsers: builder.query<RecentUsersResponse, void>({
      query: () => ({
        url: "/users/active-users",
        method: "GET",
      }),
    }),

    // total users
    getTotalUsers: builder.query<ApiResponse<TotalUsersData>, void>({
      query: () => ({
        url: "/users/total-users",
        method: "GET",
      }),
    }),

    // active subscriptions
    getActiveSubscriptionsCount: builder.query<ApiResponse<ActiveSubscriptionsData>, void>({
      query: () => ({
        url: "/subscription/actual-active-subscriptions/count",
        method: "GET",
      }),
    }),

    // free + trial subscriptions
    
    getFreeTrialSubscriptionsCount: builder.query<ApiResponse<FreeTrialSubscriptionsData>, void>({
      query: () => ({
        url: "/subscription/free-and-trial-subscriptions/count",
        method: "GET",
      }),
    }),

    // overall pass rate
    getOverallPassRate: builder.query<ApiResponse<OverallPassRateData>, void>({
      query: () => ({
        url: "/admin-user-manage/stats/overall-pass-rate",
        method: "GET",
      }),
    }),
    // current month revenue
    getCurrentMonthRevenue: builder.query<ApiResponse<RevenueData>, void>({
      query: () => ({
        url: "/subscription/current-month-revenue",
        method: "GET",
      }),
    }),
    // user growth
    getUserGrowth: builder.query<ChartDataResponse, void>({
      query: () => ({
        url: "/users/user-growth",
        method: "GET",
      }),
    }),
    // exam usage
    getExamUsage: builder.query<ChartDataResponse, void>({
      query: () => ({
        url: "/users/exam-usage",
        method: "GET",
      }),
    }),
    // revenue over time
    getRevenueOverTime: builder.query<RevenueOverTimeResponse, { range: string }>({
      query: ({ range }) => ({
        url: `/subscription/revenue-over-time?range=${range}`,
        method: "GET",
      }),
    }),

  }),
});

export const {
  useGetRecentUsersQuery,
  useGetTotalUsersQuery,
  useGetActiveSubscriptionsCountQuery,
  useGetFreeTrialSubscriptionsCountQuery,
  useGetCurrentMonthRevenueQuery,
  useGetOverallPassRateQuery,
  useGetUserGrowthQuery,
  useGetExamUsageQuery,
  useGetRevenueOverTimeQuery,
} = adminDashboardApi;
