import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import {
  DailyProgressResponse,
  PerformanceDetails,
  TopicsResponse,
  TodaysFocus,
  UserDashboard,
} from "@/types/user/userDashboardTypes";

export const userDashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // ─── Daily Progress ────────────
    getDailyProgress: builder.query<
      ApiResponse<DailyProgressResponse>,
      void
    >({
      query: () => ({
        url: "/practice/daily-progress",
        method: "GET",
      }),
    }),

    updateDailyGoal: builder.mutation<
      ApiResponse<{ target_questions: number }>,
      { target_questions: number }
    >({
      query: (body) => ({
        url: "/practice/daily-goal",
        method: "PATCH",
        body,
      }),
    }),

    // ─── Performance Details ───────
    getPerformanceDetails: builder.query<
      ApiResponse<PerformanceDetails>,
      { period?: string }
    >({
      query: ({ period = "7d" }) => ({
        url: `/practice/performance-details?period=${period}`,
        method: "GET",
      }),
    }),

    getPerformanceTopics: builder.query<
      ApiResponse<TopicsResponse>,
      void
    >({
      query: () => ({
        url: "/practice/performance-details/topics",
        method: "GET",
      }),
    }),

    // ─── Today’s Focus ─────────────
    getTodaysFocus: builder.query<
      ApiResponse<TodaysFocus>,
      void
    >({
      query: () => ({
        url: "/practice/todays-focus",
        method: "GET",
      }),
    }),

    // ─── Dashboard ────────────────
    getUserDashboard: builder.query<
      ApiResponse<UserDashboard>,
      void
    >({
      query: () => ({
        url: "/practice/dashboard",
        method: "GET",
      }),
    }),

  }),
});

export const {
  useGetDailyProgressQuery,
  useUpdateDailyGoalMutation,
  useGetPerformanceDetailsQuery,
  useGetPerformanceTopicsQuery,
  useGetTodaysFocusQuery,
  useGetUserDashboardQuery,
} = userDashboardApi;