export interface LoginResponse {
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

export interface SignUpRequest {
  fullName: string;
  email: string;
  password: string;
  reTypePassword: string;
  license_type: string;
  platform: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  data: {
    email: string;
  };
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface ResendOtpRequest {
  email: string;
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

export interface ForgotPasswordRequest {
  email: string;
}

export interface VerifyForgotOtpRequest {
  email: string;
  otp: string;
}

export interface ResetPasswordRequest {
  email: string;
  newPassword: string;
  confirmPassword: string;
}