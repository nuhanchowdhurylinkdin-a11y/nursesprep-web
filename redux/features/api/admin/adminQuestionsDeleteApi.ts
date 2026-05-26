// adminQuestionsDeleteApi.ts

import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";

export interface BulkDeletePayload {
  ids?: string[];
  deleteAll?: boolean;
}

export interface DeleteResponse {
  message: string;
  deleted?: number;
}

export const adminQuestionsDeleteApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /* =========================================================
     * QUESTIONS DELETE
     * ========================================================= */

    deleteQuestion: builder.mutation<
      ApiResponse<{ message: string }>,
      string
    >({
      query: (id) => ({
        url: `/questions/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Questions"],
    }),

    bulkDeleteQuestions: builder.mutation<
      DeleteResponse,
      BulkDeletePayload
    >({
      query: (body) => ({
        url: "/questions/bulk-delete",
        method: "DELETE",
        body,
      }),
      invalidatesTags: ["Questions"],
    }),

    deleteAllQuestions: builder.mutation<
      DeleteResponse,
      void
    >({
      query: () => ({
        url: "/questions/bulk-delete",
        method: "DELETE",
        body: {
          deleteAll: true,
        },
    }),
   invalidatesTags: ["Questions"],
  }),

    /* =========================================================
     * CATEGORY DELETE
     * ========================================================= */

    deleteCategory: builder.mutation<
      ApiResponse<{ message: string }>,
      string
    >({
      query: (id) => ({
        url: `/questions/categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Questions"],
    }),

    bulkDeleteCategories: builder.mutation<
      DeleteResponse,
      BulkDeletePayload
    >({
      query: (body) => ({
        url: "/questions/categories/bulk-delete",
        method: "DELETE",
        body,
      }),
      invalidatesTags: ["Questions"],
    }),

    /* =========================================================
     * TOPIC DELETE
     * ========================================================= */

    deleteTopic: builder.mutation<
      ApiResponse<{ message: string }>,
      string
    >({
      query: (id) => ({
        url: `/questions/topics/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Questions"],
    }),

    bulkDeleteTopics: builder.mutation<
      DeleteResponse,
      BulkDeletePayload
    >({
      query: (body) => ({
        url: "/questions/topics/bulk-delete",
        method: "DELETE",
        body,
      }),
      invalidatesTags: ["Questions"],
    }),

    /* =========================================================
     * DIFFICULTY DELETE
     * ========================================================= */

    deleteDifficulty: builder.mutation<
      ApiResponse<{ message: string }>,
      string
    >({
      query: (id) => ({
        url: `/questions/difficulties/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Questions"],
    }),

    bulkDeleteDifficulties: builder.mutation<
      DeleteResponse,
      BulkDeletePayload
    >({
      query: (body) => ({
        url: "/questions/difficulties/bulk-delete",
        method: "DELETE",
        body,
      }),
      invalidatesTags: ["Questions"],
    }),
  }),
});

export const {
  // Questions
  useDeleteQuestionMutation,
  useBulkDeleteQuestionsMutation,
  useDeleteAllQuestionsMutation,

  // Categories
  useDeleteCategoryMutation,
  useBulkDeleteCategoriesMutation,

  // Topics
  useDeleteTopicMutation,
  useBulkDeleteTopicsMutation,

  // Difficulties
  useDeleteDifficultyMutation,
  useBulkDeleteDifficultiesMutation,
} = adminQuestionsDeleteApi;