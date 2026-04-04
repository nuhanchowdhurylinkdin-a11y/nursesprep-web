export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    fullName: string;
    email: string;
    access_token: string;
    refresh_token: string;
  };
}

export interface SignupResponse {
  success: boolean;
  message: string;
  data: {
    email: string;
  };
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    fullName: string;
    email: string;
    access_token: string;
    refresh_token: string;
  };
}