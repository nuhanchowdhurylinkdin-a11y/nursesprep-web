/* eslint-disable @typescript-eslint/no-explicit-any */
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
      async queryFn(arg, api, extraOptions, baseQuery) {
        let result = await baseQuery({
          url: "/notifications/admin/send-to-user",
          method: "POST",
          body: arg,
        });

        if (result.error && Number(result.error.status) === 404) {
          result = await baseQuery({
            url: "/notifications/send-to-user",
            method: "POST",
            body: arg,
          });
        }

        return result as any;
      },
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
      async queryFn(arg, api, extraOptions, baseQuery) {
        let result = await baseQuery({
          url: "/notifications/admin/send-bulk",
          method: "POST",
          body: arg,
        });

        if (result.error && Number(result.error.status) === 404) {
          result = await baseQuery({
            url: "/notifications/send-bulk",
            method: "POST",
            body: arg,
          });
        }

        return result as any;
      },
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
