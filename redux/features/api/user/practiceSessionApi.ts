import { ApiResponse } from "@/types/response";
import {
  PracticeSessionCreatePayload,
  PracticeSessionResponseData,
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
  }),
});

export const { useCreatePracticeSessionMutation } = practiceSessionApi;
