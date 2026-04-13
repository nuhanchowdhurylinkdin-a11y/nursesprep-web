"use client";

import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";

export interface IProtectedRoute {
    children: React.ReactNode;
    allowedUserType: string;
}

export default function ProtectedRoute({ children , allowedUserType }: IProtectedRoute) {
    const { data : user, isLoading, error } = useGetProfileQuery();
    const router = useRouter();
    console.log(user);

    useEffect(()=>{
        if(!isLoading && error){
            toast.error("Please login to access this page");
            router.push("/login");
        }else if(!isLoading && user?.data?.role !== allowedUserType){
            toast.error("You are not authorized to access this page");
           if (user?.data?.role === "super_admin") {
          router.push("/admin");
        } else  {
          router.push("/user");
        } 
        }
    },[isLoading, error, router])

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
   

 if (error || !user?.success || user?.data?.role !== allowedUserType) {
    return null;
  }

    return children;
}