export interface EmailTemplate {
  templateType: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  description: string;
  availableVariables: Record<string, string>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Update Payload (PATCH)

export interface UpdateEmailTemplatePayload {
  subject: string;
  htmlContent: string;
  textContent: string;
  description: string;
  isActive: boolean;
}

export type EmailTemplateType =
  | "welcome-email"
  | "payment-failed-email"
  | "trail-end-email"
  | "password-reset-email";

export interface EmailTemplateResponse {
  success: boolean;
  message: string;
  data: EmailTemplate;
}