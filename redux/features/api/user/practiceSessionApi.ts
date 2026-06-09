import { ApiResponse } from "@/types/response";
import {
  PracticeExamSessionCreatePayload,
  PracticeSessionCreatePayload,
  PracticeSessionResponseData,
  ResumeSessionResponse,
  SubmitAnswerPayload,
  SubmitAnswerResponse,
  SubmitSessionResponse,
} from "@/types/practiceSession";
import { baseApi } from "../baseApi";

export const practiceSessionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getResumeSession: builder.query<ApiResponse<ResumeSessionResponse>, void>({
      query: () => "/practice/resume-session",
      providesTags: ["ResumeSession"],
    }),

    getPracticeSession: builder.query<ApiResponse<PracticeSessionResponseData>, string>({
      query: (sessionId) => `/practice/sessions/${sessionId}`,
    }),

    createPracticeSession: builder.mutation<
      ApiResponse<PracticeSessionResponseData>,
      PracticeSessionCreatePayload
    >({
      query: (body) => ({
        url: "/practice/sessions",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ResumeSession"],
    }),

    createExamPracticeSession: builder.mutation<
      ApiResponse<PracticeSessionResponseData>,
      PracticeExamSessionCreatePayload
    >({
      query: (body) => ({
        url: "/practice/sessions",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ResumeSession"],
    }),

    submitAnswer: builder.mutation<
      ApiResponse<SubmitAnswerResponse>,
      { sessionId: string; questionId: string; payload: SubmitAnswerPayload }
    >({
      query: ({ sessionId, questionId, payload }) => ({
        url: `/practice/sessions/${sessionId}/questions/${questionId}`,
        method: "PATCH",
        body: payload,
      }),
    }),

    submitSession: builder.mutation<
      ApiResponse<SubmitSessionResponse>,
      { sessionId: string }
    >({
      query: ({ sessionId }) => ({
        url: `/practice/sessions/${sessionId}/submit`,
        method: "POST",
      }),
      invalidatesTags: ["ResumeSession"],
    }),
  }),
});

export const {
  useGetResumeSessionQuery,
  useLazyGetPracticeSessionQuery,
  useCreatePracticeSessionMutation,
  useCreateExamPracticeSessionMutation,
  useSubmitAnswerMutation,
  useSubmitSessionMutation,
} = practiceSessionApi;
