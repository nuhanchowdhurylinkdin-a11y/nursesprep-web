import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import {
  StudentStats,
  SuccessOverview,
  CategoryWeakness,
  RecentPerformance,
} from "@/types/admin/adminStudentReportTypes";

export const adminStudentReportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ─── Stats ─────────────────────
    getStudentStats: builder.query<
      ApiResponse<StudentStats>,
      void
    >({
      query: () => ({
        url: "/admin-report/student-performance/stats",
        method: "GET",
      }),
    }),

    // ─── Success Overview ──────────
    getSuccessOverview: builder.query<
      ApiResponse<SuccessOverview>,
      { timeRange?: string }
    >({
      query: ({ timeRange = "year" }) => ({
        url: `/admin-report/student-performance/success-overview?timeRange=${timeRange}`,
        method: "GET",
      }),
    }),

    // ─── Category Weakness ─────────
    getCategoryWeakness: builder.query<
      ApiResponse<CategoryWeakness>,
      { timeRange?: string }
    >({
      query: ({ timeRange = "all" }) => ({
        url: `/admin-report/student-performance/category-weakness?timeRange=${timeRange}`,
        method: "GET",
      }),
    }),

    // ─── Recent Performance ────────
    getRecentStudentPerformance: builder.query<
      ApiResponse<RecentPerformance>,
      void
    >({
      query: () => ({
        url: "/admin-report/student-performance/recent",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetStudentStatsQuery,
  useGetSuccessOverviewQuery,
  useGetCategoryWeaknessQuery,
  useGetRecentStudentPerformanceQuery,
} = adminStudentReportApi;