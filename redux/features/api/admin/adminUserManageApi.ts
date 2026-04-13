import { baseApi } from "../baseApi";
import type {
  AdminUserListResponse,
  AdminUserProfile,
  AdminUserExamHistoryItem,
  AdminUserListQueryParams,
} from "@/types/admin-user";
import type { ApiResponse } from "@/types/response";

export const adminUserManageApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /admin-user-manage — paginated user list
    getAdminUsers: builder.query<
      ApiResponse<AdminUserListResponse>,
      AdminUserListQueryParams | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.set("page", String(params.page));
        if (params?.limit) queryParams.set("limit", String(params.limit));
        if (params?.search) queryParams.set("search", params.search);
        if (params?.license) queryParams.set("license", params.license);
        if (params?.subscription)
          queryParams.set("subscription", params.subscription);
        if (params?.platform) queryParams.set("platform", params.platform.toLowerCase());
        if (params?.plan) queryParams.set("plan", params.plan);

        const qs = queryParams.toString();
        return {
          url: `/admin-user-manage${qs ? `?${qs}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["AdminUsers"],
    }),

    // GET /admin-user-manage/:id — single user profile
    getAdminUserProfile: builder.query<ApiResponse<AdminUserProfile>, string>({
      query: (id) => ({
        url: `/admin-user-manage/${id}`,
        method: "GET",
      }),
      providesTags: ["AdminUsers"],
    }),

    // GET /admin-user-manage/:id/exam-history
    getAdminUserExamHistory: builder.query<
      ApiResponse<AdminUserExamHistoryItem[]>,
      string
    >({
      query: (id) => ({
        url: `/admin-user-manage/${id}/exam-history`,
        method: "GET",
      }),
    }),

    // PATCH /admin-user-manage/disable-account/:id
    disableUserAccount: builder.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({
        url: `/admin-user-manage/disable-account/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["AdminUsers"],
    }),

    // PATCH /admin-user-manage/restore-account/:id
    restoreUserAccount: builder.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({
        url: `/admin-user-manage/restore-account/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["AdminUsers"],
    }),

    // GET /admin-user-manage/deleted-users
    getDeletedUsers: builder.query<
      ApiResponse<AdminUserListResponse>,
      AdminUserListQueryParams | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.set("page", String(params.page));
        if (params?.limit) queryParams.set("limit", String(params.limit));
        
        const qs = queryParams.toString();
        return {
          url: `/admin-user-manage/deleted-users${qs ? `?${qs}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["AdminUsers"],
    }),

    // POST /auth/change-password
    adminChangePassword: builder.mutation<
      ApiResponse<unknown>,
      { email: string; current_password?: string; new_password: string }
    >({
      query: (body) => ({
        url: `/auth/change-password`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetAdminUsersQuery,
  useGetAdminUserProfileQuery,
  useGetAdminUserExamHistoryQuery,
  useDisableUserAccountMutation,
  useRestoreUserAccountMutation,
  useGetDeletedUsersQuery,
  useAdminChangePasswordMutation,
} = adminUserManageApi;
