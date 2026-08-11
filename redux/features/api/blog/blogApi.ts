import { baseApi } from "@/redux/features/api/baseApi";
import type { ApiResponse } from "@/types/response";
import type { BlogApiPost, BlogCategoryResponseItem, BlogDetailData, BlogListResponse } from "@/types/blog";
import { normalizeBlogCategoryResponse, normalizeBlogListResponse } from "@/lib/blogApiMapper";

type ListParams = {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  category?: string;
  tag?: string;
  featured?: boolean;
};

export const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminBlogs: builder.query<BlogListResponse, ListParams>({
      query: (params) => ({ url: "/blogs/admin", params }),
      transformResponse: normalizeBlogListResponse,
      providesTags: ["Blogs"],
    }),
    getAdminBlogById: builder.query<ApiResponse<BlogApiPost | BlogDetailData>, string>({
      query: (id) => `/blogs/admin/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Blogs", id }],
    }),
    createBlog: builder.mutation<ApiResponse<BlogApiPost>, FormData>({
      query: (body) => ({ url: "/blogs/admin", method: "POST", body }),
      invalidatesTags: ["Blogs"],
    }),
    updateBlog: builder.mutation<ApiResponse<BlogApiPost>, { id: string; body: FormData }>({
      query: ({ id, body }) => ({ url: `/blogs/admin/${id}`, method: "PATCH", body }),
      invalidatesTags: (_result, _error, { id }) => ["Blogs", { type: "Blogs", id }],
    }),
    deleteBlog: builder.mutation<ApiResponse<unknown>, string>({
      query: (id) => ({ url: `/blogs/admin/${id}`, method: "DELETE" }),
      invalidatesTags: ["Blogs"],
    }),
    getPublicBlogs: builder.query<BlogListResponse, ListParams>({
      query: (params) => ({ url: "/blogs", params }),
      transformResponse: normalizeBlogListResponse,
      providesTags: ["Blogs"],
    }),
    getPublicBlogBySlug: builder.query<ApiResponse<BlogApiPost | BlogDetailData>, string>({
      query: (slug) => `/blogs/${slug}`,
      providesTags: (_result, _error, slug) => [{ type: "Blogs", id: slug }],
    }),
    getBlogCategories: builder.query<ApiResponse<BlogCategoryResponseItem[]>, void>({
      query: () => "/blogs/categories",
      transformResponse: normalizeBlogCategoryResponse,
    }),
    subscribeToBlogs: builder.mutation<ApiResponse<unknown>, { email: string; fullName?: string }>({
      query: (body) => ({ url: "/blogs/subscribe", method: "POST", body }),
    }),
    unsubscribeFromBlogs: builder.mutation<ApiResponse<unknown>, { email: string }>({
      query: (body) => ({ url: "/blogs/unsubscribe", method: "POST", body }),
    }),
  }),
});

export const {
  useGetAdminBlogsQuery,
  useGetAdminBlogByIdQuery,
  useCreateBlogMutation,
  useUpdateBlogMutation,
  useDeleteBlogMutation,
  useGetPublicBlogsQuery,
  useGetPublicBlogBySlugQuery,
  useGetBlogCategoriesQuery,
  useSubscribeToBlogsMutation,
  useUnsubscribeFromBlogsMutation,
} = blogApi;
