import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import {
  ExamsResponse,
  Exam,
  CreateExamPayload,
  UpdateExamPayload,
  ModifyExamQuestionsPayload,
} from "@/types/examTypes";

export const examApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    /* ---------------- GET ALL EXAMS ---------------- */
    getExams: builder.query<
      ExamsResponse,
      {
        licenseType?: string;
        category?: string;
        topic?: string;
        difficulty?: string;
        page?: number;
        limit?: number;
      }
    >({
      query: (params) => ({
        url: "/exam/all",
        method: "GET",
        params,
      }),
      providesTags: ["Exams"],
    }),
    
    /* ---------------- GET EXAM BY ID ---------------- */
    getExamById: builder.query<ApiResponse<Exam>, string>({
      query: (id) => ({
        url: `/exam/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Exams", id }],
    }),

    /* ---------------- CREATE EXAM ---------------- */
    createExam: builder.mutation<
      ApiResponse<{ examId: string }>,
      CreateExamPayload
    >({
      query: (body) => ({
        url: "/exam/create",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Exams"],
    }),

    /* ---------------- UPDATE EXAM DETAILS ---------------- */
    updateExam: builder.mutation<
      ApiResponse<{ examId: string }>,
      UpdateExamPayload
    >({
      query: ({ id, body }) => ({
        url: `/exam/${id}/details`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Exams"],
    }),

    /* ---------------- DELETE EXAM ---------------- */
    deleteExam: builder.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({
        url: `/exam/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Exams"],
    }),

    /* ---------------- ADD QUESTIONS ---------------- */
    addQuestionsToExam: builder.mutation<
      ApiResponse<Exam>,
      ModifyExamQuestionsPayload
    >({
      query: ({ examId, questionIds }) => ({
        url: `/exam/${examId}/questions/add`,
        method: "POST",
        body: { questionIds },
      }),
      invalidatesTags: ["Exams"],
    }),

    /* ---------------- REMOVE QUESTIONS ---------------- */
    removeQuestionsFromExam: builder.mutation<
      ApiResponse<Exam>,
      ModifyExamQuestionsPayload
    >({
      query: ({ examId, questionIds }) => ({
        url: `/exam/${examId}/questions/remove`,
        method: "DELETE",
        body: { questionIds },
      }),
      invalidatesTags: ["Exams"],
    }),

  }),
});

export const {
  useGetExamsQuery,
  useGetExamByIdQuery,
  useCreateExamMutation,
  useUpdateExamMutation,
  useDeleteExamMutation,
  useAddQuestionsToExamMutation,
  useRemoveQuestionsFromExamMutation,
} = examApi;
