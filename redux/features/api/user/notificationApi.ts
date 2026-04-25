/* eslint-disable @typescript-eslint/no-explicit-any */
import { ApiResponse } from "@/types/response";
import { baseApi } from "../baseApi";

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<ApiResponse<any[]>, void>({
      query: () => "/notifications/my",
      providesTags: ["Notifications"],
    }),
    getUnreadCount: builder.query<ApiResponse<{ count: number }>, void>({
      query: () => "/notifications/my/unread-count",
      providesTags: ["Notifications"],
    }),
    markAsRead: builder.mutation<ApiResponse<any>, string>({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notifications"],
    }),
    markAllAsRead: builder.mutation<ApiResponse<any>, void>({
      query: () => ({
        url: "/notifications/my/read-all",
        method: "PATCH",
      }),
      invalidatesTags: ["Notifications"],
    }),
    deleteNotification: builder.mutation<ApiResponse<any>, string>({
      query: (id) => ({
        url: `/notifications/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications"],
    }),
    clearAllNotifications: builder.mutation<ApiResponse<any>, void>({
      query: () => ({
        url: "/notifications/my/all",
        method: "DELETE",
      }),
      invalidatesTags: ["Notifications"],
    }),
    saveFcmToken: builder.mutation<ApiResponse<any>, { fcmToken: string }>({
      query: (body) => ({
        url: "/users/fcm-token",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
  useDeleteNotificationMutation,
  useClearAllNotificationsMutation,
  useSaveFcmTokenMutation,
} = notificationApi;
