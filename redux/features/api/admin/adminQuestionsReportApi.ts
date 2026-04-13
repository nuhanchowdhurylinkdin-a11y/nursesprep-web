import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import { 
  EasiestQuestionsResponse, 
  HardestQuestionsResponse, 
  EngagementGraphData, 
  QuestionPerformanceStats 
} from "@/types/admin/AdminQuestionsReportTypes";

export const adminQuestionsReportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Stats (cards)
    getQuestionStats: builder.query<
      ApiResponse<QuestionPerformanceStats>,
      void
    >({
      query: () => "/admin-report/question-performance/stats",
      providesTags: ["QuestionStats"],
    }),

    // Engagement graph (bubble chart)
    getEngagementGraph: builder.query<
      ApiResponse<EngagementGraphData>,
      void
    >({
      query: () => "/admin-report/question-performance/engagement-graph",
      providesTags: ["QuestionGraph"],
    }),

    // Easiest questions (paginated)
    getEasiestQuestions: builder.query<
      EasiestQuestionsResponse,
      { page?: number; limit?: number }
    >({
      query: ({ page = 1, limit = 10 }) =>
        `/admin-report/question-performance/easiest?page=${page}&limit=${limit}`,
      providesTags: ["EasiestQuestions"],
    }),

    // Hardest questions (paginated)
    getHardestQuestions: builder.query<
      HardestQuestionsResponse,
      { page?: number; limit?: number }
    >({
      query: ({ page = 1, limit = 10 }) =>
        `/admin-report/question-performance/hardest?page=${page}&limit=${limit}`,
      // Re-use or add tag as needed. Here we keep it simple.
    }),

  }),
});

export const {
  useGetQuestionStatsQuery,
  useGetEngagementGraphQuery,
  useGetEasiestQuestionsQuery,
  useGetHardestQuestionsQuery,
} = adminQuestionsReportApi;