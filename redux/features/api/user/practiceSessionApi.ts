import { ApiResponse } from "@/types/response";
import {
  PracticeSessionCreatePayload,
  PracticeSessionResponseData,
  SubmitAnswerPayload,
  SubmitAnswerResponse,
  SubmitSessionResponse,
} from "@/types/practiceSession";
import { baseApi } from "../baseApi";

export const practiceSessionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createPracticeSession: builder.mutation<
      ApiResponse<PracticeSessionResponseData>,
      PracticeSessionCreatePayload
    >({
      query: (body) => ({
        url: "/practice/sessions",
        method: "POST",
        body,
      }),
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
    }),
  }),
});

export const { useCreatePracticeSessionMutation, useSubmitAnswerMutation, useSubmitSessionMutation } =
  practiceSessionApi;
