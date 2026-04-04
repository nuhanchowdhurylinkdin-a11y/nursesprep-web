import { baseApi } from "../baseApi";

export const adminDashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query({
      query: () => ({
        url: "/admin/dashboard",
        method: "GET",
      }),
    })
    
  }),
});

export const {
useGetDashboardStatsQuery
} = adminDashboardApi;
