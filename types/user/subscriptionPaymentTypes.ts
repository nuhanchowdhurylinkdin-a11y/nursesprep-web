export interface CreateCheckoutSessionBody {
  planId: string;
}

export interface CheckoutSessionResponse {
  checkout_url: string;
  session_id: string;
  amount: string;
  currency: string;
}