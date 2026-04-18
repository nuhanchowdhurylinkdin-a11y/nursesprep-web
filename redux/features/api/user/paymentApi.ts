import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";
import {
  CreateCheckoutSessionBody,
  CheckoutSessionResponse,
} from "@/types/user/subscriptionPaymentTypes";

export const subscriptionPaymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createCheckoutSession: builder.mutation<
      ApiResponse<CheckoutSessionResponse>,
      CreateCheckoutSessionBody
    >({
      query: (body) => ({
        url: "/subscription/create-checkout-session",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useCreateCheckoutSessionMutation,
} = subscriptionPaymentApi;