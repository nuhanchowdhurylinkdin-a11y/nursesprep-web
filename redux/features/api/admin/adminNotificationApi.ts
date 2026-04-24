import { AdminNotification, SendBulkPayload, SendToUserPayload } from "@/types/notification.types";
import { baseApi } from "../baseApi";
import { ApiResponse } from "@/types/response";


export const adminNotificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all notifications (admin)
    getAllNotifications: builder.query<ApiResponse<AdminNotification[]>, void>({
      query: () => "/notifications/admin/all",
      providesTags: ["AdminNotifications"],
    }),

    // Send notification to single user
    sendToUser: builder.mutation<
      ApiResponse<{ message: string }>,
      SendToUserPayload
    >({
      query: (body) => ({
        url: "/notifications/send-to-user",
        method: "POST",
        body,
      }),
      invalidatesTags: ["AdminNotifications"],
    }),

    // Send bulk notification
    sendBulk: builder.mutation<
      ApiResponse<{
        message: string;
        totalUsers: number;
        notified: number;
        skipped: number;
      }>,
      SendBulkPayload
    >({
      query: (body) => ({
        url: "/notifications/send-bulk",
        method: "POST",
        body,
      }),
      invalidatesTags: ["AdminNotifications"],
    }),

    // Delete notification (admin)
    deleteNotification: builder.mutation<
      ApiResponse<{ message: string }>,
      string
    >({
      query: (id) => ({
        url: `/notifications/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AdminNotifications"],
    }),
  }),
});

export const {
  useGetAllNotificationsQuery,
  useSendToUserMutation,
  useSendBulkMutation,
  useDeleteNotificationMutation,
} = adminNotificationApi;
