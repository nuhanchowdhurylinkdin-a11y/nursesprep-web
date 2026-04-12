import { ApiResponse } from "@/types/response";
import {
  PracticeSessionCreatePayload,
  PracticeSessionResponseData,
  SubmitAnswerPayload,
  SubmitAnswerResponse,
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
  }),
});

export const { useCreatePracticeSessionMutation, useSubmitAnswerMutation } =
  practiceSessionApi;
