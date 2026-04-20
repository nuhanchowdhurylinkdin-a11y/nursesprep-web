import {
  ForgotPasswordRequest,
  LoginResponse,
  ResendOtpRequest,
  ResetPasswordRequest,
  SignupResponse,
  SignUpRequest,
  VerifyForgotOtpRequest,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from "@/types/auth";
import { baseApi } from "../baseApi";
import { LoginForm } from "@/app/(auth)/login/page";
import { ApiPaginatedResponse, ApiResponse } from "@/types/response";
import { User } from "@/types/user";
import type { ComprehensiveReportData, ExamHistoryApiItem, ExamHistoryMeta, ExamSummaryData, ExamTrendsData } from "@/types/user/examTypes";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // get profile 
    getProfile: builder.query<ApiResponse<User>, void>({
      query: () => "/users/me",
      providesTags: ["Profile"],
    }),

    // update profile with FormData
    updateProfile: builder.mutation<ApiResponse<User>, FormData>({
      query: (body) => ({
        url: "/users/update-profile",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),

    // request email change
    requestEmailChange: builder.mutation<ApiResponse<{ newEmail: string }>, { newEmail: string; password: string }>({
      query: (body) => ({
        url: "/auth/request-email-change",
        method: "POST",
        body,
      }),
    }),

    // verify email change
    verifyEmailChange: builder.mutation<ApiResponse<any>, { otp: string }>({
      query: (body) => ({
        url: "/auth/verify-email-change",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),

    // history
    getExamsHistory: builder.query<
      ApiPaginatedResponse<ExamHistoryApiItem[], ExamHistoryMeta>,
      { mode: string; page?: number; limit?: number; search?: string }
    >({
      query: ({ mode, page = 1, limit = 10, search }) => ({
        url: "/practice/ui/exam-history",
        params: {
          mode,
          page,
          limit,
          ...(search ? { search } : {}),
        },
      }),
      providesTags: ["Reports"],
    }),

    // exam summary
    getExamSummary: builder.query<ApiResponse<ExamSummaryData>, void>({
      query: () => "/practice/exam-summary",
    }),

    // comprehensive report (history details)
    getComprehensiveReport: builder.query<ApiResponse<ComprehensiveReportData>, string>({
      query: (id) => `/practice/ui/comprehensive-report/${id}`,
    }),

    // exam analytics trends
    getExamTrends: builder.query<ApiResponse<ExamTrendsData>, { period?: string }>({
      query: ({ period = "30d" } = {}) => ({
        url: "/practice/trends/exam",
        params: { period },
      }),
    }),

    // auth endpoints
    signup: builder.mutation<SignupResponse, SignUpRequest>({
      query: (body) => ({
        url: "/auth/signup",
        method: "POST",
        body,
      }),
    }),

    verifyOtp: builder.mutation<VerifyOtpResponse, VerifyOtpRequest>({
      query: (body) => ({
        url: "/auth/verify-otp",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),

    resendOtp: builder.mutation<SignupResponse, ResendOtpRequest>({
      query: (body) => ({
        url: "/auth/send-otp",
        method: "POST",
        body,
      }),
    }),

    forgotPassword: builder.mutation<SignupResponse, ForgotPasswordRequest>({
      query: (body) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body,
      }),
    }),

    verifyForgotOtp: builder.mutation<SignupResponse, VerifyForgotOtpRequest>({
      query: (body) => ({
        url: "/auth/verify-forgot-otp",
        method: "POST",
        body,
      }),
    }),

    resetPassword: builder.mutation<SignupResponse, ResetPasswordRequest>({
      query: (body) => ({
        url: "/auth/reset-password",
        method: "POST",
        body,
      }),
    }),

    login: builder.mutation<LoginResponse, LoginForm>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),

    googleLogin: builder.mutation<LoginResponse, { idToken: string }>({
      query: (body) => ({
        url: "/auth/google",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),

    refresh: builder.mutation({
      query: (body) => ({
        url: "/auth/refresh",
        method: "POST",
        body,
      }),
    }),

    changePassword: builder.mutation<ApiResponse<any>, any>({
      query: (body) => ({
        url: "/auth/change-password",
        method: "POST",
        body,
      }),
    }),

    // DELETE /users/me
    deleteMe: builder.mutation<ApiResponse<any>, void>({
      query: () => ({
        url: "/users/me",
        method: "DELETE",
      }),
      invalidatesTags: ["Profile"],
    }),
  }),
});


export const {
  useSignupMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useForgotPasswordMutation,
  useVerifyForgotOtpMutation,
  useResetPasswordMutation,
  useLoginMutation,
  useGoogleLoginMutation,
  useRefreshMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetExamsHistoryQuery,
  useGetExamSummaryQuery,
  useGetComprehensiveReportQuery,
  useGetExamTrendsQuery,
  useRequestEmailChangeMutation,
  useVerifyEmailChangeMutation,
  useChangePasswordMutation,
  useDeleteMeMutation,
} = authApi;

