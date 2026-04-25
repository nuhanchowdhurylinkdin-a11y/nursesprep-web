export type NotificationType =
  | "payment_success"
  | "payment_failed"
  | "refund_processed"
  | "trial_ending"
  | "promotion"
  | "new_user"
  | null;

export interface NotificationData {
  type?: NotificationType;
  planId?: string;
  userId?: string;
  email?: string;
  provider?: "google" | "email";
  amount?: string;
}

export interface NotificationUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
  avatar_url: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  data: NotificationData;
  is_read: boolean;
  sent_by: string | null;
  created_at: string;
}

export interface AdminNotification extends Notification {
  user: NotificationUser;
}

export interface SendToUserPayload {
  userId: string;
  title: string;
  body: string;
  data: {
    type: NotificationType;
    planId?: string;
    userId?: string;
  };
}

export interface SendBulkPayload {
  userId?: string; // optional (your API supports bulk)
  title: string;
  body: string;
  data: {
    type: NotificationType;
    planId?: string;
  };
}
