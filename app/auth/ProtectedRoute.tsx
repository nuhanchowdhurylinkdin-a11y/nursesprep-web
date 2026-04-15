"use client";

import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { getCookie } from "@/utils/cookie";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export interface IProtectedRoute {
    children: React.ReactNode;
    allowedUserType: string;
}

export default function ProtectedRoute({ children , allowedUserType }: IProtectedRoute) {
        const token = getCookie("accessToken");
        const { data : user, isLoading, isFetching, error, refetch } = useGetProfileQuery(undefined, {
            skip: !token,
            refetchOnFocus: true,
            refetchOnReconnect: true,
        });
    const router = useRouter();
    const hasRetriedRef = useRef(false);

    const errorStatus = (error as FetchBaseQueryError | undefined)?.status;
    const isUnauthorized = errorStatus === 401;

        useEffect(()=>{
                if (!token) {
                    router.push("/login");
                    return;
                }

                if (isLoading || isFetching) return;

                if (isUnauthorized) {
                    // If a refresh is in progress (or just completed), the first request can still momentarily fail.
                    // Retry once before redirecting to login.
                    if (!hasRetriedRef.current) {
                        hasRetriedRef.current = true;
                        refetch();
                        return;
                    }

                    // If the access token is actually missing, we can confidently redirect.
                    // (Avoid redirecting for generic network errors.)
                    if (!token) {
                        toast.error("Please login to access this page");
                        router.push("/login");
                    }
                    return;
                }

                if(!error && user?.data?.role !== allowedUserType){
                        toast.error("You are not authorized to access this page");
                     if (user?.data?.role === "super_admin") {
                    router.push("/admin");
                } else  {
                    router.push("/user");
                } 
                }
        },[token, isLoading, isFetching, isUnauthorized, error, router, refetch, user?.data?.role, allowedUserType])

   //show loading state with relavent color theme 
    if (isLoading) {
        return (    
            <div className="flex h-screen items-center justify-center  text-black">
                <div className="flex flex-col items-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#DBF77E] border-t-transparent"></div>
                    <p className="mt-4">Loading profile...</p>
                </div>
            </div>
        );
    }
   

 if (!token || isUnauthorized) {
     return null;
 }

 if (error || !user?.success || user?.data?.role !== allowedUserType) {
    return null;
  }

    return children;
}