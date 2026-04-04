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

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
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
    }),

    refresh: builder.mutation({
      query: (body) => ({
        url: "/auth/refresh",
        method: "POST",
        body,
      }),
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
  useRefreshMutation,
} = authApi;
