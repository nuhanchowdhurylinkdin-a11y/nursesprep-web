import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import {
  Question,
  QuestionsResponse,
  UploadResponse,
  CategoriesTopicsData,
  UpdateQuestionPayload,
} from "@/types/questionsTypes";

export const questionsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    /* ---------------- UPLOAD CSV ---------------- */
    uploadQuestions: builder.mutation<ApiResponse<UploadResponse>, FormData>({
      query: (formData) => ({
        url: "/questions/upload",
        method: "POST",
        body: formData,
      }),
    }),

    /* ---------------- GET ALL QUESTIONS ---------------- */
    getQuestions: builder.query<
      QuestionsResponse,
      {
        page?: number;
        limit?: number;
        license?: string;
        category?: string;
        topic?: string;
        difficulty?: string;
      }
    >({
      query: (params) => ({
        url: "/questions/all",
        method: "GET",
        params,
      }),
      providesTags: ["Questions"],
    }),

    /* ---------------- UPDATE QUESTION ---------------- */
    updateQuestion: builder.mutation<
      ApiResponse<Question>,
      UpdateQuestionPayload
    >({
      query: ({ id, body }) => ({
        url: `/questions/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Questions"],
    }),

    /* ---------------- GET QUESTION BY ID ---------------- */
    getQuestionById: builder.query<ApiResponse<Question>, string>({
      query: (id) => ({
        url: `/questions/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Questions", id }],
    }),

    /* ---------------- GET FILTER DATA ---------------- */
    getCategoriesTopics: builder.query<
      ApiResponse<CategoriesTopicsData>,
      void
    >({
      query: () => ({
        url: "/questions/categories-and-topics",
        method: "GET",
      }),
    }),

  }),
});

export const {
  useUploadQuestionsMutation,
  useGetQuestionsQuery,
  useGetQuestionByIdQuery,
  useUpdateQuestionMutation,
  useGetCategoriesTopicsQuery,
} = questionsApi;